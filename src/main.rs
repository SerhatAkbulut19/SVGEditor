#![windows_subsystem = "windows"]

use tauri::{Manager, PhysicalPosition, PhysicalSize};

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

#[cfg(windows)]
fn start_picker(window: tauri::WebviewWindow) -> bool {
    use std::ptr::null_mut;
    use windows_sys::Win32::{
        Foundation::POINT,
        Graphics::Gdi::{GetDC, GetPixel, ReleaseDC},
        UI::{
            Input::KeyboardAndMouse::{
                RegisterHotKey, UnregisterHotKey, MOD_ALT, MOD_NOREPEAT, VK_X,
            },
            WindowsAndMessaging::{GetCursorPos, GetMessageW, MSG, WM_HOTKEY},
        },
    };
    let (tx, rx) = std::sync::mpsc::channel();
    // A thread hotkey needs its own message queue, independent of WebView focus.
    std::thread::spawn(move || unsafe {
        let registered = RegisterHotKey(null_mut(), 1, MOD_ALT | MOD_NOREPEAT, VK_X as u32) != 0;
        if tx.send(registered).is_err() || !registered {
            return;
        }
        let mut msg = MSG::default();
        while GetMessageW(&mut msg, null_mut(), 0, 0) > 0 {
            if msg.message != WM_HOTKEY || msg.wParam != 1 {
                continue;
            }
            let mut pos = POINT::default();
            let mut pixel = u32::MAX;
            if GetCursorPos(&mut pos) != 0 {
                let dc = GetDC(null_mut());
                if !dc.is_null() {
                    pixel = GetPixel(dc, pos.x, pos.y);
                    ReleaseDC(null_mut(), dc);
                }
            }
            if window
                .eval(format!("window.screenSample({pixel})"))
                .is_err()
            {
                break;
            }
        }
        UnregisterHotKey(null_mut(), 1);
    });
    rx.recv().unwrap_or(false)
}

#[tauri::command]
fn picker_available(state: tauri::State<bool>) -> bool {
    *state
}

fn main() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![save_svg, picker_available])
        .setup(|app| {
            let window = app.get_webview_window("main").unwrap();
            #[cfg(windows)]
            app.manage(start_picker(window.clone()));
            #[cfg(not(windows))]
            app.manage(false);
            if let Some(monitor) = window.current_monitor()?.or(window.primary_monitor()?) {
                let area = monitor.work_area();
                let outer = window.outer_size()?;
                let inner = window.inner_size()?;
                let (position, size) = placement(
                    area.position.x,
                    area.position.y,
                    area.size.width,
                    area.size.height,
                    (
                        outer.width.saturating_sub(inner.width),
                        outer.height.saturating_sub(inner.height),
                    ),
                );
                window.set_size(size)?;
                window.set_position(position)?;
            } else {
                window.center()?;
            }
            window.show()?;
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("SVG Editor 2.0.0");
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
