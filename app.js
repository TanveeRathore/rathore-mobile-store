/* ══════════════════════════════════════════════════
   RATHORE MOBILE STORE — APP LOGIC V2
══════════════════════════════════════════════════ */

// ── STATE ────────────────────────────────────────
let cart = JSON.parse(localStorage.getItem('rms-cart') || '[]');
let currentFilter = 'all';
let currentSub = 'all';
let currentSearch = '';
let localProducts = JSON.parse(localStorage.getItem('rms-prices') || 'null') || products;

// ── HELPERS ──────────────────────────────────────
const formatPrice = p => '₹' + p.toLocaleString('en-IN');

function openWhatsApp(name, price) {
  const msg = price
    ? `Hello Rathore Mobile Store! 😊\n\nMujhe *${name}* khareedna hai — *${formatPrice(price)}*\n\n✅ COD Chahiye\n📍 Location: Tibbi / Rajasthan\n\nPlease confirm karein. Dhanyawad! 🙏`
    : `Hello Rathore Mobile Store! 😊\n\n*${name}* ke baare mein jaankari chahiye.\n\nDhanyawad! 🙏`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}
const saveCart = () => localStorage.setItem('rms-cart', JSON.stringify(cart));

// ── LOADER ───────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    setTimeout(() => document.getElementById('loader').remove(), 600);
  }, 2200);
});

// ── SCROLL OBSERVER ──────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // counter animation
      entry.target.querySelectorAll('[data-count]').forEach(animateCount);
    }
  });
}, { threshold: 0.12 });

function observeRevealElements() {
  document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale,.stagger').forEach(el => {
    el.classList.remove('visible');
    observer.observe(el);
  });
}

// ── COUNTER ANIMATION ────────────────────────────
function animateCount(el) {
  if (el.dataset.animated) return;
  el.dataset.animated = 'true';
  const target = parseFloat(el.dataset.count);
  const isDecimal = target % 1 !== 0;
  const duration = 2000;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;
    el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = isDecimal ? target.toFixed(1) : target.toLocaleString();
  };
  requestAnimationFrame(step);
}

// ── HEADER SCROLL ────────────────────────────────
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ── CART ─────────────────────────────────────────
function addToCart(id) {
  const p = localProducts.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(x => x.id === id);
  if (ex) ex.qty++; else cart.push({ ...p, qty: 1 });
  saveCart(); updateCartUI(); updateCartCount();
  const badge = document.getElementById('cart-count');
  badge.classList.remove('bump');
  void badge.offsetWidth;
  badge.classList.add('bump');
  const btn = document.querySelector(`[data-cart-id="${id}"]`);
  if (btn) {
    btn.classList.add('added');
    btn.innerHTML = '<i class="fas fa-check"></i> Added!';
    setTimeout(() => { btn.classList.remove('added'); btn.innerHTML = '<i class="fas fa-cart-plus"></i> Add'; }, 1500);
  }
}

function removeFromCart(id) { cart = cart.filter(x => x.id !== id); saveCart(); updateCartUI(); updateCartCount(); }
function changeQty(id, d) {
  const item = cart.find(x => x.id === id);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) removeFromCart(id); else { saveCart(); updateCartUI(); updateCartCount(); }
}

function updateCartCount() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById('cart-count').textContent = total;
}

