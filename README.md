# SVG Editor 3.0.0

[Türkçe](#türkçe) · [English](#english)

![SVG Editor — Parça düzenleme / Editing a shape](docs/editor.png)

## Türkçe

SVG Editor, Windows'ta SVG çizimlerinin renklerini ve parçalarını düzenlemek için geliştirilmiş bir masaüstü uygulamasıdır. Rust ve Tauri 2 ile çalışır. Arayüz Türkçedir.

### İlk çiziminizi düzenleyin

1. **SVG aç** ile [örnek gün batımı çizimini](docs/sunset.svg) açın veya dosyayı tuvale sürükleyin.
2. Güneşe tıklayın. **Düzenle** sekmesinden boyutunu, açısını ve konturunu değiştirin. Birden fazla parçayı seçmek için Ctrl tuşunu basılı tutarak tıklayın.
3. **SVG renkleri** bölümünde değiştirmek istediğiniz rengi seçin. Örneğin laciverti değiştirirseniz dış halka ve alttaki dalga birlikte güncellenir. HEX kodu girebilir, opaklığı ayarlayabilir veya hazır bir palet uygulayabilirsiniz.
4. **Dışa aktar** ile düzenlediğiniz çizimi SVG olarak kaydedin.

### Parça çoğaltma ve manyetik hizalama

**Parçalar** listesinden bir yol, alt yol veya şekil seçin. **Çoğalt** düğmesi veya **Ctrl+D** seçimin bir kopyasını oluşturur. **Ctrl+C** ile seçimi SVG metni olarak Windows panosuna kopyalayın. Aynı pencerede veya ikinci bir SVG Editor penceresinde **Ctrl+V** ile yapıştırın. Boş pencereye yapıştırdığınızda yeni bir çizim açılır. Metin kutusu etkinse kısayollar metne uygulanır.

Sol araç çubuğundaki **Manyetik kılavuzlar** düğmesini veya **G** tuşunu kullanın. Sürüklerken seçimin kenarı ya da merkezi, tuvalin veya başka bir şeklin kenarına ya da merkezine 6 ekran pikseli kadar yaklaştığında hizalanır. Yeşil çizgiler hizalanan eksenleri gösterir. Serbest taşımak için **Alt** tuşunu basılı tutun.

![Manyetik hizalama / Magnetic guides](docs/guides.png)

### Ekrandan renk alın

Editör açıkken imleci başka bir pencerenin veya masaüstünün üzerine getirin ve **Alt+X** tuşlarına basın. Renk, açık SVG'de seçili rengin yerine geçer. Önce bir palet toplamak isterseniz SVG açmadan da renk alabilirsiniz.

**Renk geçmişi** son 24 farklı rengi bu bilgisayarda saklar. Aynı rengi yeniden aldığınızda listenin başına taşınır. Bir kutuya tıkladığınızda SVG açıksa renk uygulanır, dosya açık değilse HEX kodu kopyalanır.

![Renk geçmişi / Color history](docs/history.png)

Sol damlalığı seçtiğinizde alt çubukta imlecin altındaki ekran renginin canlı HEX değerini görebilirsiniz. Alt+X başka bir uygulamayla paylaşılıyorsa **Ctrl+Alt+X** kısayolunu deneyin. Kullanılabilir kısayollar Renk geçmişi sekmesinde görünür. Genel kısayollar Windows masaüstü sürümünde çalışır.

## English

SVG Editor is a Windows desktop app for editing SVG shapes and colors. It uses Rust and Tauri 2. The interface is in Turkish.

### Edit the sample drawing

1. Choose **SVG aç** (Open SVG) and open the [sunset example](docs/sunset.svg), or drag the file onto the canvas.
2. Click the sun. Use **Düzenle** (Edit) to resize it, rotate it or adjust its stroke. Ctrl-click to select multiple shapes.
3. Choose a swatch under **SVG renkleri** (SVG colors). Changing the navy swatch updates both the outer ring and the bottom wave. Enter a HEX value, adjust opacity or try a preset palette.
4. Choose **Dışa aktar** (Export) to save the edited SVG.

### Duplicate and align shapes

Select a path, subpath or shape in **Parçalar** (Parts). Click **Çoğalt** (Duplicate) or press **Ctrl+D** to create a copy. **Ctrl+C** copies the selection as SVG text to the Windows clipboard. Press **Ctrl+V** in the same editor or a second window. Pasting into an empty window starts a drawing. In text fields, these shortcuts edit text.

Toggle **Manyetik kılavuzlar** (Magnetic guides) in the left toolbar or press **G**. Drag a selection within six screen pixels of another shape’s edge or center, or the canvas edge or center. The selection snaps into place and green guides mark the alignment. Hold **Alt** while dragging to move freely.

### Sample colors across windows

With the desktop app running, point at a pixel in any window or on the desktop and press **Alt+X**. The sample replaces the active SVG swatch. To collect a palette without changing a drawing, sample colors before opening a file.

**Renk geçmişi** (Color history) keeps the last 24 distinct samples locally across sessions. Sampling a color again moves it to the top. Click a sample to apply it to the active swatch or, with no drawing open, copy its HEX code.

Select the left eyedropper to preview the pixel under the cursor as a live HEX value in the status bar. If another app uses Alt+X, try **Ctrl+Alt+X**. The Color history tab lists available shortcuts. Global shortcuts require the Windows desktop app.

## Kısayollar / Shortcuts

| Tuş / Key | Türkçe | English |
| --- | --- | --- |
| Alt+X | Ekrandan renk al | Sample the pixel under the cursor |
| V | Parça seç | Select a shape |
| Ctrl+C / Ctrl+V | Parça kopyala / yapıştır | Copy / paste selection |
| Ctrl+D | Seçimi çoğalt | Duplicate selection |
| Del | Seçili parçaları veya alt yolları sil | Delete selected shapes or subpaths |
| G | Manyetik kılavuzları aç / kapat | Toggle magnetic guides |
| H | Tuvali kaydır | Pan the canvas |
| I | Çizimden renk seç | Pick a color from the drawing |
| Ctrl+Z / Ctrl+Y | Geri al / Yinele | Undo / Redo |
| Esc | Seçimi kaldır | Clear selection |

## Derleme / Build

Windows için Rust (MSVC), Visual Studio C++ Build Tools ve WebView2 Runtime gerekir. PowerShell'de aşağıdaki komutları çalıştırın.

On Windows, install Rust (MSVC), Visual Studio C++ Build Tools and the WebView2 Runtime. Run these commands in PowerShell.

```powershell
git clone https://github.com/SerhatAkbulut19/SVGEditor.git
cd SVGEditor
cargo build --release --locked
.\target\release\svg-editor.exe
```

## Testler / Tests

Arayüz testi için Node.js ve Microsoft Edge gerekir. / The UI test requires Node.js and Microsoft Edge.

```powershell
cargo test --release --locked
npm install --no-save --no-package-lock playwright
node tests/parts.cjs
node tests/copy-snap.cjs
```
