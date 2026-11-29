use std::process::Command;


#[tauri::command]
fn mute_output(node_id: String) -> Result<(), String> {
    let status = Command::new("pactl")
        .args(["set-sink-mute", &node_id, "toggle"])
        .status()
        .map_err(|e| e.to_string())?;

    if status.success() {
        Ok(())
    } else {
        Err("Failed to toggle mute".into())
    }
}

#[tauri::command]
fn mute_input(node_id: String) -> Result<(), String> {
    let status = Command::new("pactl")
        .args(["set-source-mute", &node_id, "toggle"])
        .status()
        .map_err(|e| e.to_string())?;

    if status.success() {
        Ok(())
    } else {
        Err("Failed to toggle source".into())
    }
}

#[tauri::command]
fn output_vol(node_id: String, volume: u32) -> Result<(), String> {
    let vol_percent = format!("{}%", volume);
    let status = Command::new("pactl")
        .args(["set-sink-volume", &node_id, &vol_percent])
        .status()
        .map_err(|e| e.to_string())?;
    if status.success() {
        Ok(())
    } else {
        Err("Failed to volume source".into())
    }
}

#[tauri::command]
fn input_vol(node_id: String, volume: u32) -> Result<(), String> {
    let vol_percent = format!("{}%", volume);
    let status = Command::new("pactl")
        .args(["set-source-volume", &node_id, &vol_percent])
        .status()
        .map_err(|e| e.to_string())?;
    if status.success() {
        Ok(())
    } else {
        Err("Failed to volume source".into())
    }
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![mute_output, mute_input, input_vol, output_vol])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}