/* Bahadurabad Food Street — main app logic (cart, filters, reviews, gallery). */
"use strict";

/* ---------- helpers ---------- */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const money = (n) => "Rs. " + n.toLocaleString("en-PK");

function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function save(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* storage full */ } }

function toast(msg, isErr) {
  const t = document.createElement("div");
  t.className = "toast" + (isErr ? " err" : "");
  t.textContent = msg;
  $("#toastWrap").appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

function tile(label, hue, large) {
  const d = document.createElement("div");
  d.className = "tile" + (large ? " tile-lg" : "");
  d.style.setProperty("--h", hue);
  d.textContent = label;
  return d;
}

/* ---------- nav ---------- */
const menuToggle = $("#menuToggle"), mainNav = $("#mainNav");
menuToggle.addEventListener("click", () => {
  const open = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
});
mainNav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { mainNav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false"); }
});

/* ---------- shops ---------- */
let shopCat = "All";
const CATS = ["All", ...new Set(SHOPS.map((s) => s.cat))];

function renderShopCats() {
  const row = $("#shopCats");
  row.textContent = "";
  CATS.forEach((c) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "chip" + (c === shopCat ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", () => { shopCat = c; renderShopCats(); renderShops(); });
    row.appendChild(b);
  });
}

function renderShops() {
  const q = $("#shopSearch").value.trim().toLowerCase();
  const grid = $("#shopsGrid");
  grid.textContent = "";
  const list = SHOPS.filter((s) =>
    (shopCat === "All" || s.cat === shopCat) &&
    (!q || s.name.toLowerCase().includes(q)));
  if (!list.length) {
    const p = document.createElement("p");
    p.className = "menu-empty"; p.textContent = "Koi shop nahi mili — search badal kar dekhein.";
    grid.appendChild(p); return;
  }
  list.forEach((s) => {
    const card = document.createElement("article");
    card.className = "card shop-card";
    const top = document.createElement("div"); top.className = "shop-top";
    top.appendChild(tile(s.name.charAt(0), s.hue));
    const body = document.createElement("div");
    const h3 = document.createElement("h3"); h3.textContent = s.name;
    const meta = document.createElement("p"); meta.className = "shop-meta";
    meta.textContent = s.cat + " · " + s.timing + " · " + s.spot;
    const rate = document.createElement("p"); rate.className = "rating";
    rate.textContent = "★ " + s.rating.toFixed(1);
    body.append(h3, meta, rate); top.appendChild(body);
    const range = document.createElement("p"); range.className = "shop-meta";
    range.textContent = "Price range: " + s.priceRange;
    const tag = document.createElement("span"); tag.className = "tag"; tag.textContent = "Sample shop";
    const actions = document.createElement("div"); actions.className = "shop-actions";
    const viewBtn = document.createElement("button"); viewBtn.className = "btn btn-primary btn-sm";
    viewBtn.textContent = "View Menu";
    viewBtn.addEventListener("click", () => {
      document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
      $("#menuSearch").value = ""; menuFilter.shop = s.id; renderMenu();
      toast(s.name + " ka menu filter ho gaya");
    });
    const callBtn = document.createElement("a"); callBtn.className = "btn btn-outline btn-sm";
    callBtn.href = "tel:03001234567"; callBtn.textContent = "Call";
    actions.append(viewBtn, callBtn);
    card.append(top, range, tag, actions);
    grid.appendChild(card);
  });
}
$("#shopSearch").addEventListener("input", renderShops);

/* ---------- menu ---------- */
const menuFilter = { shop: null, q: "", price: "all", veg: false, sort: "pop" };

