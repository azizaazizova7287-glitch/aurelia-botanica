import React, { useState, useEffect } from 'react';
import './App.css';

const PRODUCTS = [
  {
    id: 1,
    name: "Aurelia Gold Hyaluronic Serum",
    category: "zardob",
    categoryLabel: "Namlantiruvchi Zardob • 30 ml",
    skinTypes: ["quruq", "aralash", "sezgir"],
    skinLabel: "Quruq, aralash va sezgir teri",
    price: 320000,
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80",
    ingredients: "3 xil molekulyar gialuron kislotasi (2%), 24K kolloid oltin, Pantenol (B5), Betain.",
    purpose: "Terining chuqur va yuza qatlamlarini 24 soat davomida intensiv namlaydi va mayinlashtiradi."
  },
  {
    id: 2,
    name: "Velvet Chamomile Cleanser",
    category: "tozalash",
    categoryLabel: "Tozalash • 150 ml",
    skinTypes: ["quruq", "sezgir", "aralash"],
    skinLabel: "Barcha, ayniqsa sezgir teri",
    price: 210000,
    badge: "",
    img: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=600&q=80",
    ingredients: "Moychechak gidrolati, Suli aminokislotalari, Bisabolol, O‘simlik glitserini.",
    purpose: "Terining tabiiy pH 5.4 muvozanatini buzmasdan kundalik kirlar va makiyajni yumshoq tozalaydi."
  },
  {
    id: 3,
    name: "Barrier Restore Ceramide Cream",
    category: "krem",
    categoryLabel: "Tiklovchi Krem • 50 ml",
    skinTypes: ["quruq", "sezgir"],
    skinLabel: "Quruq va shikastlangan teri",
    price: 360000,
    badge: "Yangi",
    img: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=600&q=80",
    ingredients: "Seramidlar kompleksi (NP, AP, EOP), Zaytun skvalani, Organik shi yog‘i.",
    purpose: "Buzilgan lipid to‘sig‘ini qayta quradi, qizarish va quruqlikni bartaraf etadi."
  },
  {
    id: 4,
    name: "Saffron & Vitamin C Radiance Drops",
    category: "zardob",
    categoryLabel: "Antioksidant • 30 ml",
    skinTypes: ["aralash", "yogli", "quruq"],
    skinLabel: "Xira va pigmentatsiyaga moyil teri",
    price: 390000,
    badge: "Top",
    img: "https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=600&q=80",
    ingredients: "3-O-Etil Askorbin kislotasi (15%), Tog‘ za’faroni ekstrakti, Ferul kislotasi.",
    purpose: "Pigment dog‘larni ochartiradi, erkin radikallarni neytrallaydi va yuzga tabiiy jilo beradi."
  },
  {
    id: 5,
    name: "Damask Rose Balancing Mist",
    category: "tozalash",
    categoryLabel: "Tonik-Mist • 100 ml",
    skinTypes: ["yogli", "aralash", "sezgir"],
    skinLabel: "Barcha teri turlari uchun",
    price: 195000,
    badge: "",
    img: "https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?auto=format&fit=crop&w=600&q=80",
    ingredients: "100% Damashq atirguli distillyati, Niatsinamid (3%), Allantoin.",
    purpose: "Yuvinishdan keyin terini tinchlantiradi, teshiklarni toraytiradi va pH balansini tiklaydi."
  },
  {
    id: 6,
    name: "Silk Peptide Eye Contour",
    category: "maxsus",
    categoryLabel: "Ko‘z atrofi • 15 ml",
    skinTypes: ["quruq", "aralash", "sezgir"],
    skinLabel: "Barcha teri turlari uchun",
    price: 285000,
    badge: "",
    img: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=600&q=80",
    ingredients: "Mis tripeptidi-1, Tabiiy kofein (2%), Ot kashtani ekstrakti.",
    purpose: "Ko‘z ostidagi shish va qora doiralarni kamaytiradi, mayda ajinlarni tekislaydi."
  },
  {
    id: 7,
    name: "Pomegranate & Bakuchiol Night Oil",
    category: "zardob",
    categoryLabel: "Tungi Eliksir • 30 ml",
    skinTypes: ["quruq", "aralash"],
    skinLabel: "Quruq va yetuk teri uchun",
    price: 410000,
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=600&q=80",
    ingredients: "Bakuchiol (1.5%), Sovuq siqilgan anor urug‘i moyi, Q10 koenzimi.",
    purpose: "Retinolning tabiiy muqobili sifatida terini tirnash xususiyatisiz yoshartiradi."
  },
  {
    id: 8,
    name: "Invisible Mineral Shield SPF 50+",
    category: "maxsus",
    categoryLabel: "Quyoshdan Himoya • 50 ml",
    skinTypes: ["yogli", "aralash", "sezgir", "quruq"],
    skinLabel: "Barcha teri turlari uchun",
    price: 275000,
    badge: "Zaruriy",
    img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80",
    ingredients: "Mikronizatsiyalangan rux oksidi, Osiyo sentellasi, Yashil choy polifenollari.",
    purpose: "UVA va UVB nurlaridan ishonchli himoya qiladi, yuzda oq iz qoldirmaydi."
  }
];

