// =====================================================================
// SİTENİN ÇALIŞAN KISMI
// products.js'deki PRODUCTS listesini okuyup sayfayı doldurur ve
// animasyonları yönetir.
// =====================================================================

// Siparişlerin gideceği WhatsApp numarası (başında + ve boşluk olmadan)
const WHATSAPP_NUMBER = "905438207075";
const IMAGE_FOLDER = "images/products/";
const ALL = "Hepsi";

// Kullanıcı telefon/bilgisayar ayarlarında "hareketi azalt" demişse
// animasyonları kısarız (baş dönmesi yaşayanlar için)
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Açılış (kalemle yazı) süreleri, saniye
const WRITE_SECONDS = 3.4;   // tüm yazının yazılma süresi
const PEN_LIFT = 0.05;       // kalemin bir çizgiden diğerine geçerken havada kaldığı süre
const AFTER_WRITE = 2.3;     // yazıdan sonra: dal + çiçekler + kısa bekleme


let selectedCategory = ALL;
let selectedCollection = ALL;

// ---------------------------------------------------------------------
// YARDIMCI FONKSİYONLAR
// ---------------------------------------------------------------------
function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function formatPrice(price) {
  if (price === null || price === undefined) return "Fiyat için yazın";
  return `${price.toLocaleString("tr-TR")} ₺`;
}

function uniqueValues(key) {
  return [...new Set(PRODUCTS.map((product) => product[key]))];
}

// Tüm ürünlerin tüm fotoğrafları (tekrarsız) – kayan duvarlar için
function allPhotos() {
  return [...new Set(PRODUCTS.flatMap((product) => product.images))];
}

// ---------------------------------------------------------------------
// GİRİŞ: KAYAN FOTO DUVARI
// Fotoğrafları 3 sütuna dağıtır. Her sütundaki fotoğraflar iki kez
// basılır; CSS animasyonu sütunu yarısı kadar kaydırınca başa döner
// ve bu sayede kesintisiz, sonsuz bir akış görünür.
// ---------------------------------------------------------------------
function renderPhotoWall() {
  const wall = document.getElementById("photo-wall");
  const photos = allPhotos();
  const columnCount = 3;

  for (let c = 0; c < columnCount; c++) {
    const columnPhotos = photos.filter((_, i) => i % columnCount === c);
    const images = columnPhotos
      .map((file) => `<img src="${IMAGE_FOLDER}${file}" alt="">`)
      .join("");

    const column = document.createElement("div");
    column.className = `wall-col wall-col-${c + 1}`;
    column.innerHTML = `<div class="wall-track">${images}${images}</div>`;
    wall.appendChild(column);
  }
}

// ---------------------------------------------------------------------
// KAYAN YAZI BANDI
// ---------------------------------------------------------------------
function renderTicker() {
  const phrases = [
    "El nakışı", "Tek tek dikildi", "Türkiye'ye kargo",
    "Özel sipariş", "Ahmetli'den sofranıza", "Sezonluk koleksiyonlar",
  ];
  const html = phrases.map((p) => `<span>${p}</span><i>✦</i>`).join("");
  // İki kez basıyoruz ki bant boşluksuz dönsün
  document.getElementById("ticker-track").innerHTML = html + html;
}

// ---------------------------------------------------------------------
// KOLEKSİYON KARTLARI
// Kapak fotoğrafı: koleksiyondaki ilk ürünün ilk fotoğrafı
// ---------------------------------------------------------------------
function renderCollectionCards() {
  const row = document.getElementById("collection-row");

  const items = uniqueValues("collection").map((name) => {
    const productsInCollection = PRODUCTS.filter((p) => p.collection === name);
    return { name, cover: productsInCollection[0].images[0], count: productsInCollection.length };
  });

  items.forEach((item, index) => {
    const card = document.createElement("button");
    card.className = "collection-card reveal";
    card.style.setProperty("--delay", `${index * 70}ms`);
    card.innerHTML = `
      <img src="${IMAGE_FOLDER}${item.cover}" alt="" loading="lazy">
      <span class="collection-info">
        <span class="collection-name">${item.name}</span>
        <span class="collection-count">${item.count} ürün</span>
      </span>
    `;

    card.addEventListener("click", () => {
      selectedCollection = item.name;
      renderProducts();
      document.getElementById("urunler").scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth" });
    });

    row.appendChild(card);
  });
}