function renderMenu() {
  const list = $("#menuList");
  list.textContent = "";
  let items = [];
  SHOPS.forEach((s) => s.menu.forEach((m) => {
    if (menuFilter.shop && s.id !== menuFilter.shop) return;
    if (menuFilter.q && !m.name.toLowerCase().includes(menuFilter.q)) return;
    if (menuFilter.price === "u300" && m.price >= 300) return;
    if (menuFilter.price === "300-600" && (m.price < 300 || m.price > 600)) return;
    if (menuFilter.price === "600p" && m.price <= 600) return;
    if (menuFilter.veg && !m.veg) return;
    items.push({ ...m, shop: s });
  }));
  if (menuFilter.sort === "lohi") items.sort((a, b) => a.price - b.price);
  else if (menuFilter.sort === "hilo") items.sort((a, b) => b.price - a.price);

  if (!items.length) {
    const p = document.createElement("p"); p.className = "menu-empty";
    p.textContent = "Koi dish nahi mili — filter change karein.";
    list.appendChild(p); return;
  }
  items.forEach((m) => {
    const row = document.createElement("article");
    row.className = "menu-item";
    row.appendChild(tile(m.name.charAt(0), m.shop.hue));
    const body = document.createElement("div"); body.className = "mi-body";
    const nm = document.createElement("p"); nm.className = "mi-name"; nm.textContent = m.name;
    const sh = document.createElement("p"); sh.className = "mi-shop";
    sh.textContent = m.shop.name + (m.veg ? " · veg" : "");
    const de = document.createElement("p"); de.className = "mi-desc"; de.textContent = m.desc;
    body.append(nm, sh, de);
    const price = document.createElement("p"); price.className = "mi-price"; price.textContent = money(m.price);
    const add = document.createElement("button"); add.className = "btn btn-primary btn-sm";
    add.textContent = "Add";
    add.addEventListener("click", () => addToCart(m, m.shop));
    row.append(body, price, add);
    list.appendChild(row);
  });
}
$("#menuSearch").addEventListener("input", (e) => { menuFilter.q = e.target.value.trim().toLowerCase(); renderMenu(); });
$("#priceFilter").addEventListener("change", (e) => { menuFilter.price = e.target.value; renderMenu(); });
$("#vegOnly").addEventListener("change", (e) => { menuFilter.veg = e.target.checked; renderMenu(); });
$("#sortSelect").addEventListener("change", (e) => { menuFilter.sort = e.target.value; renderMenu(); });
$("#heroSearchForm").addEventListener("submit", (e) => {
  e.preventDefault();
  menuFilter.q = $("#heroSearch").value.trim().toLowerCase();
  menuFilter.shop = null;
  $("#menuSearch").value = menuFilter.q;
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
  renderMenu();
  if (menuFilter.q) toast('"' + menuFilter.q + '" ke liye results dikhaye ja rahe hain');
});

/* ---------- cart ---------- */
let cart = load("bfs_cart", []);
let promo = null;

function cartTotal() {
  const sub = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount = promo ? Math.round(sub * promo.off / 100) : 0;
  const mode = document.querySelector('input[name="orderMode"]:checked').value;
  const delivery = mode === "delivery" && sub > 0 ? 100 : 0;
  return { sub, discount, delivery, grand: Math.max(0, sub - discount + delivery) };
}

function saveCart() { save("bfs_cart", cart); $("#cartCount").textContent = cart.reduce((n, i) => n + i.qty, 0); }

function addToCart(item, shop) {
  const found = cart.find((c) => c.itemId === item.id && c.shopId === shop.id);
  if (found) found.qty++;
  else cart.push({ itemId: item.id, shopId: shop.id, name: item.name, price: item.price, shopName: shop.name, qty: 1 });
  saveCart(); renderCart();
  toast(item.name + " cart mein add ho gaya");
}

function renderCart() {
  const wrap = $("#cartItems");
  wrap.textContent = "";
  if (!cart.length) {
    const p = document.createElement("p"); p.className = "cart-empty";
    p.textContent = "Cart khali hai — menu se dishes add karein.";
    wrap.appendChild(p);
  }
  cart.forEach((c, idx) => {
    const line = document.createElement("div"); line.className = "cart-line";
    const body = document.createElement("div"); body.className = "cl-body";
    const nm = document.createElement("p"); nm.className = "mi-name"; nm.textContent = c.name;
    const sh = document.createElement("p"); sh.className = "mi-shop"; sh.textContent = c.shopName + " · " + money(c.price);
    body.append(nm, sh);
    const qty = document.createElement("div"); qty.className = "qty-row";
    const minus = document.createElement("button"); minus.className = "qty-btn"; minus.textContent = "−";
    minus.setAttribute("aria-label", "Kam karein");
    minus.addEventListener("click", () => { c.qty--; if (c.qty < 1) cart.splice(idx, 1); saveCart(); renderCart(); });
    const n = document.createElement("span"); n.textContent = c.qty;
    const plus = document.createElement("button"); plus.className = "qty-btn"; plus.textContent = "+";
    plus.setAttribute("aria-label", "Barhayein");
    plus.addEventListener("click", () => { c.qty++; saveCart(); renderCart(); });
    qty.append(minus, n, plus);
    line.append(body, qty);
    wrap.appendChild(line);
  });
  const t = cartTotal();
  const totals = $("#cartTotals");
  totals.textContent = "";
  [["Subtotal", money(t.sub)],
   promo ? ["Discount (" + promo.code + ")", "−" + money(t.discount)] : null,
   t.delivery ? ["Delivery", money(t.delivery)] : null,
   ["Total", money(t.grand)]].filter(Boolean).forEach(([k, v]) => {
    const row = document.createElement("div"); row.className = "row" + (k === "Total" ? " grand" : "");
    const a = document.createElement("span"); a.textContent = k;
    const b = document.createElement("span"); b.textContent = v;
    row.append(a, b); totals.appendChild(row);
  });
  $("#checkoutBtn").disabled = !cart.length;
  $("#checkoutBtn").style.opacity = cart.length ? "1" : "0.5";
}

