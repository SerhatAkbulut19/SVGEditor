// Turkish source | English | Spanish | Arabic | Azerbaijani | Japanese | Simplified Chinese
const languages=['tr','en','es','ar','az','ja','zh']
const nativeNames={tr:'Türkçe',en:'English',es:'Español',ar:'العربية',az:'Azərbaycanca',ja:'日本語',zh:'简体中文'}
// Local SVGs, with no external images or platform-dependent flag fonts.
function flag(code){
 const rect=(color,y=0,h=20,w=30)=>`<rect y="${y}" width="${w}" height="${h}" fill="${color}"/>`
 const disc=(x,y,r,color)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
 function star(x,y,r,color,angle=-90,points=5){
  const vertices=Array.from({length:points*2},(_,i)=>{
   const a=(angle+i*180/points)*Math.PI/180
   const radius=i%2?r*(points===8 ? .54 : .382):r
   return [x+Math.cos(a)*radius,y+Math.sin(a)*radius].join(',')
  })
  return '<polygon fill="'+color+'" points="'+vertices.join(' ')+'"/>'
 }
 const designs={
  tr:()=>rect('#e30a17')+disc(10,10,5,'white')+disc(11.25,10,4,'#e30a17')+star(16.7,10,2.5,'white',180),
  en:()=>rect('#012169')+'<path stroke="white" stroke-width="4" d="M0 0L30 20M30 0L0 20"/><path fill="#c8102e" d="M0 0L15 10H12L0 2ZM30 0L15 10V8L27 0ZM30 20L15 10H18L30 18ZM0 20L15 10V12L3 20Z"/><path stroke="white" stroke-width="6" d="M0 10H30M15 0V20"/><path stroke="#c8102e" stroke-width="3.6" d="M0 10H30M15 0V20"/>',
  es:()=>rect('#aa151b')+rect('#f1bf00',5,10),
  ar:()=>rect('#00843d')+rect('white',6.67,6.67)+rect('#101010',13.33,6.67)+rect('#ef3340',0,20,7.5),
  az:()=>rect('#00b5e2')+rect('#ef3340',6.67,6.67)+rect('#509e2f',13.33,6.67)+disc(14,10,3,'white')+disc(14.8,10,2.5,'#ef3340')+star(17.5,10,1.65,'white',0,8),
  ja:()=>rect('white')+disc(15,10,6,'#bc002d'),
  zh:()=>rect('#de2910')+star(5,5,3,'#ffde00')+[[10,2],[12,4],[12,7],[10,9]].map(([x,y])=>star(x,y,1,'#ffde00',Math.atan2(5-y,5-x)*180/Math.PI)).join('')
 }
 return '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">'+designs[code]()+'</svg>'
}
const translations=new Map(`Ayarlar|Settings|Ajustes|الإعدادات|Parametrlər|設定|设置
Dil|Language|Idioma|اللغة|Dil|言語|语言
Kaydet|Save|Guardar|حفظ|Yadda saxla|保存|保存
İptal|Cancel|Cancelar|إلغاء|Ləğv et|キャンセル|取消
Ayarlar kaydedilemedi|Could not save settings|No se pudieron guardar los ajustes|تعذر حفظ الإعدادات|Parametrlər saxlanmadı|設定を保存できませんでした|无法保存设置
Dosya adı|File name|Nombre de archivo|اسم الملف|Fayl adı|ファイル名|文件名
Dosya seçilmedi|No file selected|Sin archivo|لم يتم اختيار ملف|Fayl seçilməyib|未選択|未选择文件
SVG aç|Open SVG|Abrir SVG|فتح SVG|SVG aç|SVG を開く|打开 SVG
Dışa aktar|Export|Exportar|تصدير|İxrac et|書き出し|导出
veya SVG dosyasını buraya sürükleyin|or drop an SVG file here|o arrastra un archivo SVG aquí|أو اسحب ملف SVG إلى هنا|və ya SVG faylını bura sürükləyin|または SVG ファイルをここにドロップ|或将 SVG 文件拖到此处
Düzenle|Edit|Editar|تحرير|Düzəliş|編集|编辑
Katmanlar|Layers|Capas|الطبقات|Laylar|レイヤー|图层
Renk geçmişi|History|Historial|الألوان السابقة|Tarixçə|色の履歴|颜色历史
Yan menü|Sidebar|Panel lateral|القائمة الجانبية|Yan menyu|サイドバー|侧边栏
Parçalar|Shapes|Formas|الأشكال|Hissələr|図形|形状
Çoğalt|Duplicate|Duplicar|تكرار|Çoxalt|複製|复制副本
Parça seç|Select shape|Seleccionar forma|اختر شكلاً|Hissə seç|図形を選択|选择形状
Parça seçin…|Select a shape…|Elige una forma…|اختر شكلاً…|Hissə seçin…|図形を選択…|选择形状…
Seçmek için çizime tıklayın|Click a shape to select it|Haz clic en una forma para seleccionarla|انقر على شكل لتحديده|Seçmək üçün şəklə klikləyin|図形をクリックして選択|点击图形进行选择
Seçili parçalar|Selected shapes|Formas seleccionadas|الأشكال المحددة|Seçilmiş hissələr|選択した図形|已选形状
Boyut|Scale|Escala|الحجم|Ölçü|倍率|缩放
Boyut yüzdesi|Scale percentage|Porcentaje de escala|نسبة الحجم|Ölçü faizi|倍率（%）|缩放百分比
Döndür|Rotate|Girar|تدوير|Döndər|回転|旋转
Derece|Degrees|Grados|درجات|Dərəcə|角度|角度
Kontur|Stroke|Trazo|الحد|Kontur|線|描边
Kontur rengi|Stroke color|Color del trazo|لون الحد|Kontur rəngi|線の色|描边颜色
Kontur kalınlığı|Stroke width|Grosor del trazo|عرض الحد|Kontur qalınlığı|線幅|描边宽度
Seçilen parçayı sıfırla|Reset selected shape|Restablecer forma|إعادة ضبط الشكل|Seçilmiş hissəni sıfırla|図形をリセット|重置所选形状
SVG renkleri|SVG colors|Colores SVG|ألوان SVG|SVG rəngləri|SVG の色|SVG 颜色
Orijinal renklere dön|Restore original colors|Restaurar colores originales|استعادة الألوان الأصلية|İlkin rənglərə qayıt|元の色に戻す|恢复原始颜色
Renk düzenle|Edit color|Editar color|تحرير اللون|Rəngi dəyiş|色を編集|编辑颜色
Ekrandan renk al|Pick screen color|Tomar color de pantalla|التقاط لون الشاشة|Ekrandan rəng götür|画面の色を取得|拾取屏幕颜色
Renk kodunu kopyala|Copy color code|Copiar código de color|نسخ رمز اللون|Rəng kodunu kopyala|カラーコードをコピー|复制颜色代码
Opaklık|Opacity|Opacidad|العتمة|Qeyri-şəffaflıq|不透明度|不透明度
Hazır paletler|Color palettes|Paletas|لوحات الألوان|Rəng palitraları|カラーパレット|预设色板
Paletleri karıştır|Shuffle palettes|Mezclar paletas|خلط اللوحات|Palitraları qarışdır|パレットをシャッフル|随机切换色板
En öne|To front|Al frente|إلى المقدمة|Ən önə|最前面へ|置于顶层
En arkaya|To back|Al fondo|إلى الخلف|Ən arxaya|最背面へ|置于底层
Öne al|Forward|Adelantar|تقديم|Önə çək|前面へ|上移一层
Arkaya al|Backward|Atrás|تأخير|Arxaya çək|背面へ|下移一层
En öne al (Home)|Bring to front (Home)|Traer al frente (Home)|إلى المقدمة (Home)|Ən önə çək (Home)|最前面へ (Home)|置于顶层 (Home)
En arkaya al (End)|Send to back (End)|Enviar al fondo (End)|إلى الخلف (End)|Ən arxaya çək (End)|最背面へ (End)|置于底层 (End)
Bir sıra öne al (Page Up)|Bring forward (Page Up)|Adelantar una capa (Page Up)|تقديم طبقة (Page Up)|Bir lay önə (Page Up)|一つ前面へ (Page Up)|上移一层 (Page Up)
Bir sıra arkaya al (Page Down)|Send backward (Page Down)|Retroceder una capa (Page Down)|تأخير طبقة (Page Down)|Bir lay arxaya (Page Down)|一つ背面へ (Page Down)|下移一层 (Page Down)
Alınan renkler|Sampled colors|Colores capturados|الألوان الملتقطة|Seçilmiş rənglər|取得した色|已拾取颜色
Ekrandan renk almak için damlalığı kullanın|Use the eyedropper to pick a screen color|Usa el cuentagotas para tomar un color|استخدم القطارة لالتقاط لون من الشاشة|Ekrandan rəng seçmək üçün pipetdən istifadə edin|スポイトで画面の色を取得できます|使用吸管拾取屏幕颜色
Kapat|Close|Cerrar|إغلاق|Bağla|閉じる|关闭
SVG bekleniyor|Waiting for SVG|Esperando SVG|بانتظار SVG|SVG gözlənilir|SVG を待機中|等待 SVG
Boyutlandır · Shift ile oranı koru|Resize · Shift to keep proportions|Redimensionar · Shift para mantener proporciones|تغيير الحجم · Shift للحفاظ على النسب|Ölçünü dəyiş · Nisbət üçün Shift|サイズ変更 · Shift で比率を維持|调整大小 · Shift 保持比例
Sol kenarı taşı|Move left edge|Mover borde izquierdo|تحريك الحافة اليسرى|Sol kənarı çək|左端を移動|移动左边缘
Sağ kenarı taşı|Move right edge|Mover borde derecho|تحريك الحافة اليمنى|Sağ kənarı çək|右端を移動|移动右边缘
Üst kenarı taşı|Move top edge|Mover borde superior|تحريك الحافة العليا|Üst kənarı çək|上端を移動|移动上边缘
Alt kenarı taşı|Move bottom edge|Mover borde inferior|تحريك الحافة السفلى|Alt kənarı çək|下端を移動|移动下边缘
Döndür · Shift ile 15°|Rotate · Shift for 15° steps|Girar · Shift para pasos de 15°|تدوير · Shift بخطوات 15°|Döndər · Shift ilə 15°|回転 · Shift で15°刻み|旋转 · Shift 每次 15°
Taşı|Move|Mover|نقل|Daşı|移動|移动
Seç (V)|Select (V)|Seleccionar (V)|تحديد (V)|Seç (V)|選択 (V)|选择 (V)
Çoklu seçim (M) · Tıklayın veya alan çizin|Multi-select (M) · Click or draw a box|Selección múltiple (M) · Haz clic o dibuja un cuadro|تحديد متعدد (M) · انقر أو ارسم مستطيلاً|Çoxlu seçim (M) · Klikləyin və ya çərçivə çəkin|複数選択 (M) · クリックまたは範囲指定|多选 (M) · 点击或框选
Kaydır (H)|Pan (H)|Desplazar (H)|تحريك اللوحة (H)|Sürüşdür (H)|手のひら (H)|平移 (H)
Renk seç (I) · Ekrandan al (Alt+X)|Eyedropper (I) · Screen (Alt+X)|Cuentagotas (I) · Pantalla (Alt+X)|القطارة (I) · الشاشة (Alt+X)|Rəng seç (I) · Ekran (Alt+X)|スポイト (I) · 画面 (Alt+X)|吸管 (I) · 屏幕 (Alt+X)
Şeffaf zemini göster|Show transparency grid|Mostrar cuadrícula de transparencia|إظهار شبكة الشفافية|Şəffaf fonu göstər|透明グリッドを表示|显示透明网格
Manyetik kılavuzlar|Magnetic guides|Guías magnéticas|أدلة المحاذاة|Maqnit bələdçiləri|スマートガイド|磁性参考线
Geri al|Undo|Deshacer|تراجع|Geri al|元に戻す|撤销
Yinele|Redo|Rehacer|إعادة|Təkrarla|やり直す|重做
Uzaklaştır|Zoom out|Alejar|تصغير|Uzaqlaşdır|縮小|缩小
Sıfırla|Reset|Restablecer|إعادة ضبط|Sıfırla|リセット|重置
Yakınlaştır|Zoom in|Acercar|تكبير|Yaxınlaşdır|拡大|放大
Ekrana sığdır|Fit to screen|Ajustar a pantalla|ملاءمة الشاشة|Ekrana sığdır|画面に合わせる|适合屏幕
Alt+X ile ekrandan renk al|Sample screen color with Alt+X|Tomar color con Alt+X|التقاط اللون باستخدام Alt+X|Alt+X ilə ekrandan rəng al|Alt+X で画面の色を取得|Alt+X 拾取屏幕颜色
Seçimi çoğalt (Ctrl+D)|Duplicate selection (Ctrl+D)|Duplicar selección (Ctrl+D)|تكرار التحديد (Ctrl+D)|Seçimi çoxalt (Ctrl+D)|選択を複製 (Ctrl+D)|复制所选对象 (Ctrl+D)
Yol|Path|Trazado|مسار|Yol|パス|路径
Alt yol|Subpath|Subtrazado|مسار فرعي|Alt yol|サブパス|子路径
Daire|Circle|Círculo|دائرة|Dairə|円|圆形
Elips|Ellipse|Elipse|قطع ناقص|Ellips|楕円|椭圆
Dikdörtgen|Rectangle|Rectángulo|مستطيل|Düzbucaqlı|長方形|矩形
Çokgen|Polygon|Polígono|مضلع|Çoxbucaqlı|多角形|多边形
Kırık çizgi|Polyline|Polilínea|خط متصل|Sınıq xətt|折れ線|折线
Çizgi|Line|Línea|خط|Xətt|直線|直线
Metin|Text|Texto|نص|Mətn|テキスト|文本
Örnek|Instance|Instancia|نسخة|Nümunə|インスタンス|实例
{n} seçili|{n} selected|Selección ({n})|المحدد ({n})|{n} seçilib|{n} 個選択|已选 {n} 项
Seçimden çıkar|Deselect|Quitar de la selección|إلغاء التحديد|Seçimdən çıxar|選択解除|取消选择
× ile seçimden çıkarın · Shift ile oranı koruyun|× to deselect · Shift to keep proportions|× para quitar · Shift para mantener proporciones|× لإلغاء التحديد · Shift لحفظ النسب|× ilə seçimdən çıxarın · Shift ilə nisbəti qoruyun|× で選択解除 · Shift で比率を維持|× 取消选择 · Shift 保持比例
Çoklu seçim için M veya Ctrl + tıklama|Multi-select with M or Ctrl + click|Selección múltiple con M o Ctrl + clic|للتحديد المتعدد استخدم M أو Ctrl مع النقر|Çoxlu seçim üçün M və ya Ctrl + klik|複数選択は M または Ctrl + クリック|按 M 或 Ctrl + 单击进行多选
{n} parça seçildi|Selected shapes: {n}|Formas seleccionadas: {n}|الأشكال المحددة: {n}|{n} hissə seçildi|{n} 個の図形を選択|已选择 {n} 个形状
{n} seçildi|Selected: {n}|Selección: {n}|تم تحديد {n}|{n} seçildi|{n} を選択|已选择 {n}
{n} parça silindi · Ctrl+Z ile geri alın|Deleted: {n} · Ctrl+Z to undo|Eliminados: {n} · Ctrl+Z para deshacer|المحذوف: {n} · Ctrl+Z للتراجع|{n} hissə silindi · Ctrl+Z ilə geri alın|{n} 個削除 · Ctrl+Z で元に戻す|已删除 {n} 项 · Ctrl+Z 撤销
{n} parça yapıştırıldı|Pasted: {n}|Pegados: {n}|تم اللصق: {n}|{n} hissə yapışdırıldı|{n} 個貼り付けました|已粘贴 {n} 项
{n} parça kopyalandı|Copied: {n}|Copiados: {n}|تم النسخ: {n}|{n} hissə kopyalandı|{n} 個コピーしました|已复制 {n} 项
SVG yüklendi|SVG loaded|SVG cargado|تم تحميل SVG|SVG yükləndi|SVG を読み込みました|SVG 已加载
Katman sırası değiştirildi|Layer order changed|Orden de capas actualizado|تم تغيير ترتيب الطبقات|Lay sırası dəyişdi|レイヤー順を変更しました|图层顺序已更改
Gösterilecek katman yok|No layers to show|No hay capas|لا توجد طبقات|Göstəriləcək lay yoxdur|レイヤーなし|暂无图层
Alt yollar, ait oldukları yol ile birlikte taşınır.|Subpaths move with their parent path.|Los subtrazados se mueven con su trazado.|تتحرك المسارات الفرعية مع المسار الأصلي.|Alt yollar əsas yol ilə birlikdə daşınır.|サブパスは親パスと一緒に移動します。|子路径随主路径一起移动。
En üstteki katman en öndedir. Sıralamak için sürükleyin.|The top layer is in front. Drag to reorder.|La capa superior está al frente. Arrastra para reordenar.|الطبقة العليا في المقدمة. اسحب لتغيير الترتيب.|Üstdəki lay öndədir. Sıralamaq üçün sürükləyin.|上のレイヤーが前面です。ドラッグで並べ替えます。|顶部图层位于最前方。拖动即可排序。
Değişiklik uygulandı|Change applied|Cambio aplicado|تم تطبيق التغيير|Dəyişiklik tətbiq edildi|変更を適用しました|更改已应用
Çizim güncellendi|Drawing updated|Dibujo actualizado|تم تحديث الرسم|Çertyoj yeniləndi|図を更新しました|绘图已更新
Orijinal renkler geri yüklendi|Original colors restored|Colores originales restaurados|تمت استعادة الألوان الأصلية|İlkin rənglər bərpa edildi|元の色に戻しました|已恢复原始颜色
Renk kodu kopyalandı|Color code copied|Código de color copiado|تم نسخ رمز اللون|Rəng kodu kopyalandı|カラーコードをコピーしました|已复制颜色代码
Kopyala|Copy|Copiar|نسخ|Kopyala|コピー|复制
Uygula|Apply|Aplicar|تطبيق|Tətbiq et|適用|应用
{n} kopyalandı|Copied {n}|Se copió {n}|تم نسخ {n}|{n} kopyalandı|{n} をコピーしました|已复制 {n}
{n} alındı|Sampled {n}|Color capturado: {n}|تم التقاط {n}|{n} götürüldü|{n} を取得しました|已拾取 {n}
{n} alındı, geçmiş kaydedilemedi|Sampled {n}, history could not be saved|Color {n} capturado, no se guardó el historial|تم التقاط {n} وتعذر حفظ السجل|{n} götürüldü, tarixçə saxlanmadı|{n} を取得、履歴を保存できません|已拾取 {n}，无法保存历史记录
Ekran rengi okunamadı|Could not read screen color|No se pudo leer el color|تعذرت قراءة لون الشاشة|Ekran rəngi oxunmadı|画面の色を取得できません|无法读取屏幕颜色
Alt+X (paylaşımlı)|Alt+X (shared)|Alt+X (compartido)|Alt+X (مشترك)|Alt+X (ortaq)|Alt+X (共有)|Alt+X（共享）
veya|or|o|أو|və ya|または|或
İmlecin altındaki rengi al|Pick the color under the cursor|Tomar el color bajo el cursor|التقط اللون تحت المؤشر|Kursorun altındakı rəngi götür|カーソル下の色を取得|拾取光标下的颜色
Alt+X kullanılamıyor|Alt+X unavailable|Alt+X no disponible|Alt+X غير متاح|Alt+X əlçatan deyil|Alt+X は利用できません|Alt+X 不可用
Parçalara tıklayın veya çevrelerine bir kutu çizin|Click shapes or draw a box around them|Haz clic o dibuja un cuadro alrededor de las formas|انقر على الأشكال أو ارسم مستطيلاً حولها|Hissələri klikləyin və ya çərçivəyə alın|図形をクリックするか枠で囲みます|点击形状或绘制选框
Tuvali sürükleyin|Drag the canvas|Arrastra el lienzo|اسحب اللوحة|Kətanı sürükləyin|キャンバスをドラッグ|拖动画布
Ekrandan al · Alt+X|Pick from screen · Alt+X|Tomar de pantalla · Alt+X|التقاط من الشاشة · Alt+X|Ekrandan götür · Alt+X|画面から取得 · Alt+X|屏幕取色 · Alt+X
Çizimden bir renk seçin|Pick a color from the drawing|Elige un color del dibujo|اختر لونًا من الرسم|Şəkildən rəng seçin|図から色を選択|从绘图中选择颜色
Çizimde bir parça seçin|Select a shape in the drawing|Selecciona una forma|اختر شكلاً من الرسم|Şəkildən hissə seçin|図形を選択してください|选择绘图中的形状
Manyetik kılavuzları göster (G)|Show magnetic guides (G)|Mostrar guías magnéticas (G)|إظهار أدلة المحاذاة (G)|Maqnit bələdçilərini göstər (G)|スマートガイドを表示 (G)|显示磁性参考线 (G)
Manyetik kılavuzları gizle (G)|Hide magnetic guides (G)|Ocultar guías magnéticas (G)|إخفاء أدلة المحاذاة (G)|Maqnit bələdçilərini gizlət (G)|スマートガイドを隠す (G)|隐藏磁性参考线 (G)
Manyetik hizalama açık · Alt ile serbest taşıyın|Snapping on · Hold Alt to move freely|Ajuste activo · Alt para mover libremente|المحاذاة مفعّلة · Alt للحركة الحرة|Hizalama aktivdir · Alt ilə sərbəst daşıyın|吸着オン · Alt で自由に移動|吸附已开启 · 按 Alt 自由移动
Manyetik hizalama kapalı|Snapping off|Ajuste desactivado|المحاذاة متوقفة|Hizalama söndürülüb|吸着オフ|吸附已关闭
Kutunun içine bir parçanın tamamını alın|Enclose an entire shape|Incluye una forma completa|أحط شكلاً كاملاً|Hissəni bütöv çərçivəyə alın|図形全体を囲んでください|请框住整个形状
Orantılı boyutlandırma|Proportional resize|Escala proporcional|تحجيم متناسب|Mütənasib ölçü|比率を維持|等比缩放
Parça taşındı|Shape moved|Forma movida|تم نقل الشكل|Hissə daşındı|図形を移動しました|形状已移动
Döndürme|Rotation|Rotación|تدوير|Döndürmə|回転|旋转
Gün batımı|Sunset|Atardecer|الغروب|Gün batımı|夕暮れ|日落
Okyanus|Ocean|Océano|المحيط|Okean|海|海洋
Orman|Forest|Bosque|الغابة|Meşə|森|森林
Lavanta|Lavender|Lavanda|الخزامى|Lavanda|ラベンダー|薰衣草
Kum tepesi|Dune|Duna|كثيب|Qum təpəsi|砂丘|沙丘
{n} paleti uygulandı|Palette applied: {n}|Paleta aplicada: {n}|تم تطبيق لوحة {n}|{n} palitrası tətbiq edildi|{n} を適用しました|已应用色板 {n}
SVG okunuyor…|Reading SVG…|Leyendo SVG…|جارٍ قراءة SVG…|SVG oxunur…|SVG を読み込み中…|正在读取 SVG…
Dosya açılamadı|Could not open file|No se pudo abrir el archivo|تعذر فتح الملف|Fayl açılmadı|ファイルを開けません|无法打开文件
SVG kaydedildi|SVG saved|SVG guardado|تم حفظ SVG|SVG saxlanıldı|SVG を保存しました|SVG 已保存
Kayıt iptal edildi|Save canceled|Guardado cancelado|تم إلغاء الحفظ|Saxlama ləğv edildi|保存をキャンセルしました|已取消保存
Kaydedilemedi|Could not save|No se pudo guardar|تعذر الحفظ|Saxlanmadı|保存できません|无法保存
SVG dışa aktarıldı|SVG exported|SVG exportado|تم تصدير SVG|SVG ixrac edildi|SVG を書き出しました|SVG 已导出
Yeni çizim|New drawing|Nuevo dibujo|رسم جديد|Yeni şəkil|新規図面|新绘图
SVG boyutu 2 MB sınırını aşıyor|SVG exceeds 2 MB|El SVG supera los 2 MB|حجم SVG يتجاوز 2 ميغابايت|SVG ölçüsü 2 MB-dan çoxdur|SVG が 2 MB を超えています|SVG 大小超过 2 MB
DTD içeren SVG desteklenmiyor|SVG with DTD is not supported|No se admite SVG con DTD|ملفات SVG ذات DTD غير مدعومة|DTD olan SVG dəstəklənmir|DTD を含む SVG は非対応です|不支持包含 DTD 的 SVG
Bu çizim 3000 öğe sınırını aşıyor|Drawing exceeds 3000 elements|El dibujo supera los 3000 elementos|الرسم يتجاوز 3000 عنصر|Şəkildə 3000-dən çox element var|要素が 3000 個を超えています|绘图超过 3000 个元素
Bu çizimde çok fazla renk var|Too many colors|Demasiados colores|ألوان كثيرة جدًا|Rəng sayı çoxdur|色が多すぎます|颜色过多
Dosya okuyucu başlatılamadı.|Could not start file reader.|No se pudo iniciar la lectura.|تعذر تشغيل قارئ الملف.|Fayl oxuyucusu başlamadı.|ファイルを読み込めません。|文件读取器启动失败。
Geçerli bir SVG dosyası seçin.|Select a valid SVG file.|Selecciona un archivo SVG válido.|اختر ملف SVG صالحًا.|Düzgün SVG faylı seçin.|有効な SVG を選択してください。|请选择有效的 SVG 文件。
Çok fazla CSS kuralı var.|Too many CSS rules.|Demasiadas reglas CSS.|قواعد CSS كثيرة جدًا.|CSS qaydaları çoxdur.|CSS ルールが多すぎます。|CSS 规则过多。
Desteklenmeyen SVG öğesi|Unsupported SVG element|Elemento SVG no compatible|عنصر SVG غير مدعوم|Dəstəklənməyən SVG elementi|未対応の SVG 要素|不支持的 SVG 元素
Harici bağlantılar desteklenmiyor.|External links are not supported.|No se admiten enlaces externos.|الروابط الخارجية غير مدعومة.|Xarici keçidlər dəstəklənmir.|外部リンクは非対応です。|不支持外部链接。
Geçersiz veya harici renk bağlantısı.|Invalid or external color reference.|Referencia de color externa o no válida.|مرجع لون غير صالح أو خارجي.|Yanlış və ya xarici rəng istinadı.|無効または外部の色参照です。|颜色引用无效或来自外部。
Pano SVG içeriği desteklenmiyor.|Unsupported clipboard SVG.|SVG del portapapeles no compatible.|محتوى الحافظة غير مدعوم.|Buferdəki SVG dəstəklənmir.|クリップボードの SVG は非対応です。|不支持剪贴板中的 SVG。
Panoda çizim yok.|No drawing on the clipboard.|No hay dibujo en el portapapeles.|لا يوجد رسم في الحافظة.|Buferdə şəkil yoxdur.|クリップボードに図がありません。|剪贴板中没有绘图。
SVG uzantısı gerekli|SVG extension required|Se requiere la extensión SVG|امتداد SVG مطلوب|SVG uzantısı tələb olunur|SVG 拡張子が必要です|需要 SVG 扩展名`.split('\n').map(line=>{
 const row=line.split('|')
 return [row[0],row]
}))
let language='tr'
function tr(key,value){
 const text=translations.get(key)?.[languages.indexOf(language)]??key
 return value===undefined?text:text.replace('{n}',()=>value)
}
