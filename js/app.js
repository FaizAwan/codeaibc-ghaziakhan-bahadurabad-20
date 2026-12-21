// Main app logic: rendering, filters, cart, checkout, reviews, gallery, toasts.
const LS = {
  get(k, fallback){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : fallback; }catch(e){ return fallback; } },
  set(k, v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){ toast("Storage full or blocked", true); } }
};
let shops = LS.get("bfs_shops", null) || SHOPS.slice();
let menu = LS.get("bfs_menu", null) || MENU.map(m => ({shopId:m[0], name:m[1], price:m[2], veg:m[3], desc:m[4]}));
let reviews = LS.get("bfs_reviews", null) || SEED_REVIEWS.slice();
let orders = LS.get("bfs_orders", []);
let cart = LS.get("bfs_cart", []);
let promo = null;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rs = n => "Rs. " + n.toLocaleString("en-PK");

function saveAll(){
  LS.set("bfs_shops", shops); LS.set("bfs_menu", menu);
  LS.set("bfs_reviews", reviews); LS.set("bfs_orders", orders); LS.set("bfs_cart", cart);
}
function toast(msg, isErr){
  const t = document.createElement("div");
  t.className = "toast" + (isErr ? " error" : "");
  t.textContent = msg;
  $("toastWrap").appendChild(t);
  setTimeout(() => t.remove(), 3200);
}

/* ---------- header / nav ---------- */
$("navToggle").addEventListener("click", () => {
  const nav = $("mainNav"); const open = nav.classList.toggle("open");
  $("navToggle").setAttribute("aria-expanded", open);
});
$("mainNav").addEventListener("click", e => { if (e.target.tagName === "A") $("mainNav").classList.remove("open"); });
$("orderNowBtn").addEventListener("click", () => { openCart(); });
$("heroSearch").addEventListener("submit", e => {
  e.preventDefault();
  const q = $("heroSearchInput").value.trim();
  $("shopSearch").value = q; $("menuSearch").value = q;
  renderShops(); renderMenu();
  document.getElementById("shops").scrollIntoView({behavior:"smooth"});
  if (q) toast('Showing results for "' + q + '"');
});

/* ---------- shops ---------- */
let shopFilter = "All";
function renderShopFilters(){
  const row = $("shopFilters"); row.innerHTML = "";
  CATEGORIES.forEach(c => {
    const b = document.createElement("button");
    b.className = "chip" + (c === shopFilter ? " active" : "");
    b.textContent = c;
    b.addEventListener("click", () => { shopFilter = c; renderShopFilters(); renderShops(); });
    row.appendChild(b);
  });
}
function renderShops(){
  const q = $("shopSearch").value.trim().toLowerCase();
  const grid = $("shopsGrid"); grid.innerHTML = "";
  const list = shops.filter(s =>
    (shopFilter === "All" || s.cat === shopFilter) &&
    (!q || s.name.toLowerCase().includes(q) || s.cat.toLowerCase().includes(q)));
  if (!list.length){ grid.innerHTML = '<p class="empty">No shops match your search.</p>'; return; }
  list.forEach((s, i) => {
    const card = document.createElement("article");
    card.className = "card shop-card reveal";
    card.innerHTML =
      '<div class="tile" style="' + tileStyle(s.id) + '" aria-hidden="true">' + esc(s.name[0]) + '</div>' +
      '<div class="body"><h3>' + esc(s.name) + '</h3>' +
      '<span class="tag">' + esc(s.cat) + '</span>' +
      '<p class="rating">★ ' + s.rating.toFixed(1) + '</p>' +
      '<p class="meta">' + esc(s.timing) + ' · ' + esc(s.price) + '</p>' +
      '<p class="meta">' + esc(s.loc) + '</p>' +
      '<div class="card-actions">' +
      '<button class="btn btn-primary" data-menu="' + s.id + '">View Menu</button>' +
      '<a class="btn btn-ghost" href="tel:03000000000">Call</a></div></div>';
    card.querySelector("[data-menu]").addEventListener("click", () => {
      $("menuSearch").value = ""; $("priceFilter").value = "all"; $("vegFilter").value = "all"; $("sortPrice").value = "default";
      renderMenu(s.id);
      document.getElementById("menu").scrollIntoView({behavior:"smooth"});
      toast("Showing menu of " + s.name);
    });
    grid.appendChild(card);
  });
  observeReveal();
}
$("shopSearch").addEventListener("input", renderShops);