$("#promoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const code = $("#promoInput").value.trim().toUpperCase();
  const deal = DEALS.find((d) => d.code === code);
  const err = $("#promoError");
  if (!deal) { err.textContent = "Ye code valid nahi hai."; promo = null; }
  else if (cartTotal().sub < deal.min) { err.textContent = "Ye code Rs. " + deal.min + "+ ke order par lagta hai."; promo = null; }
  else { err.textContent = ""; promo = deal; toast(code + " applied — " + deal.off + "% off"); }
  renderCart();
});

/* drawer open/close */
const drawer = $("#cartDrawer"), scrim = $("#scrim");
function openDrawer() { drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false"); scrim.hidden = false; }
function closeDrawer() { drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true"); scrim.hidden = true; }
$("#cartBtn").addEventListener("click", openDrawer);
$("#cartClose").addEventListener("click", closeDrawer);
scrim.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { closeDrawer(); closeModals(); } });

/* ---------- checkout ---------- */
const checkoutModal = $("#checkoutModal");
function openModal(m) { m.classList.add("open"); m.setAttribute("aria-hidden", "false"); }
function closeModals() { $$(".modal-backdrop").forEach((m) => { m.classList.remove("open"); m.setAttribute("aria-hidden", "true"); }); }

document.querySelectorAll('input[name="orderMode"]').forEach((r) =>
  r.addEventListener("change", () => {
    $("#modeNote").textContent = r.value === "delivery" ? "Payment: Cash on Delivery" : "Payment: Cash on Pickup";
    renderCart();
  }));

$("#checkoutBtn").addEventListener("click", () => { closeDrawer(); openModal(checkoutModal); });
$("#checkoutClose").addEventListener("click", closeModals);

$("#checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#ckName").value.trim();
  const phone = $("#ckPhone").value.trim();
  const mode = document.querySelector('input[name="orderMode"]:checked').value;
  const addr = $("#ckAddress").value.trim();
  const err = $("#ckError");
  if (name.length < 3) { err.textContent = "Naam kam az kam 3 letters ka likhein."; return; }
  if (!/^03\d{2}-?\d{7}$/.test(phone.replace(/\s/g, ""))) { err.textContent = "Phone 03xx-xxxxxxx format mein likhein."; return; }
  if (mode === "delivery" && addr.length < 10) { err.textContent = "Delivery ke liye poora address likhein."; return; }
  err.textContent = "";

  const t = cartTotal();
  const orders = load("bfs_orders", []);
  const order = {
    id: "BFS-" + String(1000 + orders.length + 1),
    name, phone, mode, addr: mode === "delivery" ? addr : "Pickup at " + "Char Minar Chowrangi",
    items: cart.map((c) => ({ name: c.name, qty: c.qty, price: c.price })),
    total: t.grand, promo: promo ? promo.code : null,
    status: "Received", date: new Date().toISOString()
  };
  orders.push(order); save("bfs_orders", orders);
  cart = []; promo = null; saveCart(); renderCart();
  $("#ckName").value = ""; $("#ckPhone").value = ""; $("#ckAddress").value = "";
  closeModals();
  showOrder(order);
});

