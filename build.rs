fn main() {
    // Serve the editor and its translations in a single WebView request.
    // Browser previews still load the editable source files directly.
    println!("cargo:rerun-if-changed=ui/index.html");
    println!("cargo:rerun-if-changed=ui/locales.js");
    let page = std::fs::read_to_string("ui/index.html").unwrap();
    let locales = std::fs::read_to_string("ui/locales.js").unwrap();
    let loader = r#"<script src="locales.js"></script>"#;
    assert!(page.contains(loader));
    let bundled = page.replace(loader, &format!("<script>{locales}</script>"));
    std::fs::create_dir_all("gen/desktop").unwrap();
    std::fs::write("gen/desktop/index.html", bundled).unwrap();
    tauri_build::build()
}
