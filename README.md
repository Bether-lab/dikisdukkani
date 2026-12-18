# Dikiş Dükkanı – Vitrin Sitesi

## Dosyalar
- `index.html` → sayfanın iskeleti (menü, bölümler, metinler)
- `css/style.css` → renkler ve görünüm (renkler en üstteki `:root` kısmında)
- `js/products.js` → **ürün listesi** (fiyat ve ürün eklemek için sadece burası)
- `js/main.js` → kartları basan, filtreleri ve WhatsApp linklerini yöneten kod
- `images/products/` → ürün fotoğrafları
- `images/dukkan.jpg` → Atölye bölümündeki dükkan fotoğrafı (daha net bir fotoğrafla aynı isimle değiştirilebilir)
- `images/logo.png` → orijinal logo (nakış tasarımından, arka planı şeffaf)
- `images/logo/` → açılış animasyonu için logonun parçaları (satır1, satır2, dal, cicek1-3)
- `fonts/` → sitenin yazı tipleri (Gloock başlıklar, Figtree metinler)

## Bilgisayarda deneme
Klasördeki `index.html` dosyasına çift tıkla, tarayıcıda açılır.

## Fiyat girmek
`js/products.js` içinde ürünü bul, `price: null` kısmını `price: 150` yap. Kaydet, sayfayı yenile.

## Yeni ürün eklemek
1. Fotoğrafı `images/products/` içine koy. İsimde Türkçe karakter ve boşluk olmasın (ör. `mavi-runner-1.jpg`).
2. `js/products.js` içinde bir ürünü kopyala, altına yapıştır, bilgilerini değiştir.

## GitHub Pages'e yükleme
1. github.com'da hesap aç, sağ üstten **New repository**. İsim: `dikis-dukkani`, **Public** seç, oluştur.
2. Açılan sayfada **uploading an existing file** linkine tıkla.
3. Bu klasörün **içindekileri** (index.html, css, js, images, README.md) sürükle bırak, **Commit changes**.
4. Repo'da **Settings → Pages** → Source: **Deploy from a branch**, Branch: **main**, klasör **/(root)** → **Save**.
5. 1-2 dakika sonra site şu adreste açılır: `https://KULLANICI-ADIN.github.io/dikis-dukkani/`
6. Bu linki halanın Instagram biyografisine ekle.
