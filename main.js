/* DUB KLUB — site data + interactions.
   All product facts come from the Dub Klub workspace files:
   clothing-catalog.md (13 looks), carousel-dk01-2026-11-19 (colourways),
   pricing-strategy.md + spring-line-underwear-research-2026-11-26.md (prices),
   sticker-line-2026-11-28.md (Wave 1 stickers + pricing).
   No fabric specs are invented here. */

document.getElementById("year").textContent = new Date().getFullYear();

/* Mobile nav */
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");
navToggle.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
siteNav.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => siteNav.classList.remove("open"))
);

/* ---------- Lookbook: the 13 launch looks ---------- */
const LOOKS = [
  { n: "01", name: "Midnight Lounge", type: "Tracksuit — zip jacket + pants", color: "Black + Oxblood", g: "linear-gradient(135deg,#111 0 55%,#6e1423 55% 100%)" },
  { n: "02", name: "Night Runner", type: "Tracksuit — zip jacket + pants", color: "Black + Oxblood", g: "linear-gradient(135deg,#1c1c1e 0 55%,#6e1423 55% 100%)" },
  { n: "03", name: "Flight 713", type: "Satin bomber jacket", color: "Black", g: "linear-gradient(135deg,#111,#2a2a2e)" },
  { n: "04", name: "Service Dept.", type: "Workwear overshirt", color: "Bone", g: "linear-gradient(135deg,#e8dfc8,#cbbf9f)" },
  { n: "05", name: "Social Club", type: "Striped rugby shirt", color: "Oxblood + Black", g: "repeating-linear-gradient(135deg,#6e1423 0 18px,#111 18px 36px)" },
  { n: "06", name: "Cold Pour", type: "Puffer vest", color: "Black", g: "linear-gradient(135deg,#111,#3a3a3e)" },
  { n: "07", name: "Redline", type: "Quarter-zip pullover", color: "Oxblood", g: "linear-gradient(135deg,#6e1423,#4a0d17)" },
  { n: "08", name: "After Hours", type: "Long-sleeve tee", color: "Washed black", g: "linear-gradient(135deg,#1c1c1e,#333336)" },
  { n: "09", name: "Night Shift", type: "Varsity hoodie", color: "Oxblood", g: "linear-gradient(135deg,#6e1423 0 60%,#111 60% 100%)" },
  { n: "10", name: "Home Team 843", type: "Hoodie + sweatpants set", color: "Bone + Oxblood", g: "linear-gradient(135deg,#e8dfc8 0 55%,#6e1423 55% 100%)" },
  { n: "11", name: "Courtside 843", type: "Warm-up jacket + pants", color: "Black + Oxblood", g: "linear-gradient(135deg,#111 0 60%,#6e1423 60% 100%)" },
  { n: "12", name: "Night Wash 843", type: "Denim jacket + jeans", color: "Washed black", g: "linear-gradient(135deg,#232326,#101012)" },
  { n: "13", name: "Home Team 843 — Revised", type: "Hoodie + sweatpants set", color: "Bone + Black + Oxblood", g: "linear-gradient(135deg,#e8dfc8 0 40%,#111 40% 75%,#6e1423 75% 100%)" },
];

document.getElementById("lookGrid").innerHTML = LOOKS.map(
  (l) => `
  <article class="look-card">
    <div class="look-swatch" data-num="LOOK ${l.n}" style="background:${l.g}"></div>
    <div class="look-body">
      <h3>${l.name}</h3>
      <p class="look-type">${l.type}</p>
      <p class="look-color">${l.color}</p>
    </div>
  </article>`
).join("");

/* ---------- DK-01 Low Pour colourways ---------- */
const COLORWAYS = [
  { name: "Black / Cream / Oxblood", note: "The launch colourway.", colors: ["#111111", "#f4efe6", "#6e1423"] },
  { name: "Triple Black", note: "All black, every panel.", colors: ["#111111", "#1c1c1e", "#000000"] },
  { name: "Oxblood / Cream", note: "Oxblood upper, cream sole.", colors: ["#6e1423", "#f4efe6", "#e8dfc8"] },
  { name: "Forest Green", note: "Deep green, cream sole.", colors: ["#1e3d2f", "#f4efe6", "#2c5a41"] },
  { name: "Royal Blue", note: "Royal upper, cream sole.", colors: ["#1d3fae", "#f4efe6", "#16266e"] },
  { name: "Burnt Orange", note: "Houston orange, cream sole.", colors: ["#c85a17", "#f4efe6", "#f26a1b"] },
];

document.getElementById("colorwayGrid").innerHTML = COLORWAYS.map(
  (c) => `
  <article class="colorway-card">
    <div class="colorway-swatches">${c.colors.map((h) => `<span style="background:${h}"></span>`).join("")}</div>
    <div class="colorway-body">
      <h3>DK-01 — ${c.name}</h3>
      <p>${c.note}</p>
    </div>
  </article>`
).join("");

