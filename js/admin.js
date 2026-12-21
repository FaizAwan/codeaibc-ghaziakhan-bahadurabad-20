// Admin dashboard: login (demo admin/admin123), shops, menu, orders, stats.
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rs = n => "Rs. " + n.toLocaleString("en-PK");

$("adminLink").addEventListener("click", () => {
  $("adminModal").hidden = false;
  const logged = sessionStorage.getItem("bfs_admin") === "1";
  $("adminLogin").hidden = logged; $("adminPanel").hidden = !logged;
  if (logged) renderAdmin();
});
$("adminClose").addEventListener("click", () => { $("adminModal").hidden = true; });
$("adminLoginForm").addEventListener("submit", e => {
  e.preventDefault();
  const u = $("adUser").value.trim(), p = $("adPass").value;
  if (u === "admin" && p === "admin123"){
    sessionStorage.setItem("bfs_admin", "1");
    $("adminLogin").hidden = true; $("adminPanel").hidden = false;
    renderAdmin(); toast("Welcome, admin");
  } else {
    $("adPassErr").textContent = "Wrong username or password.";
  }
});
document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach(x => x.classList.remove("active"));
  t.classList.add("active");
  ["stats","orders","shops","dishes"].forEach(k => $("tab-" + k).hidden = k !== t.dataset.tab);
}));

function renderAdmin(){ renderStats(); renderOrders(); renderAdminShops(); renderAdminDishes(); }

function renderStats(){
  const totalSales = orders.reduce((s,o) => s + o.total, 0);
  const dishCount = {};
  orders.forEach(o => o.items.forEach(i => { dishCount[i.name] = (dishCount[i.name] || 0) + i.qty; }));
  const top = Object.entries(dishCount).sort((a,b) => b[1] - a[1]).slice(0, 5);
  const max = top.length ? top[0][1] : 1;
  $("tab-stats").innerHTML =
    '<div class="stat-cards">' +
    '<div class="card"><p class="num">' + orders.length + '</p><p class="meta">Total orders</p></div>' +
    '<div class="card"><p class="num">' + rs(totalSales) + '</p><p class="meta">Total sales</p></div>' +
    '<div class="card"><p class="num">' + shops.length + '</p><p class="meta">Shops</p></div>' +
    '<div class="card"><p class="num">' + menu.length + '</p><p class="meta">Menu items</p></div></div>' +
    '<h3>Best-selling dishes (demo)</h3>' +
    (top.length ? top.map(([n,q]) =>
      '<div class="bar-row"><span>' + esc(n) + '</span><span>' + q + '</span>' +
      '<div class="bar-track"><div class="bar-fill" style="width:' + Math.round(q / max * 100) + '%"></div></div></div>').join("")
      : '<p class="empty">No orders yet.</p>');
}

function renderOrders(){
  if (!orders.length){ $("tab-orders").innerHTML = '<p class="empty">No orders yet.</p>'; return; }
  const steps = ["Received","Preparing","On the Way","Delivered"];
  $("tab-orders").innerHTML = '<div class="table-wrap"><table><thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Update</th></tr></thead><tbody>' +
    orders.slice().reverse().map((o) => {
      const i = orders.indexOf(o);
      return '<tr><td>' + esc(o.id) + '<br><span class="meta">' + esc(o.time) + '</span></td>' +
        '<td>' + esc(o.name) + '<br><span class="meta">' + esc(o.phone) + ' · ' + esc(o.type) + '</span></td>' +
        '<td>' + rs(o.total) + '</td><td>' + esc(o.status) + '</td>' +
        '<td><div class="admin-row">' + steps.map(s =>
          '<button class="btn btn-ghost" data-st="' + i + '" data-s="' + s + '"' + (s === o.status ? " disabled" : "") + '>' + s + '</button>').join("") +
        '</div></td></tr>';
    }).join("") + '</tbody></table></div>';
  $("tab-orders").querySelectorAll("[data-st]").forEach(b => b.addEventListener("click", () => {
    orders[+b.dataset.st].status = b.dataset.s;
    LS.set("bfs_orders", orders); renderAdmin(); toast("Order marked " + b.dataset.s);
  }));
}

