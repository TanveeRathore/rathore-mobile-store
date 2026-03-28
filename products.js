// ============================================================
//   RATHORE MOBILE STORE - PRODUCT CATALOG
//   Edit prices, names, and discounts here easily!
// ============================================================

const WHATSAPP_NUMBER = "919610007800";

const products = [
  // ── SMARTPHONES ─────────────────────────────────────────
  {
    id: 1, category: "smartphones", subcategory: "iphone",
    name: "iPhone 15 Pro Max",
    price: 159999, originalPrice: 179999, discount: 11,
    image: "https://images.unsplash.com/photo-1728527428908-2dc0e3a87e08?w=400&q=80",
    cod: true, badge: "Bestseller", rating: 4.9, reviews: 320,
  },
  {
    id: 2, category: "smartphones", subcategory: "iphone",
    name: "iPhone 14",
    price: 79999, originalPrice: 89999, discount: 11,
    image: "https://images.unsplash.com/photo-1678685888221-cda773a3dcdb?w=400&q=80",
    cod: true, badge: "Hot Deal", rating: 4.8, reviews: 210,
  },
  {
    id: 3, category: "smartphones", subcategory: "samsung",
    name: "Samsung Galaxy S24 Ultra",
    price: 134999, originalPrice: 149999, discount: 10,
    image: "https://images.unsplash.com/photo-1706216189234-2ec1e7b67b29?w=400&q=80",
    cod: true, badge: "New", rating: 4.8, reviews: 180,
  },
  {
    id: 4, category: "smartphones", subcategory: "samsung",
    name: "Samsung Galaxy A55",
    price: 38999, originalPrice: 44999, discount: 13,
    image: "https://images.unsplash.com/photo-1610945264803-c22b62d2a7b3?w=400&q=80",
    cod: true, badge: "", rating: 4.6, reviews: 95,
  },
  {
    id: 5, category: "smartphones", subcategory: "budget",
    name: "Redmi Note 13 Pro+",
    price: 29999, originalPrice: 33999, discount: 12,
    image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",
    cod: true, badge: "Popular", rating: 4.5, reviews: 450,
  },
  {
    id: 6, category: "smartphones", subcategory: "budget",
    name: "Vivo V30 Pro",
    price: 42999, originalPrice: 48999, discount: 12,
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&q=80",
    cod: true, badge: "", rating: 4.4, reviews: 130,
  },
  {
    id: 7, category: "smartphones", subcategory: "budget",
    name: "Oppo Reno 12 Pro",
    price: 39999, originalPrice: 45999, discount: 13,
    image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&q=80",
    cod: true, badge: "", rating: 4.4, reviews: 98,
  },
  {
    id: 8, category: "smartphones", subcategory: "budget",
    name: "Redmi 13C",
    price: 9999, originalPrice: 11999, discount: 17,
    image: "https://images.unsplash.com/photo-1546054454-aa26e2b734c7?w=400&q=80",
    cod: true, badge: "Budget King", rating: 4.2, reviews: 600,
  },

  // ── KEYPAD PHONES ────────────────────────────────────────
  {
    id: 9, category: "keypad", subcategory: "nokia",
    name: "Nokia 110 4G",
    price: 2299, originalPrice: 2799, discount: 18,
    image: "https://images.unsplash.com/photo-1601972599720-36938d4ecd31?w=400&q=80",
    cod: true, badge: "Classic", rating: 4.3, reviews: 200,
  },
  {
    id: 10, category: "keypad", subcategory: "samsung",
    name: "Samsung Guru Music 2",
    price: 1899, originalPrice: 2299, discount: 17,
    image: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=400&q=80",
    cod: true, badge: "", rating: 4.1, reviews: 150,
  },
  {
    id: 11, category: "keypad", subcategory: "itel",
    name: "Itel IT2163",
    price: 1299, originalPrice: 1599, discount: 19,
    image: "https://images.unsplash.com/photo-1585155770447-2f66e2a397b5?w=400&q=80",
    cod: true, badge: "Best Value", rating: 4.0, reviews: 88,
  },

  // ── ACCESSORIES ──────────────────────────────────────────
  {
    id: 12, category: "accessories", subcategory: "covers",
    name: "Premium Silicone Cover (Universal)",
    price: 299, originalPrice: 499, discount: 40,
    image: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=400&q=80",
    cod: true, badge: "Top Pick", rating: 4.5, reviews: 800,
  },
  {
    id: 13, category: "accessories", subcategory: "covers",
    name: "Shockproof Armor Case",
    price: 499, originalPrice: 799, discount: 38,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&q=80",
    cod: true, badge: "", rating: 4.4, reviews: 320,
  },
  {
    id: 14, category: "accessories", subcategory: "screenguard",
    name: "Gorilla Glass Screen Guard",
    price: 199, originalPrice: 399, discount: 50,
    image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=400&q=80",
    cod: true, badge: "50% Off!", rating: 4.6, reviews: 1200,
  },
  {
    id: 15, category: "accessories", subcategory: "cables",
    name: "Original 65W Fast Charging Cable (Type-C)",
    price: 399, originalPrice: 599, discount: 33,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
    cod: true, badge: "", rating: 4.7, reviews: 550,
  },
  {
    id: 16, category: "accessories", subcategory: "chargers",
    name: "33W Fast Charger Adapter",
    price: 599, originalPrice: 899, discount: 33,
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=400&q=80",
    cod: true, badge: "Fast Charge", rating: 4.7, reviews: 430,
  },
  {
    id: 17, category: "accessories", subcategory: "chargers",
    name: "65W GaN Turbo Charger",
    price: 999, originalPrice: 1499, discount: 33,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=400&q=80",
    cod: true, badge: "Pro", rating: 4.8, reviews: 210,
  },

  // ── AUDIO ────────────────────────────────────────────────
  {
    id: 18, category: "audio", subcategory: "speakers",
    name: "JBL Go 3 Bluetooth Speaker",
    price: 2999, originalPrice: 3999, discount: 25,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    cod: true, badge: "JBL Original", rating: 4.8, reviews: 650,
  },
  {
    id: 19, category: "audio", subcategory: "speakers",
    name: "boAt Stone 352 Bluetooth Speaker",
    price: 1499, originalPrice: 2499, discount: 40,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&q=80",
    cod: true, badge: "40% Off!", rating: 4.6, reviews: 890,
  },
  {
    id: 20, category: "audio", subcategory: "neckbands",
    name: "boAt Rockerz 255 Pro+ Neckband",
    price: 1299, originalPrice: 1999, discount: 35,
    image: "https://images.unsplash.com/photo-1646438596756-58c59de55b40?w=400&q=80",
    cod: true, badge: "Popular", rating: 4.5, reviews: 1100,
  },
  {
    id: 21, category: "audio", subcategory: "earbuds",
    name: "boAt Airdopes 141 TWS Earbuds",
    price: 999, originalPrice: 1999, discount: 50,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&q=80",
    cod: true, badge: "Half Price!", rating: 4.4, reviews: 2300,
  },
  {
    id: 22, category: "audio", subcategory: "earbuds",
    name: "Noise Buds VS104 Earbuds",
    price: 799, originalPrice: 1299, discount: 38,
    image: "https://images.unsplash.com/photo-1637200257426-47636e1949be?w=400&q=80",
    cod: true, badge: "", rating: 4.3, reviews: 780,
  },
  {
    id: 23, category: "audio", subcategory: "earphones",
    name: "Original Wired Earphones (Type-C)",
    price: 299, originalPrice: 499, discount: 40,
    image: "https://images.unsplash.com/photo-1583394293254-4e8a72e8a7bf?w=400&q=80",
    cod: true, badge: "", rating: 4.2, reviews: 420,
  },
];

