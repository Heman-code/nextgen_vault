// src-tauri/src/crypto.rs
use chacha20poly1305::{
    aead::{Aead, AeadCore, KeyInit, OsRng},
    XChaCha20Poly1305, 
    Key, XNonce
};
use argon2::{Argon2, PasswordHash, PasswordHasher, PasswordVerifier, password_hash::{SaltString, rand_core::OsRng as ArgonRng}, password_hash};
use anyhow::{Result, anyhow};
use zeroize::Zeroize;
use std::fs;
use std::path::Path;

use argon2::{
    password_hash::{Salt, }
};
use base64::engine::general_purpose;
use base64::Engine as _;


pub struct VaultCrypto {
    cipher: XChaCha20Poly1305,
    salt: Vec<u8>,
}

impl VaultCrypto {
    /// Create new crypto instance from password
    pub fn new(password: &str) -> Result<Self> {
        let salt = SaltString::generate(&mut ArgonRng);
        let key = Self::derive_key(password, &salt.as_salt())?;
        
        let cipher = XChaCha20Poly1305::new(&key);
        
        Ok(Self {
            cipher,
            salt: salt.as_bytes().to_vec(),
        })
    }
/// Create from existing password and salt
pub fn from_password_and_salt(password: &str, salt: &[u8]) -> Result<Self> {
    // Convert raw salt bytes into UTF-8 safe string
    let salt_str = String::from_utf8(salt.to_vec())
        .map_err(|_| anyhow!("Invalid salt bytes (not UTF-8)"))?;

    let salt = password_hash::Salt::new(&salt_str)
        .map_err(|e| anyhow!("Invalid salt: {}", e))?;

    let key = Self::derive_key(password, &salt)?;
    let cipher = XChaCha20Poly1305::new(&key);

    Ok(Self {
        cipher,
        salt: salt.as_bytes().to_vec(),
    })
}



    /// Derive key from password using Argon2
    fn derive_key(password: &str, salt: &password_hash::Salt) -> Result<Key> {
        let argon2 = Argon2::default();
        let password_hash = argon2
            .hash_password(password.as_bytes(), salt)
            .map_err(|e| anyhow!("Key derivation failed: {}", e))?;
        
        // Extract the hash part (32 bytes for ChaCha20)
        let hash = password_hash
        .hash
        .ok_or_else(|| anyhow!("No hash in password hash"))?;
    let hash_bytes = hash.as_bytes();
    
    
        
        if hash_bytes.len() < 32 {
            return Err(anyhow!("Hash too short"));
        }
        
        let mut key_bytes = [0u8; 32];
        key_bytes.copy_from_slice(&hash_bytes[..32]);
        
        Ok(Key::from(key_bytes))
    }

    /// Encrypt data
    pub fn encrypt(&self, data: &[u8]) -> Result<Vec<u8>> {
        let nonce = XChaCha20Poly1305::generate_nonce(&mut OsRng);
        
        let ciphertext = self.cipher
            .encrypt(&nonce, data)
            .map_err(|e| anyhow!("Encryption failed: {}", e))?;
        
        // Format: salt(variable) + nonce(24 bytes) + ciphertext
        let mut result = Vec::new();
        result.extend_from_slice(&(self.salt.len() as u32).to_le_bytes()); // salt length
        result.extend_from_slice(&self.salt);
        result.extend_from_slice(&nonce);
        result.extend_from_slice(&ciphertext);
        
        Ok(result)
    }

    /// Decrypt data
    pub fn decrypt(password: &str, encrypted_data: &[u8]) -> Result<Vec<u8>> {
        if encrypted_data.len() < 4 {
            return Err(anyhow!("Invalid encrypted data format"));
        }
        
        // Read salt length
        let salt_len = u32::from_le_bytes([
            encrypted_data[0],
            encrypted_data[1], 
            encrypted_data[2],
            encrypted_data[3]
        ]) as usize;
        
        if encrypted_data.len() < 4 + salt_len + 24 {
            return Err(anyhow!("Invalid encrypted data format"));
        }
        
        // Extract components
        let salt = &encrypted_data[4..4 + salt_len];
        let nonce_bytes = &encrypted_data[4 + salt_len..4 + salt_len + 24];
        let ciphertext = &encrypted_data[4 + salt_len + 24..];
        
        // Recreate cipher with same salt
        let crypto = Self::from_password_and_salt(password, salt)?;
        
        let nonce = XNonce::from_slice(nonce_bytes);
        
        let plaintext = crypto.cipher
            .decrypt(nonce, ciphertext)
            .map_err(|e| anyhow!("Decryption failed: {}", e))?;
        
        Ok(plaintext)
    }

    /// Encrypt file
    pub fn encrypt_file<P: AsRef<Path>>(
        file_path: P, 
        password: &str, 
        output_path: P
    ) -> Result<()> {
        let data = fs::read(&file_path)?;
        println!("{:?}",data);
        let crypto = Self::new(password)?;
        let encrypted = crypto.encrypt(&data)?;
        fs::write(&output_path, encrypted)?;
        Ok(())
    }

    pub fn decrypt_file<P: AsRef<Path>>(
        encrypted_file_path: P,
        password: &str,
        output_path: P,
    ) -> Result<()> {
        let encrypted_data = fs::read(&encrypted_file_path)?;
        let decrypted = Self::decrypt(password, &encrypted_data)?;
        fs::write(&output_path, decrypted)?;
        Ok(())
    }

    pub fn get_salt(&self) -> &[u8] {
        &self.salt
    }
}