#![windows_subsystem = "windows"]

use tauri::{Manager, PhysicalPosition, PhysicalSize};

const LANGUAGES: [&str; 7] = ["tr", "en", "es", "ar", "az", "ja", "zh"];

fn language_path(app: &tauri::AppHandle) -> Result<std::path::PathBuf, String> {
    Ok(app
        .path()
        .app_config_dir()
        .map_err(|e| e.to_string())?
        .join("settings")
        .join("language.json"))
}

fn initial_language(app: &tauri::AppHandle) -> Option<&'static str> {
    let data = std::fs::read(language_path(app).ok()?).ok()?;
    let json: serde_json::Value = serde_json::from_slice(&data).ok()?;
    let stored = json["language"].as_str()?;
    LANGUAGES.into_iter().find(|&code| code == stored)
}

#[tauri::command]
async fn language_settings(app: tauri::AppHandle, language: String) -> Result<(), String> {
    if !LANGUAGES.contains(&language.as_str()) {
        return Err("Invalid language".into());
    }
    let path = language_path(&app)?;
    std::fs::create_dir_all(path.parent().unwrap()).map_err(|e| e.to_string())?;
    std::fs::write(path, serde_json::json!({"language":language}).to_string())
        .map_err(|e| e.to_string())
}

#[cfg(windows)]
fn frame_size() -> (u32, u32) {
    use windows_sys::Win32::{
        Foundation::RECT,
        UI::WindowsAndMessaging::{AdjustWindowRectEx, WS_OVERLAPPEDWINDOW},
    };
    let mut r = RECT::default();
    unsafe { AdjustWindowRectEx(&mut r, WS_OVERLAPPEDWINDOW, 0, 0) };
    ((r.right - r.left) as u32, (r.bottom - r.top) as u32)
}

#[cfg(not(windows))]
fn frame_size() -> (u32, u32) {
    (0, 0)
}

fn placement(
    left: i32,
    top: i32,
    width: u32,
    height: u32,
    frame: (u32, u32),
) -> (PhysicalPosition<i32>, PhysicalSize<u32>) {
    let w = (width * 9 / 16).min(height * 16 / 9);
    let h = (w * 9 + 8) / 16;
    (
        PhysicalPosition::new(
            left + ((width - w) / 2) as i32,
            top + ((height - h) / 2) as i32,
        ),
        PhysicalSize::new(
            w.saturating_sub(frame.0).max(1),
            h.saturating_sub(frame.1).max(1),
        ),
    )
}

#[tauri::command]
async fn save_svg(window: tauri::WebviewWindow, name: String, svg: String) -> Result<bool, String> {
    tauri::async_runtime::spawn_blocking(move || {
        let safe_name = name.replace(['/', '\\', ':', '*', '?', '"', '<', '>', '|'], "_");
        let Some(path) = rfd::FileDialog::new()
            .set_parent(&window)
            .add_filter("SVG", &["svg"])
            .set_file_name(safe_name)
            .save_file()
        else {
            return Ok(false);
        };
        if !path
            .extension()
            .is_some_and(|ext| ext.eq_ignore_ascii_case("svg"))
        {
            return Err("SVG uzantısı gerekli".to_owned());
        }
        std::fs::write(path, svg).map_err(|e| e.to_string())?;
        Ok(true)
    })
    .await
    .map_err(|e| e.to_string())?
}

#[tauri::command]
fn cursor_pixel() -> Option<u32> {
    #[cfg(windows)]
    unsafe {
        use windows_sys::Win32::{
            Foundation::POINT,
            Graphics::Gdi::{GetDC, GetPixel, ReleaseDC},
            UI::WindowsAndMessaging::GetPhysicalCursorPos,
        };
        let mut pos = POINT::default();
        if GetPhysicalCursorPos(&mut pos) == 0 {
            return None;
        }
        let dc = GetDC(std::ptr::null_mut());
        if dc.is_null() {
            return None;
        }
        let pixel = GetPixel(dc, pos.x, pos.y);
        ReleaseDC(std::ptr::null_mut(), dc);
        (pixel != u32::MAX).then_some(pixel)
    }
    #[cfg(not(windows))]
    None
}

