// ============================================================
//  LUXE — Application Logic
// ============================================================

/* ── State ─────────────────────────────────────────────── */
const state = {
  cart: JSON.parse(localStorage.getItem('luxe_cart') || '[]'),
  currentPage: 'home',
  catalogFilter: 'all',
  catalogSort: 'default',
  catalogView: 'grid',
  visibleCount: 12,
  wishlist: new Set(JSON.parse(localStorage.getItem('luxe_wishlist') || '[]'))
};

/* ── DOM Ready ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initNav();
  initRouter();
  initSearch();
  initCart();
  initHomeProducts();
  initFeatured();
  initCatalog();
  initAbout();
  initNewsletter();
  initAnimations();
  initCounters();
  updateCartCount();
});

/* ── LOADER ─────────────────────────────────────────────── */
function initLoader() {
  const fill = document.getElementById('loader-fill');
  const loader = document.getElementById('loader');
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) { progress = 100; clearInterval(interval); setTimeout(() => { loader.classList.add('hidden'); }, 300); }
    fill.style.width = progress + '%';
  }, 120);
}

/* ── CURSOR ─────────────────────────────────────────────── */
function initCursor() {
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');
  let fx = 0, fy = 0, cx = 0, cy = 0;
  document.addEventListener('mousemove', e => { cx = e.clientX; cy = e.clientY; cursor.style.left = cx + 'px'; cursor.style.top = cy + 'px'; });
  (function animFollower() {
    fx += (cx - fx) * 0.12; fy += (cy - fy) * 0.12;
    follower.style.left = fx + 'px'; follower.style.top = fy + 'px';
    requestAnimationFrame(animFollower);
  })();
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; follower.style.opacity = '1'; });
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; follower.style.opacity = '0'; });
}

/* ── NAV ─────────────────────────────────────────────────── */
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => { nav.classList.toggle('scrolled', window.scrollY > 50); });
  document.getElementById('navHamburger').addEventListener('click', () => {
    document.getElementById('navMobile').classList.toggle('open');
  });
  // Footer route links
  document.querySelectorAll('[data-route]').forEach(el => {
    el.addEventListener('click', e => {
      e.preventDefault();
      const route = el.dataset.route;
      if (route) navigateTo(route);
    });
  });
}

/* ── ROUTER ─────────────────────────────────────────────── */
function initRouter() {
  window.addEventListener('hashchange', () => {
    const hash = location.hash.replace('#', '') || 'home';
    showPage(hash);
  });
  const initial = location.hash.replace('#', '') || 'home';
  showPage(initial);
}

function navigateTo(page) {
  location.hash = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showPage(page) {
  // Map 'catalog','featured','about','home','detail' etc.
  const validPages = ['home','catalog','featured','about','detail'];
  const target = validPages.includes(page) ? page : 'home';
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const el = document.getElementById('page-' + target);
  if (el) el.classList.add('active');
  // Update nav links
  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.route === target || (target === 'home' && l.dataset.route === 'home'));
  });
  state.currentPage = target;
  document.getElementById('navMobile').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'instant' });
  initAnimations();
}

/* ── SEARCH ─────────────────────────────────────────────── */
function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  document.getElementById('searchToggle').addEventListener('click', () => { overlay.classList.add('open'); setTimeout(() => input.focus(), 200); });
  document.getElementById('searchClose').addEventListener('click', () => { overlay.classList.remove('open'); input.value = ''; results.innerHTML = ''; });
  overlay.addEventListener('click', e => { if (e.target === overlay) { overlay.classList.remove('open'); } });
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { results.innerHTML = ''; return; }
    const found = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    results.innerHTML = found.slice(0, 6).map(p => `
      <div class="search-result-item" onclick="openProductDetail(${p.id}); document.getElementById('searchOverlay').classList.remove('open'); document.getElementById('searchInput').value=''; document.getElementById('searchResults').innerHTML='';">
        <div class="search-result-thumb" style="background:${p.bg}">${p.emoji}</div>
        <div class="search-result-info"><strong>${p.name}</strong><span>$${p.price.toLocaleString()}</span></div>
      </div>
    `).join('') || '<p style="color:var(--text3);font-size:0.85rem;padding:0.5rem">No products found.</p>';
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') overlay.classList.remove('open'); });
}