/* ---------- menu ---------- */
let menuShop = 0;
function renderMenu(shopId){
  if (shopId) menuShop = shopId;
  const q = $("menuSearch").value.trim().toLowerCase();
  const pf = $("priceFilter").value, vf = $("vegFilter").value, sp = $("sortPrice").value;
  let list = menu.filter(d => (!menuShop || d.shopId === menuShop));
  if (q) list = list.filter(d => d.name.toLowerCase().includes(q) || d.desc.toLowerCase().includes(q));
  if (pf === "u300") list = list.filter(d => d.price < 300);
  if (pf === "300-600") list = list.filter(d => d.price >= 300 && d.price <= 600);
  if (pf === "600p") list = list.filter(d => d.price > 600);
  if (vf === "veg") list = list.filter(d => d.veg);
  if (vf === "nonveg") list = list.filter(d => !d.veg);
  if (sp === "low") list = list.slice().sort((a,b) => a.price - b.price);
  if (sp === "high") list = list.slice().sort((a,b) => b.price - a.price);
  const grid = $("menuGrid"); grid.innerHTML = "";
  if (!list.length){ grid.innerHTML = '<p class="empty">No dishes match these filters.</p>'; return; }
  list.forEach((d, i) => {
    const shop = shops.find(s => s.id === d.shopId);
    const card = document.createElement("article");
    card.className = "card dish-card reveal";
    card.innerHTML =
      '<div class="tile" style="' + tileStyle(d.price + d.shopId) + '" aria-hidden="true">' + esc(d.name[0]) + '</div>' +
      '<div class="body"><h3>' + esc(d.name) + '</h3>' +
      '<p class="meta">' + esc(shop ? shop.name : "") + '</p>' +
      '<p class="meta">' + esc(d.desc) + '</p>' +
      '<p><span class="price">' + rs(d.price) + '</span> <span class="tag">' + (d.veg ? "Veg" : "Non-veg") + '</span></p>' +
      '<div class="card-actions"><button class="btn btn-primary" data-add="' + menu.indexOf(d) + '">Add to cart</button></div></div>';
    card.querySelector("[data-add]").addEventListener("click", () => addToCart(d));
    grid.appendChild(card);
  });
  observeReveal();
}
["menuSearch","priceFilter","vegFilter","sortPrice"].forEach(id => $(id).addEventListener("input", () => renderMenu()));

/* ---------- cart ---------- */
function addToCart(dish){
  const found = cart.find(c => c.name === dish.name && c.shopId === dish.shopId);
  if (found) found.qty++;
  else cart.push({shopId:dish.shopId, name:dish.name, price:dish.price, qty:1});
  saveAll(); updateCartUI(); toast(dish.name + " added to cart");
}
function cartSubtotal(){ return cart.reduce((s,c) => s + c.price * c.qty, 0); }
function cartDiscount(){
  if (!promo) return 0;
  const sub = cartSubtotal();
  if (sub < promo.min) return 0;
  return Math.round(sub * promo.pct / 100);
}
function updateCartUI(){
  const count = cart.reduce((s,c) => s + c.qty, 0);
  $("cartCount").textContent = count; $("cartCount").hidden = count === 0;
  const box = $("cartItems"); box.innerHTML = "";
  if (!cart.length) box.innerHTML = '<p class="empty">Cart khali hai — kuch dishes add karo.</p>';
  cart.forEach((c, i) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML =
      '<div class="info"><div class="name">' + esc(c.name) + '</div><div class="meta">' + rs(c.price) + ' × ' + c.qty + '</div></div>' +
      '<div class="qty"><button data-dec="' + i + '" aria-label="Decrease">−</button><span>' + c.qty + '</span>' +
      '<button data-inc="' + i + '" aria-label="Increase">+</button></div>';
    row.querySelector("[data-dec]").addEventListener("click", () => { c.qty--; if (c.qty < 1) cart.splice(i,1); saveAll(); updateCartUI(); });
    row.querySelector("[data-inc]").addEventListener("click", () => { c.qty++; saveAll(); updateCartUI(); });
    box.appendChild(row);
  });
  $("cartSubtotal").textContent = rs(cartSubtotal());
  $("cartDiscount").textContent = rs(cartDiscount());
  $("cartTotal").textContent = rs(cartSubtotal() - cartDiscount());
}
function openCart(){ $("cartDrawer").classList.add("open"); $("cartDrawer").setAttribute("aria-hidden","false"); $("scrim").hidden = false; }
function closeCart(){ $("cartDrawer").classList.remove("open"); $("cartDrawer").setAttribute("aria-hidden","true"); $("scrim").hidden = true; }
$("cartBtn").addEventListener("click", openCart);
$("cartClose").addEventListener("click", closeCart);
$("scrim").addEventListener("click", closeCart);
$("promoForm").addEventListener("submit", e => {
  e.preventDefault();
  const code = $("promoInput").value.trim().toUpperCase();
  const deal = DEALS.find(d => d.code === code);
  if (!deal){ $("promoErr").textContent = "Invalid promo code."; promo = null; }
  else { promo = deal; $("promoErr").textContent = ""; toast(deal.pct + "% off applied (" + code + ")"); }
  updateCartUI();
});

