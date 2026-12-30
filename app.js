// Boostora UI. All data comes from data.js (mock). Replace BOOSTORA_DATA
// with API calls later; rendering code stays the same.
(function(){
"use strict";
const D = window.BOOSTORA_DATA;
const $ = (s, el) => (el||document).querySelector(s);
const $$ = (s, el) => Array.from((el||document).querySelectorAll(s));
const inr = n => "₹" + Number(n).toLocaleString("en-IN",{minimumFractionDigits: n%1?2:0, maximumFractionDigits:2});
const num = n => Number(n).toLocaleString("en-IN");

/* ---------- Telegram ---------- */
const tg = window.Telegram && window.Telegram.WebApp;
let tgUser = null;
if (tg) {
  try {
    tg.ready(); tg.expand();
    if (tg.requestFullscreen && tg.platform !== "tdesktop" && tg.platform !== "web") {
      try { tg.requestFullscreen(); } catch(e){}
    }
    tg.setHeaderColor && tg.setHeaderColor("#04101f");
    tg.setBackgroundColor && tg.setBackgroundColor("#04101f");
    tgUser = tg.initDataUnsafe && tg.initDataUnsafe.user;
  } catch(e){}
}
const user = Object.assign({}, D.user);
if (tgUser) {
  user.name = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ") || user.name;
  user.username = tgUser.username || user.username;
  user.photo = tgUser.photo_url || "";
  user.referralCode = "BOOST-" + (tgUser.username || tgUser.id || "USER").toString().toUpperCase();
}
const firstName = user.name.split(" ")[0];

/* ---------- Icons (one stroke set) ---------- */
const P = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
  grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  box:'<path d="M4 8.5 12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M4 8.5 12 13l8-4.5M12 13v7"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c1.4-3.4 4.2-5 7.5-5s6.1 1.6 7.5 5"/>',
  wallet:'<rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16.5 15h.01"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.6-4.6"/>',
  bolt:'<path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5z"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-8M21 20H3"/>',
  gift:'<rect x="3.5" y="8" width="17" height="4"/><path d="M5.5 12v9h13v-9M12 8v13M12 8a3 3 0 1 1 3-3c0 2-3 3-3 3zm0 0a3 3 0 1 0-3-3c0 2 3 3 3 3z"/>',
  support:'<path d="M4 13a8 8 0 0 1 16 0"/><rect x="3" y="13" width="4" height="7" rx="2"/><rect x="17" y="13" width="4" height="7" rx="2"/><path d="M19 20a3 3 0 0 1-3 2h-3"/>',
  chev:'<path d="m9 5 7 7-7 7"/>',
  chevD:'<path d="m5 9 7 7 7-7"/>',
  check:'<path d="m4.5 12.5 5 5 10-11"/>',
  copy:'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" transform="translate(2 2)"/>',
  shield:'<path d="M12 3 5 5.8v5.4c0 4.6 3 8 7 9.8 4-1.8 7-5.2 7-9.8V5.8z"/><path d="m9 11.5 2.2 2.2L15.5 9.4"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
  refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v5h-5"/>',
  bell:'<path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 3h-15z"/><path d="M10 21a2.2 2.2 0 0 0 4 0"/>',
  globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/>',
  doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
  star:'<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6L12 16.7 6.6 19.6l1.1-6L3.2 9.4l6.1-.8z"/>',
  arrowUp:'<path d="M12 19V5M5 12l7-7 7 7"/>',
  arrowDown:'<path d="M12 5v14M19 12l-7 7-7-7"/>',
  send:'<path d="M21 3 10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8z"/>',
  heart:'<path d="M12 20.5C6 16.5 3 13.3 3 9.6A4.6 4.6 0 0 1 12 6a4.6 4.6 0 0 1 9 3.6c0 3.7-3 6.9-9 10.9z"/>',
  play:'<path d="M7 4.5v15l13-7.5z"/>',
  music:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  camera:'<rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7 10 4h4l1.5 3"/>',
  users:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20c1-3.2 3.4-4.8 6.5-4.8s5.5 1.6 6.5 4.8M16 5.5a3.5 3.5 0 0 1 0 6.4M18.5 15.4c1.5.7 2.6 2.2 3 4.6"/>',
  eye:'<path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"/><circle cx="12" cy="12" r="3"/>'
};
const icon = (name, size) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" ${size?`width="${size}" height="${size}"`:""} aria-hidden="true">${P[name]||""}</svg>`;

// Platform glyphs (filled, simple)
const PLAT_ICON = {
  telegram:'<path fill="currentColor" stroke="none" d="M21.9 4.4 18.8 19c-.2 1-.8 1.3-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.4-4.7L18 6.6c.4-.3-.1-.5-.6-.2L6.9 13 2.4 11.6c-1-.3-1-1 .2-1.4l17.6-6.8c.8-.3 1.5.2 1.7 1z"/>',
  instagram:'<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>',
  youtube:'<path fill="currentColor" stroke="none" d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.7 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.3 12 31 31 0 0 0 22 8.2zM9.8 15.3V8.7L15.7 12z"/>',
  tiktok:'<path fill="currentColor" stroke="none" d="M16.6 3c.4 2.3 1.9 3.9 4.4 4.1v3c-1.7 0-3.2-.5-4.4-1.4v6.6a6.1 6.1 0 1 1-6.1-6.1c.3 0 .7 0 1 .1v3.2a3 3 0 1 0 2 2.8V3z"/>',
  x:'<path fill="currentColor" stroke="none" d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8zm-1.1 16.1h1.7L7.4 4.8H5.6z"/>',
  facebook:'<path fill="currentColor" stroke="none" d="M14 21v-7h2.6l.4-3H14V9.1c0-.9.3-1.5 1.6-1.5H17V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4V11H8v3h2.6v7z"/>',
  whatsapp:'<path fill="currentColor" stroke="none" d="M12 2.5A9.4 9.4 0 0 0 3.9 16.7L2.6 21.5l4.9-1.3A9.5 9.5 0 1 0 12 2.5zm5.2 13.4c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.2z"/>',
  spotify:'<circle cx="12" cy="12" r="9.5"/><path d="M7.5 10.2c3-.9 6.2-.7 8.9.6M7.8 13c2.5-.7 5-.5 7.3.6M8.1 15.7c2-.6 4-.4 5.8.5"/>'
};
const platIcon = id => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PLAT_ICON[id]||""}</svg>`;
const platform = id => D.platforms.find(p => p.id === id);
const service = id => D.services.find(s => s.id === id);

/* ---------- State ---------- */
const state = {
  page: "home",
  svcPlatform: "all", svcCat: "all", svcQuery: "",
  orderPlatform: "telegram", orderServiceId: 101, qty: 1000,
  drip: false, refill: true,
  ordersFilter: "all",
  payMethod: "upi", payAmount: 500,
  balance: user.balance,
  orders: D.orders.slice(),
  nextOrderId: 88413
};

/* ---------- Toast & sheet ---------- */
let toastTimer;
function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>t.classList.remove("show"), 2600);
  if (tg && tg.HapticFeedback) { try{ tg.HapticFeedback.notificationOccurred("success"); }catch(e){} }
}
function openSheet(html){
  $("#sheetBody").innerHTML = html;
  $("#sheetBackdrop").classList.add("show");
  $("#sheet").classList.add("show");
  document.body.style.overflow = "hidden";
}
function closeSheet(){
  $("#sheetBackdrop").classList.remove("show");
  const sh = $("#sheet"); sh.classList.remove("show"); sh.style.transform = "";
  document.body.style.overflow = "";
}
$("#sheetBackdrop").addEventListener("click", closeSheet);
// sheet drag to close (1:1, velocity aware enough for UI)
(function(){
  const handle = $("#sheetHandle"), sheet = $("#sheet");
  let startY = 0, dy = 0, dragging = false;
  handle.addEventListener("pointerdown", e => { dragging = true; startY = e.clientY; dy = 0; sheet.style.transition = "none"; handle.setPointerCapture(e.pointerId); });
  handle.addEventListener("pointermove", e => {
    if (!dragging) return; dy = Math.max(0, e.clientY - startY);
    if (window.innerWidth < 1024) sheet.style.transform = `translate(-50%, ${dy}px)`;
  });
  const end = () => { if (!dragging) return; dragging = false; sheet.style.transition = "";
    if (dy > 110) closeSheet(); else sheet.style.transform = ""; };
  handle.addEventListener("pointerup", end); handle.addEventListener("pointercancel", end);
})();

/* ---------- Navigation ---------- */
const NAV = [
  { id:"home", label:"Home", icon:"home" },
  { id:"services", label:"Services", icon:"grid" },
  { id:"order", label:"New Order", icon:"plus", center:true },
  { id:"orders", label:"Orders", icon:"box" },
  { id:"account", label:"Account", icon:"user" }
];
function renderNav(){
  $("#bottomnav").innerHTML = `<div class="nav-pill" id="navPill"></div>` + NAV.map(n =>
    n.center
      ? `<button class="nav-item center ${state.page===n.id?"on":""}" data-nav="${n.id}"><span class="center-btn">${icon(n.icon)}</span><span>Order</span></button>`
      : `<button class="nav-item ${state.page===n.id?"on":""}" data-nav="${n.id}">${icon(n.icon)}<span>${n.label}</span></button>`
  ).join("");
  const side = [
    ...NAV.map(n => ({...n, label: n.center ? "New Order" : n.label})),
    { id:"wallet", label:"Wallet", icon:"wallet" },
    { id:"support", label:"Support", icon:"support" }
  ];
  $("#sidebar").innerHTML = `
    <div class="logo"><span class="logo-mark">${icon("chart")}</span>Boostora</div>
    ${side.map(n=>`<button class="side-item ${state.page===n.id?"on":""}" data-nav="${n.id}">${icon(n.icon)}${n.label}</button>`).join("")}
    <button class="btn btn-accent btn-block side-cta" data-nav="wallet">${icon("plus")} Add funds</button>
    <div class="side-foot">Grow every channel from one panel.<br>Telegram, Instagram, YouTube and more.</div>`;
  $$("[data-nav]").forEach(b => b.addEventListener("click", () => go(b.dataset.nav)));
  requestAnimationFrame(movePill);
}
function movePill(){
  const pill = $("#navPill"), active = $(".nav-item.on:not(.center)") || $(".nav-item.on");
  if (!pill || !active) return;
  const nav = $("#bottomnav").getBoundingClientRect(), r = active.getBoundingClientRect();
  pill.style.width = r.width + "px";
  pill.style.transform = `translateX(${r.left - nav.left - 7}px)`;
  pill.style.opacity = active.classList.contains("center") ? "0" : "1";
}
function go(page){
  state.page = page;
  $$(".page").forEach(p => p.classList.toggle("active", p.dataset.page === page));
  renderNav(); renderTopbar();
  window.scrollTo({ top: 0 });
  if (tg && tg.BackButton) {
    if (page === "home") tg.BackButton.hide(); else tg.BackButton.show();
  }
}
if (tg && tg.BackButton) tg.BackButton.onClick(() => go("home"));
window.addEventListener("resize", movePill);

// keyboard hides nav
document.addEventListener("focusin", e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) document.body.classList.add("kb-open"); });
document.addEventListener("focusout", () => setTimeout(()=>document.body.classList.remove("kb-open"), 60));

/* ---------- Topbar ---------- */
function avatarHtml(cls){
  return user.photo
    ? `<span class="avatar ${cls||""}"><img src="${user.photo}" alt=""></span>`
    : `<span class="avatar ${cls||""}">${(firstName[0]||"G").toUpperCase()}</span>`;
}
function renderTopbar(){
  $("#topbar").innerHTML = `
    <div class="logo"><span class="logo-mark">${icon("chart")}</span>Boostora</div>
    <div class="spacer"></div>
    <button class="balance-pill" id="topBalance">${inr(state.balance)}<span class="plus">+</span></button>
    <button id="topAvatar" aria-label="Account">${avatarHtml()}</button>`;
  $("#topBalance").addEventListener("click", () => go("wallet"));
  $("#topAvatar").addEventListener("click", () => go("account"));
}

/* ---------- Shared bits ---------- */
function serviceCard(s){
  const p = platform(s.platform);
  return `<button class="service-card" data-service="${s.id}">
    <div class="sc-top">
      <span class="sc-icon" style="background:${p.color}22;color:${p.color}">${platIcon(s.platform)}</span>
      <div class="sc-main">
        <div class="sc-name">${s.name}</div>
        <div class="sc-cat">${p.name} · ${s.cat}</div>
      </div>
      <div class="sc-rate"><b>${inr(s.rate)}</b><span>per 1000</span></div>
    </div>
    <div class="sc-meta">
      ${s.popular?'<span class="tag hot">Popular</span>':""}
      ${s.quality==="Premium"?'<span class="tag premium">Premium quality</span>':""}
      <span class="tag">Min ${num(s.min)}</span>
      <span class="tag">${icon("bolt",12)} ${s.speed}</span>
      <span class="tag">${icon("shield",12)} Refill ${s.refill}</span>
    </div>
  </button>`;
}
function bindServiceCards(root){
  $$("[data-service]", root).forEach(c => c.addEventListener("click", () => openServiceSheet(Number(c.dataset.service))));
}
function openServiceSheet(id){
  const s = service(id), p = platform(s.platform);
  openSheet(`
    <div class="sc-top" style="margin-bottom:14px">
      <span class="sc-icon" style="background:${p.color}22;color:${p.color};width:52px;height:52px;border-radius:16px">${platIcon(s.platform)}</span>
      <div class="sc-main"><div class="sc-cat">${p.name} · ${s.cat} · ID ${s.id}</div></div>
      <div class="sc-rate"><b>${inr(s.rate)}</b><span>per 1000</span></div>
    </div>
    <h2>${s.name}</h2>
    <p class="sub">${s.desc}</p>
    <div style="margin-top:16px">
      <div class="summary-row"><span>Minimum order</span><b>${num(s.min)}</b></div>
      <div class="summary-row"><span>Maximum order</span><b>${num(s.max)}</b></div>
      <div class="summary-row"><span>Speed</span><b>${s.speed}</b></div>
      <div class="summary-row"><span>Refill guarantee</span><b>${s.refill}</b></div>
      <div class="summary-row"><span>Quality</span><b>${s.quality}</b></div>
      <div class="summary-row"><span>Start time</span><b>5 to 30 minutes</b></div>
    </div>
    <div class="sheet-actions">
      <button class="btn btn-glass" onclick="document.querySelector('#sheetBackdrop').click()">Close</button>
      <button class="btn btn-accent" id="sheetOrderBtn">Order this service</button>
    </div>`);
  $("#sheetOrderBtn").addEventListener("click", () => {
    state.orderPlatform = s.platform; state.orderServiceId = s.id;
    state.qty = Math.max(s.min, 1000);
    closeSheet(); renderOrder(); go("order");
  });
}

/* ---------- Home ---------- */
function renderHome(){
  const popular = D.services.filter(s => s.popular).slice(0, 6);
  $(".page[data-page=home]").innerHTML = `
    <div class="hero">
      <div class="hello">Namaste, ${firstName}</div>
      <h1>Grow every<br><span class="dim">channel.</span></h1>
    </div>
    <div class="balance-card">
      <div class="label">Wallet balance</div>
      <div class="balance-amount">${inr(state.balance)}</div>
      <div class="balance-sub">${user.level} member · ${num(user.orders)} orders completed</div>
      <div class="balance-actions">
        <button class="btn btn-primary" data-go="wallet">${icon("plus")} Add funds</button>
        <button class="btn btn-glass" data-go="order">New order</button>
      </div>
    </div>
    <div class="quick">
      <button data-go="order"><span class="qicon">${icon("bolt")}</span>New order</button>
      <button data-go="services"><span class="qicon">${icon("grid")}</span>Services</button>
      <button data-go="orders"><span class="qicon">${icon("box")}</span>My orders</button>
      <button data-go="support"><span class="qicon">${icon("support")}</span>Support</button>
    </div>
    <form class="search" id="homeSearch">
      ${icon("search")}
      <input id="homeSearchInput" placeholder="Search services, try telegram members" autocomplete="off">
      <button class="go" aria-label="Search">${icon("search")}</button>
    </form>
    <div class="section-title"><h2>Platforms</h2><button data-go="services">All services</button></div>
    <div class="platform-grid">
      ${D.platforms.map(p=>`
        <button class="platform-card" data-platform="${p.id}">
          <span class="picon" style="background:${p.color}22;color:${p.color}">${platIcon(p.id)}</span>
          <h3>${p.name}</h3><p>${p.tagline}</p>
        </button>`).join("")}
    </div>
    <div class="stats">
      <div class="stat"><b>${D.stats.ordersToday}</b><span>Orders today</span></div>
      <div class="stat"><b>${D.stats.users}</b><span>Happy users</span></div>
      <div class="stat"><b>${D.stats.services}</b><span>Services</span></div>
      <div class="stat"><b>${D.stats.avgStart}</b><span>Avg. start</span></div>
    </div>
    <div class="section-title"><h2>Popular right now</h2><button data-go="services">See all</button></div>
    <div class="service-list">${popular.map(serviceCard).join("")}</div>`;
  const root = $(".page[data-page=home]");
  $$("[data-go]", root).forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
  $$("[data-platform]", root).forEach(b => b.addEventListener("click", () => {
    state.svcPlatform = b.dataset.platform; state.svcCat = "all"; renderServices(); go("services");
  }));
  bindServiceCards(root);
  $("#homeSearch").addEventListener("submit", e => {
    e.preventDefault();
    state.svcQuery = $("#homeSearchInput").value.trim();
    state.svcPlatform = "all"; state.svcCat = "all";
    renderServices(); go("services");
  });
}

/* ---------- Services ---------- */
function renderServices(){
  const cats = ["all", ...new Set(D.services
    .filter(s => state.svcPlatform === "all" || s.platform === state.svcPlatform)
    .map(s => s.cat))];
  if (!cats.includes(state.svcCat)) state.svcCat = "all";
  const list = D.services.filter(s =>
    (state.svcPlatform === "all" || s.platform === state.svcPlatform) &&
    (state.svcCat === "all" || s.cat === state.svcCat) &&
    (!state.svcQuery || (s.name + " " + platform(s.platform).name + " " + s.cat).toLowerCase().includes(state.svcQuery.toLowerCase()))
  );
  $(".page[data-page=services]").innerHTML = `
    <div class="page-head"><h1>Services <span class="dim">that grow you.</span></h1>
    <p>${D.services.length} services across ${D.platforms.length} platforms. Rates are per 1000.</p></div>
    <form class="search" id="svcSearch" style="margin-top:0">
      ${icon("search")}
      <input id="svcSearchInput" placeholder="Search members, views, followers" value="${state.svcQuery.replace(/"/g,"&quot;")}" autocomplete="off">
      <button class="go" aria-label="Search">${icon("search")}</button>
    </form>
    <div class="chips" style="margin-top:14px">
      <button class="chip ${state.svcPlatform==="all"?"on":""}" data-svc-plat="all">All platforms</button>
      ${D.platforms.map(p=>`<button class="chip ${state.svcPlatform===p.id?"on":""}" data-svc-plat="${p.id}"><span class="cdot" style="background:${p.color}"></span>${p.name}</button>`).join("")}
    </div>
    <div class="chips">
      ${cats.map(c=>`<button class="chip ${state.svcCat===c?"on":""}" data-svc-cat="${c}">${c==="all"?"All categories":c}</button>`).join("")}
    </div>
    ${list.length
      ? `<div class="service-list">${list.map(serviceCard).join("")}</div>`
      : `<div class="empty"><h3>No service found</h3><p>Try another word, like members or views.</p></div>`}`;
  const root = $(".page[data-page=services]");
  $$("[data-svc-plat]", root).forEach(b => b.addEventListener("click", () => { state.svcPlatform = b.dataset.svcPlat; state.svcCat = "all"; renderServices(); }));
  $$("[data-svc-cat]", root).forEach(b => b.addEventListener("click", () => { state.svcCat = b.dataset.svcCat; renderServices(); }));
  bindServiceCards(root);
  $("#svcSearch").addEventListener("submit", e => e.preventDefault());
  $("#svcSearchInput").addEventListener("input", e => {
    state.svcQuery = e.target.value;
    const pos = e.target.selectionStart;
    renderServices();
    const inp = $("#svcSearchInput"); inp.focus(); inp.setSelectionRange(pos, pos);
  });
}

/* ---------- New order ---------- */
function orderPrice(){
  const s = service(state.orderServiceId);
  let price = s.rate * state.qty / 1000;
  if (state.refill && s.refill !== "No refill") price *= 1.0; // refill included
  return price;
}
function renderOrder(){
  const svcs = D.services.filter(s => s.platform === state.orderPlatform);
  if (!svcs.find(s => s.id === state.orderServiceId)) state.orderServiceId = svcs[0].id;
  const s = service(state.orderServiceId);
  state.qty = Math.min(Math.max(state.qty, s.min), s.max);
  const price = orderPrice();
  $(".page[data-page=order]").innerHTML = `
    <div class="page-head"><h1>New <span class="dim">order.</span></h1>
    <p>Pick a service, paste your link, watch it grow.</p></div>
    <div class="two-col-lg">
    <div>
      <div class="field"><label>Platform</label>
        <div class="chips" style="margin:0;padding-left:0;padding-right:0">
          ${D.platforms.map(p=>`<button class="chip ${state.orderPlatform===p.id?"on":""}" data-ord-plat="${p.id}"><span class="cdot" style="background:${p.color}"></span>${p.name}</button>`).join("")}
        </div>
      </div>
      <div class="field"><label>Service</label>
        <select class="select" id="ordService">
          ${svcs.map(x=>`<option value="${x.id}" ${x.id===s.id?"selected":""}>${x.name} — ${inr(x.rate)}/1000</option>`).join("")}
        </select>
        <div class="hint">${s.desc} Speed ${s.speed}, refill ${s.refill}.</div>
      </div>
      <div class="field"><label>Link or username</label>
        <input class="input" id="ordLink" placeholder="${state.orderPlatform==="telegram" ? "https://t.me/yourchannel" : "Paste your public link"}" autocomplete="off">
        <div class="hint" id="linkHint">Keep the account or channel public while the order runs.</div>
      </div>
      <div class="field"><label>Quantity</label>
        <div class="qty-row">
          <div class="stepper">
            <button id="qtyMinus" aria-label="Less">−</button>
            <input id="qtyInput" type="number" value="${state.qty}" min="${s.min}" max="${s.max}">
            <button id="qtyPlus" aria-label="More">+</button>
          </div>
          <input type="range" id="qtyRange" min="${s.min}" max="${Math.min(s.max, s.min*50)}" step="${s.min>=100?100:10}" value="${Math.min(state.qty, s.min*50)}">
        </div>
        <div class="hint">Minimum ${num(s.min)} · Maximum ${num(s.max)}</div>
      </div>
      <div class="card" style="padding-top:6px;padding-bottom:14px">
        <div class="toggle-row">
          <div class="t-main"><h4>Drip-feed</h4><p>Deliver slowly in small runs, looks fully natural.</p></div>
          <button class="switch ${state.drip?"on":""}" id="dripSwitch" aria-label="Drip feed"></button>
        </div>
        <div id="dripFields" style="display:${state.drip?"block":"none"};padding:12px 0 4px">
          <div class="two-col">
            <div class="field" style="margin:0"><label>Runs</label><input class="input" id="dripRuns" type="number" value="5" min="2" max="100"></div>
            <div class="field" style="margin:0"><label>Interval (minutes)</label><input class="input" id="dripInterval" type="number" value="60" min="5" max="1440"></div>
          </div>
        </div>
        <div class="toggle-row">
          <div class="t-main"><h4>Refill guarantee</h4><p>${s.refill==="No refill" ? "Not available on this service." : "Free top-up if numbers drop within " + s.refill + "."}</p></div>
          <button class="switch ${state.refill && s.refill!=="No refill" ? "on":""}" id="refillSwitch" aria-label="Refill guarantee" ${s.refill==="No refill"?'style="opacity:.35"':""}></button>
        </div>
      </div>
    </div>
    <div>
      <div class="card" style="margin-top:0">
        <h3 style="font-family:Sora;font-size:17px;font-weight:800;margin-bottom:8px">Order summary</h3>
        <div class="summary-row"><span>Service</span><b style="text-align:right;max-width:60%">${s.name}</b></div>
        <div class="summary-row"><span>Rate per 1000</span><b>${inr(s.rate)}</b></div>
        <div class="summary-row"><span>Quantity</span><b id="sumQty">${num(state.qty)}</b></div>
        <div class="summary-row"><span>Wallet balance</span><b>${inr(state.balance)}</b></div>
        <div class="summary-row total"><span>Total</span><b id="sumTotal">${inr(price)}</b></div>
        <button class="btn btn-accent btn-block" id="placeOrderBtn" style="margin-top:16px">Review order</button>
        <p class="hint" style="text-align:center;margin-top:10px;color:var(--faint);font-size:12.5px">Average start time 12 minutes. Partial orders refund automatically.</p>
      </div>
    </div>
    </div>`;
  const root = $(".page[data-page=order]");
  $$("[data-ord-plat]", root).forEach(b => b.addEventListener("click", () => {
    state.orderPlatform = b.dataset.ordPlat;
    state.orderServiceId = D.services.find(x => x.platform === state.orderPlatform).id;
    state.qty = Math.max(service(state.orderServiceId).min, 1000);
    renderOrder();
  }));
  $("#ordService").addEventListener("change", e => {
    state.orderServiceId = Number(e.target.value);
    state.qty = Math.max(service(state.orderServiceId).min, 1000);
    renderOrder();
  });
  const syncQty = v => {
    const sv = service(state.orderServiceId);
    state.qty = Math.min(Math.max(Math.round(v)||sv.min, sv.min), sv.max);
    $("#qtyInput").value = state.qty;
    $("#qtyRange").value = Math.min(state.qty, sv.min*50);
    $("#sumQty").textContent = num(state.qty);
    $("#sumTotal").textContent = inr(orderPrice());
  };
  $("#qtyMinus").addEventListener("click", () => syncQty(state.qty - (s.min>=100?100:10)));
  $("#qtyPlus").addEventListener("click", () => syncQty(state.qty + (s.min>=100?100:10)));
  $("#qtyInput").addEventListener("change", e => syncQty(Number(e.target.value)));
  $("#qtyRange").addEventListener("input", e => syncQty(Number(e.target.value)));
  $("#dripSwitch").addEventListener("click", () => { state.drip = !state.drip; renderOrder(); });
  $("#refillSwitch").addEventListener("click", () => { if (s.refill !== "No refill") { state.refill = !state.refill; renderOrder(); } });
  const linkInput = $("#ordLink"), linkHint = $("#linkHint");
  linkInput.addEventListener("input", () => {
    const v = linkInput.value.trim();
    const ok = v.length >= 4 && !/\s/.test(v);
    linkInput.classList.toggle("ok", ok);
    linkInput.classList.toggle("err", v.length > 0 && !ok);
    linkHint.textContent = ok ? "Link looks good." : "Keep the account or channel public while the order runs.";
    linkHint.style.color = ok ? "var(--green)" : "";
  });
  $("#placeOrderBtn").addEventListener("click", () => {
    const link = linkInput.value.trim();
    if (link.length < 4 || /\s/.test(link)) {
      linkInput.classList.add("err"); linkInput.focus();
      toast("Paste a valid link first");
      return;
    }
    openOrderConfirm(link);
  });
}
function openOrderConfirm(link){
  const s = service(state.orderServiceId), price = orderPrice();
  const enough = state.balance >= price;
  openSheet(`
    <h2>Confirm your order</h2>
    <p class="sub">Check everything once. Delivery starts in about 12 minutes.</p>
    <div style="margin-top:16px">
      <div class="summary-row"><span>Service</span><b style="text-align:right;max-width:62%">${s.name}</b></div>
      <div class="summary-row"><span>Link</span><b style="text-align:right;max-width:62%;word-break:break-all">${link}</b></div>
      <div class="summary-row"><span>Quantity</span><b>${num(state.qty)}</b></div>
      ${state.drip?`<div class="summary-row"><span>Drip-feed</span><b>${$("#dripRuns")?$("#dripRuns").value:5} runs</b></div>`:""}
      <div class="summary-row"><span>Refill</span><b>${state.refill && s.refill!=="No refill" ? s.refill : "Off"}</b></div>
      <div class="summary-row total"><span>Total</span><b>${inr(price)}</b></div>
    </div>
    ${enough ? "" : `<p class="sub" style="color:var(--amber);margin-top:12px">Balance is short by ${inr(price - state.balance)}. Add funds to continue.</p>`}
    <div class="sheet-actions">
      <button class="btn btn-glass" id="confirmBack">Back</button>
      <button class="btn btn-accent" id="confirmPlace">${enough ? "Place order" : "Add funds"}</button>
    </div>`);
  $("#confirmBack").addEventListener("click", closeSheet);
  $("#confirmPlace").addEventListener("click", () => {
    if (!enough) { closeSheet(); go("wallet"); return; }
    const btn = $("#confirmPlace");
    btn.disabled = true; btn.textContent = "Placing order…";
    setTimeout(() => {
      state.balance = Math.round((state.balance - price) * 100) / 100;
      const id = state.nextOrderId++;
      state.orders.unshift({ id, serviceId: s.id, link, qty: state.qty, done: 0,
        charge: Math.round(price*100)/100, status: "pending", date: "Just now", start: 0 });
      renderTopbar(); renderHome(); renderOrders(); renderWallet();
      openSheet(`
        <div class="success-wrap">
          <div class="success-ring">${icon("check")}</div>
          <h2>Order placed</h2>
          <p class="sub">Order #${id} is in queue. ${num(state.qty)} on the way to ${link}.</p>
          <div class="sheet-actions">
            <button class="btn btn-glass" id="successHome">Home</button>
            <button class="btn btn-accent" id="successOrders">Track order</button>
          </div>
        </div>`);
      $("#successHome").addEventListener("click", () => { closeSheet(); go("home"); });
      $("#successOrders").addEventListener("click", () => { closeSheet(); state.ordersFilter = "all"; renderOrders(); go("orders"); });
    }, 700);
  });
}

/* ---------- Orders ---------- */
function orderCard(o){
  const s = service(o.serviceId);
  const pct = o.qty ? Math.round(o.done / o.qty * 100) : 0;
  return `<button class="order-card" data-order="${o.id}">
    <div class="oc-top"><span class="oc-id">#${o.id}</span><span class="oc-id">${o.date}</span>
      <span class="status st-${o.status}">${o.status}</span></div>
    <div class="oc-name">${s ? s.name : "Service"}</div>
    <div class="oc-link">${o.link}</div>
    <div class="progress ${o.status==="completed"?"done":""}"><i style="width:${pct}%"></i></div>
    <div class="oc-foot"><span><b>${num(o.done)}</b> / ${num(o.qty)} delivered</span><span>${inr(o.charge)}</span></div>
  </button>`;
}
function renderOrders(){
  const filters = ["all","pending","processing","completed","partial","cancelled"];
  const list = state.orders.filter(o => state.ordersFilter === "all" || o.status === state.ordersFilter);
  $(".page[data-page=orders]").innerHTML = `
    <div class="page-head"><h1>Your <span class="dim">orders.</span></h1>
    <p>Live progress on every order. Tap one for details.</p></div>
    <div class="chips">
      ${filters.map(f=>`<button class="chip ${state.ordersFilter===f?"on":""}" data-ord-filter="${f}" style="text-transform:capitalize">${f}</button>`).join("")}
    </div>
    ${list.length
      ? `<div class="service-list orders-grid">${list.map(orderCard).join("")}</div>`
      : `<div class="empty"><h3>No ${state.ordersFilter} orders</h3><p>Orders you place will show up here with live progress.</p>
         <button class="btn btn-accent" style="margin-top:16px" id="emptyOrderBtn">Place an order</button></div>`}`;
  const root = $(".page[data-page=orders]");
  $$("[data-ord-filter]", root).forEach(b => b.addEventListener("click", () => { state.ordersFilter = b.dataset.ordFilter; renderOrders(); }));
  $$("[data-order]", root).forEach(c => c.addEventListener("click", () => openOrderSheet(Number(c.dataset.order))));
  const eb = $("#emptyOrderBtn"); if (eb) eb.addEventListener("click", () => go("order"));
}
function openOrderSheet(id){
  const o = state.orders.find(x => x.id === id), s = service(o.serviceId);
  const pct = o.qty ? Math.round(o.done / o.qty * 100) : 0;
  openSheet(`
    <div class="oc-top"><span class="oc-id">Order #${o.id} · ${o.date}</span>
      <span class="status st-${o.status}">${o.status}</span></div>
    <h2 style="margin-top:12px">${s ? s.name : "Service"}</h2>
    <p class="sub" style="word-break:break-all">${o.link}</p>
    <div class="progress ${o.status==="completed"?"done":""}" style="margin-top:18px"><i style="width:${pct}%"></i></div>
    <div style="margin-top:14px">
      <div class="summary-row"><span>Quantity</span><b>${num(o.qty)}</b></div>
      <div class="summary-row"><span>Delivered</span><b>${num(o.done)} (${pct}%)</b></div>
      <div class="summary-row"><span>Remaining</span><b>${num(o.qty - o.done)}</b></div>
      <div class="summary-row"><span>Start count</span><b>${num(o.start)}</b></div>
      <div class="summary-row"><span>Charge</span><b>${inr(o.charge)}</b></div>
      <div class="summary-row"><span>Refill guarantee</span><b>${s ? s.refill : "—"}</b></div>
    </div>
    <div class="sheet-actions">
      <button class="btn btn-glass" id="ordRefillBtn">${icon("refresh")} Refill</button>
      <button class="btn btn-glass" id="ordCancelBtn" style="color:var(--red)">Cancel order</button>
    </div>
    <button class="btn btn-accent btn-block" id="ordAgainBtn" style="margin-top:10px">Order again</button>`);
  $("#ordRefillBtn").addEventListener("click", () => { closeSheet(); toast("Refill requested for order #" + o.id); });
  $("#ordCancelBtn").addEventListener("click", () => {
    if (o.status === "completed" || o.status === "cancelled") { toast("This order can no longer be cancelled"); return; }
    o.status = "cancelled"; renderOrders(); closeSheet(); toast("Order #" + o.id + " cancelled, refund to wallet");
  });
  $("#ordAgainBtn").addEventListener("click", () => {
    state.orderPlatform = s.platform; state.orderServiceId = s.id; state.qty = o.qty;
    closeSheet(); renderOrder(); go("order");
    const li = $("#ordLink"); if (li) { li.value = o.link; li.dispatchEvent(new Event("input")); }
  });
}

/* ---------- Wallet ---------- */
const PAY_METHODS = [
  { id:"upi", name:"UPI", sub:"GPay, PhonePe, Paytm", color:"#2fd47c", glyph:"₹", bonus:"Instant" },
  { id:"card", name:"Card", sub:"Debit and credit cards", color:"#2ea6ff", glyph:"◧", bonus:"Instant" },
  { id:"usdt", name:"USDT", sub:"TRC20 and BEP20", color:"#26a17b", glyph:"₮", bonus:"+2% bonus" },
  { id:"ton", name:"TON", sub:"Toncoin via wallet", color:"#0098ea", glyph:"◆", bonus:"+2% bonus" },
  { id:"stars", name:"Telegram Stars", sub:"Pay inside Telegram", color:"#ffb224", glyph:"★", bonus:"Instant" },
  { id:"netbanking", name:"Net Banking", sub:"All major banks", color:"#7c5cff", glyph:"⌂", bonus:"Instant" }
];
function renderWallet(){
  $(".page[data-page=wallet]").innerHTML = `
    <div class="page-head"><h1>Wallet <span class="dim">and funds.</span></h1>
    <p>Add money once, order anything in seconds.</p></div>
    <div class="balance-card" style="margin-top:0">
      <div class="label">Available balance</div>
      <div class="balance-amount">${inr(state.balance)}</div>
      <div class="balance-sub">Spent so far ${inr(user.spent)} · Referral earnings ${inr(user.referralEarnings)}</div>
    </div>
    <div class="section-title"><h2>Add funds</h2></div>
    <div class="presets">
      ${[100,250,500,1000].map(a=>`<button class="preset ${state.payAmount===a?"on":""}" data-preset="${a}">${inr(a)}</button>`).join("")}
    </div>
    <div class="field">
      <input class="input" id="payCustom" type="number" min="10" placeholder="Custom amount in ₹" value="${[100,250,500,1000].includes(state.payAmount)?"":state.payAmount}">
      <div class="hint">Minimum ₹10. Crypto deposits get a 2% bonus.</div>
    </div>
    <div class="pay-grid">
      ${PAY_METHODS.map(m=>`
        <button class="pay-card ${state.payMethod===m.id?"on":""}" data-pay="${m.id}">
          <span class="pay-icon" style="background:${m.color}22;color:${m.color}">${m.glyph}</span>
          <h4>${m.name}</h4><p>${m.sub}</p>
          <span class="tag" style="margin-top:9px;display:inline-block">${m.bonus}</span>
        </button>`).join("")}
    </div>
    <button class="btn btn-accent btn-block" id="payBtn" style="margin-top:18px">Add ${inr(state.payAmount)}</button>
    <div class="section-title"><h2>Transactions</h2></div>
    <div class="card" style="padding-top:6px;padding-bottom:6px">
      ${D.transactions.map(t=>`
        <div class="txn">
          <span class="txn-icon ${t.type}">${icon(t.type==="debit"?"arrowUp":t.type==="refund"?"refresh":"arrowDown")}</span>
          <div class="txn-main"><h4>${t.label}</h4><p>${t.date} · ${t.id}</p></div>
          <span class="txn-amt ${t.amount>0?"pos":""}">${t.amount>0?"+":"−"}${inr(Math.abs(t.amount))}</span>
        </div>`).join("")}
    </div>`;
  const root = $(".page[data-page=wallet]");
  $$("[data-preset]", root).forEach(b => b.addEventListener("click", () => { state.payAmount = Number(b.dataset.preset); renderWallet(); }));
  $$("[data-pay]", root).forEach(b => b.addEventListener("click", () => { state.payMethod = b.dataset.pay; renderWallet(); }));
  $("#payCustom").addEventListener("change", e => {
    const v = Math.max(10, Number(e.target.value) || 0);
    if (v) { state.payAmount = v; renderWallet(); }
  });
  $("#payBtn").addEventListener("click", () => {
    const m = PAY_METHODS.find(x => x.id === state.payMethod);
    openSheet(`
      <div class="success-wrap">
        <div class="success-ring" style="background:rgba(46,166,255,.14);color:var(--accent)">${icon("wallet")}</div>
        <h2>${inr(state.payAmount)} via ${m.name}</h2>
        <p class="sub">Payment gateway connects here when the API goes live. This is the UI flow only, no money moves yet.</p>
        <div class="sheet-actions">
          <button class="btn btn-glass" id="payClose">Close</button>
          <button class="btn btn-accent" id="payDemo">Simulate success</button>
        </div>
      </div>`);
    $("#payClose").addEventListener("click", closeSheet);
    $("#payDemo").addEventListener("click", () => {
      state.balance = Math.round((state.balance + state.payAmount) * 100) / 100;
      D.transactions.unshift({ id:"TXN" + Math.floor(90000 + Math.random()*999), type:"credit",
        label:"Added via " + m.name, amount: state.payAmount, date:"Just now", status:"Success" });
      renderTopbar(); renderHome(); renderWallet(); closeSheet();
      toast(inr(state.payAmount) + " added to wallet");
    });
  });
}

/* ---------- Account ---------- */
function renderAccount(){
  const refLink = "https://t.me/BoostoraBot?start=" + user.referralCode;
  $(".page[data-page=account]").innerHTML = `
    <div class="page-head"><h1>Your <span class="dim">account.</span></h1></div>
    <div class="profile-card">
      ${avatarHtml()}
      <div style="min-width:0">
        <h3>${user.name}</h3>
        <p>@${user.username}</p>
      </div>
      <div class="level-badge">${user.level}<span>member</span></div>
    </div>
    <div class="card" style="margin-top:12px">
      <div style="display:flex;justify-content:space-between;font-size:13.5px;font-weight:700">
        <span>Progress to Platinum</span><span style="color:var(--amber)">${user.levelProgress}%</span>
      </div>
      <div class="level-bar"><i style="width:${user.levelProgress}%"></i></div>
      <p style="color:var(--muted);font-size:12.5px;margin-top:9px">Platinum unlocks 5% off every order and priority start.</p>
      <div class="stats" style="margin-top:14px;grid-template-columns:repeat(3,1fr)">
        <div class="stat"><b>${inr(state.balance)}</b><span>Balance</span></div>
        <div class="stat"><b>${num(user.orders)}</b><span>Orders</span></div>
        <div class="stat"><b>${inr(user.spent)}</b><span>Total spent</span></div>
      </div>
    </div>
    <div class="section-title"><h2>Refer and earn</h2></div>
    <div class="card">
      <p style="color:var(--muted);font-size:13.5px;line-height:1.55">Friends who join with your link give you <b style="color:var(--text)">10% of every deposit</b>, forever. You have ${user.referrals} referrals and earned ${inr(user.referralEarnings)} so far.</p>
      <div class="referral-link" style="margin-top:14px">
        <input class="input" id="refInput" readonly value="${refLink}">
        <button class="btn btn-accent" id="refCopy" style="padding:12px 18px">${icon("copy")} Copy</button>
      </div>
      <button class="btn btn-glass btn-block" id="refShare" style="margin-top:10px">${icon("send")} Share with friends</button>
    </div>
    <div class="section-title"><h2>Settings</h2></div>
    <div class="card" style="padding-top:6px;padding-bottom:14px">
      <div class="toggle-row"><div class="t-main"><h4>Order notifications</h4><p>Message when an order completes or needs refill.</p></div>
        <button class="switch on" data-setting="Order notifications"></button></div>
      <div class="toggle-row"><div class="t-main"><h4>Offer alerts</h4><p>Price drops and bonus deposit days.</p></div>
        <button class="switch" data-setting="Offer alerts"></button></div>
      <div class="toggle-row"><div class="t-main"><h4>Auto refill</h4><p>Request refill automatically when drops are detected.</p></div>
        <button class="switch on" data-setting="Auto refill"></button></div>
    </div>
    <div class="section-title"><h2>More</h2></div>
    <div class="menu-list">
      <button class="menu-item" data-go="wallet"><span class="micon">${icon("wallet")}</span><span>Wallet<small>Balance, add funds, transactions</small></span><span class="chev">${icon("chev")}</span></button>
      <button class="menu-item" data-go="support"><span class="micon">${icon("support")}</span><span>Support<small>Tickets and answers</small></span><span class="chev">${icon("chev")}</span></button>
      <button class="menu-item" id="langBtn"><span class="micon">${icon("globe")}</span><span>Language<small>English</small></span><span class="chev">${icon("chev")}</span></button>
      <button class="menu-item" id="termsBtn"><span class="micon">${icon("doc")}</span><span>Terms of service</span><span class="chev">${icon("chev")}</span></button>
      <button class="menu-item" id="privacyBtn"><span class="micon">${icon("shield")}</span><span>Privacy policy</span><span class="chev">${icon("chev")}</span></button>
    </div>
    <p style="text-align:center;color:var(--faint);font-size:12px;margin-top:22px">Boostora · Grow every channel</p>`;
  const root = $(".page[data-page=account]");
  $$("[data-go]", root).forEach(b => b.addEventListener("click", () => go(b.dataset.go)));
  $$("[data-setting]", root).forEach(sw => sw.addEventListener("click", () => {
    sw.classList.toggle("on");
    toast(sw.dataset.setting + (sw.classList.contains("on") ? " on" : " off"));
  }));
  $("#refCopy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(refLink); } catch(e){ $("#refInput").select(); document.execCommand("copy"); }
    toast("Referral link copied");
  });
  $("#refShare").addEventListener("click", () => {
    const text = "Grow your Telegram channel, Instagram and YouTube from one panel. Join Boostora with my link and start in minutes:";
    if (tg && tg.openTelegramLink) tg.openTelegramLink("https://t.me/share/url?url=" + encodeURIComponent(refLink) + "&text=" + encodeURIComponent(text));
    else if (navigator.share) navigator.share({ title:"Boostora", text, url: refLink }).catch(()=>{});
    else toast("Referral link copied");
  });
  $("#langBtn").addEventListener("click", () => openSheet(`
    <h2>Language</h2><p class="sub">Interface language for the panel.</p>
    <div class="menu-list" style="margin-top:16px">
      ${["English","हिन्दी","Hinglish"].map((l,i)=>`<button class="menu-item" data-lang="${l}"><span>${l}</span>${i===0?`<span class="chev" style="color:var(--accent)">${icon("check")}</span>`:""}</button>`).join("")}
    </div>`));
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-lang]");
    if (b) { closeSheet(); toast(b.dataset.lang === "English" ? "Language set to English" : b.dataset.lang + " coming soon"); }
  });
  $("#termsBtn").addEventListener("click", () => openSheet(`<div class="legal">
    <h2>Terms of service</h2>
    <p>By using Boostora you agree to these terms. Services are promotional and delivery counts can vary slightly from the ordered quantity.</p>
    <h3>Orders</h3><p>Keep your account or channel public while an order runs. Private or renamed links can pause delivery. Partial and cancelled orders refund the undelivered amount to your wallet balance.</p>
    <h3>Refills</h3><p>Services with a refill guarantee can be topped up free inside the refill period shown on the service. Refill does not apply after a username change.</p>
    <h3>Fair use</h3><p>Do not order for accounts you do not own or manage without permission. Abuse of the panel can lead to account restriction.</p>
    <button class="btn btn-accent btn-block" style="margin-top:22px" onclick="document.querySelector('#sheetBackdrop').click()">Got it</button></div>`));
  $("#privacyBtn").addEventListener("click", () => openSheet(`<div class="legal">
    <h2>Privacy policy</h2>
    <p>We store only what the panel needs: your Telegram ID, username, order links and wallet history.</p>
    <h3>Passwords</h3><p>We never ask for your social media password. Every service works with a public link or username.</p>
    <h3>Sharing</h3><p>Your data is never sold. Order links are shared only with delivery providers to complete your order.</p>
    <h3>Deletion</h3><p>Ask support any time and we will delete your account data within 7 days.</p>
    <button class="btn btn-accent btn-block" style="margin-top:22px" onclick="document.querySelector('#sheetBackdrop').click()">Got it</button></div>`));
}

/* ---------- Support ---------- */
function renderSupport(){
  $(".page[data-page=support]").innerHTML = `
    <div class="page-head"><h1>Support, <span class="dim">sorted.</span></h1>
    <p>Average first reply under 2 hours, every day.</p></div>
    <button class="btn btn-accent btn-block" id="newTicketBtn">${icon("plus")} New ticket</button>
    <div class="section-title"><h2>Your tickets</h2></div>
    <div class="service-list">
      ${D.tickets.map(t=>`
        <button class="order-card" data-ticket="${t.id}">
          <div class="oc-top"><span class="oc-id">#${t.id} · ${t.date}</span>
            <span class="status ${t.status==="Answered"?"st-completed":t.status==="Open"?"st-pending":"st-cancelled"}">${t.status}</span></div>
          <div class="oc-name">${t.subject}</div>
          <div class="oc-link">${t.messages} messages</div>
        </button>`).join("")}
    </div>
    <div class="section-title"><h2>Common questions</h2></div>
    <div>
      ${D.faqs.map(f=>`
        <div class="faq-item">
          <button class="faq-q">${f.q}${icon("chevD")}</button>
          <div class="faq-a"><p>${f.a}</p></div>
        </div>`).join("")}
    </div>`;
  const root = $(".page[data-page=support]");
  $$(".faq-item", root).forEach(item => {
    $(".faq-q", item).addEventListener("click", () => {
      const open = item.classList.toggle("open");
      $(".faq-a", item).style.maxHeight = open ? $(".faq-a p", item).scrollHeight + 20 + "px" : "0";
    });
  });
  $$("[data-ticket]", root).forEach(c => c.addEventListener("click", () => {
    const t = D.tickets.find(x => x.id === Number(c.dataset.ticket));
    openSheet(`
      <div class="oc-top"><span class="oc-id">Ticket #${t.id} · ${t.date}</span>
        <span class="status ${t.status==="Answered"?"st-completed":t.status==="Open"?"st-pending":"st-cancelled"}">${t.status}</span></div>
      <h2 style="margin-top:12px">${t.subject}</h2>
      <div class="card" style="margin-top:16px"><p style="font-size:13.5px;color:var(--muted);line-height:1.6">
        <b style="color:var(--text)">Support:</b> Thanks for writing in. We checked your order and the remaining amount was refunded to your wallet. Anything else, reply here and we will sort it.</p></div>
      <div class="field" style="margin-top:16px"><label>Reply</label>
        <textarea class="input" id="ticketReply" rows="3" placeholder="Write your reply"></textarea></div>
      <button class="btn btn-accent btn-block" id="ticketSend">Send reply</button>`);
    $("#ticketSend").addEventListener("click", () => {
      if (!$("#ticketReply").value.trim()) { toast("Write a reply first"); return; }
      closeSheet(); toast("Reply sent on ticket #" + t.id);
    });
  }));
  $("#newTicketBtn").addEventListener("click", () => {
    openSheet(`
      <h2>New ticket</h2>
      <p class="sub">Tell us what happened. Add your order ID if it is about an order.</p>
      <div class="field" style="margin-top:16px"><label>Topic</label>
        <select class="select" id="ticketTopic">
          <option>Order issue</option><option>Payment not credited</option>
          <option>Refill request</option><option>Service question</option><option>Something else</option>
        </select></div>
      <div class="field"><label>Subject</label><input class="input" id="ticketSubject" placeholder="Short summary"></div>
      <div class="field"><label>Message</label><textarea class="input" id="ticketMsg" rows="4" placeholder="Describe the issue"></textarea></div>
      <button class="btn btn-accent btn-block" id="ticketCreate">Create ticket</button>`);
    $("#ticketCreate").addEventListener("click", () => {
      const subj = $("#ticketSubject").value.trim(), msg = $("#ticketMsg").value.trim();
      if (!subj || !msg) { toast("Subject and message are both needed"); return; }
      D.tickets.unshift({ id: 1043 + Math.floor(Math.random()*40), subject: subj, status: "Open", date: "Just now", messages: 1 });
      renderSupport(); closeSheet(); toast("Ticket created, reply within 2 hours");
    });
  });
}

/* ---------- Init ---------- */
renderTopbar();
renderHome(); renderServices(); renderOrder(); renderOrders();
renderWallet(); renderAccount(); renderSupport();
go("home");
})();