/* ── CART ─────────────────────────────────────────────────── */
function initCart() {
  const overlay = document.getElementById('cartOverlay');
  const drawer = document.getElementById('cartDrawer');
  const open = () => { overlay.classList.add('open'); drawer.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { overlay.classList.remove('open'); drawer.classList.remove('open'); document.body.style.overflow = ''; };
  document.getElementById('cartToggle').addEventListener('click', open);
  document.getElementById('cartClose').addEventListener('click', close);
  overlay.addEventListener('click', close);
  renderCart();
}

function addToCart(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  const existing = state.cart.find(i => i.id === productId);
  if (existing) { existing.qty++; }
  else { state.cart.push({ id: productId, qty: 1 }); }
  saveCart();
  renderCart();
  updateCartCount();
  showToast(`${product.name} added to cart`, 'success', '🛍️');
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('luxe_cart', JSON.stringify(state.cart));
}

function renderCart() {
  const container = document.getElementById('cartItems');
  const footer = document.getElementById('cartFooter');
  if (!state.cart.length) {
    container.innerHTML = `<div class="cart-empty"><div class="cart-empty-icon">🛍️</div><p>Your cart is empty</p><small>Add something extraordinary</small></div>`;
    footer.style.display = 'none';
    return;
  }
  container.innerHTML = state.cart.map(item => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="cart-item-thumb" style="background:${p.bg}">${p.emoji}</div>
        <div class="cart-item-info">
          <strong>${p.name}</strong>
          <span>Qty: ${item.qty}</span>
        </div>
        <div class="cart-item-price">$${(p.price * item.qty).toLocaleString()}</div>
        <button class="cart-item-remove" onclick="removeFromCart(${p.id})" aria-label="Remove">✕</button>
      </div>
    `;
  }).join('');
  const total = state.cart.reduce((sum, item) => {
    const p = PRODUCTS.find(pr => pr.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
  document.getElementById('cartTotal').textContent = '$' + total.toLocaleString();
  footer.style.display = 'block';
}

function updateCartCount() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  el.textContent = count;
  el.classList.toggle('visible', count > 0);
}

/* ── HOME PRODUCTS ──────────────────────────────────────── */
function initHomeProducts() {
  const grid = document.getElementById('homeProductGrid');
  const featured = PRODUCTS.filter(p => p.badge === 'featured' || p.badge === 'new').slice(0, 8);
  grid.innerHTML = featured.map(p => createProductCard(p)).join('');
  // Category pills on home
  document.querySelectorAll('.cat-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.category;
      const filtered = cat === 'all' ? PRODUCTS.slice(0, 8) : PRODUCTS.filter(p => p.category === cat).slice(0, 8);
      grid.innerHTML = filtered.map(p => createProductCard(p)).join('');
      initAnimations();
    });
  });
}

/* ── CATALOG ─────────────────────────────────────────────── */
function initCatalog() {
  renderCatalog();
  // Filters
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.catalogFilter = btn.dataset.filter;
      state.visibleCount = 12;
      renderCatalog();
    });
  });
  // Sort
  document.getElementById('sortSelect').addEventListener('change', e => {
    state.catalogSort = e.target.value;
    renderCatalog();
  });
  // View toggle
  document.getElementById('gridView').addEventListener('click', () => {
    state.catalogView = 'grid';
    document.getElementById('catalogGrid').classList.remove('list-view');
    document.getElementById('gridView').classList.add('active');
    document.getElementById('listView').classList.remove('active');
  });
  document.getElementById('listView').addEventListener('click', () => {
    state.catalogView = 'list';
    document.getElementById('catalogGrid').classList.add('list-view');
    document.getElementById('listView').classList.add('active');
    document.getElementById('gridView').classList.remove('active');
  });
  // Load more
  document.getElementById('loadMore').addEventListener('click', () => {
    state.visibleCount += 8;
    renderCatalog();
  });
}

function renderCatalog() {
  let products = [...PRODUCTS];
  if (state.catalogFilter !== 'all') products = products.filter(p => p.category === state.catalogFilter);
  switch (state.catalogSort) {
    case 'price-asc': products.sort((a,b) => a.price - b.price); break;
    case 'price-desc': products.sort((a,b) => b.price - a.price); break;
    case 'name': products.sort((a,b) => a.name.localeCompare(b.name)); break;
    case 'rating': products.sort((a,b) => b.rating - a.rating); break;
  }
  const visible = products.slice(0, state.visibleCount);
  const grid = document.getElementById('catalogGrid');
  grid.innerHTML = visible.map(p => createProductCard(p)).join('');
  document.getElementById('loadMore').style.display = state.visibleCount >= products.length ? 'none' : 'inline-flex';
  initAnimations();
}

/* ── FEATURED ─────────────────────────────────────────────── */
function initFeatured() {
  const spotlight = PRODUCTS.find(p => p.id === 1);
  document.getElementById('featuredSpotlight').innerHTML = `
    <div class="spotlight-card reveal">
      <div class="spotlight-visual" style="background:${spotlight.bg}">${spotlight.emoji}</div>
      <div class="spotlight-info">
        <div class="product-category">${spotlight.category.toUpperCase()}</div>
        <div class="spotlight-name">${spotlight.name}</div>
        <p class="spotlight-desc">${spotlight.description}</p>
        <div class="spotlight-price">$${spotlight.price.toLocaleString()}</div>
        <div class="spotlight-actions">
          <button class="btn-primary" onclick="addToCart(${spotlight.id})">Add to Cart</button>
          <button class="btn-ghost" onclick="openProductDetail(${spotlight.id})">View Details</button>
        </div>
      </div>
    </div>
  `;
  const featuredProducts = PRODUCTS.filter(p => p.badge === 'featured' && p.id !== 1);
  document.getElementById('featuredSubGrid').innerHTML = featuredProducts.map(p => createProductCard(p)).join('');
}

/* ── ABOUT ───────────────────────────────────────────────── */
function initAbout() {
  // Timeline
  document.getElementById('timeline').innerHTML = TIMELINE.map(t => `
    <div class="timeline-item reveal">
      <div class="timeline-dot">${t.year}</div>
      <div class="timeline-content">
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
      </div>
    </div>
  `).join('');
  // Team
  document.getElementById('teamGrid').innerHTML = TEAM.map(m => `
    <div class="team-card reveal">
      <div class="team-avatar" style="background:${m.color}">${m.initials}</div>
      <div class="team-name">${m.name}</div>
      <div class="team-role">${m.role}</div>
    </div>
  `).join('');
}

/* ── PRODUCT DETAIL ─────────────────────────────────────── */
function openProductDetail(id) {
  const p = PRODUCTS.find(pr => pr.id === id);
  if (!p) return;
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  document.getElementById('detailContainer').innerHTML = `
    <button class="detail-back" onclick="history.back()">← Back</button>
    <div class="detail-grid">
      <div class="detail-visual reveal" style="background:${p.bg}">${p.emoji}</div>
      <div class="detail-info reveal reveal-delay-1">
        <div class="detail-category">${p.category.toUpperCase()}</div>
        <h1 class="detail-name">${p.name}</h1>
        <div class="detail-rating">
          <span class="stars">${stars}</span>
          <span style="font-size:0.9rem;font-weight:600">${p.rating}</span>
          <span style="color:var(--text3);font-size:0.8rem">(${p.reviews} reviews)</span>
        </div>
        <div class="detail-price">$${p.price.toLocaleString()}</div>
        <p class="detail-desc">${p.description}</p>
        <div class="detail-features">
          <h4>PRODUCT HIGHLIGHTS</h4>
          <ul>${p.features.map(f => `<li>${f}</li>`).join('')}</ul>
        </div>
        <div class="detail-actions">
          <button class="btn-add-detail" onclick="addToCart(${p.id}); this.textContent='✓ Added!'">Add to Cart</button>
          <button class="btn-wishlist" onclick="toggleWishlist(${p.id}, this)" title="Add to wishlist">${state.wishlist.has(p.id) ? '♥' : '♡'}</button>
        </div>
      </div>
    </div>
  `;
  navigateTo('detail');
  initAnimations();
}

function toggleWishlist(id, btn) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    btn.textContent = '♡';
    showToast('Removed from wishlist', 'info', '♡');
  } else {
    state.wishlist.add(id);
    btn.textContent = '♥';
    showToast('Added to wishlist', 'success', '♥');
  }
  localStorage.setItem('luxe_wishlist', JSON.stringify([...state.wishlist]));
}

/* ── CREATE PRODUCT CARD ─────────────────────────────────── */
function createProductCard(p) {
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  const badgeHTML = p.badge ? `<div class="product-badge badge-${p.badge}">${p.badge}</div>` : '';
  const oldPriceHTML = p.oldPrice ? `<span class="product-price-old">$${p.oldPrice.toLocaleString()}</span>` : '';
  const isWishlisted = state.wishlist.has(p.id);
  return `
    <div class="product-card reveal" onclick="openProductDetail(${p.id})">
      <div class="product-card-img" style="background:${p.bg}">
        ${badgeHTML}
        <div class="product-card-actions" onclick="event.stopPropagation()">
          <button class="pca-btn" title="Quick view" onclick="openProductDetail(${p.id})">🔍</button>
          <button class="pca-btn" title="Wishlist" onclick="toggleWishlistCard(${p.id}, this)">${isWishlisted ? '♥' : '♡'}</button>
        </div>
        <span style="font-size:3.5rem">${p.emoji}</span>
      </div>
      <div class="product-card-body">
        <div class="product-category">${p.category.toUpperCase()}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${stars}</span>
          <span class="rating-count">(${p.reviews})</span>
        </div>
        <div class="product-footer">
          <div>${oldPriceHTML}<span class="product-price">$${p.price.toLocaleString()}</span></div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `;
}

function toggleWishlistCard(id, btn) {
  if (state.wishlist.has(id)) {
    state.wishlist.delete(id);
    btn.textContent = '♡';
  } else {
    state.wishlist.add(id);
    btn.textContent = '♥';
    showToast('Added to wishlist', 'success', '♥');
  }
  localStorage.setItem('luxe_wishlist', JSON.stringify([...state.wishlist]));
}

/* ── NEWSLETTER ─────────────────────────────────────────── */
function initNewsletter() {
  document.getElementById('nlSubmit').addEventListener('click', () => {
    const email = document.getElementById('nlEmail').value.trim();
    if (!email || !email.includes('@')) { showToast('Please enter a valid email', 'error', '✕'); return; }
    showToast('Welcome to the Inner Circle!', 'success', '✦');
    document.getElementById('nlEmail').value = '';
  });
}

/* ── TOAST ───────────────────────────────────────────────── */
function showToast(message, type = 'info', icon = 'ℹ️') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('toast-out'); setTimeout(() => toast.remove(), 350); }, 3000);
}

/* ── SCROLL ANIMATIONS ───────────────────────────────────── */
function initAnimations() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

/* ── COUNTERS ─────────────────────────────────────────────── */
function initCounters() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const el = e.target;
        const target = parseInt(el.dataset.count);
        let current = 0;
        const step = target / 60;
        const timer = setInterval(() => {
          current += step;
          if (current >= target) { current = target; clearInterval(timer); }
          el.textContent = Math.floor(current).toLocaleString() + (el.dataset.count === '98' ? '' : '+');
        }, 16);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}