function showOrder(order) {
  const box = $("#orderDetails");
  box.textContent = "";
  const num = document.createElement("p"); num.className = "order-num"; num.textContent = order.id;
  const info = document.createElement("p");
  info.textContent = order.name + " · " + order.phone + " · " + order.mode + " · " + money(order.total);
  const track = document.createElement("div"); track.className = "track";
  const cur = ORDER_STATUSES.indexOf(order.status);
  ORDER_STATUSES.forEach((s, i) => {
    const sp = document.createElement("span");
    sp.textContent = s;
    if (i <= cur) sp.classList.add("done");
    track.appendChild(sp);
  });
  box.append(num, info, track);
  openModal($("#orderModal"));
}
$("#orderClose").addEventListener("click", closeModals);
$("#orderOk").addEventListener("click", closeModals);

/* ---------- deals ---------- */
function renderDeals() {
  const grid = $("#dealsGrid");
  grid.textContent = "";
  DEALS.forEach((d) => {
    const card = document.createElement("article"); card.className = "card deal-card";
    const off = document.createElement("p"); off.className = "deal-off"; off.textContent = d.off + "% OFF";
    const lbl = document.createElement("p"); lbl.textContent = d.label;
    const val = document.createElement("p"); val.className = "shop-meta"; val.textContent = "Valid: " + d.valid;
    const codeBox = document.createElement("div"); codeBox.className = "deal-code";
    const code = document.createElement("code"); code.textContent = d.code;
    const use = document.createElement("button"); use.className = "btn btn-outline btn-sm"; use.textContent = "Use";
    use.addEventListener("click", () => {
      $("#promoInput").value = d.code;
      openDrawer();
      toast(d.code + " cart mein apply karein");
    });
    codeBox.append(code, use);
    card.append(off, lbl, val, codeBox);
    grid.appendChild(card);
  });
}

/* ---------- gallery ---------- */
const GALLERY = [
  ["BBQ grill raat ke time", 18], ["Biryani deg", 32], ["Burger aur fries", 42],
  ["Falooda aur kulfi", 300], ["Fresh juice counter", 100], ["Chai dhaba ki raat", 28],
  ["Fish fry corner", 190], ["Mithai counter", 48]
];
function renderGallery() {
  const grid = $("#galleryGrid");
  grid.textContent = "";
  GALLERY.forEach(([label, hue]) => {
    const fig = document.createElement("figure"); fig.className = "gallery-item";
    const t = tile(label.charAt(0), hue, true);
    t.setAttribute("role", "button"); t.tabIndex = 0;
    t.setAttribute("aria-label", label + " bara dekhein (placeholder image)");
    const open = () => {
      $("#lightboxTile").replaceChildren(tile(label.charAt(0), hue, true));
      $("#lightboxCaption").textContent = label + " (placeholder image)";
      $("#lightbox").classList.add("open");
      $("#lightbox").setAttribute("aria-hidden", "false");
    };
    t.addEventListener("click", open);
    t.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    const cap = document.createElement("figcaption"); cap.textContent = label;
    fig.append(t, cap);
    grid.appendChild(fig);
  });
}
$("#lightboxClose").addEventListener("click", () => {
  $("#lightbox").classList.remove("open");
  $("#lightbox").setAttribute("aria-hidden", "true");
});

/* ---------- reviews ---------- */
function renderReviews() {
  const list = $("#reviewsList");
  const reviews = load("bfs_reviews", SEED_REVIEWS);
  list.textContent = "";
  reviews.forEach((r) => {
    const card = document.createElement("article"); card.className = "card review-card";
    const stars = document.createElement("p"); stars.className = "stars";
    stars.textContent = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);
    const txt = document.createElement("p"); txt.textContent = r.text;
    const meta = document.createElement("p"); meta.className = "rev-meta";
    meta.textContent = r.name + " · " + r.date;
    card.append(stars, txt, meta);
    list.appendChild(card);
  });
}

$("#reviewForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#revName").value.trim();
  const text = $("#revText").value.trim();
  const err = $("#revError");
  if (name.length < 3) { err.textContent = "Naam kam az kam 3 letters ka likhein."; return; }
  if (text.length < 10) { err.textContent = "Review kam az kam 10 letters ka likhein."; return; }
  err.textContent = "";
  const reviews = load("bfs_reviews", SEED_REVIEWS);
  reviews.unshift({ name, rating: Number($("#revRating").value), text, date: new Date().toISOString().slice(0, 10) });
  save("bfs_reviews", reviews);
  renderReviews();
  $("#revName").value = ""; $("#revText").value = "";
  toast("Review shukriya! Aap ka review add ho gaya.");
});

/* ---------- init ---------- */
renderShopCats();
renderShops();
renderMenu();
renderDeals();
renderGallery();
renderReviews();
renderCart();