function updateCartUI() {
  const container = document.getElementById('cart-items');
  const footer = document.getElementById('cart-footer');
  if (!cart.length) {
    container.innerHTML = '<div class="cart-empty"><i class="fas fa-bag-shopping"></i><p>Cart is empty</p></div>';
    footer.style.display = 'none'; return;
  }
  footer.style.display = 'block';
  document.getElementById('cart-total').textContent = formatPrice(cart.reduce((s, i) => s + i.price * i.qty, 0));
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
      <button class="cart-item-del" onclick="removeFromCart(${item.id})"><i class="fas fa-trash-alt"></i></button>
    </div>`).join('');
}

function checkoutWhatsApp() {
  if (!cart.length) return;
  const lines = cart.map(i => `• ${i.name} × ${i.qty} = ${formatPrice(i.price * i.qty)}`).join('\n');
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const msg = `Hello Rathore Mobile Store! 🛒\n\nMera Order:\n${lines}\n\n*Total: ${formatPrice(total)}*\n\n✅ COD Chahiye\n📍 Delivery: Tibbi / Rajasthan\n\nPlease confirm karein. Dhanyawad! 🙏`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
}

// ── RENDER PRODUCTS ──────────────────────────────
const renderStars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

function getFiltered() {
  return localProducts.filter(p => {
    const c = currentFilter === 'all' || p.category === currentFilter;
    const s = currentSub === 'all' || p.subcategory === currentSub;
    const q = !currentSearch || p.name.toLowerCase().includes(currentSearch.toLowerCase());
    return c && s && q;
  });
}

function renderProducts() {
  const grid = document.getElementById('product-grid');
  const filtered = getFiltered();
  document.getElementById('product-count').textContent = `${filtered.length} Products`;
  const titles = { all:'All Products', smartphones:'📱 Smartphones', keypad:'📟 Keypad Phones', accessories:'🎒 Accessories', audio:'🎵 Audio Store' };
  document.getElementById('section-title').textContent = titles[currentFilter] || 'Search Results';

  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1;text-align:center;padding:4rem;color:var(--text2)"><i class="fas fa-search" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:.3"></i><p>Koi product nahi mila. Doosra search karein.</p></div>';
    return;
  }
  grid.innerHTML = filtered.map((p, i) => `
    <div class="product-card reveal-scale" style="transition-delay:${i * 0.05}s">
      <div class="card-badge-wrap">
        <span class="badge-pill offer">${p.discount}% OFF</span>
        ${p.cod ? '<span class="badge-pill cod">COD ✓</span>' : ''}
        ${p.badge ? `<span class="badge-pill label">${p.badge}</span>` : ''}
      </div>
      <div class="card-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='images/banner2.png'"/>
        <button class="add-to-cart-float" onclick="addToCart(${p.id})" title="Add to Cart">
          <i class="fas fa-plus"></i>
        </button>
      </div>
      <div class="card-body">
        <div class="card-cat">${p.category} › ${p.subcategory}</div>
        <div class="card-name">${p.name}</div>
        <div class="card-rating">
          <span class="stars">${renderStars(p.rating)}</span>
          <span class="rating-count">${p.rating} (${p.reviews.toLocaleString()})</span>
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
          <button class="btn-wa" onclick="openWhatsApp('${p.name.replace(/'/g,"\\'")}',${p.price})">
            <i class="fab fa-whatsapp"></i> Buy
          </button>
        </div>
      </div>
    </div>`).join('');
  observeRevealElements();
}

// ── SUBFILTERS ───────────────────────────────────
const sfMap = {
  smartphones:[{v:'all',l:'All Models'},{v:'iphone',l:'🍎 iPhone'},{v:'samsung',l:'📱 Samsung'},{v:'budget',l:'💰 Budget Android'}],
  keypad:[{v:'all',l:'All'},{v:'nokia',l:'Nokia'},{v:'samsung',l:'Samsung'},{v:'itel',l:'Itel'}],
  accessories:[{v:'all',l:'All'},{v:'covers',l:'🎒 Covers'},{v:'screenguard',l:'🛡️ Screen Guard'},{v:'cables',l:'🔌 Cables'},{v:'chargers',l:'⚡ Chargers'},{v:'powerbank',l:'🔋 Power Bank'},{v:'smartwatch',l:'⌚ Smartwatch'}],
  audio:[{v:'all',l:'All'},{v:'speakers',l:'🔊 Speakers'},{v:'neckbands',l:'🎶 Neckbands'},{v:'earbuds',l:'🎧 Earbuds'},{v:'earphones',l:'🎵 Earphones'}],
};

function renderSubFilter() {
  const c = document.getElementById('sub-filter');
  const f = sfMap[currentFilter];
  if (!f) { c.innerHTML = ''; return; }
  c.innerHTML = f.map(x => `<button class="sub-btn ${currentSub===x.v?'active':''}" onclick="setSubFilter('${x.v}')">${x.l}</button>`).join('');
}
function setSubFilter(v) { currentSub = v; renderSubFilter(); renderProducts(); }

function filterProducts(cat) {
  currentFilter = cat; currentSub = 'all';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === cat));
  renderSubFilter(); renderProducts();
  if (cat === 'repair') { scrollToRepair(); return; }
  document.getElementById('products').scrollIntoView({ behavior:'smooth', block:'start' });
}

// ── SLIDER ───────────────────────────────────────
let slideIdx = 0;
const SLIDES = 3;
function goTo(n) {
  slideIdx = (n + SLIDES) % SLIDES;
  document.getElementById('slider-track').style.transform = `translateX(-${slideIdx * 100}%)`;
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i === slideIdx));
}
function initSlider() {
  const dots = document.getElementById('slider-dots');
  for (let i = 0; i < SLIDES; i++) {
    const d = document.createElement('div');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.onclick = () => goTo(i); dots.appendChild(d);
  }
  document.getElementById('slider-prev').onclick = () => goTo(slideIdx - 1);
  document.getElementById('slider-next').onclick = () => goTo(slideIdx + 1);
  setInterval(() => goTo(slideIdx + 1), 5000);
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
        <h3>${deal.name}</h3>
        <div class="card-rating"><span class="stars">${renderStars(deal.rating)}</span> <span class="rating-count">${deal.rating} (${deal.reviews.toLocaleString()} reviews)</span></div>
        <div class="deal-card-price-row">
          <span class="deal-card-price">${formatPrice(deal.price)}</span>
          <span class="deal-card-original">${formatPrice(deal.originalPrice)}</span>
          <span class="deal-card-disc">Save ${deal.discount}%</span>
        </div>
        <p style="color:var(--text2);font-size:.88rem;margin-bottom:1.5rem">✅ COD Available &nbsp;|&nbsp; 🚚 Fast Delivery in Tibbi & Rajasthan</p>
        <div style="display:flex;gap:.9rem;flex-wrap:wrap">
          <button class="btn-cart" style="padding:.75rem 1.6rem;border-radius:12px" onclick="addToCart(${deal.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button>
          <button class="whatsapp-big-btn" onclick="openWhatsApp('${deal.name}',${deal.price})"><i class="fab fa-whatsapp"></i> Buy on WhatsApp</button>
        </div>
      </div>
    </div>`;
}