function renderAdminShops(){
  $("tab-shops").innerHTML =
    '<form id="shopAdd" class="admin-row" style="margin-bottom:1rem">' +
    '<input id="nsName" placeholder="Shop name" style="flex:2;min-width:150px" required>' +
    '<select id="nsCat" style="width:auto">' + CATEGORIES.slice(1).map(c => '<option>' + c + '</option>').join("") + '</select>' +
    '<button class="btn btn-primary">Add shop</button></form>' +
    '<div class="table-wrap"><table><thead><tr><th>Shop</th><th>Category</th><th>Actions</th></tr></thead><tbody>' +
    shops.map(s => '<tr><td>' + esc(s.name) + '</td><td>' + esc(s.cat) + '</td>' +
      '<td><div class="admin-row"><button class="btn btn-ghost" data-ren="' + s.id + '">Rename</button>' +
      '<button class="btn btn-ghost" data-del="' + s.id + '">Delete</button></div></td></tr>').join("") +
    '</tbody></table></div>';
  $("shopAdd").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("nsName").value.trim();
    if (name.length < 2) return;
    const id = Math.max(0, ...shops.map(s => s.id)) + 1;
    shops.push({id, name, cat:$("nsCat").value, rating:4.0, timing:"12 PM – 3 AM", price:"Rs. 200–800", loc:"New shop"});
    LS.set("bfs_shops", shops); renderAdmin(); renderShopsPublic(); toast("Shop added");
  });
  $("tab-shops").querySelectorAll("[data-del]").forEach(b => b.addEventListener("click", () => {
    const s = shops.find(x => x.id === +b.dataset.del);
    if (!confirm("Delete shop '" + s.name + "'?")) return;
    shops = shops.filter(x => x.id !== s.id);
    menu = menu.filter(m => m.shopId !== s.id);
    LS.set("bfs_shops", shops); LS.set("bfs_menu", menu);
    renderAdmin(); renderShopsPublic(); renderMenuPublic(); toast("Shop deleted");
  }));
  $("tab-shops").querySelectorAll("[data-ren]").forEach(b => b.addEventListener("click", () => {
    const s = shops.find(x => x.id === +b.dataset.ren);
    const n = prompt("New shop name:", s.name);
    if (n && n.trim()){ s.name = n.trim(); LS.set("bfs_shops", shops); renderAdmin(); renderShopsPublic(); toast("Shop renamed"); }
  }));
}

function renderAdminDishes(){
  $("tab-dishes").innerHTML =
    '<form id="dishAdd" class="admin-row" style="margin-bottom:1rem">' +
    '<select id="ndShop" style="width:auto">' + shops.map(s => '<option value="' + s.id + '">' + esc(s.name) + '</option>').join("") + '</select>' +
    '<input id="ndName" placeholder="Dish name" style="flex:1;min-width:130px" required>' +
    '<input id="ndPrice" type="number" min="1" placeholder="Price Rs." style="width:110px" required>' +
    '<select id="ndVeg" style="width:auto"><option value="0">Non-veg</option><option value="1">Veg</option></select>' +
    '<button class="btn btn-primary">Add</button></form>' +
    '<div class="table-wrap"><table><thead><tr><th>Dish</th><th>Shop</th><th>Price</th><th>Actions</th></tr></thead><tbody>' +
    menu.map((d, i) => {
      const shop = shops.find(s => s.id === d.shopId);
      return '<tr><td>' + esc(d.name) + '</td><td class="meta">' + esc(shop ? shop.name : "—") + '</td><td>' + rs(d.price) + '</td>' +
        '<td><div class="admin-row"><button class="btn btn-ghost" data-pe="' + i + '">Edit price</button>' +
        '<button class="btn btn-ghost" data-de="' + i + '">Delete</button></div></td></tr>';
    }).join("") + '</tbody></table></div>';
  $("dishAdd").addEventListener("submit", e => {
    e.preventDefault();
    const price = parseInt($("ndPrice").value, 10);
    if (!price || price < 1){ toast("Enter a valid price", true); return; }
    menu.push({shopId:+$("ndShop").value, name:$("ndName").value.trim(), price, veg:$("ndVeg").value === "1", desc:"New demo item"});
    LS.set("bfs_menu", menu); renderAdmin(); renderMenuPublic(); toast("Dish added");
  });
  $("tab-dishes").querySelectorAll("[data-pe]").forEach(b => b.addEventListener("click", () => {
    const d = menu[+b.dataset.pe];
    const p = parseInt(prompt("New price (Rs.) for " + d.name + ":", d.price), 10);
    if (p && p > 0){ d.price = p; LS.set("bfs_menu", menu); renderAdmin(); renderMenuPublic(); toast("Price updated"); }
  }));
  $("tab-dishes").querySelectorAll("[data-de]").forEach(b => b.addEventListener("click", () => {
    const d = menu[+b.dataset.de];
    if (!confirm("Delete '" + d.name + "'?")) return;
    menu.splice(+b.dataset.de, 1);
    LS.set("bfs_menu", menu); renderAdmin(); renderMenuPublic(); toast("Dish deleted");
  }));
}

// re-render public sections after admin edits (functions live in app.js)
function renderShopsPublic(){ if (typeof renderShops === "function"){ renderShops(); $("statShops").textContent = shops.length; } }
function renderMenuPublic(){ if (typeof renderMenu === "function"){ renderMenu(); $("statDishes").textContent = menu.length; } }