// ---------------------------------------------------------------------
// ÜRÜN TİPİ SEKMELERİ
// ---------------------------------------------------------------------
function renderCategoryTabs() {
  const container = document.getElementById("category-filters");

  [ALL, ...uniqueValues("category")].forEach((value) => {
    const tab = document.createElement("button");
    tab.className = "category-tab";
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-selected", value === selectedCategory);
    tab.textContent = value;

    tab.addEventListener("click", () => {
      selectedCategory = value;
      container.querySelectorAll(".category-tab").forEach((t) => t.setAttribute("aria-selected", "false"));
      tab.setAttribute("aria-selected", "true");
      renderProducts();
    });

    container.appendChild(tab);
  });
}

// ---------------------------------------------------------------------
// ÜRÜN KARTLARI
// ---------------------------------------------------------------------
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const emptyMessage = document.getElementById("empty-message");
  const title = document.getElementById("products-title");

  title.innerHTML = selectedCollection === ALL
    ? "Tüm ürünler"
    : `${selectedCollection} <button class="clear-filter" type="button">Tümünü göster ✕</button>`;
  const clearButton = title.querySelector(".clear-filter");
  if (clearButton) {
    clearButton.addEventListener("click", () => { selectedCollection = ALL; renderProducts(); });
  }

  const filtered = PRODUCTS.filter((product) => {
    const categoryOk = selectedCategory === ALL || product.category === selectedCategory;
    const collectionOk = selectedCollection === ALL || product.collection === selectedCollection;
    return categoryOk && collectionOk;
  });

  grid.innerHTML = "";
  emptyMessage.hidden = filtered.length > 0;

  filtered.forEach((product, index) => {
    const card = document.createElement("article");
    card.className = "product-card reveal";
    // Aynı satırdaki kartlar birbiri ardına gelsin (0, 1, 2. sütun)
    card.style.setProperty("--delay", `${(index % 3) * 110}ms`);

    const secondImage = product.images[1]
      ? `<img class="img-alt" src="${IMAGE_FOLDER}${product.images[1]}" alt="" loading="lazy">`
      : "";
    const photoCount = product.images.length > 1
      ? `<span class="photo-count">${product.images.length} fotoğraf</span>`
      : "";

    card.innerHTML = `
      <button class="card-image" aria-label="${product.name} fotoğraflarını büyüt">
        <img class="img-main" src="${IMAGE_FOLDER}${product.images[0]}" alt="${product.name}" loading="lazy">
        ${secondImage}
        ${photoCount}
        <span class="card-zoom">Büyüt</span>
      </button>
      <div class="card-body">
        <p class="card-collection">${product.collection}</p>
        <h3>${product.name}</h3>
        <div class="card-foot">
          <span class="card-price">${formatPrice(product.price)}</span>
          <a class="card-order" target="_blank" rel="noopener"
             href="${whatsappLink(`Merhaba, sitenizdeki "${product.name}" ürünüyle ilgileniyorum.`)}">
            Sipariş ver
          </a>
        </div>
      </div>
    `;

    card.querySelector(".card-image").addEventListener("click", () => openLightbox(product));
    addTiltEffect(card.querySelector(".card-image"));
    grid.appendChild(card);
  });

  // Yeni basılan kartları da "görünce canlan" listesine ekle
  observeReveals();
}

// ---------------------------------------------------------------------
// 3D EĞİLME EFEKTİ
// Fare fotoğrafın hangi köşesindeyse kart o yöne hafifçe eğilir.
// Sadece fareli cihazlarda çalışır (telefonda dokunmada anlamsız).
// ---------------------------------------------------------------------
const CAN_HOVER = window.matchMedia("(hover: hover)").matches;

function addTiltEffect(element) {
  if (!CAN_HOVER || REDUCED_MOTION) return;
  const MAX_ANGLE = 7; // derece

  element.addEventListener("pointermove", (event) => {
    const rect = element.getBoundingClientRect();
    // Farenin konumunu -0.5 ile 0.5 arasına çevir (orta = 0)
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    element.style.transform =
      `perspective(900px) rotateY(${x * MAX_ANGLE * 2}deg) rotateX(${-y * MAX_ANGLE * 2}deg) scale(1.02)`;
  });
  element.addEventListener("pointerleave", () => {
    element.style.transform = "";
  });
}

// ---------------------------------------------------------------------
// GÖRÜNCE CANLAN (scroll reveal)
// IntersectionObserver: bir eleman ekrana girdiğinde haber verir.
// Biz de o an "is-visible" sınıfı ekleyip CSS animasyonunu başlatırız.
// ---------------------------------------------------------------------
const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target); // bir kez canlanması yeter
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
  : null;

