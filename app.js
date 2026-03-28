/* ══════════════════════════════════════════════════
   RATHORE MOBILE STORE — APP LOGIC
══════════════════════════════════════════════════ */

// ── STATE ────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('rms-cart') || '[]');
let currentFilter = 'all';
let currentSub = 'all';
let currentSearch = '';
let localProducts = JSON.parse(localStorage.getItem('rms-prices') || 'null') || products;

// ── HELPERS ──────────────────────────────────────
function formatPrice(p) { return '₹' + p.toLocaleString('en-IN'); }

function openWhatsApp(productName, price) {
  const msg = price
    ? `Hello Rathore Mobile Store! 😊\n\nMujhe *${productName}* khareedna hai jo ki *${formatPrice(price)}* ka hai.\n\nCOD Available hai kya? Please confirm karein.\n\nDhanyawad! 🙏`
    : `Hello Rathore Mobile Store! 😊\n\n*${productName}* ke baare mein jaankari chahiye.\n\nDhanyawad! 🙏`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

function saveCart() { localStorage.setItem('rms-cart', JSON.stringify(cart)); }

// ── CART FUNCTIONS ───────────────────────────────
function addToCart(productId) {
  const p = localProducts.find(x => x.id === productId);
  if (!p) return;
  const existing = cart.find(x => x.id === productId);
  if (existing) { existing.qty++; } else { cart.push({ ...p, qty: 1 }); }
  saveCart();
  updateCartUI();
  updateCartCount();
  const btn = document.querySelector(`[data-cart-id="${productId}"]`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = '<i class="fas fa-check"></i> Added';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.innerHTML = '<i class="fas fa-cart-plus"></i> Add';
    }, 1500);
  }
}

function removeFromCart(productId) {
  cart = cart.filter(x => x.id !== productId);
  saveCart(); updateCartUI(); updateCartCount();
}