function startCountdown() {
  function tick() {
    const diff = dealOfDay.dealEndTime - Date.now();
    if (diff <= 0) return;
    document.getElementById('cd-hours').textContent = String(Math.floor(diff/3600000)).padStart(2,'0');
    document.getElementById('cd-mins').textContent = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    document.getElementById('cd-secs').textContent = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
  }
  tick(); setInterval(tick, 1000);
}

// ── REVIEWS ──────────────────────────────────────
function renderReviews() {
  document.getElementById('reviews-grid').innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="review-author">
        <div class="review-avatar">${r.name[0]}</div>
        <div><div class="review-name">${r.name}</div><div class="review-loc">📍 ${r.location}</div></div>
        <div class="review-date">${r.date}</div>
      </div>
    </div>`).join('');
}

// ── SEARCH ───────────────────────────────────────
function initSearch() {
  document.getElementById('search-btn').onclick = doSearch;
  document.getElementById('search-input').addEventListener('keydown', e => e.key==='Enter' && doSearch());
}
function doSearch() {
  currentSearch = document.getElementById('search-input').value.trim();
  currentFilter = document.getElementById('search-category-select').value;
  currentSub = 'all';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.toggle('active', b.dataset.cat===currentFilter));
  renderSubFilter(); renderProducts();
  document.getElementById('products').scrollIntoView({ behavior:'smooth', block:'start' });
}

// ── CART SIDEBAR ─────────────────────────────────
function initCartSidebar() {
  document.getElementById('cart-btn').onclick = () => { document.getElementById('cart-sidebar').classList.add('open'); document.getElementById('cart-overlay').classList.add('open'); };
  document.getElementById('close-cart').onclick = closeCart;
  document.getElementById('cart-overlay').onclick = closeCart;
  document.getElementById('checkout-btn').onclick = checkoutWhatsApp;
}
function closeCart() { document.getElementById('cart-sidebar').classList.remove('open'); document.getElementById('cart-overlay').classList.remove('open'); }

// ── ADMIN ─────────────────────────────────────────
function initAdmin() {
  document.getElementById('admin-fab').onclick = openAdmin;
  document.getElementById('close-admin').onclick = closeAdmin;
  document.getElementById('admin-overlay').onclick = closeAdmin;
  document.getElementById('admin-save-btn').onclick = saveAdmin;
}
function openAdmin() {
  document.getElementById('admin-product-list').innerHTML = localProducts.map(p => `
    <div class="admin-row">
      <span class="admin-row-name">${p.name}</span>
      <input class="admin-price-input" type="number" id="ap-${p.id}" value="${p.price}" min="0"/>
    </div>`).join('');
  document.getElementById('admin-panel').classList.add('open');
  document.getElementById('admin-overlay').classList.add('open');
}
function closeAdmin() { document.getElementById('admin-panel').classList.remove('open'); document.getElementById('admin-overlay').classList.remove('open'); }
function saveAdmin() {
  localProducts = localProducts.map(p => { const inp = document.getElementById(`ap-${p.id}`); if (inp) p.price = parseInt(inp.value)||p.price; return p; });
  localStorage.setItem('rms-prices', JSON.stringify(localProducts));
  closeAdmin(); renderProducts(); renderDeal();
  const btn = document.getElementById('admin-save-btn');
  btn.innerHTML = '<i class="fas fa-check"></i> Saved!';
  setTimeout(() => btn.innerHTML = '<i class="fas fa-save"></i> Save All Changes', 2000);
}

// ── CAT NAV ───────────────────────────────────────
function initCatNav() {
  document.querySelectorAll('.cat-btn').forEach(btn => btn.onclick = () => filterProducts(btn.dataset.cat));
}

// ── HELPERS ──────────────────────────────────────
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function scrollToRepair() { document.getElementById('repair').scrollIntoView({ behavior: 'smooth' }); }

// ── INIT ─────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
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
  observeRevealElements();
});
