// =====================================================================
// ÜRÜN LİSTESİ
// Yeni ürün eklemek için: fotoğrafı images/products/ klasörüne koy,
// sonra aşağıya bir obje daha ekle. Başka hiçbir dosyaya dokunma.
//
// price: null  -> sitede "Fiyat için yazın" görünür
// price: 150   -> sitede "150 ₺" görünür
// images: ilk fotoğraf kartta görünür, hepsi büyük galeride gezilir
// =====================================================================

const PRODUCTS = [
  // ---------------- YILBAŞI ----------------
  {
    id: "ekose-fiyonk-altlik",
    name: "Ekoseli Fiyonk Bardak Altlığı",
    description: "Kırmızı ekose kumaş, altın sarısı nakış kenarlı fiyonk şeklinde altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Yılbaşı",
    images: ["ekose-fiyonk-altlik-1.jpg", "ekose-fiyonk-ev-nakisli-altlik.jpg"],
  },
  {
    id: "geyikli-altlik",
    name: "Geyikli Ekose Bardak Altlığı",
    description: "Kırmızı-yeşil ekose üzerine geyik ve kar tanesi desenli, nakış kenarlı altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Yılbaşı",
    images: ["geyikli-altlik-1.jpg", "geyikli-altlik-2.jpg"],
  },
  {
    id: "ev-nakisli-altlik",
    name: "Ev Nakışlı Keten Altlık",
    description: "Keten kumaş üzerine kırmızı ev ve kar tanesi nakışlı, kare altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Yılbaşı",
    images: ["ekose-fiyonk-ev-nakisli-altlik.jpg"],
  },
  {
    id: "geyik-cam-pecete",
    name: "Geyik ve Çam Desenli Fırfırlı Peçete",
    description: "Krem zemin üzerine geyik, çam ağacı ve kar tanesi desenli, fırfır detaylı peçete.",
    price: null,
    category: "Peçete & Tepsi Örtüsü",
    collection: "Yılbaşı",
    images: ["geyik-cam-firfirli-pecete.jpg"],
  },

  // ---------------- SONBAHAR ----------------
  {
    id: "balkabagi-altlik",
    name: "Balkabağı Bardak Altlığı",
    description: "Turuncu kumaş, yeşil yapraklı nakış detaylı balkabağı şeklinde altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Sonbahar",
    images: ["balkabagi-altlik-1.jpg", "balkabagi-yaprak-altlik.jpg"],
  },
  {
    id: "yaprak-altlik",
    name: "Yaprak Bardak Altlığı",
    description: "Çınar yaprağı şeklinde nakışlı altlık. Sarı, yeşil ve turuncu renk seçenekleri.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Sonbahar",
    images: ["balkabagi-yaprak-altlik.jpg", "sonbahar-koleksiyonu.jpg"],
  },
  {
    id: "balkabagi-nakisli-altlik",
    name: "Balkabağı Nakışlı Dalgalı Altlık",
    description: "Keten zemin üzerine balkabağı nakışlı, turuncu dalgalı kenarlı altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Sonbahar",
    images: ["balkabagi-nakisli-altlik.jpg"],
  },
  {
    id: "sonbahar-runner",
    name: "Sonbahar Desenli Fırfırlı Runner",
    description: "Balkabağı, elma ve yaprak desenli, fırfır detaylı masa örtüsü. Takım peçetesi de var.",
    price: null,
    category: "Runner",
    collection: "Sonbahar",
    images: ["sonbahar-desenli-runner.jpg", "sonbahar-koleksiyonu.jpg"],
  },
  {
    id: "potikare-runner",
    name: "Pötikare Fırfırlı Runner",
    description: "Turuncu pötikare kumaş, fırfır uçlu masa örtüsü.",
    price: null,
    category: "Runner",
    collection: "Sonbahar",
    images: ["sonbahar-potikare-set.jpg", "sonbahar-koleksiyonu.jpg"],
  },

  // ---------------- RAMAZAN ----------------
  {
    id: "ramazan-runner",
    name: "Fener ve Hilal Desenli Püsküllü Runner",
    description: "Ramazan'a özel fener, hilal ve yıldız desenli, uçları püsküllü masa örtüsü.",
    price: null,
    category: "Runner",
    collection: "Ramazan",
    images: ["ramazan-runner-2.jpg", "ramazan-runner-1.jpg"],
  },

  // ---------------- SEVGİLİLER GÜNÜ ----------------
  {
    id: "kalp-altlik",
    name: "Kalp Bardak Altlığı",
    description: "Kırmızı kumaş, nakış kenarlı kalp şeklinde altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Sevgililer Günü",
    images: ["kalp-altlik.jpg"],
  },

  // ---------------- BAHAR ----------------
  {
    id: "pembe-fiyonk-set",
    name: "Pembe Fiyonk Altlık Seti",
    description: "Fiyonk şeklinde, fiyonk nakışlı ve puantiyeli fırfırlı altlıklardan oluşan pembe-beyaz set.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Bahar",
    images: ["pembe-fiyonk-set.jpg"],
  },
  {
    id: "cicek-nakisli-altlik",
    name: "Çiçek Nakışlı Altlık",
    description: "Keten zemin üzerine kır çiçeği nakışlı, sarı kenarlı altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Bahar",
    images: ["cicek-nakisli-altlik.jpg"],
  },

  // ---------------- KLASİK ----------------
  {
    id: "toile-runner",
    name: "Toile Desenli Güpürlü Runner",
    description: "Klasik toile desenli, beyaz güpür fırfırlı masa örtüsü. Kırmızı, mavi ve yeşil renk seçenekleri.",
    price: null,
    category: "Runner",
    collection: "Klasik",
    images: [
      "toile-runner-3-renk.jpg",
      "toile-runner-kirmizi.jpg",
      "toile-runner-mavi.jpg",
      "toile-runner-yesil.jpg",
    ],
  },
  {
    id: "beyaz-cicek-altlik",
    name: "Beyaz Çiçek Bardak Altlığı",
    description: "Keten kumaştan, ton sür ton nakışlı çiçek şeklinde altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Klasik",
    images: ["beyaz-cicek-altlik.jpg"],
  },
  {
    id: "kelebekli-altlik",
    name: "Kelebekli Altlık",
    description: "Krem keten, altın sarısı nakış kenarlı ve kelebek detaylı altlık.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Klasik",
    images: ["kelebekli-altlik-1.jpg", "kelebekli-altlik-2.jpg"],
  },
  {
    id: "kuslu-altlik",
    name: "Kuşlu Bardak Altlığı",
    description: "Çizgili dalgalı kenar, kuş nakışlı kare altlık. Yeşil ve mavi renk seçenekleri.",
    price: null,
    category: "Bardak Altlığı",
    collection: "Klasik",
    images: ["kuslu-altlik.jpg"],
  },
  {
    id: "gupurlu-pecete",
    name: "Güpürlü Peçete",
    description: "Pötikare ve puantiyeli kumaş, dantel güpür kenarlı peçete. Kırmızı, mavi ve pembe.",
    price: null,
    category: "Peçete & Tepsi Örtüsü",
    collection: "Klasik",
    images: ["gupurlu-pecete.jpg"],
  },
];
