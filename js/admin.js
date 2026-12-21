/* Bahadurabad Food Street — admin dashboard (demo login: admin / admin123). */
"use strict";

(function () {
  const $ = (s) => document.querySelector(s);
  const money = (n) => "Rs. " + n.toLocaleString("en-PK");
  const ADMIN_USER = "admin", ADMIN_PASS = "admin123"; // demo only — real app needs a backend

  const adminModal = $("#adminModal");
  let logged = false, activeTab = "orders";

  $("#adminLink").addEventListener("click", (e) => {
    e.preventDefault();
    adminModal.classList.add("open");
    adminModal.setAttribute("aria-hidden", "false");
    if (logged) showPanel(); else showLogin();
  });
  $("#adminClose").addEventListener("click", () => {
    adminModal.classList.remove("open");
    adminModal.setAttribute("aria-hidden", "true");
  });
  $("#adminLogout").addEventListener("click", () => { logged = false; showLogin(); });

  function showLogin() {
    $("#adminLoginView").hidden = false;
    $("#adminPanelView").hidden = true;
  }
  function showPanel() {
    $("#adminLoginView").hidden = true;
    $("#adminPanelView").hidden = false;
    renderTab();
  }

  $("#adminLoginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const u = $("#admUser").value.trim(), p = $("#admPass").value;
    if (u === ADMIN_USER && p === ADMIN_PASS) {
      logged = true; $("#admError").textContent = ""; showPanel();
      toast("Admin login ho gaya");
    } else {
      $("#admError").textContent = "Ghalat username ya password.";
    }
  });

  /* tabs */
  $$(".admin-tabs .tab").forEach((t) =>
    t.addEventListener("click", () => {
      $$(".admin-tabs .tab").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      activeTab = t.dataset.tab;
      renderTab();
    }));

  function renderTab() {
    if (activeTab === "orders") renderOrders();
    else if (activeTab === "shops") renderShopsAdmin();
    else if (activeTab === "menuadm") renderMenuAdmin();
    else renderStats();
  }

  /* orders */
  function renderOrders() {
    const body = $("#adminBody");
    body.textContent = "";
    const orders = JSON.parse(localStorage.getItem("bfs_orders") || "[]");
    if (!orders.length) {
      body.textContent = "Abhi tak koi order nahi aya. Front-end se order place karein.";
      return;
    }
    const wrap = document.createElement("div"); wrap.className = "admin-table-wrap";
    const table = document.createElement("table"); table.className = "admin-table";
    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    ["Order", "Name", "Mode", "Items", "Total", "Status"].forEach((h) => {
      const th = document.createElement("th"); th.textContent = h; hr.appendChild(th);
    });
    thead.appendChild(hr); table.appendChild(thead);
    const tbody = document.createElement("tbody");
    orders.slice().reverse().forEach((o) => {
      const tr = document.createElement("tr");
      const td = (txt) => { const d = document.createElement("td"); d.textContent = txt; return d; };
      tr.appendChild(td(o.id));
      tr.appendChild(td(o.name + " · " + o.phone));
      tr.appendChild(td(o.mode));
      tr.appendChild(td(o.items.map((i) => i.name + " x" + i.qty).join(", ")));
      tr.appendChild(td(money(o.total)));
      const selTd = document.createElement("td");
      const sel = document.createElement("select");
      ORDER_STATUSES.forEach((s) => {
        const op = document.createElement("option");
        op.value = s; op.textContent = s;
        if (o.status === s) op.selected = true;
        sel.appendChild(op);
      });
      sel.addEventListener("change", () => {
        const all = JSON.parse(localStorage.getItem("bfs_orders") || "[]");
        const found = all.find((x) => x.id === o.id);
        if (found) found.status = sel.value;
        localStorage.setItem("bfs_orders", JSON.stringify(all));
        toast(o.id + " status: " + sel.value);
      });
      selTd.appendChild(sel); tr.appendChild(selTd);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody); wrap.appendChild(table); body.appendChild(wrap);
  }

  /* shops CRUD */
  function renderShopsAdmin() {
    const body = $("#adminBody");
    body.textContent = "";
    const form = document.createElement("div"); form.className = "admin-form-row";
    const nameIn = document.createElement("input"); nameIn.placeholder = "Shop name"; nameIn.maxLength = 40;
    const catIn = document.createElement("input"); catIn.placeholder = "Category"; catIn.maxLength = 20;
    const addBtn = document.createElement("button"); addBtn.className = "btn btn-primary btn-sm"; addBtn.textContent = "Shop Add";
    addBtn.addEventListener("click", () => {
      if (nameIn.value.trim().length < 3 || catIn.value.trim().length < 3) { toast("Shop name aur category likhein", true); return; }
      const shops = JSON.parse(localStorage.getItem("bfs_shops_custom") || "[]");
      shops.push({ id: "c" + Date.now(), name: nameIn.value.trim(), cat: catIn.value.trim(), rating: 4, timing: "12 PM – 3 AM", priceRange: "Rs. 100–1000", spot: "New shop", hue: Math.floor(Math.random() * 360), menu: [] });
      localStorage.setItem("bfs_shops_custom", JSON.stringify(shops));
      toast("Shop add ho gayi (refresh par shops section mein nazar aayegi)");
      renderShopsAdmin();
    });
    form.append(nameIn, catIn, addBtn);
    body.appendChild(form);

    const wrap = document.createElement("div"); wrap.className = "admin-table-wrap";
    const table = document.createElement("table"); table.className = "admin-table";
    const allShops = [...SHOPS, ...JSON.parse(localStorage.getItem("bfs_shops_custom") || "[]")];
    const hr = document.createElement("tr");
    ["Name", "Category", "Dishes", "Action"].forEach((h) => {
      const th = document.createElement("th"); th.textContent = h; hr.appendChild(th);
    });
    table.appendChild(hr);
    allShops.forEach((s) => {
      const tr = document.createElement("tr");
      const td = (txt) => { const d = document.createElement("td"); d.textContent = txt; return d; };
      tr.appendChild(td(s.name)); tr.appendChild(td(s.cat)); tr.appendChild(td(String(s.menu.length)));
      const act = document.createElement("td");
      if (String(s.id).startsWith("c")) {
        const del = document.createElement("button"); del.className = "btn btn-danger btn-sm"; del.textContent = "Delete";
        del.addEventListener("click", () => {
          if (!confirm(s.name + " delete karein?")) return;
          const rest = JSON.parse(localStorage.getItem("bfs_shops_custom") || "[]").filter((x) => x.id !== s.id);
          localStorage.setItem("bfs_shops_custom", JSON.stringify(rest));
          toast("Shop delete ho gayi");
          renderShopsAdmin();
        });
        act.appendChild(del);
      } else {
        act.textContent = "sample";
      }
      tr.appendChild(act);
      table.appendChild(tr);
    });
    wrap.appendChild(table); body.appendChild(wrap);
  }

  /* menu item price edit */
  function renderMenuAdmin() {
    const body = $("#adminBody");
    body.textContent = "";
    const wrap = document.createElement("div"); wrap.className = "admin-table-wrap";
    const table = document.createElement("table"); table.className = "admin-table";
    const hr = document.createElement("tr");
    ["Dish", "Shop", "Price (Rs.)"].forEach((h) => {
      const th = document.createElement("th"); th.textContent = h; hr.appendChild(th);
    });
    table.appendChild(hr);
    SHOPS.forEach((s) => s.menu.forEach((m) => {
      const tr = document.createElement("tr");
      const td1 = document.createElement("td"); td1.textContent = m.name;
      const td2 = document.createElement("td"); td2.textContent = s.name;
      const td3 = document.createElement("td");
      const inp = document.createElement("input");
      inp.type = "number"; inp.min = "10"; inp.value = m.price; inp.style.maxWidth = "90px";
      inp.setAttribute("aria-label", m.name + " ki naye price");
      inp.addEventListener("change", () => {
        const v = parseInt(inp.value, 10);
        if (!v || v < 10) { toast("Price Rs. 10 se zyada honi chahiye", true); inp.value = m.price; return; }
        m.price = v;
        localStorage.setItem("bfs_price_overrides", JSON.stringify(
          JSON.parse(localStorage.getItem("bfs_price_overrides") || "{}")));
        toast(m.name + " price update: Rs. " + v);
      });
      td3.appendChild(inp); tr.append(td1, td2, td3);
      table.appendChild(tr);
    }));
    wrap.appendChild(table); body.appendChild(wrap);
  }

  /* stats + best sellers chart */
  function renderStats() {
    const body = $("#adminBody");
    body.textContent = "";
    const orders = JSON.parse(localStorage.getItem("bfs_orders") || "[]");
    const totalSales = orders.reduce((s, o) => s + o.total, 0);
    const stats = document.createElement("div"); stats.className = "admin-stat-row";
    [["Total Orders", String(orders.length)],
     ["Total Sales", money(totalSales)],
     ["Avg Order", orders.length ? money(Math.round(totalSales / orders.length)) : "—"]].forEach(([k, v]) => {
      const d = document.createElement("div"); d.className = "admin-stat";
      const strong = document.createElement("strong"); strong.textContent = v;
      const span = document.createElement("span"); span.textContent = k;
      d.append(strong, span); stats.appendChild(d);
    });
    body.appendChild(stats);

    const counts = {};
    orders.forEach((o) => o.items.forEach((i) => { counts[i.name] = (counts[i.name] || 0) + i.qty; }));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const heading = document.createElement("h3"); heading.textContent = "Best-Selling Dishes";
    body.appendChild(heading);
    if (!top.length) {
      const p = document.createElement("p"); p.textContent = "Abhi koi sale nahi — order place karke data dekhein.";
      body.appendChild(p); return;
    }
    const chart = document.createElement("div"); chart.className = "bar-chart";
    const max = top[0][1];
    top.forEach(([name, qty]) => {
      const row = document.createElement("div"); row.className = "bar-row";
      const lbl = document.createElement("span"); lbl.textContent = name;
      const track = document.createElement("div"); track.className = "bar-track";
      const fill = document.createElement("div"); fill.className = "bar-fill";
      fill.style.width = Math.round(qty / max * 100) + "%";
      track.appendChild(fill);
      const num = document.createElement("span"); num.textContent = String(qty);
      row.append(lbl, track, num);
      chart.appendChild(row);
    });
    body.appendChild(chart);
  }

  function toast(msg, isErr) {
    const t = document.createElement("div");
    t.className = "toast" + (isErr ? " err" : "");
    t.textContent = msg;
    $("#toastWrap").appendChild(t);
    setTimeout(() => t.remove(), 3200);
  }
})();