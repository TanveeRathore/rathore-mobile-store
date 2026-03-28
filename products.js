// ============================================================
//   RATHORE MOBILE STORE — FULL PRODUCT CATALOG (60+ Products)
//   Amazon-style complete inventory
// ============================================================

const WHATSAPP_NUMBER = "919610007800";

const products = [

  // ════════════════════════════════════════
  // 📱 SMARTPHONES — iPhone
  // ════════════════════════════════════════
  {
    id: 1, category: "smartphones", subcategory: "iphone",
    name: "iPhone 15 Pro Max (256GB) — Natural Titanium",
    price: 159999, originalPrice: 174900, discount: 9,
    image: "https://images.unsplash.com/photo-1728527428908-2dc0e3a87e08?w=500&q=80",
    cod: true, badge: "Bestseller", rating: 4.9, reviews: 1842,
    highlights: ["A17 Pro Bionic Chip", "48MP Main Camera", "Titanium Design", "ProMotion 120Hz Display", "Action Button"],
    description: "iPhone 15 Pro Max: Sabse powerful iPhone. Titanium design, A17 Pro chip aur professional camera system."
  },
  {
    id: 2, category: "smartphones", subcategory: "iphone",
    name: "iPhone 15 (128GB) — Pink",
    price: 79999, originalPrice: 89900, discount: 11,
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=500&q=80",
    cod: true, badge: "Hot Deal", rating: 4.8, reviews: 963,
    highlights: ["A16 Bionic Chip", "48MP Camera", "Dynamic Island", "USB-C Charging", "6.1 inch Super Retina"],
    description: "iPhone 15 with Dynamic Island aur 48MP camera. USB-C aur powerful A16 Bionic chip ke saath."
  },
  {
    id: 3, category: "smartphones", subcategory: "iphone",
    name: "iPhone 14 (128GB) — Midnight",
    price: 69999, originalPrice: 79900, discount: 12,
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=500&q=80",
    cod: true, badge: "", rating: 4.7, reviews: 2134,
    highlights: ["A15 Bionic Chip", "12MP Dual Camera", "Crash Detection", "Emergency SOS via Satellite"],
    description: "iPhone 14 — powerful performance, brilliant camera, aur advanced safety features."
  },
  {
    id: 4, category: "smartphones", subcategory: "iphone",
    name: "iPhone 13 (128GB) — Starlight",
    price: 59999, originalPrice: 69900, discount: 14,
    image: "https://images.unsplash.com/photo-1632661674596-618d8b35c3d5?w=500&q=80",
    cod: true, badge: "Value Pick", rating: 4.7, reviews: 3210,
    highlights: ["A15 Bionic Chip", "Cinematic Mode Video", "Super Retina XDR OLED", "5G Ready"],
    description: "iPhone 13 — Cinamatic Mode camera aur super retina display ke saath."
  },

  // ════════════════════════════════════════
  // 📱 SMARTPHONES — Samsung
  // ════════════════════════════════════════
  {
    id: 5, category: "smartphones", subcategory: "samsung",
    name: "Samsung Galaxy S24 Ultra (256GB) — Titanium Black",
    price: 134999, originalPrice: 149999, discount: 10,
    image: "https://images.unsplash.com/photo-1706216189234-2ec1e7b67b29?w=500&q=80",
    cod: true, badge: "New", rating: 4.8, reviews: 782,
    highlights: ["Snapdragon 8 Gen 3", "200MP Camera", "Built-in S Pen", "Galaxy AI Features", "6.8 inch Dynamic AMOLED"],
    description: "Samsung Galaxy S24 Ultra — 200MP camera, S Pen, aur Galaxy AI ke saath ultimate Android experience."
  },
  {
    id: 6, category: "smartphones", subcategory: "samsung",
    name: "Samsung Galaxy S24+ (256GB) — Cobalt Violet",
    price: 99999, originalPrice: 114999, discount: 13,
    image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=500&q=80",
    cod: true, badge: "", rating: 4.7, reviews: 534,
    highlights: ["Snapdragon 8 Gen 3","50MP Camera", "5000mAh Battery", "45W Fast Charging"],
    description: "Samsung Galaxy S24+ with Snapdragon 8 Gen 3, bigger battery and stunning display."
  },
  {
    id: 7, category: "smartphones", subcategory: "samsung",
    name: "Samsung Galaxy A55 5G (8GB/128GB) — Awesome Navy",
    price: 38999, originalPrice: 44999, discount: 13,
    image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&q=80",
    cod: true, badge: "Popular", rating: 4.6, reviews: 1205,
    highlights: ["Exynos 1480 Chip", "50MP OIS Camera", "6.6 inch Super AMOLED", "5000mAh Battery", "IP67 Water Resistant"],
    description: "Samsung Galaxy A55 5G — premium design, excellent camera, aur long battery life."
  },
  {
    id: 8, category: "smartphones", subcategory: "samsung",
    name: "Samsung Galaxy M35 5G (8GB/128GB) — Icy Blue",
    price: 19999, originalPrice: 24999, discount: 20,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&q=80",
    cod: true, badge: "20% Off!", rating: 4.5, reviews: 2341,
    highlights: ["Exynos 1380", "50MP Camera", "6000mAh Battery", "25W Fast Charging", "5G"],
    description: "Samsung Galaxy M35 5G — 6000mAh battery aur 5G connectivity with great camera."
  },

  // ════════════════════════════════════════
  // 📱 SMARTPHONES — Vivo / Oppo
  // ════════════════════════════════════════
  {
    id: 9, category: "smartphones", subcategory: "budget",
    name: "Vivo V30 Pro 5G (12GB/256GB) — Peacock Green",
    price: 42999, originalPrice: 49999, discount: 14,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
    cod: true, badge: "", rating: 4.5, reviews: 876,
    highlights: ["MediaTek Dimensity 8200", "50MP Zeiss Camera", "Aura Light Portrait", "80W Flash Charge", "AMOLED Display"],
    description: "Vivo V30 Pro — Zeiss optics aur stunning portrait photography ke liye best choice."
  },
  {
    id: 10, category: "smartphones", subcategory: "budget",
    name: "Oppo Reno 12 Pro 5G (12GB/256GB) — Sunset Gold",
    price: 39999, originalPrice: 46999, discount: 15,
    image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=500&q=80",
    cod: true, badge: "", rating: 4.4, reviews: 654,
    highlights: ["MediaTek Dimensity 7300", "50MP AI Portrait Camera", "AI Eraser", "80W SUPERVOOC", "3D Curved Display"],
    description: "Oppo Reno 12 Pro with AI-powered portrait camera aur ultra-fast charging."
  },
  {
    id: 11, category: "smartphones", subcategory: "budget",
    name: "Redmi Note 13 Pro+ 5G (12GB/256GB) — Fusion Purple",
    price: 29999, originalPrice: 34999, discount: 14,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&q=80",
    cod: true, badge: "Top Rated", rating: 4.6, reviews: 4532,
    highlights: ["MediaTek Dimensity 7200 Ultra", "200MP OIS Camera", "IP68 Rating", "120W HyperCharge", "2K AMOLED"],
    description: "Redmi Note 13 Pro+ — 200MP camera, IP68 waterproof, 120W charging. Best value flagship."
  },
  {
    id: 12, category: "smartphones", subcategory: "budget",
    name: "Redmi Note 13 5G (6GB/128GB) — Arctic White",
    price: 16999, originalPrice: 19999, discount: 15,
    image: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=500&q=80",
    cod: true, badge: "Budget Pick", rating: 4.4, reviews: 6721,
    highlights: ["Snapdragon 695 5G", "108MP Camera", "AMOLED 120Hz Display", "5000mAh Battery"],
    description: "Redmi Note 13 5G — 108MP camera aur AMOLED display at an unbeatable price."
  },
  {
    id: 13, category: "smartphones", subcategory: "budget",
    name: "Redmi 13C 5G (4GB/128GB) — Startrail Green",
    price: 10999, originalPrice: 12999, discount: 15,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80",
    cod: true, badge: "Entry 5G", rating: 4.2, reviews: 8934,
    highlights: ["MediaTek Dimensity 6100+", "50MP AI Camera", "5000mAh Battery", "90Hz Display", "5G"],
    description: "Redmi 13C 5G — Sabse sasta 5G phone with 50MP camera aur long battery."
  },
  {
    id: 14, category: "smartphones", subcategory: "budget",
    name: "Poco X6 Pro 5G (8GB/256GB) — Black",
    price: 26999, originalPrice: 30999, discount: 13,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80",
    cod: true, badge: "Gaming Beast", rating: 4.6, reviews: 3421,
    highlights: ["MediaTek Dimensity 8300 Ultra", "64MP OIS Camera", "67W Turbo Charging", "120Hz Flow AMOLED"],
    description: "Poco X6 Pro — Gaming performance with flagship-grade chip at mid-range pricing."
  },
  {
    id: 15, category: "smartphones", subcategory: "budget",
    name: "Motorola Edge 50 Pro 5G (12GB/256GB) — Black Beauty",
    price: 31999, originalPrice: 38999, discount: 18,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&q=80",
    cod: true, badge: "", rating: 4.4, reviews: 1243,
    highlights: ["Snapdragon 7s Gen 2", "50MP Gimbal Camera", "Moto AI", "125W TurboPower Charging", "pOLED Display"],
    description: "Motorola Edge 50 Pro — Gimbal camera stabilization, Moto AI, aur ultra-fast 125W charging."
  },

  // ════════════════════════════════════════
  // 📟 KEYPAD PHONES
  // ════════════════════════════════════════
  {
    id: 16, category: "keypad", subcategory: "nokia",
    name: "Nokia 110 4G Dual SIM — Black",
    price: 2299, originalPrice: 2799, discount: 18,
    image: "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=500&q=80",
    cod: true, badge: "Classic", rating: 4.3, reviews: 876,
    highlights: ["4G LTE", "Wireless FM Radio", "1020mAh Battery", "Torch", "Dual SIM"],
    description: "Nokia 110 4G — Internet, FM radio, aur long battery life. Simple aur reliable."
  },
  {
    id: 17, category: "keypad", subcategory: "nokia",
    name: "Nokia 105 Classic Dual SIM — Blue",
    price: 1599, originalPrice: 1999, discount: 20,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&q=80",
    cod: true, badge: "Super Basic", rating: 4.2, reviews: 1254,
    highlights: ["1000mAh Long Battery", "Torch", "FM Radio", "Dust Resistant", "2G"],
    description: "Nokia 105 — Sabse reliable basic phone. Saalon tak chalta hai bina problem ke."
  },
  {
    id: 18, category: "keypad", subcategory: "samsung",
    name: "Samsung Guru Music 2 B310E — Black",
    price: 1899, originalPrice: 2299, discount: 17,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80",
    cod: true, badge: "", rating: 4.1, reviews: 654,
    highlights: ["Music Player", "FM Radio", "1000mAh Battery", "Torch", "Dual SIM"],
    description: "Samsung Guru Music 2 — Music lover ke liye best basic phone with great speaker."
  },
  {
    id: 19, category: "keypad", subcategory: "samsung",
    name: "Samsung Metro B350E — Black",
    price: 2199, originalPrice: 2699, discount: 19,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&q=80",
    cod: true, badge: "", rating: 4.0, reviews: 432,
    highlights: ["1500mAh Battery", "Wireless FM", "Torch", "Dual SIM", "Long Standby"],
    description: "Samsung Metro B350E — Reliable build aur long standby battery life."
  },
  {
    id: 20, category: "keypad", subcategory: "itel",
    name: "Itel IT2171 Dual SIM — Elegant Black",
    price: 1299, originalPrice: 1599, discount: 19,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80",
    cod: true, badge: "Best Value", rating: 4.0, reviews: 512,
    highlights: ["1900mAh Battery", "Torch", "FM Radio", "Expandable Storage", "Dual SIM"],
    description: "Itel IT2171 — Budget-friendly aur extra-long battery ke saath best value keypad phone."
  },
  {
    id: 21, category: "keypad", subcategory: "itel",
    name: "Itel Power 400 Dual SIM — Black",
    price: 1099, originalPrice: 1399, discount: 21,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80",
    cod: true, badge: "Sasta Best", rating: 3.9, reviews: 345,
    highlights: ["2500mAh Battery", "Power Bank Feature", "Torch", "Dual SIM"],
    description: "Itel Power 400 — Can charge dusre phones bhi! Power bank feature ke saath best deal."
  },

  // ════════════════════════════════════════
  // 🛡️ ACCESSORIES — Screen Guards
  // ════════════════════════════════════════
  {
    id: 22, category: "accessories", subcategory: "screenguard",
    name: "Gorilla Glass Screen Guard (Full Glue) — All Models",
    price: 149, originalPrice: 399, discount: 63,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80",
    cod: true, badge: "63% Off!", rating: 4.6, reviews: 12431,
    highlights: ["Full Glue Coverage", "9H Hardness", "Anti-Fingerprint", "Bubble-Free", "Scratch Resistant"],
    description: "Premium gorilla glass tempered screen guard. All iPhone & Android models available."
  },
  {
    id: 23, category: "accessories", subcategory: "screenguard",
    name: "Privacy Screen Guard Anti-Spy (9H) — All Models",
    price: 199, originalPrice: 499, discount: 60,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    cod: true, badge: "Anti-Spy", rating: 4.4, reviews: 3421,
    highlights: ["Privacy Filter", "9H Tempered Glass", "Anti-Spy 30°", "Full Coverage", "Easy Install"],
    description: "Privacy screen guard — screen sirf aapko dikh she, dono taraf ke logon ko nahi."
  },
  {
    id: 24, category: "accessories", subcategory: "screenguard",
    name: "Matte Anti-Glare Screen Guard — All Models",
    price: 179, originalPrice: 349, discount: 49,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80",
    cod: true, badge: "", rating: 4.3, reviews: 1876,
    highlights: ["Matte Finish", "Anti-Glare", "Paper-like Feel", "9H Hardness", "Fingerprint Resistant"],
    description: "Matte glass guard — glare-free display in sunlight aur smooth touch feel."
  },
  {
    id: 25, category: "accessories", subcategory: "screenguard",
    name: "Hydrogel Flexible Screen Protector — Full Coverage",
    price: 99, originalPrice: 249, discount: 60,
    image: "https://images.unsplash.com/photo-1605236453806-6ff36851218e?w=500&q=80",
    cod: true, badge: "Flexi Guard", rating: 4.2, reviews: 5421,
    highlights: ["Self-Healing", "Ultra Thin 0.15mm", "Full Curved Coverage", "HD Clear", "Soft TPU"],
    description: "Hydrogel screen protector — curved screens ke liye perfect, self-healing technology."
  },

  // ════════════════════════════════════════
  // 🎒 ACCESSORIES — Covers & Cases
  // ════════════════════════════════════════
  {
    id: 26, category: "accessories", subcategory: "covers",
    name: "Premium Liquid Silicone Case — All iPhone Models",
    price: 299, originalPrice: 699, discount: 57,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80",
    cod: true, badge: "57% Off!", rating: 4.7, reviews: 8732,
    highlights: ["Soft Liquid Silicone", "Microfiber Lining", "Camera Protection", "Anti-Slip Grip", "MagSafe Compatible"],
    description: "Liquid silicone case — buttery smooth feel, premium look, full camera protection."
  },
  {
    id: 27, category: "accessories", subcategory: "covers",
    name: "Shockproof Armor Case 360° Protection — All Androids",
    price: 349, originalPrice: 799, discount: 56,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=500&q=80",
    cod: true, badge: "Army Grade", rating: 4.6, reviews: 4532,
    highlights: ["Military Grade Drop Protection", "360° Coverage", "Built-in Screen Guard", "Anti-Shock", "Kickstand"],
    description: "Heavy duty armor case — military drop test certified. Best for outdoor use."
  },
  {
    id: 28, category: "accessories", subcategory: "covers",
    name: "Leather Flip Wallet Case — All Models",
    price: 499, originalPrice: 999, discount: 50,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80",
    cod: true, badge: "Wallet Case", rating: 4.5, reviews: 3121,
    highlights: ["Card Slots (3 Cards)", "PU Leather", "Magnetic Closure", "Stand Function", "Full Body Protection"],
    description: "Leather flip case with wallet — phone + cards + cash sab ek mein. Classy look."
  },
  {
    id: 29, category: "accessories", subcategory: "covers",
    name: "Transparent Clear Case (Anti-Yellow) — All Models",
    price: 99, originalPrice: 299, discount: 67,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=500&q=80",
    cod: true, badge: "Crystal Clear", rating: 4.4, reviews: 15421,
    highlights: ["Anti-Yellow TPU", "Ultra Slim 0.8mm", "Military Drop Test", "Precise Cutouts", "Show Off Your Phone"],
    description: "Crystal clear case — apne phone ka colour dikhao, bina kisi compromise ke."
  },
  {
    id: 30, category: "accessories", subcategory: "covers",
    name: "Ring Stand Holder Case — All Android Models",
    price: 249, originalPrice: 599, discount: 58,
    image: "https://images.unsplash.com/photo-1567581935884-3349723552ca?w=500&q=80",
    cod: true, badge: "360° Ring", rating: 4.5, reviews: 6543,
    highlights: ["360° Rotating Ring", "Car Mount Compatible", "Kickstand Mode", "Grip Stand", "Shockproof"],
    description: "Ring grip case — akele phone pakdne mein asaan, car mount friendly, stylish."
  },
  {
    id: 31, category: "accessories", subcategory: "covers",
    name: "Designer Printed Back Case — Trending Designs",
    price: 149, originalPrice: 399, discount: 63,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&q=80",
    cod: true, badge: "Stylish", rating: 4.3, reviews: 9876,
    highlights: ["UV Printed Design", "Slim Fit", "Hard PC Back", "Soft Edges", "100+ Designs Available"],
    description: "Trendy designer cases — 100+ designs available. Batao konsa chahiye!"
  },

  // ════════════════════════════════════════
  // ⚡ ACCESSORIES — Chargers
  // ════════════════════════════════════════
  {
    id: 32, category: "accessories", subcategory: "chargers",
    name: "65W GaN USB-C Fast Charger (Original) — White",
    price: 1299, originalPrice: 1999, discount: 35,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&q=80",
    cod: true, badge: "GaN Pro", rating: 4.8, reviews: 3421,
    highlights: ["65W GaN Technology", "USB-C PD 3.0", "Foldable Plug", "Laptop Compatible", "Multi-Device"],
    description: "65W GaN charger — laptop, tablet, phone sab ek charger se. Travel friendly."
  },
  {
    id: 33, category: "accessories", subcategory: "chargers",
    name: "33W Turbo Fast Charger (Type-C) — Black",
    price: 599, originalPrice: 999, discount: 40,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=500&q=80",
    cod: true, badge: "33W Turbo", rating: 4.7, reviews: 7832,
    highlights: ["33W Fast Charging", "Type-C PD Support", "Auto Detect Tech", "Overheat Protection", "Compatible All Androids"],
    description: "33W turbo charger — 30 min mein 60% charge. Redmi, Oppo, Vivo, Samsung sab ke liye."
  },
  {
    id: 34, category: "accessories", subcategory: "chargers",
    name: "20W Apple USB-C Power Adapter (Original)",
    price: 1999, originalPrice: 2499, discount: 20,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    cod: true, badge: "Apple Original", rating: 4.9, reviews: 5421,
    highlights: ["20W USB-C PD", "iPhone 12/13/14/15 Optimized", "MFi Certified", "Compact Design"],
    description: "Original Apple 20W charger — iPhone ke liye perfect fast charger."
  },
  {
    id: 35, category: "accessories", subcategory: "chargers",
    name: "4-Port USB Charging Hub (40W) — White",
    price: 899, originalPrice: 1499, discount: 40,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=500&q=80",
    cod: true, badge: "4 Port", rating: 4.5, reviews: 2341,
    highlights: ["4 USB-A Ports", "40W Total Output", "Smart IC Chip", "Overcharge Protection", "LED Indicator"],
    description: "4-port charging hub — 4 devices ek saath charge karo. Family & office ke liye best."
  },

  // ════════════════════════════════════════
  // 🔌 ACCESSORIES — Cables
  // ════════════════════════════════════════
  {
    id: 36, category: "accessories", subcategory: "cables",
    name: "120W Braided Type-C to Type-C Cable (1m)",
    price: 399, originalPrice: 699, discount: 43,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    cod: true, badge: "120W!", rating: 4.7, reviews: 8932,
    highlights: ["120W Ultra Fast Data", "Nylon Braided", "10000+ Bend Test", "USB 3.1 Gen2", "4K Video Transfer"],
    description: "120W braided Type-C cable — ultra fast charging aur data transfer. Kisi bhi device ke liye."
  },
  {
    id: 37, category: "accessories", subcategory: "cables",
    name: "Apple MFi Certified Lightning Cable (1m) — White",
    price: 899, originalPrice: 1499, discount: 40,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=500&q=80",
    cod: true, badge: "Apple MFi", rating: 4.8, reviews: 6542,
    highlights: ["Apple MFi Certified", "18W Fast Charge", "Reinforced Connector", "2m Long Version Available"],
    description: "MFi certified lightning cable — Apple certified, smooth charging without errors."
  },
  {
    id: 38, category: "accessories", subcategory: "cables",
    name: "3-in-1 Multi Charging Cable (Type-C + Lightning + Micro)",
    price: 499, originalPrice: 999, discount: 50,
    image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=500&q=80",
    cod: true, badge: "3 in 1", rating: 4.5, reviews: 11234,
    highlights: ["3 Tips in 1", "Type-C + Lightning + Micro USB", "Nylon Braided", "2m Length", "Fast Charge"],
    description: "3-in-1 cable — ek cable se iPhone, Android, aur purane phones sab charge. Travel must-have."
  },
  {
    id: 39, category: "accessories", subcategory: "cables",
    name: "Magnetic Charging Cable 360° — iPhone/Android",
    price: 599, originalPrice: 1199, discount: 50,
    image: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=500&q=80",
    cod: true, badge: "Magnetic", rating: 4.4, reviews: 4321,
    highlights: ["Magnetic Connector", "360° Rotation", "LED Indicator", "Breaks Away Safely", "No Port Damage"],
    description: "Magnetic cable — ek baar laga lo, dono taraf se kaam kare. Port damage nahi hoga."
  },

  // ════════════════════════════════════════
  // 🔋 ACCESSORIES — Power Banks
  // ════════════════════════════════════════
  {
    id: 40, category: "accessories", subcategory: "powerbank",
    name: "Realme Power Bank 2 (10000mAh, 18W) — Silver",
    price: 1299, originalPrice: 1999, discount: 35,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500&q=80",
    cod: true, badge: "10000mAh", rating: 4.6, reviews: 5432,
    highlights: ["10000mAh Capacity", "18W Fast Charge In/Out", "Dual USB-A", "USB-C Input", "LED Indicator"],
    description: "Realme 10000mAh power bank — slim aur lightweight, 2 phones fully charge kar sakta hai."
  },
  {
    id: 41, category: "accessories", subcategory: "powerbank",
    name: "Xiaomi Power Bank 3 (20000mAh, 22.5W) — Black",
    price: 1999, originalPrice: 2799, discount: 29,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80",
    cod: true, badge: "20000mAh", rating: 4.7, reviews: 8932,
    highlights: ["20000mAh", "22.5W Fast Charge", "3 Output Ports", "USB-C PD", "iPhone Compatible"],
    description: "Xiaomi 20000mAh power bank — laptop bhi charge ho jaye. Travel ke liye perfect."
  },

  // ════════════════════════════════════════
  // 🎵 AUDIO — Bluetooth Speakers
  // ════════════════════════════════════════
  {
    id: 42, category: "audio", subcategory: "speakers",
    name: "JBL Flip 6 Waterproof Bluetooth Speaker — Black",
    price: 7999, originalPrice: 9999, discount: 20,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    cod: true, badge: "JBL Original", rating: 4.8, reviews: 12431,
    highlights: ["IP67 Waterproof", "12 Hours Playtime", "JBL PartyBoost", "Pure Bass Sound", "USB-C Charge"],
    description: "JBL Flip 6 — IP67 waterproof, 12hr battery, aur JBL ProSound quality."
  },
  {
    id: 43, category: "audio", subcategory: "speakers",
    name: "JBL Go 3 Portable Bluetooth Speaker — Teal",
    price: 2499, originalPrice: 3499, discount: 29,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    cod: true, badge: "Compact", rating: 4.7, reviews: 8732,
    highlights: ["IP67 Waterproof/Dustproof", "5 Hours Playtime", "Bold JBL Sound", "Carabiner Loop", "USB-C"],
    description: "JBL Go 3 — pocket-size mein powerful sound. Camping, travel, gym sab ke liye."
  },
  {
    id: 44, category: "audio", subcategory: "speakers",
    name: "boAt Stone 1200 Bluetooth Speaker — Black",
    price: 1999, originalPrice: 3999, discount: 50,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&q=80",
    cod: true, badge: "50% Off!", rating: 4.5, reviews: 9832,
    highlights: ["12W Output", "IPX5 Splash Proof", "12 Hours Battery", "TWS Mode", "USB-C Charging"],
    description: "boAt Stone 1200 — 12W loud sound, 12hr battery, pairs with another speaker in TWS mode."
  },
  {
    id: 45, category: "audio", subcategory: "speakers",
    name: "boAt Partypal 60 Bluetooth Speaker — Black",
    price: 2999, originalPrice: 5999, discount: 50,
    image: "https://images.unsplash.com/photo-1637200257426-47636e1949be?w=500&q=80",
    cod: true, badge: "Party Mode", rating: 4.4, reviews: 4532,
    highlights: ["40W Output", "RGB Lights", "12 Hours Battery", "Mic Included", "USB Pen Drive Support"],
    description: "boAt Party Pal — 40W party speaker with RGB lights aur karaoke mic support!"
  },

  // ════════════════════════════════════════
  // 🎧 AUDIO — Earbuds / TWS
  // ════════════════════════════════════════
  {
    id: 46, category: "audio", subcategory: "earbuds",
    name: "boAt Airdopes 141 TWS Earbuds — Bold Black",
    price: 999, originalPrice: 2999, discount: 67,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    cod: true, badge: "67% Off!", rating: 4.4, reviews: 45321,
    highlights: ["8mm Driver", "42 Hours Playtime", "ENx Technology (Mic)", "IPX4", "Beast Mode Gaming"],
    description: "boAt Airdopes 141 — 42 hours total playtime, beast mode, ENx mic. Best budget TWS."
  },
  {
    id: 47, category: "audio", subcategory: "earbuds",
    name: "boAt Airdopes 411 ANC TWS Earbuds — Black",
    price: 1999, originalPrice: 4999, discount: 60,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    cod: true, badge: "ANC!", rating: 4.5, reviews: 12432,
    highlights: ["Active Noise Cancellation", "30 Hours Total Playtime", "LHDC Codec", "IPX5", "Fast Charge 10min=90min"],
    description: "boAt Airdopes 411 ANC — noise cancellation, 30hr battery, bass-heavy sound."
  },
  {
    id: 48, category: "audio", subcategory: "earbuds",
    name: "Noise Buds VS104 Plus TWS Earbuds — Jet Black",
    price: 799, originalPrice: 1799, discount: 56,
    image: "https://images.unsplash.com/photo-1637200257426-47636e1949be?w=500&q=80",
    cod: true, badge: "Value", rating: 4.3, reviews: 18932,
    highlights: ["13mm Driver", "50 Hours Total", "Quad Mic ENC", "IPX5", "Hyper Sync 0.06s"],
    description: "Noise Buds VS104 Plus — 50hr battery, quad mic, hyper sync gaming. Unbeatable value."
  },
  {
    id: 49, category: "audio", subcategory: "earbuds",
    name: "realme Buds T300 TWS Earbuds — Starry Black",
    price: 1299, originalPrice: 2499, discount: 48,
    image: "https://images.unsplash.com/photo-1583394293254-4e8a72e8a7bf?w=500&q=80",
    cod: true, badge: "", rating: 4.5, reviews: 8743,
    highlights: ["12.4mm Dynamic Driver", "38 Hours Battery", "Active Noise Cancellation", "360° Spatial Audio"],
    description: "realme Buds T300 ANC — 360° spatial audio, 38hr battery, premium sound at mid-range price."
  },
  {
    id: 50, category: "audio", subcategory: "earbuds",
    name: "Samsung Galaxy Buds FE — Graphite",
    price: 5999, originalPrice: 8999, discount: 33,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80",
    cod: true, badge: "Samsung", rating: 4.6, reviews: 5432,
    highlights: ["3-Way Speaker", "Active Noise Cancellation", "30hr Battery", "Ergonomic Comfort Wing", "IPX2"],
    description: "Samsung Galaxy Buds FE — Samsung ka ANC earbuds at affordable price with great bass."
  },

  // ════════════════════════════════════════
  // 🎶 AUDIO — Neckbands
  // ════════════════════════════════════════
  {
    id: 51, category: "audio", subcategory: "neckbands",
    name: "boAt Rockerz 255 Pro+ Neckband — Navy Blue",
    price: 1299, originalPrice: 2999, discount: 57,
    image: "https://images.unsplash.com/photo-1646438596756-58c59de55b40?w=500&q=80",
    cod: true, badge: "Popular", rating: 4.5, reviews: 32451,
    highlights: ["ENx Technology", "60 Hours Battery", "10mm Driver", "ASAP Charge", "IPX5"],
    description: "boAt Rockerz 255 Pro+ — 60 hours battery, ENx voice clarity, fast charge. India's favourite neckband."
  },
  {
    id: 52, category: "audio", subcategory: "neckbands",
    name: "Noise Tune Active Plus Neckband Sport — Black",
    price: 999, originalPrice: 2499, discount: 60,
    image: "https://images.unsplash.com/photo-1646438596756-58c59de55b40?w=500&q=80",
    cod: true, badge: "Sport", rating: 4.3, reviews: 14532,
    highlights: ["50 Hours Battery", "IPX5 Sweat Proof", "Quad Mic ENC", "Fast Charge", "Magnetic Earbuds"],
    description: "Noise Tune Active — gym aur sports ke liye perfect IPX5 neckband with 50hr battery."
  },
  {
    id: 53, category: "audio", subcategory: "neckbands",
    name: "OnePlus Bullets Wireless Z2 ANC Neckband — Magico Black",
    price: 1999, originalPrice: 3999, discount: 50,
    image: "https://images.unsplash.com/photo-1583394293254-4e8a72e8a7bf?w=500&q=80",
    cod: true, badge: "ANC", rating: 4.6, reviews: 8432,
    highlights: ["Active Noise Cancellation", "30hr Battery", "IP55 Rating", "Fast Charge", "Dolby Atmos"],
    description: "OnePlus Bullets Z2 ANC — noise cancellation + Dolby Atmos + 30hr battery. Premium neckband."
  },

  // ════════════════════════════════════════
  // 🎧 AUDIO — Wired Earphones
  // ════════════════════════════════════════
  {
    id: 54, category: "audio", subcategory: "earphones",
    name: "boAt BassHeads 900 Wired Earphones — Black",
    price: 399, originalPrice: 999, discount: 60,
    image: "https://images.unsplash.com/photo-1583394293254-4e8a72e8a7bf?w=500&q=80",
    cod: true, badge: "Bass Boost", rating: 4.3, reviews: 23421,
    highlights: ["10mm Dynamic Driver", "3.5mm Jack", "In-line Mic", "Tangle-Free Cable", "HD Sound"],
    description: "boAt BassHeads 900 — powerful bass, clear mids, mic with mic button. Daily use best."
  },
  {
    id: 55, category: "audio", subcategory: "earphones",
    name: "Type-C Earphones with Mic (Hi-Res Audio)",
    price: 349, originalPrice: 799, discount: 56,
    image: "https://images.unsplash.com/photo-1583394293254-4e8a72e8a7bf?w=500&q=80",
    cod: true, badge: "Hi-Res", rating: 4.2, reviews: 6532,
    highlights: ["Type-C DAC Built-in", "Hi-Res 24bit/96kHz", "Mic + Volume Control", "Ultra Bass", "Compatible All Type-C Phones"],
    description: "Type-C Hi-Res earphones — 3.5mm jack wale purane phones se better sound quality."
  },

  // ════════════════════════════════════════
  // ⌚ SMARTWATCHES
  // ════════════════════════════════════════
  {
    id: 56, category: "accessories", subcategory: "smartwatch",
    name: "boAt Wave Neo 2 Smartwatch — Active Black",
    price: 1499, originalPrice: 3999, discount: 63,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80",
    cod: true, badge: "63% Off!", rating: 4.3, reviews: 21432,
    highlights: ["1.69 inch TFT LCD", "100+ Sports Modes", "SpO2 + Heart Rate", "7 Days Battery", "IP68 Waterproof"],
    description: "boAt Wave Neo 2 — 100+ sports modes, health tracking, 7-day battery. Affordable smartwatch."
  },
  {
    id: 57, category: "accessories", subcategory: "smartwatch",
    name: "Noise ColorFit Ultra 3 Amoled Smartwatch — Jet Black",
    price: 1999, originalPrice: 5999, discount: 67,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80",
    cod: true, badge: "67% Off!", rating: 4.5, reviews: 32143,
    highlights: ["1.96 inch AMOLED", "Bluetooth Calling", "100+ Sports", "100 Watch Faces", "IP68", "Alexa Built-in"],
    description: "Noise ColorFit Ultra 3 — AMOLED display with Bluetooth calling, Alexa. Premium smartwatch."
  },
  {
    id: 58, category: "accessories", subcategory: "smartwatch",
    name: "Fire-Boltt Ninja Call Pro Plus 5G Smartwatch — Black",
    price: 2499, originalPrice: 6999, discount: 64,
    image: "https://images.unsplash.com/photo-1523206489230-c012c64b2b48?w=500&q=80",
    cod: true, badge: "Calling", rating: 4.4, reviews: 15432,
    highlights: ["Bluetooth Calling", "1.83 inch HD Display", "120 Sports Mode", "SpO2/Heart Rate", "7-Day Battery"],
    description: "Fire-Boltt smartwatch with Bluetooth calling. Seedha wrist se call karo!"
  },
];