/* ---------- Spring line shop (showcase — no checkout) ---------- */
const PRODUCTS = [
  { cat: "Streetwear", name: "Tee", img: "images/tee.svg", price: "$53", desc: "Organic cotton tee, 0% spandex. The everyday uniform — soft, breathable, built to outlast fast fashion.", tag: "House price" },
  { cat: "Streetwear", name: "Long Sleeve", img: "images/long-sleeve.svg", price: "$63", desc: "Organic cotton long sleeve, 0% spandex. After-hours weight for cooler nights.", tag: "House price" },
  { cat: "Streetwear", name: "Hoodie", img: "images/hoodie.svg", price: "$93", desc: "The heavyweight. Organic cotton hoodie, cut for the night shift and the morning after.", tag: "House price" },
  { cat: "Streetwear", name: "Tank Top", price: "$32", desc: "Bamboo-blend tank, 0% spandex. Smooth, breathable, low friction against skin.", tag: "House price" },
  { cat: "Essentials", name: "Boxer Briefs", price: "$24", desc: "Bamboo-blend boxer briefs, low 5% stretch, fabric-covered waistband. Single pair.", tag: "Single · 3-pack $65" },
  { cat: "Essentials", name: "Panties", price: "$20", desc: "Bamboo-blend briefs, low 5% stretch, breathable and comfortable all day. Single pair.", tag: "Single · 3-pack $52" },
  { cat: "Essentials", name: "Bralette", price: "$42", desc: "Soft bralette in bamboo blend. Comfort first — no underwire, no digging.", tag: "House price" },
  { cat: "Cold weather", name: "Knit Sweater", img: "images/sweater.svg", price: "$98", desc: "Organic knit sweater for fall and winter. Heavy, warm, made to age well.", tag: "Fall / winter" },
  { cat: "Cold weather", name: "Scarf", price: "$48", desc: "Organic scarf — the layer that finishes the fit.", tag: "Fall / winter" },
];

document.getElementById("shopGrid").innerHTML = PRODUCTS.map(
  (p) => `
  <article class="product-card">
    ${p.img ? `<img class="product-img protected-img" src="${p.img}" alt="Dub Klub ${p.name} — watermarked catalog preview, © Dub Phi Industries, LLC" loading="lazy" draggable="false">` : ""}
    <p class="product-cat">${p.cat}</p>
    <h3>${p.name}</h3>
    <p class="product-desc">${p.desc}</p>
    <p class="product-price">${p.price}</p>
    <p class="product-tag">${p.tag}</p>
  </article>`
).join("");

/* ---------- Stickers: Wave 1 mockups (CSS-rendered, real text) ---------- */
const STICKERS = [
  { cls: "s-dark", bg: "#0e0d0c", fg: "#f4efe6", text: "DUB KLUB", sub: "Classic Wordmark" },
  { cls: "s-cream", bg: "#f4efe6", fg: "#0e0d0c", text: "FLIGHT 713", sub: "Boarding pass" },
  { cls: "s-orange", bg: "#f26a1b", fg: "#14090a", text: "713", sub: "Block numbers" },
  { cls: "s-hanko", bg: "#c1272d", fg: "#ffffff", kanji: true, text: "火空", sub: "Hanko seal" },
  { cls: "s-bridge", bg: "linear-gradient(135deg,#1f2a6e,#f26a1b)", fg: "#ffffff", text: "843 → 713", sub: "The bridge" },
  { cls: "s-cream", bg: "#f4efe6", fg: "#0e0d0c", text: "DK-01", sub: "Low Pour" },
  { cls: "s-dark", bg: "#0e0d0c", fg: "#f4efe6", text: "DUB OR NOTHING", sub: "Poster energy" },
  { cls: "s-indigo", bg: "#1f2a6e", fg: "#ffffff", text: "843 TILL I DIE", sub: "Hometown forever" },
  { cls: "s-dark", bg: "#0e0d0c", fg: "#f4efe6", text: "SOUTHERN RAISED / HOUSTON MADE", sub: "The whole story" },
  { cls: "s-cream", bg: "#f4efe6", fg: "#0e0d0c", text: "KLUBHOUSE", sub: "843 • 713 · Two homes" },
];

document.getElementById("stickerGrid").innerHTML = STICKERS.map(
  (s) => `
  <div class="sticker-mock" style="background:${s.bg};color:${s.fg}">
    ${s.kanji ? `<span class="sticker-kanji">${s.text}</span>` : `<span class="sticker-text">${s.text}</span>`}
    <span class="sticker-sub">${s.sub}</span>
  </div>`
).join("");

/* Image protection deterrents: block right-click save / drag on catalog images.
   Deterrent only — screenshots cannot be prevented by a website. */
document.addEventListener("contextmenu",(e)=>{if(e.target.closest("img"))e.preventDefault();});
document.addEventListener("dragstart",(e)=>{if(e.target.closest("img"))e.preventDefault();});