#[cfg(windows)]
fn start_picker(window: tauri::WebviewWindow, alternate: bool) -> bool {
    use std::ptr::null_mut;
    use windows_sys::Win32::UI::{
        Input::KeyboardAndMouse::{
            GetAsyncKeyState, RegisterHotKey, UnregisterHotKey, MOD_ALT, MOD_CONTROL, MOD_NOREPEAT,
            VK_CONTROL, VK_MENU, VK_SHIFT, VK_X,
        },
        WindowsAndMessaging::{GetMessageW, MSG, WM_HOTKEY},
    };
    let (tx, rx) = std::sync::mpsc::channel();
    // A thread hotkey needs its own message queue, independent of WebView focus.
    std::thread::spawn(move || unsafe {
        let modifiers = MOD_ALT | MOD_NOREPEAT | if alternate { MOD_CONTROL } else { 0 };
        let registered = RegisterHotKey(null_mut(), 1, modifiers, VK_X as u32) != 0;
        if tx.send(registered).is_err() {
            return;
        }
        let capture = || {
            let pixel = cursor_pixel().unwrap_or(u32::MAX);
            window.eval(format!("window.screenSample({pixel})"))
        };
        // Another picker can own Alt+X. Observe only this chord without
        // intercepting it, and sample once per press even if X is held.
        if !registered {
            if alternate {
                return;
            }
            let mut pressed = false;
            loop {
                let down = |key: u16| GetAsyncKeyState(key as i32) < 0;
                let alt = down(VK_MENU);
                let active = alt && down(VK_X) && !down(VK_CONTROL) && !down(VK_SHIFT);
                if active && !pressed && capture().is_err() {
                    break;
                }
                pressed = active;
                std::thread::sleep(std::time::Duration::from_millis(if alt { 8 } else { 24 }));
            }
            return;
        }
        let mut msg = MSG::default();
        while GetMessageW(&mut msg, null_mut(), 0, 0) > 0 {
            if msg.message != WM_HOTKEY || msg.wParam != 1 {
                continue;
            }
            if capture().is_err() {
                break;
            }
        }
        UnregisterHotKey(null_mut(), 1);
    });
    rx.recv().unwrap_or(false)
}

#[tauri::command]
async fn picker_available(window: tauri::WebviewWindow) -> (bool, bool) {
    // Register once, after the page can accept samples. Never block the window
    // setup or register a second pair of hotkeys if the page reloads.
    #[cfg(windows)]
    {
        static HOTKEYS: std::sync::OnceLock<(bool, bool)> = std::sync::OnceLock::new();
        tauri::async_runtime::spawn_blocking(move || {
            *HOTKEYS.get_or_init(|| {
                (
                    start_picker(window.clone(), false),
                    start_picker(window, true),
                )
            })
        })
        .await
        .unwrap_or_default()
    }
    #[cfg(not(windows))]
    (false, false)
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            save_svg,
            language_settings,
            picker_available,
            cursor_pixel
        ])
        .setup(|app| {
            // Create the native window at its final size before WebView2 starts.
            let language = initial_language(app.handle()).unwrap_or("tr");
            let mut builder =
                tauri::WebviewWindowBuilder::from_config(app, &app.config().app.windows[0])?
                    .initialization_script(format!("window.initialLanguage='{language}';"))
                    .background_color(tauri::window::Color(246, 247, 251, 255));
            if let Some(monitor) = app.primary_monitor()? {
                let area = monitor.work_area();
                let dpi = monitor.scale_factor();
                let (position, size) = placement(
                    area.position.x,
                    area.position.y,
                    area.size.width,
                    area.size.height,
                    frame_size(),
                );
                let pos = position.to_logical::<f64>(dpi);
                let size = size.to_logical::<f64>(dpi);
                builder = builder
                    .inner_size(size.width, size.height)
                    .position(pos.x, pos.y);
            } else {
                builder = builder.center();
            }
            let window = builder.build()?;
            if !window.is_visible()? {
                window.show()?;
            }
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("SVG Editor");
}

#[test]
fn work_area_and_frame() {
    let (pos, size) = placement(-1920, 40, 1920, 1040, (16, 39));
    assert_eq!((pos.x, pos.y), (-1500, 256));
    assert_eq!((size.width + 16, size.height + 39), (1080, 608));
    let (pos, size) = placement(0, 0, 5120, 1080, (0, 0));
    assert_eq!(
        (pos.x, pos.y, size.width, size.height),
        (1600, 0, 1920, 1080)
    );
}