// Deal of the Day
const dealOfDay = {
  id: 46,
  dealEndTime: new Date().getTime() + (8 * 60 * 60 * 1000 + 45 * 60 * 1000),
};

// Customer Reviews
const reviews = [
  { name: "Ramesh Kumar Choudhary", location: "Tibbi, Rajasthan", rating: 5, text: "Bahut achha store hai! iPhone 14 liya, bilkul original sealed box mila aur delivery same day ho gayi Tibbi mein. Rathore bhai ka kaam ekdum mast hai. Dobara zarur aaunga!", date: "2 din pehle" },
  { name: "Sunita Devi", location: "Suratgarh, Rajasthan", rating: 5, text: "Mera screen toot gaya tha, Rathore Mobile Store le gaye, seedha screen replace karwa liya. Sirf 45 minute mein naya screen lag gaya. Price bhi ekdum fair tha. Highly recommended!", date: "1 hafte pehle" },
  { name: "Vikram Singh Rathore", location: "Tibbi", rating: 5, text: "Nokia keypad phone liya daadi ke liye aur saath mein JBL speaker bhi. Dono original hain. COD se payment ki — no tension! Rathore store pe full trust hai mera.", date: "3 din pehle" },
  { name: "Priya Sharma", location: "Hanumangarh, Rajasthan", rating: 4, text: "boAt earbuds ka deal dekha, WhatsApp pe order kiya, agle din ghar pe deliver ho gaya. Packing bhi ekdum secure thi. Koi damage nahi tha. Very happy with service!", date: "5 din pehle" },
  { name: "Mohan Lal Bishnoi", location: "Tibbi, Rajasthan", rating: 5, text: "Samsung Galaxy S24 liya. Bill mila, warranty card mila, sealed box tha. 100% genuine product. Kahin aur se sasta quote mila tha lekin main Rathore bhai pe hi trust karta hoon!", date: "1 hafte pehle" },
  { name: "Kavita Meena", location: "Rawatsar, Rajasthan", rating: 5, text: "Smartwatch aur cover dono liye — dono original the aur price bhi market se kam tha. Rathore ji ne personally consult kiya konsa better rahega. Aisa personal service bahut rare hai!", date: "4 din pehle" },
];