function changeQty(productId, delta) {
  const item = cart.find(x => x.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else { saveCart(); updateCartUI(); updateCartCount(); }
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
}

function updateCartUI() {
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  if (cart.length === 0) {
    container.innerHTML = '<div class="cart-empty"><i class="fas fa-cart-shopping"></i><p>Cart is empty</p></div>';
    footer.style.display = 'none';
    return;
  }
  footer.style.display = 'block';
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cart-total').textContent = formatPrice(total);

  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="cart-item-img" src="${item.image}" alt="${item.name}" onerror="this.src='images/banner2.png'"/>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${formatPrice(item.price)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
        </div>
      </div>
      <button class="cart-item-del" onclick="removeFromCart(${item.id})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
}

// WhatsApp Checkout
function checkoutWhatsApp() {
  if (cart.length === 0) return;
  const lines = cart.map(i => `• ${i.name} × ${i.qty} = ${formatPrice(i.price * i.qty)}`).join('\n');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const msg = `Hello Rathore Mobile Store! 🛒\n\nMera Order:\n${lines}\n\n*Total: ${formatPrice(total)}*\n\nCOD Available hai? Please confirm karein.\nDelivery: Tibbi, Rajasthan\n\nDhanyawad! 🙏`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ── RENDER PRODUCTS ──────────────────────────────
function renderStars(r) {
  let s = '';
  for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? '★' : '☆';
  return s;
}

function getFilteredProducts() {
  return localProducts.filter(p => {
    const catMatch = currentFilter === 'all' || p.category === currentFilter;
    const subMatch = currentSub === 'all' || p.subcategory === currentSub;
    const searchMatch = !currentSearch || p.name.toLowerCase().includes(currentSearch.toLowerCase());
    return catMatch && subMatch && searchMatch;
  });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const filtered = getFilteredProducts();
  document.getElementById('product-count').textContent = `${filtered.length} Products`;

  const catNames = { all: 'All Products', smartphones: '📱 Smartphones', keypad: '📟 Keypad Phones', accessories: '🎒 Accessories', audio: '🎵 Audio Store' };
  document.getElementById('section-title').textContent = catNames[currentFilter] || 'All Products';

  if (filtered.length === 0) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text2)"><i class="fas fa-search" style="font-size:2rem;margin-bottom:1rem;display:block"></i>No products found.</div>';
    return;
  }

  grid.innerHTML = filtered.map(p => `
    <div class="product-card">
      <div class="card-badge-wrap">
        <span class="badge-pill offer">${p.discount}% OFF</span>
        ${p.cod ? '<span class="badge-pill cod">COD</span>' : ''}
        ${p.badge ? `<span class="badge-pill label">${p.badge}</span>` : ''}
      </div>
      <div class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='images/banner2.png'"/>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category} › ${p.subcategory}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="card-price-row">
          <span class="card-price">${formatPrice(p.price)}</span>
          <span class="card-original">${formatPrice(p.originalPrice)}</span>
          <span class="card-discount">Save ${formatPrice(p.originalPrice - p.price)}</span>
        </div>
        <div class="card-actions">
          <button class="btn-cart" data-cart-id="${p.id}" onclick="addToCart(${p.id})">
            <i class="fas fa-cart-plus"></i> Add
          </button>
          <button class="btn-wa" onclick="openWhatsApp('${p.name.replace(/'/g,"\\'")}', ${p.price})">
            <i class="fab fa-whatsapp"></i> Buy
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// ── SUBFILTERS ───────────────────────────────────
const subFilterMap = {
  smartphones: [{ v: 'all', l: 'All' }, { v: 'iphone', l: 'iPhone' }, { v: 'samsung', l: 'Samsung' }, { v: 'budget', l: 'Budget' }],
  keypad: [{ v: 'all', l: 'All' }, { v: 'nokia', l: 'Nokia' }, { v: 'samsung', l: 'Samsung' }, { v: 'itel', l: 'Itel' }],
  accessories: [{ v: 'all', l: 'All' }, { v: 'covers', l: 'Covers' }, { v: 'screenguard', l: 'Screen Guard' }, { v: 'cables', l: 'Cables' }, { v: 'chargers', l: 'Chargers' }],
  audio: [{ v: 'all', l: 'All' }, { v: 'speakers', l: 'Speakers' }, { v: 'neckbands', l: 'Neckbands' }, { v: 'earbuds', l: 'Earbuds' }, { v: 'earphones', l: 'Earphones' }],
};

function renderSubFilter() {
  const container = document.getElementById('sub-filter');
  const filters = subFilterMap[currentFilter];
  if (!filters) { container.innerHTML = ''; return; }
  container.innerHTML = filters.map(f => `
    <button class="sub-btn ${currentSub === f.v ? 'active' : ''}"
      onclick="setSubFilter('${f.v}')">${f.l}</button>
  `).join('');
}

function setSubFilter(val) {
  currentSub = val;
  renderSubFilter();
  renderProducts();
}

// ── CATEGORY FILTER ──────────────────────────────
function filterProducts(cat) {
  currentFilter = cat;
  currentSub = 'all';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  renderSubFilter();
  renderProducts();
  if (cat === 'repair') { scrollToRepair(); return; }
  document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── HERO SLIDER ──────────────────────────────────
let slideIndex = 0;
const slideCount = 3;

function goToSlide(n) {
  slideIndex = (n + slideCount) % slideCount;
  document.getElementById('slider-track').style.transform = `translateX(-${slideIndex * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === slideIndex));
}

function initSlider() {
  const dotsEl = document.getElementById('slider-dots');
  for (let i = 0; i < slideCount; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goToSlide(i);
    dotsEl.appendChild(d);
  }
  document.getElementById('slider-prev').onclick = () => goToSlide(slideIndex - 1);
  document.getElementById('slider-next').onclick = () => goToSlide(slideIndex + 1);
  setInterval(() => goToSlide(slideIndex + 1), 4500);
}

// ── DEAL OF THE DAY ──────────────────────────────
function renderDeal() {
  const deal = localProducts.find(p => p.id === dealOfDay.id);
  if (!deal) return;
  document.getElementById('deal-product').innerHTML = `
    <div class="deal-card">
      <img class="deal-card-img" src="${deal.image}" alt="${deal.name}" onerror="this.src='images/banner2.png'"/>
      <div class="deal-card-info">
        <div class="card-cat">${deal.category} › ${deal.subcategory}</div>
        <h3 class="deal-card-name">${deal.name}</h3>
        <div class="card-rating"><span class="stars">${renderStars(deal.rating)}</span> <span class="rating-count">${deal.rating} (${deal.reviews} reviews)</span></div>
        <div class="deal-card-price-row">
          <span class="deal-card-price">${formatPrice(deal.price)}</span>
          <span class="deal-card-original">${formatPrice(deal.originalPrice)}</span>
          <span class="deal-card-disc">${deal.discount}% OFF</span>
        </div>
        <p style="color:var(--text2);font-size:.88rem;margin-bottom:1.2rem">💚 COD Available &nbsp;|&nbsp; 🚚 Fast Delivery in Tibbi & Rajasthan</p>
        <div style="display:flex;gap:.8rem;flex-wrap:wrap">
          <button class="btn-cart" style="padding:.7rem 1.4rem" onclick="addToCart(${deal.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button>
          <button class="whatsapp-big-btn" onclick="openWhatsApp('${deal.name}',${deal.price})"><i class="fab fa-whatsapp"></i> Buy on WhatsApp</button>
        </div>
      </div>
    </div>
  `;
}

function startCountdown() {
  function tick() {
    const now = new Date().getTime();
    const diff = dealOfDay.dealEndTime - now;
    if (diff <= 0) { document.getElementById('countdown').innerHTML = '<span style="color:var(--gold)">Deal Ended!</span>'; return; }
    const h = Math.floor(diff / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    document.getElementById('cd-hours').textContent = String(h).padStart(2, '0');
    document.getElementById('cd-mins').textContent = String(m).padStart(2, '0');
    document.getElementById('cd-secs').textContent = String(s).padStart(2, '0');
  }
  tick(); setInterval(tick, 1000);
}

// ── REVIEWS ──────────────────────────────────────
function renderReviews() {
  document.getElementById('reviews-grid').innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.name[0]}</div>
        <div><div class="review-name">${r.name}</div><div class="review-loc">📍 ${r.location}</div></div>
        <div class="review-date">${r.date}</div>
      </div>
    </div>
  `).join('');
}

// ── SEARCH ───────────────────────────────────────
function initSearch() {
  document.getElementById('search-btn').onclick = doSearch;
  document.getElementById('search-input').addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
}

function doSearch() {
  const q = document.getElementById('search-input').value.trim();
  const cat = document.getElementById('search-category-select').value;
  currentSearch = q;
  currentFilter = cat || 'all';
  currentSub = 'all';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === currentFilter));
  renderSubFilter();
  renderProducts();
  document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── CART SIDEBAR TOGGLE ──────────────────────────
function initCartSidebar() {
  document.getElementById('cart-btn').onclick = () => { document.getElementById('cart-sidebar').classList.add('open'); document.getElementById('cart-overlay').classList.add('open'); };
  document.getElementById('close-cart').onclick = closeCart;
  document.getElementById('cart-overlay').onclick = closeCart;
  document.getElementById('checkout-btn').onclick = checkoutWhatsApp;
}

function closeCart() {
  document.getElementById('cart-sidebar').classList.remove('open');
  document.getElementById('cart-overlay').classList.remove('open');
}

// ── ADMIN PANEL ──────────────────────────────────
function initAdmin() {
  document.getElementById('admin-fab').onclick = openAdmin;
  document.getElementById('close-admin').onclick = closeAdmin;
  document.getElementById('admin-overlay').onclick = closeAdmin;
  document.getElementById('admin-save-btn').onclick = saveAdminChanges;
}

function openAdmin() {
  const list = document.getElementById('admin-product-list');
  list.innerHTML = localProducts.map(p => `
    <div class="admin-row">
      <span class="admin-row-name">${p.name}</span>
      <input class="admin-price-input" type="number" id="admin-price-${p.id}" value="${p.price}" min="0"/>
    </div>
  `).join('');
  document.getElementById('admin-panel').classList.add('open');
  document.getElementById('admin-overlay').classList.add('open');
}

function closeAdmin() {
  document.getElementById('admin-panel').classList.remove('open');
  document.getElementById('admin-overlay').classList.remove('open');
}

function saveAdminChanges() {
  localProducts = localProducts.map(p => {
    const inp = document.getElementById(`admin-price-${p.id}`);
    if (inp) p.price = parseInt(inp.value) || p.price;
    return p;
  });
  localStorage.setItem('rms-prices', JSON.stringify(localProducts));
  closeAdmin();
  renderProducts();
  renderDeal();
  const btn = document.getElementById('admin-save-btn');
  btn.innerHTML = '<i class="fas fa-check"></i> Saved!';
  setTimeout(() => { btn.innerHTML = '<i class="fas fa-save"></i> Save All Changes'; }, 2000);
}

// ── CATEGORY NAV CLICKS ──────────────────────────
function initCatNav() {
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.onclick = () => filterProducts(btn.dataset.cat);
  });
}

// ── SCROLL HELPERS ───────────────────────────────
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function scrollToRepair() { document.getElementById('repair').scrollIntoView({ behavior: 'smooth' }); }

// ── INIT ──────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  initSlider();
  renderProducts();
  renderSubFilter();
  renderDeal();
  startCountdown();
  renderReviews();
  updateCartUI();
  updateCartCount();
  initCartSidebar();
  initAdmin();
  initCatNav();
  initSearch();
});