/* ---------- checkout ---------- */
$("checkoutBtn").addEventListener("click", () => {
  if (!cart.length){ toast("Cart is empty", true); return; }
  $("ckTotal").textContent = rs(cartSubtotal() - cartDiscount());
  $("checkoutModal").hidden = false; closeCart();
});
$("checkoutClose").addEventListener("click", () => { $("checkoutModal").hidden = true; });
$("ckType").addEventListener("change", () => {
  $("addrField").style.display = $("ckType").value === "delivery" ? "block" : "none";
});
$("checkoutForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("ckName").value.trim(), phone = $("ckPhone").value.trim(), addr = $("ckAddr").value.trim();
  let ok = true;
  $("ckNameErr").textContent = name.length >= 3 ? "" : (ok = false, "Please enter your full name.");
  $("ckPhoneErr").textContent = /^03\d{2}-?\d{7}$/.test(phone.replace(/\s/g,"")) ? "" : (ok = false, "Enter a valid Karachi mobile e.g. 0300-1234567.");
  if ($("ckType").value === "delivery" && addr.length < 8){ $("ckAddrErr").textContent = ok = false, "Please enter a full address."; }
  else $("ckAddrErr").textContent = "";
  if (!ok) return;
  const order = {
    id: "BFS-" + Date.now().toString().slice(-6),
    name, phone, addr: $("ckType").value === "delivery" ? addr : "Pickup at shop",
    type: $("ckType").value, pay: "Cash on Delivery",
    items: cart.slice(), total: cartSubtotal() - cartDiscount(),
    status: "Received", time: new Date().toLocaleString()
  };
  orders.push(order); saveAll();
  cart = []; promo = null; $("promoErr").textContent = ""; $("promoInput").value = "";
  saveAll(); updateCartUI();
  $("checkoutModal").hidden = true;
  $("confirmText").textContent = "Order " + order.id + " placed. Total " + rs(order.total) + " (" + order.pay + ").";
  renderTrack("Received");
  $("confirmModal").hidden = false;
  toast("Order placed successfully!");
});
function renderTrack(status){
  const steps = ["Received","Preparing","On the Way","Delivered"];
  const idx = steps.indexOf(status);
  $("trackSteps").innerHTML = steps.map((s,i) => '<span class="' + (i <= idx ? "done" : "") + '">' + s + "</span>").join("");
}
$("confirmClose").addEventListener("click", () => { $("confirmModal").hidden = true; });

