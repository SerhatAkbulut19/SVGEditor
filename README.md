# SVG Editor

[Türkçe](#türkçe) · [English](#english) · [Kısayollar / Shortcuts](#shortcuts) · [Derleme / Build](#build)

[Windows x64 · İndir / Download ZIP](https://github.com/SerhatAkbulut19/SVGEditor/releases/latest/download/SVG-Editor.zip) · [GitHub Releases](https://github.com/SerhatAkbulut19/SVGEditor/releases)

![SVG Editor — Parça düzenleme / Editing a shape](docs/editor.png)

## Türkçe

SVG Editor, Windows'ta SVG çizimlerinin renklerini ve parçalarını düzenlemek için geliştirilmiş özgür ve açık kaynaklı bir masaüstü uygulamasıdır. Rust ve Tauri 2 ile çalışır.

[Windows x64 paketini indirin](https://github.com/SerhatAkbulut19/SVGEditor/releases/latest/download/SVG-Editor.zip), ZIP dosyasını çıkarın ve **SVG Editor.exe** dosyasını çalıştırın. Uygulama için WebView2 Runtime gerekir. Ekran görüntülerinde arayüz dili İngilizcedir.

### Dil ayarı

Üst çubuktaki bayrak ve dişli simgesine tıklayın. **Ayarlar → Dil** listesinden Türkçe, İngilizce, İspanyolca, Arapça, Azerbaycanca, Japonca veya Basitleştirilmiş Çince seçip **Kaydet** düğmesine basın. Arayüz, çizimi kapatmadan güncellenir. Arapçada menüler sağdan sola düzenlenir.

Windows uygulaması tercihinizi `%APPDATA%\com.astra.svgeditor\settings\language.json` dosyasında saklar. Varsayılan dil Türkçedir.

![Dil ayarları / Language settings](docs/settings.png)

### İlk çiziminizi düzenleyin

1. [Örnek gün batımı çizimini](docs/sunset.svg) indirin. **SVG aç** düğmesiyle dosyayı seçin veya dosyayı tuvale sürükleyin.
2. Güneşe tıklayın. **Düzenle** sekmesinden boyutunu, açısını ve konturunu değiştirin. Birden fazla parçayı seçmek için Ctrl tuşunu basılı tutarak tıklayın.
3. **SVG renkleri** bölümünde değiştirmek istediğiniz rengi seçin. Örneğin laciverti değiştirirseniz dış halka ve alttaki dalga birlikte güncellenir. HEX kodu girebilir, opaklığı ayarlayabilir veya hazır bir palet uygulayabilirsiniz.
4. Üst çubukta dosya adını düzenleyin. Orijinali korumak için **Dışa aktar** ile farklı bir ad seçerek kaydedin.

### Tuval ve görünüm

Fare tekerleğiyle veya **− / +** düğmeleriyle %20 ile %600 arasında yakınlaştırıp uzaklaştırın. **H** ile el aracını seçip tuvali sürükleyin. Alt çubuktaki yüzdeye tıklamak görünümü %100'e döndürüp ortalar. **Ekrana sığdır** düğmesi tüm çizimi gösterir.

Sol araç çubuğundaki dama simgesi saydam alanları gösterir. Bu desen dışa aktarılan SVG'ye eklenmez. Uygulama yakınlaştırma düzeyini, saydamlık desenini, manyetik kılavuz ayarını ve palet sırasını bu bilgisayarda hatırlar.

### Katman sırası

Sağdaki **Katmanlar** sekmesinde en üstteki parça en öndedir. Bir satırı sürükleyin veya **Öne al**, **Arkaya al**, **En öne** ve **En arkaya** düğmelerini kullanın. Ctrl ile birden fazla katmanı seçerek birlikte taşıyabilirsiniz. Birleşik yolun alt yolları tek katman olarak taşınır. Yeni sıralama, dışa aktardığınız SVG'de korunur.

![Katmanlar / Layers](docs/layers.png)

### Çoklu seçim ve boyutlandırma

Sol araç çubuğundaki **Çoklu seçim** düğmesine veya **M** tuşuna basın. Parçaları tek tek tıklayın ya da seçmek istediğiniz şekillerin tamamını içine alan bir kutu çizin. Ctrl veya Shift ile kutu çizdiğinizde mevcut seçime ekleme yaparsınız. **V** ile normal seçim aracına dönebilirsiniz.

Sağdaki **Düzenle** panelinde seçimin genişliği ve yüksekliği SVG birimleriyle gösterilir. Bir parçanın adının yanındaki **×** işareti o parçayı seçimden çıkarır. Sağ ve sol tutamaçlar genişliği, üst ve alt tutamaçlar yüksekliği değiştirir. Köşelerden serbestçe boyutlandırın veya en-boy oranını korumak için **Shift** tuşunu basılı tutun.

Döndürme tutamacını sürüklerken **Shift** tuşuna basarsanız açı 15° adımlarla değişir. **Del** seçili parçaları veya alt yolları siler. **Ctrl+Z** ile silme dahil son işlemi geri alabilirsiniz.

![Çoklu seçim ve sekiz tutamaç / Multiple selection and eight resize handles](docs/selection.png)

### Parça çoğaltma ve manyetik hizalama

**Parçalar** listesinden bir yol, alt yol veya şekil seçin. **Çoğalt** düğmesi veya **Ctrl+D** seçimin bir kopyasını oluşturur. **Ctrl+C** ile seçimi SVG metni olarak Windows panosuna kopyalayın. Aynı pencerede veya ikinci bir SVG Editor penceresinde **Ctrl+V** ile yapıştırın. Boş pencereye yapıştırdığınızda yeni bir çizim açılır. Metin kutusu etkinse kısayollar metne uygulanır.

Sol araç çubuğundaki **Manyetik kılavuzlar** düğmesini veya **G** tuşunu kullanın. Sürüklerken seçimin kenarı ya da merkezi, tuvalin veya başka bir şeklin kenarına ya da merkezine 6 ekran pikseli kadar yaklaştığında hizalanır. Yeşil çizgiler hizalanan eksenleri gösterir. Serbest taşımak için **Alt** tuşunu basılı tutun.

![Manyetik hizalama / Magnetic guides](docs/guides.png)

### Ekrandan renk alın

Editör açıkken imleci başka bir pencerenin veya masaüstünün üzerine getirin ve **Alt+X** tuşlarına basın. Renk, açık SVG'de seçili rengin yerine geçer. Önce bir palet toplamak isterseniz SVG açmadan da renk alabilirsiniz.

**Renk geçmişi** son 24 farklı rengi bu bilgisayarda saklar. Aynı rengi yeniden aldığınızda listenin başına taşınır. Bir kutuya tıkladığınızda SVG açıksa renk uygulanır, dosya açık değilse HEX kodu kopyalanır.

![Renk geçmişi / Color history](docs/history.png)

Sol damlalığı seçtiğinizde alt çubukta imlecin altındaki ekran renginin canlı HEX değerini görebilirsiniz. Alt+X başka bir uygulamayla paylaşılıyorsa **Ctrl+Alt+X** kısayolunu deneyin. Kullanılabilir kısayollar Renk geçmişi sekmesinde görünür. Genel kısayollar Windows masaüstü sürümünde çalışır.

### SVG uyumluluğu

Uygulama yolları, temel şekilleri, metinleri, grupları ve gradyanları içe aktarır. Dosya açarken boyut sınırı 2 MB, öğe sınırı 3.000'dir. Harici kaynak bağlantıları, gömülü resimler ve animasyon öğeleri desteklenmez. İçe aktarma sırasında betikler ve üst veriler kaldırılır. Karmaşık çizimler için orijinal dosyayı saklayın.

## English

SVG Editor is a free and open source Windows desktop app for editing SVG shapes and colors. It uses Rust and Tauri 2.

[Download the Windows x64 ZIP](https://github.com/SerhatAkbulut19/SVGEditor/releases/latest/download/SVG-Editor.zip), extract it and run **SVG Editor.exe**. The app requires the WebView2 Runtime.

**Screenshots** · [Editor](docs/editor.png) · [Settings](docs/settings.png) · [Layers](docs/layers.png) · [Selection](docs/selection.png) · [Guides](docs/guides.png) · [Color history](docs/history.png)

### Language settings

Click the flag and gear in the top bar. Under **Ayarlar → Dil**, select **English** and click **Kaydet** (Save). The change takes effect immediately without closing the drawing. Available languages are Turkish (default), English, Spanish, Arabic, Azerbaijani, Japanese and Simplified Chinese. Arabic uses a right-to-left interface while preserving the drawing orientation.

The desktop app stores your choice in `%APPDATA%\com.astra.svgeditor\settings\language.json`.

### Edit the sample drawing

1. Download the [sunset example](docs/sunset.svg). Click **Open SVG** and select the file, or drag it onto the canvas.
2. Click the sun. Use **Edit** to resize it, rotate it or adjust its stroke. Ctrl-click to select multiple shapes.
3. Choose a swatch under **SVG colors**. Changing the navy swatch updates both the outer ring and the bottom wave. Enter a HEX value, adjust opacity or try a preset palette.
4. Edit the file name in the top bar. Choose **Export** and save under a different name to keep the original.

### Canvas and view

Use the mouse wheel or **− / +** buttons to zoom from 20% to 600%. Press **H** and drag to pan. Click the zoom percentage in the bottom toolbar to recenter the drawing at 100%. Choose **Fit to screen** to see the entire drawing.

The checkerboard button in the left toolbar reveals transparent areas. The pattern stays out of the exported SVG. The app remembers zoom, the transparency grid, magnetic guides and palette order on this computer.

### Layer order

The top row of **Layers** is the frontmost shape. Drag a row or use **Forward** and **Backward** to move it one step. **To front** and **To back** move it to either end of the stack. Ctrl-click to move several layers together. Subpaths of a compound path move as one layer. The exported SVG preserves the stacking order.

### Select and resize multiple shapes

Choose **Multi-select** in the left toolbar or press **M**. Click shapes individually or draw a box around entire shapes. Hold Ctrl or Shift while drawing the box to add to your selection. Press **V** to return to the pointer.

The **Edit** panel lists selected shapes and shows their combined width and height in SVG units. Click **×** next to a name to deselect that shape. Drag the left or right handle to change width, the top or bottom handle to change height, or a corner to resize freely. Hold **Shift** to preserve proportions.

Hold **Shift** while dragging the rotation handle to rotate in 15° increments. Press **Del** to delete selected shapes or subpaths. Press **Ctrl+Z** to undo the last action, including deletion.

### Duplicate and align shapes

Select a path, subpath or shape in **Shapes**. Click **Duplicate** or press **Ctrl+D** to create a copy. **Ctrl+C** copies the selection as SVG text to the Windows clipboard. Press **Ctrl+V** in the same editor or a second window. Pasting into an empty window starts a drawing. In text fields, these shortcuts edit text.

Toggle **Magnetic guides** in the left toolbar or press **G**. Drag a selection within six screen pixels of another shape’s edge or center, or the canvas edge or center. The selection snaps into place and green guides mark the alignment. Hold **Alt** while dragging to move freely.

### Sample colors across windows

With the desktop app running, point at a pixel in any window or on the desktop and press **Alt+X**. The sample replaces the active SVG swatch. To collect a palette without changing a drawing, sample colors before opening a file.

**History** keeps the last 24 distinct samples locally across sessions. Sampling a color again moves it to the top. Click a sample to apply it to the active swatch or, with no drawing open, copy its HEX code.

Select the left eyedropper to preview the pixel under the cursor as a live HEX value in the status bar. If another app uses Alt+X, try **Ctrl+Alt+X**. The History tab lists available shortcuts. Global shortcuts require the Windows desktop app.

### SVG compatibility

The editor imports paths, basic shapes, text, groups and gradients. Files are limited to 2 MB and 3,000 elements. External references, embedded images and animation elements are unsupported. The importer removes scripts and metadata. Keep a copy of the original when editing complex drawings.

<a id="shortcuts"></a>

## Kısayollar / Shortcuts

| Tuş / Key | Türkçe | English |
| --- | --- | --- |
| Alt+X | Ekrandan renk al | Sample the pixel under the cursor |
| Ctrl+Alt+X | Alternatif ekran damlalığı, kullanılabiliyorsa | Alternate screen picker, if available |
| V | Parça seç | Select a shape |
| M | Çoklu seçim | Select multiple shapes |
| Ctrl + tıklama / click | Parçayı seçime ekle veya seçimden çıkar | Add a shape to the selection or deselect it |
| Shift + sürükleme / drag | Boyutlandırırken oranı koru, döndürürken 15° adımları kullan | Keep proportions when resizing or rotate in 15° steps |
| Ctrl+C / Ctrl+V | Parça kopyala / yapıştır | Copy / paste selection |
| Ctrl+D | Seçimi çoğalt | Duplicate selection |
| Del | Seçili parçaları veya alt yolları sil | Delete selected shapes or subpaths |
| Page Up / Page Down | Bir sıra öne / arkaya al | Move forward / backward one layer |
| Home / End | En öne / en arkaya al | Bring to front / send to back |
| G | Manyetik kılavuzları aç / kapat | Toggle magnetic guides |
| Alt + sürükleme / drag | Manyetik hizalamayı geçici olarak devre dışı bırak | Temporarily disable snapping while moving |
| H | Tuvali kaydır | Pan the canvas |
| I | Çizimden renk seç | Pick a color from the drawing |
| Ctrl+Z | Geri al | Undo |
| Ctrl+Y / Ctrl+Shift+Z | Yinele | Redo |
| Esc | Sürüklemeyi iptal et veya seçimi kaldır | Cancel a drag or clear the selection |

<a id="build"></a>

## Derleme / Build

Kaynaktan derlemek için Windows'a Git, Rust (MSVC), Visual Studio C++ Build Tools ve WebView2 Runtime kurun. PowerShell'de aşağıdaki komutları çalıştırın.

To build from source on Windows, install Git, Rust (MSVC), Visual Studio C++ Build Tools and the WebView2 Runtime. Run these commands in PowerShell.

```powershell
git clone https://github.com/SerhatAkbulut19/SVGEditor.git
cd SVGEditor
cargo build --release --locked
Copy-Item .\target\release\svg-editor.exe '.\SVG Editor.exe'
& '.\SVG Editor.exe'
```

## Testler / Tests

Arayüz testleri için Node.js, npm ve Microsoft Edge gerekir. Kopyalama testi sistem panosunun içeriğini değiştirir.

The UI tests require Node.js, npm and Microsoft Edge. The copy and paste test replaces the system clipboard contents.

```powershell
cargo test --release --locked
npm install --no-save --no-package-lock --ignore-scripts playwright@1.55.0
node tests/parts.cjs
node tests/copy-snap.cjs
node tests/selection.cjs
node tests/layers.cjs
node tests/languages.cjs
```

## Otomatik yayın / Automatic releases

GitHub Actions, `main` dalında uygulama kodu veya derleme ayarları değiştiğinde Windows sürümünü derler, test eder ve GitHub Releases üzerinden yayımlar. Son kararlı etiketin yama numarasını bir artırır ve sonucu Cargo paket sürümüyle karşılaştırarak büyük olanı kullanır. ZIP içindeki dosya adı **SVG Editor.exe** olarak kalır. Sürüm numarası Git etiketinde ve EXE özelliklerinde görünür. Yalnızca README değişiklikleri yeni sürüm oluşturmaz.

GitHub Actions builds, tests and publishes a Windows release when application code or build settings change on `main`. The version is the higher of the Cargo package version and the latest stable Git tag incremented by one patch. The ZIP contains **SVG Editor.exe**. The Git tag and EXE properties show the version. README-only changes do not trigger a release.

## Kullanılan kaynaklar / Credits

SVG Editor aşağıdaki açık kaynak projeleri kullanır. / SVG Editor is built with these open source projects.

| Proje / Project | Kullanım / Used for | Lisans / License |
| --- | --- | --- |
| [Tauri](https://github.com/tauri-apps/tauri) | Masaüstü penceresi ve derleme / Desktop window and build | MIT, Apache-2.0 |
| [rfd](https://github.com/PolyMeilex/rfd) | Dosya açma ve kaydetme pencereleri / Open and save dialogs | MIT |
| [serde_json](https://github.com/serde-rs/json) | JSON işleme / JSON handling | MIT, Apache-2.0 |
| [windows-sys](https://github.com/microsoft/windows-rs) | Windows API erişimi / Windows API access | MIT, Apache-2.0 |
| [Playwright](https://github.com/microsoft/playwright) | Yalnızca arayüz testleri / UI tests only | Apache-2.0 |

Bu projelerin kullandığı diğer Rust paketleri [Cargo.lock](Cargo.lock) dosyasında listelenir. Her paket kendi lisansına tabidir.

Other Rust packages used by these projects are listed in [Cargo.lock](Cargo.lock). Each package remains under its own license.

## Lisans / License

SVG Editor, [MIT lisansı](LICENSE) ile dağıtılan özgür ve açık kaynaklı bir yazılımdır. Telif ve lisans notunu koruduğunuz sürece kodu kullanabilir, değiştirebilir ve dağıtabilirsiniz.

SVG Editor is free and open source software (FOSS) under the [MIT License](LICENSE). You may use, modify and distribute it as long as you keep the copyright and license notice.

© 2026 Serhat Akbulut