const SKIN_GUIDE = {
  quruq: {
    title: "Quruq va suvsizlangan teri uchun parvarish strategiyasi",
    desc: "Quruq teri tabiiy lipidlar yetishmovchiligidan aziyat chekadi. Asosiy maqsad — namlikni teri ichida ushlab qoluvchi lipid qatlamini tiklashdir.",
    steps: [
      "1-bosqich: Sulfatsiz 'Velvet Chamomile Cleanser' bilan yumshoq tozalash.",
      "2-bosqich: Nam teriga 'Aurelia Gold Hyaluronic Serum' surtish.",
      "3-bosqich: 'Barrier Restore Ceramide Cream' bilan namlikni qulflash."
    ],
    product: "Barrier Restore Ceramide Cream"
  },
  yogli: {
    title: "Yog‘li va muammoli teri uchun muvozanatli parvarish",
    desc: "Yog‘li terini spirtli vositalar bilan quritish xato. Terini quritganingiz sari u yanada ko‘proq yog‘ ishlab chiqaradi. Yechim — yumshoq tozalash va yengil namlantirish.",
    steps: [
      "1-bosqich: Teshiklarni yumshoq tozalovchi gel bilan 60 soniya yuvish.",
      "2-bosqich: 'Damask Rose Balancing Mist' bilan pH balansini tiklash.",
      "3-bosqich: Kunduzi albatta yog‘siz 'Invisible Mineral Shield SPF 50+' surtish."
    ],
    product: "Damask Rose Balancing Mist"
  },
  aralash: {
    title: "Aralash (Kombinatsiyalashgan) teri uchun aqlli yondashuv",
    desc: "T-zona (peshona, burun) yog‘liroq, yonoqlar esa quruq bo‘lgan teri uchun qatlamli namlantirish usuli eng yaxshi natija beradi.",
    steps: [
      "1-bosqich: Teri muvozanatini buzmaydigan yumshoq gel bilan tozalash.",
      "2-bosqich: Butun yuzga gialuron kislotali zardob surtish.",
      "3-bosqich: Yonoqlarga seramidli krem, T-zonaga esa Vitamin C zardobi qo‘llash."
    ],
    product: "Saffron & Vitamin C Radiance Drops"
  },
  sezgir: {
    title: "Sezgir va kuperozga moyil terini tinchlantirish",
    desc: "Sezgir teri tashqi muhitga tez reaksiya beradi. Bizning 100% hidsiz botanik formulalarimiz qizarishni bir zumda bosadi.",
    steps: [
      "1-bosqich: Iliq suv va 'Velvet Chamomile Cleanser' bilan ehtiyotkorona yuvish.",
      "2-bosqich: Moychechak va sentellali vositalar bilan tinchlantirish.",
      "3-bosqich: Rux oksidi asosidagi mineral SPF bilan himoyalash."
    ],
    product: "Velvet Chamomile Cleanser"
  }
};

