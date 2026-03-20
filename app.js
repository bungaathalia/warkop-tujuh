// ===== STATE =====
let cart = []; // { name, price, qty }
let orderCounter = 1;
const SERVICE_FEE = 2000;

// ===== QUICK ADD (from menu page) =====
function quickAdd(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartBar();
  animateFab(event);
}

function animateFab(e) {
  if (e && e.currentTarget) {
    const btn = e.currentTarget;
    btn.style.transform = 'scale(0.85)';
    setTimeout(() => { btn.style.transform = ''; }, 200);
  }
}

function updateCartBar() {
  const bar = document.getElementById('cartBar');
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  document.getElementById('cartCount').textContent = count;
  document.getElementById('cartTotal').textContent = formatRp(total);
  if (count > 0) bar.classList.remove('hidden');
  else bar.classList.add('hidden');
}

// ===== TAB FILTER =====
function setTab(btn, cat) {
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('#sec-cards .card');
  const items = document.querySelectorAll('#sec-list .list-item');

  cards.forEach(el => el.style.display = (cat === 'all' || el.dataset.cat === cat) ? '' : 'none');
  items.forEach(el => el.style.display = (cat === 'all' || el.dataset.cat === cat) ? '' : 'none');
}

// ===== SEARCH =====
function filterMenu() {
  const q = document.getElementById('searchInput').value.toLowerCase().trim();
  document.querySelectorAll('.card, .list-item').forEach(el => {
    const name = el.querySelector('.c-name, .li-name')?.textContent.toLowerCase() || '';
    el.style.display = (q === '' || name.includes(q)) ? '' : 'none';
  });
}

// ===== CHECKOUT =====
function goToCheckout() {
  if (cart.length === 0) return;
  renderCheckout();
  showPage('page-checkout');
  window.scrollTo(0, 0);
}

function goBack() {
  showPage('page-menu');
}

function renderCheckout() {
  const list = document.getElementById('coItemList');
  list.innerHTML = '';

  cart.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = 'co-item';
    div.innerHTML = `
      <div class="co-item-info">
        <p class="co-item-name">${item.name}</p>
        <p class="co-item-price">${formatRp(item.price)}</p>
      </div>
      <div class="qty-ctrl">
        <button class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
        <span class="qty-val" id="qty-${idx}">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
      </div>
    `;
    list.appendChild(div);
  });

  updateSummary();
}

function changeQty(idx, delta) {
  cart[idx].qty += delta;
  if (cart[idx].qty <= 0) {
    cart.splice(idx, 1);
  }
  if (cart.length === 0) {
    updateCartBar();
    goBack();
    return;
  }
  updateCartBar();
  renderCheckout();
}

function updateSummary() {
  const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const total = sub + SERVICE_FEE;
  document.getElementById('sumSubtotal').textContent = formatRp(sub);
  document.getElementById('sumTotal').textContent = formatRp(total);
  document.getElementById('pbTotal').textContent = formatRp(total);
}

// ===== TIPE PESANAN =====
function setTipe(type) {
  document.getElementById('tipe-sini').classList.toggle('active', type === 'sini');
  document.getElementById('tipe-bawa').classList.toggle('active', type === 'bawa');
}

// ===== PAYMENT =====
function setPayment(activeId) {
  ['pay-qris', 'pay-tunai', 'pay-transfer'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle('active', id === activeId);
  });
}

// Set QRIS active by default on load
document.addEventListener('DOMContentLoaded', () => {
  setPayment('pay-qris');
});

// ===== CONFIRM ORDER =====
function confirmOrder() {
  const payEl = document.querySelector('input[name="payment"]:checked');
  const pay = payEl ? payEl.value : 'qris';
  const note = document.getElementById('kitchenNote').value;

  // Simulate order confirmation
  const no = String(orderCounter).padStart(3, '0');
  document.getElementById('orderNo').textContent = `#${no}`;
  orderCounter++;

  // Reset
  cart = [];
  updateCartBar();

  showPage('page-success');
  window.scrollTo(0, 0);
}

// ===== RESET ALL =====
function resetAll() {
  cart = [];
  updateCartBar();
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.card, .list-item').forEach(el => el.style.display = '');
  document.querySelectorAll('.tab').forEach((t, i) => t.classList.toggle('active', i === 0));
  showPage('page-menu');
  window.scrollTo(0, 0);
}

// ===== PAGE NAV =====
function showPage(id) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

// ===== UTILS =====
function formatRp(val) {
  return 'Rp' + val.toLocaleString('id-ID');
}