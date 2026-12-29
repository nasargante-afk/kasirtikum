import { isFirebaseConfigured } from "./firebase-config.js";

const DEFAULT_MENU = [
  { id: "kopi-susu-aren", name: "Kopi Susu Gula Aren", price: 18000 },
  { id: "americano-ice", name: "Iced Americano", price: 15000 },
  { id: "espresso-blend", name: "Espresso 50/50", price: 14000 },
  { id: "cold-brew", name: "Cold Brew Signature", price: 20000 }
];

const STORAGE_KEY_ORDERS = "tikum_pos_orders_v1";
let cart = new Map();

const fmtIDR = (n) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

function renderMenu() {
  const el = document.getElementById("menu-list");
  el.innerHTML = "";
  for (const item of DEFAULT_MENU) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "menu-item";
    btn.innerHTML = `<strong>${item.name}</strong><div>${fmtIDR(item.price)}</div>`;
    btn.addEventListener("click", () => addToCart(item));
    el.appendChild(btn);
  }
}

function addToCart(item) {
  const existing = cart.get(item.id) || { ...item, qty: 0 };
  existing.qty += 1;
  cart.set(item.id, existing);
  renderCart();
}

function renderCart() {
  const list = document.getElementById("cart-list");
  const totalEl = document.getElementById("cart-total");
  list.innerHTML = "";
  let total = 0;

  for (const item of cart.values()) {
    const sub = item.price * item.qty;
    total += sub;
    const li = document.createElement("li");
    li.className = "cart-row";
    li.innerHTML = `<span>${item.name} x${item.qty}</span><strong>${fmtIDR(sub)}</strong>`;
    list.appendChild(li);
  }

  totalEl.textContent = fmtIDR(total);
}

function saveOrderLocal(order) {
  const current = JSON.parse(localStorage.getItem(STORAGE_KEY_ORDERS) || "[]");
  current.push(order);
  localStorage.setItem(STORAGE_KEY_ORDERS, JSON.stringify(current));
}

document.getElementById("btn-checkout").addEventListener("click", () => {
  const feedback = document.getElementById("feedback");
  if (cart.size === 0) {
    feedback.textContent = "Keranjang masih kosong.";
    return;
  }
  const items = Array.from(cart.values());
  const total = items.reduce((acc, i) => acc + i.price * i.qty, 0);
  const order = {
    id: `ORD-${Date.now()}`,
    createdAt: new Date().toISOString(),
    items,
    total,
    synced: false
  };
  saveOrderLocal(order);
  cart.clear();
  renderCart();
  feedback.textContent = `Transaksi ${order.id} tersimpan lokal (${fmtIDR(total)}).`;
});

document.getElementById("btn-clear").addEventListener("click", () => {
  cart.clear();
  renderCart();
  document.getElementById("feedback").textContent = "Keranjang direset.";
});

const badge = document.getElementById("sync-status");
if (isFirebaseConfigured()) {
  badge.textContent = "Firebase Siap (Perlu Integrasi SDK)";
  badge.className = "badge badge-ok";
}

renderMenu();
renderCart();
