use sqlx::{SqlitePool, Row};
use tauri::command;

// Assume tere crypto.rs me already hai:
// fn encrypt(data: &[u8], password: &str) -> Result<Vec<u8>, String>;
// fn decrypt(data: &[u8], password: &str) -> Result<Vec<u8>, String>;

#[command]
async fn save_file(pool: tauri::State<'_, SqlitePool>, name: String, bytes: Vec<u8>, password: String) -> Result<(), String> {
    let encrypted = encrypt(&bytes, &password)?;

    sqlx::query("INSERT INTO files (name, data) VALUES (?, ?)")
        .bind(name)
        .bind(encrypted)
        .execute(&*pool)
        .await
        .map_err(|e| e.to_string())?;

    Ok(())
}

#[command]
async fn get_file(pool: tauri::State<'_, SqlitePool>, name: String, password: String) -> Result<Vec<u8>, String> {
    let row = sqlx::query("SELECT data FROM files WHERE name = ?")
        .bind(name)
        .fetch_one(&*pool)
        .await
        .map_err(|e| e.to_string())?;

    let encrypted: Vec<u8> = row.get(0);
    let decrypted = decrypt(&encrypted, &password)?;

    Ok(decrypted)
}