function observeReveals() {
  document.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
    if (revealObserver && !REDUCED_MOTION) revealObserver.observe(element);
    else element.classList.add("is-visible"); // eski tarayıcıda direkt göster
  });
}

// ---------------------------------------------------------------------
// ÖZEL SİPARİŞ ARKA PLANI: iki sıra fotoğraf, ters yönlere akar
// ---------------------------------------------------------------------
function renderCustomBackground() {
  const photos = allPhotos();
  const half = Math.ceil(photos.length / 2);
  const rows = [photos.slice(0, half), photos.slice(half)];

  document.getElementById("custom-bg").innerHTML = rows.map((row, i) => {
    const images = row.map((file) => `<img src="${IMAGE_FOLDER}${file}" alt="" loading="lazy">`).join("");
    return `<div class="bg-row bg-row-${i + 1}"><div class="bg-track">${images}${images}</div></div>`;
  }).join("");
}

// ---------------------------------------------------------------------
// İPLİK ÇUBUĞU + MENÜ GÖLGESİ
// Sayfanın ne kadarı kaydırıldıysa üstteki altın iplik o kadar uzar.
// ---------------------------------------------------------------------
const threadBar = document.getElementById("thread-progress");
const header = document.getElementById("site-header");

function onScroll() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  threadBar.style.transform = `scaleX(${progress})`;
  header.classList.toggle("is-scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScroll, { passive: true });

// ---------------------------------------------------------------------
// FOTO GALERİSİ (LIGHTBOX)
// ---------------------------------------------------------------------
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lb-image");
const lightboxCaption = document.getElementById("lb-caption");
let lightboxProduct = null;
let lightboxIndex = 0;

function openLightbox(product) {
  lightboxProduct = product;
  lightboxIndex = 0;
  showLightboxImage();
  lightbox.hidden = false;
  document.body.style.overflow = "hidden";
  lightbox.querySelector(".lb-close").focus();
}

function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = "";
}

function showLightboxImage() {
  const images = lightboxProduct.images;
  lightboxImage.src = IMAGE_FOLDER + images[lightboxIndex];
  lightboxImage.alt = lightboxProduct.name;
  lightboxCaption.textContent = images.length > 1
    ? `${lightboxProduct.name} (${lightboxIndex + 1}/${images.length})`
    : lightboxProduct.name;
  // Fotoğraf her değiştiğinde küçük bir giriş animasyonu oynat
  lightboxImage.classList.remove("pop");
  void lightboxImage.offsetWidth; // tarayıcıyı animasyonu yeniden başlatmaya zorlar
  lightboxImage.classList.add("pop");

  const multiple = images.length > 1;
  lightbox.querySelector(".lb-prev").hidden = !multiple;
  lightbox.querySelector(".lb-next").hidden = !multiple;
}

function stepLightbox(direction) {
  const total = lightboxProduct.images.length;
  lightboxIndex = (lightboxIndex + direction + total) % total;
  showLightboxImage();
}

lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
lightbox.querySelector(".lb-prev").addEventListener("click", () => stepLightbox(-1));
lightbox.querySelector(".lb-next").addEventListener("click", () => stepLightbox(1));
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") stepLightbox(-1);
  if (event.key === "ArrowRight") stepLightbox(1);
});

// Telefonda parmakla sağa/sola kaydırma
let touchStartX = 0;
lightbox.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
lightbox.addEventListener("touchend", (e) => {
  const distance = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 50 && lightboxProduct.images.length > 1) {
    stepLightbox(distance < 0 ? 1 : -1);
  }
});

// ---------------------------------------------------------------------
// MOBİL MENÜ
// ---------------------------------------------------------------------
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.classList.toggle("is-open", isOpen);
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------------------------------------------------------------------
// SABİT WHATSAPP LİNKLERİ
// ---------------------------------------------------------------------
function setupWhatsappLinks() {
  const links = [
    [".js-whatsapp-general", "Merhaba, sitenizden yazıyorum. Ürünleriniz hakkında bilgi almak istiyorum."],
    [".js-whatsapp-custom", "Merhaba, özel sipariş vermek istiyorum."],
  ];
  links.forEach(([selector, message]) => {
    document.querySelectorAll(selector).forEach((link) => {
      link.href = whatsappLink(message);
      link.target = "_blank";
      link.rel = "noopener";
    });
  });
}

// ---------------------------------------------------------------------
// SAYFA AÇILINCA HER ŞEYİ BAŞLAT
// ---------------------------------------------------------------------
renderPhotoWall();
renderTicker();
renderCollectionCards();
renderCategoryTabs();
renderProducts();
renderCustomBackground();
setupWhatsappLinks();
observeReveals();
onScroll();
document.getElementById("year").textContent = new Date().getFullYear();
playIntro();