// Deal of the Day product (featured)
const dealOfDay = {
  id: 21,
  dealEndTime: new Date().getTime() + (9 * 60 * 60 * 1000 + 30 * 60 * 1000), // 9hr 30min from now
};

// Reviews
const reviews = [
  { name: "Ramesh Choudhary", location: "Tibbi, Rajasthan", rating: 5, text: "Bahut achha store hai! iPhone 14 liya, bilkul original mila aur delivery bhi same day ho gayi. Rathore bhai ka kaam ekdum mast hai.", date: "2 din pehle" },
  { name: "Sunita Devi", location: "Suratgarh, Rajasthan", rating: 5, text: "Mera screen toot gaya tha, Rathore Mobile Store pe le gaye, sirf 1 ghante mein fix ho gaya. Price bhi fair tha. Highly recommended!", date: "1 hafte pehle" },
  { name: "Vikram Singh Rathore", location: "Tibbi", rating: 5, text: "Nokia keypad phone liya daadi ke liye. Bahut badhiya quality aur COD bhi available tha. Trust worthy shop!", date: "3 din pehle" },
  { name: "Priya Sharma", location: "Hanumangarh, Rajasthan", rating: 4, text: "JBL speaker liya WhatsApp pe order karke, next day deliver ho gaya Tibbi mein. Great experience!", date: "5 din pehle" },
  { name: "Mohan Lal Bishnoi", location: "Tibbi, Rajasthan", rating: 5, text: "Samsung S24 Ultra liya. Puri tarah genuine product mila. Bhai log trust kar sakte ho is store pe!", date: "1 hafte pehle" },
  { name: "Kavita Meena", location: "Rawatsar, Rajasthan", rating: 5, text: "boAt earbuds ka deal dekha, turant order kar liya. Packing bhi achhi thi aur product 100% original. Shukriya Rathore ji!", date: "4 din pehle" },
];