export function App() {
  const [page, setPage] = useState('home'); // 'home' | 'catalog' | 'product' | 'about' | 'blog'
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // Bosh sahifa state
  const [selectedSkin, setSelectedSkin] = useState('quruq');

  // Katalog filtr state
  const [catFilter, setCatFilter] = useState('all');
  const [skinFilter, setSkinFilter] = useState('all');

  // Mahsulot sahifasi state
  const [sizeMl, setSizeMl] = useState(30);
  const [sizePrice, setSizePrice] = useState(320000);
  const [prodQty, setProdQty] = useState(1);

  // Blog forma state
  const [formSent, setFormSent] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setMobileMenu(false);
  }, [page]);

  const addToCart = (name, price, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.name === name);
      if (existing) {
        return prev.map((item) =>
          item.name === name ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { name, price, qty }];
    });
    setCartOpen(true);
  };

  const changeCartQty = (index, delta) => {
    setCart((prev) =>
      prev
        .map((item, i) => (i === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCat = catFilter === 'all' || p.category === catFilter;
    const matchSkin = skinFilter === 'all' || p.skinTypes.includes(skinFilter);
    return matchCat && matchSkin;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#FDFBF7] text-[#2C2A29]">
      {/* Yuqori e'lonlar paneli */}
      <div className="bg-[#2C2A29] text-[#F7F3EB] text-xs py-2.5 px-4 text-center tracking-widest uppercase">
        O‘zbekiston bo‘ylab 500 000 so‘mdan yuqori xaridlarga bepul yetkazib berish | Har bir buyurtmaga 2 ta sinov namunasi sovg‘a!
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#EFE6D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-[#2C2A29] text-2xl"
          >
            ☰
          </button>

          <button
            onClick={() => setPage('home')}
            className="font-serif text-2xl sm:text-3xl tracking-[0.2em] font-semibold text-[#2C2A29]"
          >
            AURELIA <span className="text-[#C5A059] font-normal">BOTANICA</span>
          </button>

          <nav className="hidden md:flex space-x-8">
            {[
              { id: 'home', label: 'Bosh sahifa' },
              { id: 'catalog', label: 'Katalog' },
              { id: 'product', label: 'Bestseller' },
              { id: 'about', label: 'Biz haqimizda' },
              { id: 'blog', label: 'Blog va Aloqa' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className={`text-sm tracking-wider uppercase pb-1 transition ${
                  page === item.id
                    ? 'text-[#A6823E] font-semibold border-b border-[#C5A059]'
                    : 'text-[#2C2A29] hover:text-[#C5A059]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center space-x-1 text-[#2C2A29] hover:text-[#C5A059]"
          >
            <span className="text-sm uppercase tracking-wider hidden sm:inline">Savatcha</span>
            <span className="bg-[#C5A059] text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {totalItems}
            </span>
          </button>
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-[#FDFBF7] border-b border-[#EFE6D5] px-4 py-4 space-y-3">
            {[
              { id: 'home', label: 'Bosh sahifa' },
              { id: 'catalog', label: 'Katalog' },
              { id: 'product', label: 'Bestseller' },
              { id: 'about', label: 'Biz haqimizda' },
              { id: 'blog', label: 'Blog va Aloqa' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setPage(item.id)}
                className="block w-full text-left py-2 text-sm uppercase tracking-wider"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ASOSIY KONTENT */}
      <main className="flex-1">
        {/* ==================== 1. BOSH SAHIFA ==================== */}
        {page === 'home' && (
          <div>
            {/* Banner */}
            <section className="bg-[#F7F3EB] grid grid-cols-1 lg:grid-cols-2 items-center">
              <div className="px-6 py-16 sm:px-14 lg:py-24">
                <span className="text-[#A6823E] text-xs font-semibold tracking-[0.25em] uppercase">
                  Tabiat va Ilm-fan Uyg‘unligi
                </span>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-semibold mt-3 mb-6 leading-tight">
                  Teringizning tabiiy nurini qayta kashf eting
                </h1>
                <p className="text-[#6E6A67] text-base leading-relaxed mb-8 font-light">
                  Aurelia Botanica — zararli kimyoviy qo‘shimchalardan xoli, Markaziy Osiyo va Yevropaning eng sara o‘simlik ekstraktlari asosida yaratilgan minimalistik kosmetika kolleksiyasi.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setPage('catalog')}
                    className="gold-gradient text-white px-8 py-4 text-xs font-semibold tracking-widest uppercase"
                  >
                    Kolleksiyani ko‘rish
                  </button>
                  <button
                    onClick={() => setPage('product')}
                    className="border border-[#2C2A29] px-8 py-4 text-xs font-semibold tracking-widest uppercase hover:bg-[#2C2A29] hover:text-white transition"
                  >
                    №1 Bestseller
                  </button>
                </div>
              </div>
              <div className="h-[420px] lg:h-[620px]">
                <img
                  src="https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&w=1200&q=80"
                  alt="Aurelia Botanica"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

            {/* 8 ta Top mahsulot */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="text-[#A6823E] text-xs font-semibold tracking-[0.25em] uppercase">Mijozlar Tanlovi</span>
                <h2 className="text-3xl sm:text-5xl font-serif font-semibold mt-2 mb-3">
                  Eng ko‘p sotilgan 8 ta bestseller
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {PRODUCTS.map((p) => (
                  <div key={p.id} className="product-card flex flex-col justify-between">
                    <div>
                      <div className="relative aspect-[4/5] bg-[#F7F3EB] overflow-hidden">
                        {p.badge && (
                          <span className="absolute top-3 left-3 bg-[#C5A059] text-white text-[10px] uppercase tracking-widest px-2.5 py-1 z-10">
                            {p.badge}
                          </span>
                        )}
                        <img src={p.img} alt={p.name} className="product-image w-full h-full object-cover" />
                      </div>
                      <div className="p-5">
                        <p className="text-[11px] text-[#A6823E] uppercase tracking-wider mb-1">{p.categoryLabel}</p>
                        <h3
                          onClick={() => setPage('product')}
                          className="font-serif text-xl font-semibold cursor-pointer hover:text-[#A6823E] mb-2"
                        >
                          {p.name}
                        </h3>
                        <p className="text-xs text-[#6E6A67] line-clamp-2">{p.purpose}</p>
                      </div>
                    </div>
                    <div className="px-5 pb-5 pt-3 border-t border-[#F7F3EB] flex items-center justify-between">
                      <span className="font-semibold text-sm">{p.price.toLocaleString('uz-UZ')} so‘m</span>
                      <button
                        onClick={() => addToCart(p.name, p.price)}
                        className="text-xs uppercase tracking-wider font-semibold text-[#A6823E] hover:text-[#2C2A29]"
                      >
                        + Savatchaga
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Teri turlari bo'yicha qo'llanma */}
            <section className="py-20 bg-white border-t border-[#EFE6D5]">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                  <span className="text-[#A6823E] text-xs font-semibold tracking-[0.25em] uppercase">Shaxsiy Yondashuv</span>
                  <h2 className="text-3xl sm:text-5xl font-serif font-semibold mt-2">
                    Teri turlari bo‘yicha qo‘llanma
                  </h2>
                </div>

                <div className="flex flex-wrap justify-center gap-3 mb-10">
                  {[
                    { id: 'quruq', label: 'Quruq teri' },
                    { id: 'yogli', label: 'Yog‘li teri' },
                    { id: 'aralash', label: 'Aralash teri' },
                    { id: 'sezgir', label: 'Sezgir teri' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setSelectedSkin(tab.id)}
                      className={`px-6 py-3 text-xs uppercase tracking-widest border transition ${
                        selectedSkin === tab.id
                          ? 'bg-[#C5A059] text-white border-[#C5A059]'
                          : 'border-[#E2D2B5] text-[#2C2A29] hover:border-[#C5A059]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="bg-[#F7F3EB] border border-[#EFE6D5] p-8 sm:p-10">
                  <h3 className="font-serif text-3xl font-semibold mb-4">{SKIN_GUIDE[selectedSkin].title}</h3>
                  <p className="text-[#6E6A67] text-sm sm:text-base mb-6 font-light">{SKIN_GUIDE[selectedSkin].desc}</p>
                  <ul className="space-y-2 text-sm mb-6">
                    {SKIN_GUIDE[selectedSkin].steps.map((s, idx) => (
                      <li key={idx}>✦ {s}</li>
                    ))}
                  </ul>
                  <button
                    onClick={() => setPage('catalog')}
                    className="gold-gradient text-white px-6 py-3 text-xs uppercase tracking-widest font-semibold"
                  >
                    Tavsiya etilgan: {SKIN_GUIDE[selectedSkin].product}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ==================== 2. KATALOG SAHIFASI ==================== */}
        {page === 'catalog' && (
          <div className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#A6823E] text-xs font-semibold tracking-[0.25em] uppercase">To‘liq Kolleksiya</span>
              <h1 className="text-4xl sm:text-5xl font-serif font-semibold mt-2 mb-4">Botanik Parvarish Katalogi</h1>
            </div>

            {/* Filtrlar */}
            <div className="bg-white border border-[#EFE6D5] p-6 mb-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6A67] mb-2">Kategoriya</label>
                <select
                  value={catFilter}
                  onChange={(e) => setCatFilter(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-[#E2D2B5] px-4 py-3 text-sm"
                >
                  <option value="all">Barcha kategoriyalar</option>
                  <option value="tozalash">Tozalash va Tonizatsiya</option>
                  <option value="zardob">Faol Zardoblar</option>
                  <option value="krem">Tiklovchi Kremlar</option>
                  <option value="maxsus">Maxsus Parvarish (Ko‘z, SPF)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#6E6A67] mb-2">Teri turi</label>
                <select
                  value={skinFilter}
                  onChange={(e) => setSkinFilter(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-[#E2D2B5] px-4 py-3 text-sm"
                >
                  <option value="all">Barcha teri turlari</option>
                  <option value="quruq">Quruq teri</option>
                  <option value="yogli">Yog‘li teri</option>
                  <option value="aralash">Aralash teri</option>
                  <option value="sezgir">Sezgir teri</option>
                </select>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#6E6A67]">{filteredProducts.length} ta mahsulot topildi</span>
                <button
                  onClick={() => { setCatFilter('all'); setSkinFilter('all'); }}
                  className="text-xs text-[#A6823E] underline uppercase"
                >
                  Tozalash
                </button>
              </div>
            </div>

            {/* Mahsulotlar ro'yxati */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((p) => (
                <div key={p.id} className="product-card flex flex-col justify-between">
                  <div>
                    <div className="aspect-[4/5] bg-[#F7F3EB] overflow-hidden">
                      <img src={p.img} alt={p.name} className="product-image w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <p className="text-[11px] text-[#A6823E] uppercase tracking-wider mb-1">{p.categoryLabel}</p>
                      <h3 className="font-serif text-2xl font-semibold mb-2">{p.name}</h3>
                      <p className="text-xs text-[#6E6A67] mb-3"><strong>Teri turi:</strong> {p.skinLabel}</p>
                      <p className="text-xs mb-3 leading-relaxed"><strong>Vazifasi:</strong> {p.purpose}</p>
                      <div className="bg-[#FDFBF7] p-3 border border-[#EFE6D5] text-[11px] text-[#6E6A67]">
                        <strong className="text-[#A6823E]">Tarkibi:</strong> {p.ingredients}
                      </div>
                    </div>
                  </div>
                  <div className="px-6 py-4 bg-[#FDFBF7] border-t border-[#EFE6D5] flex items-center justify-between">
                    <span className="font-semibold">{p.price.toLocaleString('uz-UZ')} so‘m</span>
                    <button
                      onClick={() => addToCart(p.name, p.price)}
                      className="gold-gradient text-white px-4 py-2 text-xs uppercase tracking-wider font-medium"
                    >
                      + Savatchaga
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 3. MAHSULOT SAHIFASI ==================== */}
        {page === 'product' && (
          <div className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
              <div className="aspect-[4/5] bg-[#F7F3EB] border border-[#EFE6D5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=80"
                  alt="Aurelia Gold Hyaluronic Serum"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <span className="text-xs text-[#A6823E] uppercase tracking-widest font-semibold">№1 Bestseller • pH 5.3</span>
                <h1 className="text-4xl sm:text-5xl font-serif font-semibold mt-2 mb-4">
                  Aurelia Gold Hyaluronic Serum
                </h1>
                <p className="text-3xl font-semibold mb-6">{sizePrice.toLocaleString('uz-UZ')} so‘m</p>
                <p className="text-[#6E6A67] text-sm leading-relaxed mb-8 font-light">
                  Uch xil molekulyar og‘irlikdagi gialuron kislotasi (2%) va 24 karatli bio-aktiv kolloid oltin zarralari bilan boyitilgan chuqur namlantiruvchi zardob. Terini 24 soat davomida namlik bilan to‘yintiradi.
                </p>

                {/* Hajm tanlash */}
                <div className="mb-8">
                  <p className="text-xs font-semibold uppercase tracking-widest mb-3">Hajmni tanlang:</p>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { ml: 30, price: 320000 },
                      { ml: 50, price: 480000 },
                      { ml: 100, price: 840000 },
                    ].map((s) => (
                      <button
                        key={s.ml}
                        onClick={() => { setSizeMl(s.ml); setSizePrice(s.price); }}
                        className={`py-3.5 px-4 text-center border transition ${
                          sizeMl === s.ml
                            ? 'border-2 border-[#C5A059] bg-[#F7F3EB]'
                            : 'border-[#E2D2B5] bg-white'
                        }`}
                      >
                        <span className="block font-serif text-xl font-bold">{s.ml} ml</span>
                        <span className="block text-[11px] text-[#6E6A67]">{s.price.toLocaleString('uz-UZ')} so‘m</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Savatchaga qo'shish */}
                <div className="flex gap-4 mb-8">
                  <div className="flex items-center border border-[#E2D2B5] bg-white px-4 py-3 space-x-5">
                    <button onClick={() => setProdQty(Math.max(1, prodQty - 1))}>-</button>
                    <span className="font-semibold text-sm">{prodQty}</span>
                    <button onClick={() => setProdQty(prodQty + 1)}>+</button>
                  </div>
                  <button
                    onClick={() => addToCart(`Aurelia Gold Hyaluronic Serum (${sizeMl} ml)`, sizePrice, prodQty)}
                    className="flex-1 gold-gradient text-white py-4 text-xs font-semibold uppercase tracking-widest"
                  >
                    Savatchaga qo‘shish
                  </button>
                </div>

                {/* INCI tahlili */}
                <div className="bg-[#F7F3EB] p-5 border border-[#EFE6D5]">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-2">To‘liq INCI tarkibi:</p>
                  <p className="text-xs text-[#6E6A67] font-mono leading-relaxed">
                    Rosa Damascena Flower Water, Aqua, Glycerin, Betaine, Panthenol, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Colloidal Gold, Centella Asiatica Extract, Allantoin.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 4. BIZ HAQIMIZDA ==================== */}
        {page === 'about' && (
          <div className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            <div className="text-center max-w-3xl mx-auto">
              <span className="text-[#A6823E] text-xs font-semibold tracking-[0.25em] uppercase">Brend Tarixi</span>
              <h1 className="text-4xl sm:text-5xl font-serif font-semibold mt-2 mb-4">
                Tabiat saxiyligi va zamonaviy biotexnologiya
              </h1>
              <p className="text-[#6E6A67] font-light">
                Aurelia Botanica 2021-yilda Toshkentda tashkil etilgan bo‘lib, Markaziy Osiyoning dorivor o‘simliklarini Shveytsariya va Koreya bio-fermentatsiya texnologiyalari bilan birlashtiradi.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: '01', title: 'Organik xomashyo', desc: 'Pestitsidlarsiz hududlarda yetishtirilgan sertifikatlangan o‘simliklar.' },
                { step: '02', title: 'Sovuq ekstraksiya', desc: '35°C dan past haroratda barcha vitaminlarni saqlab qoluvchi texnologiya.' },
                { step: '03', title: 'ISO 22716 Sifat', desc: 'Klinik sinovdan o‘tgan, hayvonlarda sinalmagan xavfsiz formulalar.' },
              ].map((q) => (
                <div key={q.step} className="bg-white p-7 border border-[#EFE6D5]">
                  <span className="font-serif text-3xl text-[#C5A059] font-bold">{q.step}</span>
                  <h3 className="font-serif text-2xl font-semibold mt-2 mb-2">{q.title}</h3>
                  <p className="text-xs text-[#6E6A67] leading-relaxed">{q.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 5. BLOG VA ALOQA ==================== */}
        {page === 'blog' && (
          <div className="py-16 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <span className="text-[#A6823E] text-xs font-semibold tracking-[0.25em] uppercase">Kosmetolog Maslahati</span>
              <h1 className="text-4xl sm:text-5xl font-serif font-semibold mt-2">Blog va Aloqa Markazi</h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Maslahat formasi */}
              <div className="bg-[#F7F3EB] border border-[#EFE6D5] p-8">
                <h2 className="font-serif text-3xl font-semibold mb-3">Bepul onlayn maslahat olish</h2>
                <p className="text-xs text-[#6E6A67] mb-6">Anketani to‘ldiring, dermatologimiz 2 soat ichida sizga individual dastur tuzib beradi.</p>
                <form
                  onSubmit={(e) => { e.preventDefault(); setFormSent(true); e.target.reset(); }}
                  className="space-y-4"
                >
                  <input type="text" required placeholder="Ismingiz" className="w-full bg-white border border-[#E2D2B5] px-4 py-3 text-sm" />
                  <input type="text" required placeholder="Telefon yoki Telegram (+998...)" className="w-full bg-white border border-[#E2D2B5] px-4 py-3 text-sm" />
                  <textarea rows="3" placeholder="Teri turingiz yoki savolingiz..." className="w-full bg-white border border-[#E2D2B5] px-4 py-3 text-sm" />
                  <button type="submit" className="w-full gold-gradient text-white py-3.5 text-xs font-semibold uppercase tracking-widest">
                    So‘rov yuborish
                  </button>
                </form>
                {formSent && (
                  <p className="mt-4 text-xs text-[#A6823E] font-semibold">
                    ✓ Arizangiz qabul qilindi! Tez orada bog‘lanamiz.
                  </p>
                )}
              </div>

              {/* Do'kon manzillari */}
              <div className="space-y-6">
                <h2 className="font-serif text-3xl font-semibold">Do‘konlarimiz manzillari</h2>
                <div className="bg-white border border-[#EFE6D5] p-6">
                  <h3 className="font-serif text-xl font-semibold">1. Toshkent — Flagman Butik</h3>
                  <p className="text-sm text-[#6E6A67] mt-1">Mirzo Ulug‘bek tumani, Buyuk Ipak Yo‘li ko‘chasi, 42-uy</p>
                  <p className="text-xs text-[#A6823E] mt-2">Tel: +998 (71) 200-45-67 • Har kuni 09:00 – 21:00</p>
                </div>
                <div className="bg-white border border-[#EFE6D5] p-6">
                  <h3 className="font-serif text-xl font-semibold">2. Toshkent — Tashkent City Mall</h3>
                  <p className="text-sm text-[#6E6A67] mt-1">Botir Zokirov ko‘chasi, 7-uy, 2-qavat</p>
                  <p className="text-xs text-[#A6823E] mt-2">Tel: +998 (90) 987-65-43 • Har kuni 10:00 – 22:00</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="bg-[#F7F3EB] border-t border-[#EFE6D5] py-10 text-center text-xs text-[#6E6A67]">
        <p className="font-serif text-xl text-[#2C2A29] tracking-widest mb-2">AURELIA BOTANICA</p>
        <p>&copy; 2026 Aurelia Botanica. Barcha huquqlar himoyalangan.</p>
      </footer>

      {/* YON SAVATCHA */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div className="fixed inset-0 bg-black/40" onClick={() => setCartOpen(false)} />
          <div className="relative z-10 w-full max-w-md bg-[#FDFBF7] h-full p-6 flex flex-col justify-between shadow-2xl">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-[#EFE6D5]">
                <h3 className="font-serif text-2xl font-semibold">Sizning savatchangiz</h3>
                <button onClick={() => setCartOpen(false)} className="text-2xl">&times;</button>
              </div>
              <div className="mt-6 space-y-4 max-h-[60vh] overflow-y-auto">
                {cart.length === 0 ? (
                  <p className="text-sm text-[#6E6A67] text-center py-10">Savatchangiz bo‘sh.</p>
                ) : (
                  cart.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-white p-3.5 border border-[#EFE6D5]">
                      <div>
                        <h4 className="font-serif font-semibold">{item.name}</h4>
                        <p className="text-xs text-[#6E6A67]">{item.price.toLocaleString('uz-UZ')} so‘m x {item.qty}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button onClick={() => changeCartQty(idx, -1)} className="w-6 h-6 border border-[#E2D2B5]">-</button>
                        <span className="text-xs">{item.qty}</span>
                        <button onClick={() => changeCartQty(idx, 1)} className="w-6 h-6 border border-[#E2D2B5]">+</button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
            <div className="border-t border-[#EFE6D5] pt-4">
              <div className="flex justify-between font-semibold mb-4">
                <span>Jami summa:</span>
                <span>{totalPrice.toLocaleString('uz-UZ')} so‘m</span>
              </div>
              <button
                onClick={() => {
                  if (cart.length === 0) return alert('Savatcha bo‘sh!');
                  alert('Buyurtmangiz qabul qilindi!');
                  setCart([]);
                  setCartOpen(false);
                }}
                className="w-full gold-gradient text-white py-3.5 text-xs font-semibold uppercase tracking-widest"
              >
                Buyurtmani rasmiylashtirish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;