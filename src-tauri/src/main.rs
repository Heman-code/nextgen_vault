#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]
mod crypto;
use crypto::VaultCrypto;
use tauri::command;
use serde::{Serialize, Deserialize};
// Tauri v2 - No more tauri::api::path, use tauri::Manager trait instead
use tauri::Manager;
use std::fs;
use std::path::PathBuf;

#[derive(Serialize, Deserialize)]
struct OperationResult {
    success: bool,
    message: String,
    data: Option<String>,
}

/// Save and encrypt file from frontend
#[tauri::command]
async fn save_file(app: tauri::AppHandle, file_name: String, file_data: Vec<u8>, password: String) -> Result<OperationResult, String> {
    // Save directory - Tauri v2 method
    let mut save_dir: PathBuf = app.path().app_data_dir()
        .map_err(|e| format!("Cannot find app data dir: {}", e))?;
    
    save_dir.push("nextgen_vault_files");
    
    if !save_dir.exists() {
        fs::create_dir_all(&save_dir).map_err(|e| e.to_string())?;
    }
    
    // Temp path to write raw file first
    let mut temp_path = save_dir.clone();
    temp_path.push(&file_name);
    
    fs::write(&temp_path, &file_data).map_err(|e| e.to_string())?;
    
    // Encrypted output path
    let mut enc_path = save_dir.clone();
    enc_path.push(format!("{}.enc", file_name));
    
    match VaultCrypto::encrypt_file(&temp_path, &password, &enc_path) {
        Ok(_) => {
            // Delete temp raw file
            let _ = fs::remove_file(&temp_path);
            Ok(OperationResult {
                success: true,
                message: format!("File '{}' saved and encrypted successfully!", file_name),
                data: Some(enc_path.to_string_lossy().to_string()),
            })
        }
        Err(e) => Err(format!("Encryption failed: {}", e)),
    }
}

#[derive(Serialize, Deserialize)]
struct VaultFileInfo {
    name: String,
    original_name: String,
    size: u64,
    path: String,
    modified: u64,
}

#[command]
fn list_vault_files(vault_path: String) -> Vec<VaultFileInfo> {
    let mut files = Vec::new();
    
    if let Ok(entries) = std::fs::read_dir(&vault_path) {
        for entry in entries.flatten() {
            if let Ok(metadata) = entry.metadata() {
                if metadata.is_file() {
                    let file_name = entry.file_name().to_string_lossy().to_string();
                    if file_name.ends_with(".enc") {
                        files.push(VaultFileInfo {
                            name: file_name.clone(),
                            original_name: file_name.replace(".enc", ""),
                            size: metadata.len(),
                            path: entry.path().to_string_lossy().to_string(),
                            modified: metadata
                                .modified()
                                .ok()
                                .and_then(|t| t.duration_since(std::time::UNIX_EPOCH).ok())
                                .map(|d| d.as_secs())
                                .unwrap_or(0),
                        });
                    }
                }
            }
        }
    }
    
    files.sort_by(|a, b| b.modified.cmp(&a.modified));
    files
}

fn main() -> anyhow::Result<()> {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            save_file,
            list_vault_files,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
    
    Ok(())
}