/* ---------- deals ---------- */
function renderDeals(){
  $("dealsGrid").innerHTML = "";
  DEALS.forEach(d => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = '<p class="deal-badge">' + d.pct + '% OFF</p><h3>' + esc(d.title) + '</h3>' +
      '<p class="meta">Valid: ' + esc(d.valid) + (d.min ? " · Min order " + rs(d.min) : "") + '</p>' +
      '<p style="margin-top:.6rem"><button class="deal-code" type="button">' + d.code + '</button></p>';
    card.querySelector(".deal-code").addEventListener("click", () => {
      navigator.clipboard && navigator.clipboard.writeText(d.code).catch(() => {});
      $("promoInput").value = d.code; toast("Code " + d.code + " copied — applied in cart");
    });
    $("dealsGrid").appendChild(card);
  });
}

/* ---------- gallery + lightbox ---------- */
const GALLERY = ["Night BBQ smoke","Biryani deg","Falooda counter","Chai dhaba","Family seating","Street lights","Seekh kebab grill","Fresh juice cart","Sweet shop display","Fish fry stall","Burger grill","Crowd at midnight"];
function renderGallery(){
  const grid = $("galleryGrid"); grid.innerHTML = "";
  GALLERY.forEach((cap, i) => {
    const fig = document.createElement("figure");
    fig.innerHTML = '<button class="gal-item" aria-label="View ' + esc(cap) + '"><span class="tile" style="' + tileStyle(i + 2) + '">' + esc(cap[0]) + '</span><figcaption>' + esc(cap) + ' (sample art)</figcaption></button>';
    fig.querySelector("button").addEventListener("click", () => {
      $("lbContent").innerHTML = '<div class="tile" style="' + tileStyle(i + 2) + ';height:min(60vh,420px);font-size:5rem">' + esc(cap[0]) + '</div><p style="text-align:center;color:var(--muted);margin-top:.6rem">' + esc(cap) + ' — replace with your photo</p>';
      $("lightbox").hidden = false;
    });
    grid.appendChild(fig);
  });
}
$("lbClose").addEventListener("click", () => { $("lightbox").hidden = true; });
$("lightbox").addEventListener("click", e => { if (e.target === $("lightbox")) $("lightbox").hidden = true; });

/* ---------- reviews ---------- */
function renderReviews(){
  const box = $("reviewsList"); box.innerHTML = "";
  if (!reviews.length) box.innerHTML = '<p class="empty">No reviews yet — be the first!</p>';
  reviews.forEach(r => {
    const div = document.createElement("div");
    div.className = "review";
    div.innerHTML = '<p class="stars" aria-label="' + r.stars + ' out of 5">' + "★".repeat(r.stars) + '</p>' +
      '<p>' + esc(r.text) + '</p><p class="meta">— ' + esc(r.name) + '</p>';
    box.appendChild(div);
  });
  const avg = reviews.length ? (reviews.reduce((s,r) => s + r.stars, 0) / reviews.length).toFixed(1) : "—";
  $("statRating").textContent = avg;
}
$("reviewForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("revName").value.trim(), text = $("revText").value.trim();
  let ok = true;
  $("revNameErr").textContent = name.length >= 2 ? "" : (ok = false, "Please enter your name.");
  $("revTextErr").textContent = text.length >= 10 ? "" : (ok = false, "Review must be at least 10 characters.");
  if (!ok) return;
  reviews.unshift({name, stars: +$("revStars").value, text});
  saveAll(); renderReviews(); $("reviewForm").reset(); toast("Review added. Shukriya!");
});

/* ---------- reveal on scroll ---------- */
let io;
function observeReveal(){
  if (io) io.disconnect();
  if (!("IntersectionObserver" in window)){ document.querySelectorAll(".reveal").forEach(el => el.classList.add("in")); return; }
  io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } }), {threshold:.1});
  document.querySelectorAll(".reveal:not(.in)").forEach(el => io.observe(el));
}

/* ---------- init ---------- */
$("statShops").textContent = shops.length;
$("statDishes").textContent = menu.length;
renderShopFilters(); renderShops(); renderMenu(); renderDeals(); renderGallery(); renderReviews(); updateCartUI();
document.addEventListener("keydown", e => {
  if (e.key === "Escape"){ closeCart(); $("lightbox").hidden = true; $("checkoutModal").hidden = true; $("confirmModal").hidden = true; }
});