// ---------------------------------------------------------------------
// AÇILIŞ EKRANI: kalemle yazı
// Her .pen-path, harflerin tam ortasından geçen bir kalem yoludur.
// Yollar sırayla "çizilir" (stroke-dashoffset küçülür); bu yollar bir maske
// olduğu için kalemin geçtiği yerde orijinal logo görünür. Kalemin ucunda
// kırmızı bir nokta gezer. Yazı bitince dal büyür, çiçekler açar, perde kalkar.
// ---------------------------------------------------------------------

function playIntro() {
  const intro = document.getElementById("intro");
  const nib = intro.querySelector(".pen-nib");
  const penPaths = [...intro.querySelectorAll(".pen-path")];
  let finished = false;

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem("introSeen") === "1"; } catch (e) { /* gizli sekme vb. */ }

  if (alreadySeen || REDUCED_MOTION) {
    intro.hidden = true;
    requestAnimationFrame(() => document.body.classList.add("is-loaded"));
    return;
  }

  // Her yolun uzunluğunu ölç ve başta tamamen gizle
  const lengths = penPaths.map((path) => path.getTotalLength());
  const totalLength = lengths.reduce((sum, len) => sum + len, 0);
  const speed = totalLength / (WRITE_SECONDS - PEN_LIFT * penPaths.length); // birim/saniye
  penPaths.forEach((path, i) => {
    path.style.strokeDasharray = lengths[i];
    path.style.strokeDashoffset = lengths[i];
  });

  // Zaman çizelgesi: her yol ne zaman başlayıp bitiyor
  let clock = 0.3;
  const timeline = penPaths.map((path, i) => {
    const start = clock;
    const end = start + lengths[i] / speed;
    clock = end + PEN_LIFT;
    return { path, length: lengths[i], start, end };
  });
  const writeEnd = clock;
  intro.style.setProperty("--flower-start", `${writeEnd}s`);

  document.body.style.overflow = "hidden";
  document.body.classList.add("intro-active");
  intro.classList.add("is-writing");
  const startTime = performance.now();

  // Her karede: aktif yolu ilerlet, kalem ucunu oraya taşı
  function frame(now) {
    if (finished) return;
    const t = (now - startTime) / 1000;
    let nibPoint = null;
    timeline.forEach((seg) => {
      const progress = Math.min(Math.max((t - seg.start) / (seg.end - seg.start), 0), 1);
      seg.path.style.strokeDashoffset = seg.length * (1 - progress);
      if (progress > 0 && progress < 1) nibPoint = seg.path.getPointAtLength(seg.length * progress);
    });
    if (nibPoint) {
      nib.setAttribute("cx", nibPoint.x);
      nib.setAttribute("cy", nibPoint.y);
    }
    nib.classList.toggle("is-on", t > 0.25 && t < writeEnd);
    if (t < writeEnd + 0.1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function finish() {
    if (finished) return;
    finished = true;
    // Atlanırsa yazıyı ve çiçekleri tamamla ki uçan logo eksik olmasın
    timeline.forEach((seg) => { seg.path.style.strokeDashoffset = 0; });
    nib.classList.remove("is-on");
    intro.classList.add("is-done");

    // Logoyu menüdeki logonun tam yerine ve boyutuna uçur:
    // iki logonun ekrandaki konumunu ölç, aradaki farkı kaydırma + küçültme olarak uygula
    const flyingLogo = intro.querySelector(".intro-logo");
    const headerLogo = document.querySelector(".brand-header img");
    const from = flyingLogo.getBoundingClientRect();
    const to = headerLogo.getBoundingClientRect();
    const scale = to.width / from.width;
    intro.classList.add("is-leaving");
    flyingLogo.style.transform =
      `translate(${to.left - from.left}px, ${to.top - from.top}px) scale(${scale})`;

    setTimeout(() => document.body.classList.add("is-loaded"), 350);  // giriş başlığı gelmeye başlar
    setTimeout(() => {
      // Uçan logo yerine kondu: menüdeki asıl logoyu göster, açılış ekranını kaldır
      document.body.classList.remove("intro-active");
      intro.hidden = true;
      document.body.style.overflow = "";
      try { sessionStorage.setItem("introSeen", "1"); } catch (e) { /* sorun değil */ }
    }, 1050);
  }

  setTimeout(finish, (writeEnd + AFTER_WRITE) * 1000);
  intro.addEventListener("click", finish);
}
