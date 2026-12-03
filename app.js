if (typeof SETTINGS !== "undefined" && Array.isArray(SETTINGS.added)) SETTINGS.added.forEach(a => { if (!PRODUCTS.some(p => p.id === a.id)) PRODUCTS.push({ soldOut: [], tags: "", note: "", images: [], defaultColor: "", icon: "", ...a }); });
if (typeof PHOTOS !== "undefined") PRODUCTS.forEach(p => { const x = PHOTOS[p.id]; if (x) { if (x.images && x.images.length) p.images = x.images; if (x.defaultColor) p.defaultColor = x.defaultColor; } });
if (typeof SETTINGS !== "undefined") PRODUCTS.forEach(p => { const x = (SETTINGS.products || {})[p.id]; if (x) { if (typeof x.price === "number") p.price = x.price; if (Array.isArray(x.soldOut)) p.soldOut = x.soldOut; if (typeof x.featured === "boolean") p.featured = x.featured; if (Array.isArray(x.parts)) p.parts = x.parts; if (Array.isArray(x.sources)) p.sources = x.sources; if (typeof x.included === "string") p.included = x.included; ["name", "desc", "credit", "label"].forEach(k => { if (typeof x[k] === "string") p[k] = x[k]; }); } });
if (typeof SETTINGS !== "undefined") for (let i = PRODUCTS.length - 1; i >= 0; i--) if (((SETTINGS.products || {})[PRODUCTS[i].id] || {}).hidden) PRODUCTS.splice(i, 1);
if (typeof SETTINGS !== "undefined") {
  const S = SETTINGS;
  ["meetupSpots", "replyTime", "payment", "shipPayment", "area"].forEach(k => { if (S.shop && S.shop[k] !== undefined) SHOP[k] = S.shop[k]; });  // emails can't be overridden
  if (Array.isArray(S.faq)) { FAQ.length = 0; S.faq.forEach(x => FAQ.push(x)); }
  if (S.care) {
    if (Array.isArray(S.care.prints)) { CARE.prints.length = 0; S.care.prints.forEach(x => CARE.prints.push(x)); }
    CARE.items.forEach(i => { const o = (S.care.items || {})[i.id]; if (o) { if (typeof o.text === "string") i.text = o.text; if (typeof o.video === "string") i.video = o.video; } });
  }
}
const $ = s => document.querySelector(s);
const money = n => "$" + n.toFixed(2);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let cart = [], last = null;
try { cart = JSON.parse(localStorage.getItem("cart") || "[]"); } catch (e) {}
cart = cart.filter(c => PRODUCTS.some(p => p.id === c.id)); cart.forEach(c => { c.price = PRODUCTS.find(p => p.id === c.id).price; });
const save = () => { try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {} };
const total = () => cart.reduce((t, c) => t + c.price * c.q, 0);
const count = () => cart.reduce((t, c) => t + c.q, 0);

const pics = p => p.images || [];
const mark = p => {
  const c = (CATS[p.cat] || {}).color || "#0e6f62", g = ICONS[p.icon];
  const t = p.name.split(/\s+/).filter(w => /^[A-Za-z]/.test(w)).slice(0, 2).map(w => w[0].toUpperCase()).join("");
  const art = g ? `<g fill="#fff" stroke="${c}" stroke-width="1" stroke-linejoin="round">${g(c)}</g>` : `<text x="16" y="20" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui,sans-serif" fill="#fff">${t}</text>`;
  return `<svg viewBox="0 0 32 32" role="img" aria-label="${esc(p.name)}"><rect x="1" y="1" width="30" height="30" rx="5" fill="${c}"/><g fill="#fff" opacity=".16"><rect x="1" y="7.5" width="30" height="3"/><rect x="1" y="14.5" width="30" height="3"/><rect x="1" y="21.5" width="30" height="3"/></g>${art}</svg>`;
};
const img = p => pics(p).length ? `<div class="pimg"><img src="${pics(p)[0]}" alt="${esc(p.name)}"></div>` : `<div class="ph">${mark(p)}</div>`;
const gallery = p => {
  const a = pics(p);
  if (!a.length) return img(p);
  return `<div><div class="pimg"><img id="mainimg" src="${a[0]}" alt="${esc(p.name)}"></div>` + (a.length > 1 ? `<div class="thumbs">${a.map((s, i) => `<button type="button" class="th ${i ? "" : "on"}" aria-label="Show photo ${i + 1}" onclick="showPic(this)"><img src="${s}" alt=""></button>`).join("")}</div>` : "") + `</div>`;
};
const showPic = b => { $("#mainimg").src = b.firstElementChild.src; document.querySelectorAll(".th").forEach(t => t.classList.toggle("on", t === b)); };
const card = p => `<a class="card" href="#/product/${p.id}">${p.label ? `<span class="tag">${esc(p.label)}</span>` : ""}${img(p)}<div class="t"><b>${esc(p.name)}</b><span class="price">${money(p.price)}</span></div></a>`;

const out = (p, c) => (p.soldOut || []).includes(c) || ((typeof SETTINGS !== "undefined" && SETTINGS.soldOutColors) || []).includes(c);
const avail = p => p.colors.filter(c => !out(p, c));
const swatches = p => p.colors.map(c => `<label class="${out(p, c) ? "out" : ""}"><input type="radio" name="color" value="${c}" onchange="cnote()" ${out(p, c) ? "disabled" : c === (avail(p).includes(p.defaultColor) ? p.defaultColor : avail(p)[0]) ? "checked" : ""}><span class="dot" style="background:${COLORS[c] || "#ccc"}"></span>${esc(c)}${out(p, c) ? " (sold out)" : ""}</label>`).join("");

const custom = () => `<p class="note">Want something different, like another color, size, or design? <a href="#/custom">Tell us about it</a> and we'll let you know if we can do it and what it would cost.</p>`;
let sq = "", scat = "";
const chips = () => ["", ...Object.keys(CATS)].map(k => `<button type="button" class="chip" aria-pressed="${scat === k}" onclick="setCat('${k}')">${k ? CATS[k].label : "All"}</button>`).join("");
const list = () => {
  const w = sq.toLowerCase().split(/\s+/).filter(Boolean).map(x => x.length > 3 ? x.replace(/s$/, "") : x);
  const r = PRODUCTS.filter(p => { const tk = `${p.name} ${p.label || ""} ${p.tags || ""} ${CATS[p.cat].label} ${CATS[p.cat].words}`.toLowerCase().split(/\W+/); return (!scat || p.cat === scat) && w.every(x => tk.some(t => t.startsWith(x))); });
  return r.length ? r.map(card).join("") : `<p>No matches. Try another word, or <a href="#/custom">ask about a custom print</a>.</p>`;
};
const setQ = v => { sq = v; $("#list").innerHTML = list(); };
const setCat = k => { scat = k; $(".chips").innerHTML = chips(); $("#list").innerHTML = list(); };
const fill = t => String(t).replace(/\{(\w+)\}/g, (m, k) => typeof SHOP[k] === "string" ? SHOP[k] : m);
const mm2in = v => (v / 25.4).toFixed(1), g2oz = g => (g / 28.3495).toFixed(1);
const specs = p => {
  const parts = p.parts || [], showW = typeof SETTINGS !== "undefined" && SETTINGS.showWeights;
  if (!parts.length && !p.included) return "";
  const size = x => x.mm && x.mm.length === 3 ? `${x.mm.join(" × ")} mm (${x.mm.map(mm2in).join(" × ")} in)` : "";
  const wt = x => showW && x.grams ? `${x.grams} g (${g2oz(x.grams)} oz)` : "";
  const rows = parts.map(x => `<tr><td>${esc(x.name)}</td><td>${size(x)}</td>${showW ? `<td>${wt(x)}</td>` : ""}</tr>`).join("");
  const total = showW && parts.length > 1 ? parts.reduce((t, x) => t + (+x.grams || 0), 0) : 0;
  return `<div class="specs">${p.included ? `<p><b>Included:</b> ${esc(p.included)}</p>` : ""}${rows ? `<div style="overflow-x:auto"><table><tr><th>Part</th><th>Size</th>${showW ? "<th>Weight</th>" : ""}</tr>${rows}</table></div>` : ""}${total ? `<p><b>Total weight:</b> ${total} g (${g2oz(total)} oz)</p>` : ""}</div>`;
};
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
const ccUrl = l => { l = String(l || "").trim(); if (/^CC0/i.test(l)) return "https://creativecommons.org/publicdomain/zero/1.0/"; const m = l.match(/^CC[ -]?BY((?:-(?:SA|ND|NC(?:-SA|-ND)?))?)\s*(\d\.\d)/i); return m ? `https://creativecommons.org/licenses/by${m[1].toLowerCase()}/${m[2]}/` : ""; };
const attrib = p => {
  const src = (p.sources || []).filter(x => x && (x.designer || x.title));
  if (!src.length) return p.credit ? esc(p.credit) : "";
  const a = (u, t) => /^https?:\/\//.test(u || "") ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : t;
  return src.map(x => `Design: ${a(x.url, `“${esc(x.title || "")}”`)} by ${esc(x.designer || "")}.${x.license ? " License: " + a(x.licenseUrl || ccUrl(x.license), esc(x.license)) + "." : ""}${x.remix ? " " + esc(x.remix) + (/[.!?]$/.test(x.remix) ? "" : ".") : ""}`).join("<br>");
};
const views = {
  home: () => `
    <section class="hero sm">
      <h1>3D-printed things, made to order in ${esc(SHOP.area)}.</h1>
      <p>Pick what you like, send a request, and we'll set up a meetup or shipping.</p>
    </section>
    <div class="grid">${PRODUCTS.filter(p => p.featured).map(card).join("")}</div>
    <p><a class="btn" href="#/shop">See all products</a></p>
    <div class="layers" aria-hidden="true"></div>
    <section class="steps">
      <div><h3>1. Choose</h3><p>Pick products and colors, then add them to your request list.</p></div>
      <div><h3>2. Send a request</h3><p>No payment online. Just tell us who you are and how to reach you.</p></div>
      <div><h3>3. Meet up or ship</h3><p>We'll reply by email to set up a meetup or quote shipping. Nothing is charged until you agree.</p></div>
    </section>`,

  shop: () => `<h2>Shop</h2>
    <input id="sq" type="search" placeholder="Search, like truck, cat, or wallet" aria-label="Search products" value="${esc(sq)}" oninput="setQ(this.value)">
    <div class="chips" role="group" aria-label="Categories">${chips()}</div>
    <div class="grid" id="list">${list()}</div>${custom()}`,

  product: id => {
    const p = PRODUCTS.find(x => x.id === id);
    if (!p) return `<p>We couldn't find that product. <a href="#/shop">Back to the shop</a></p>`;
    return `<p><a href="#/shop">Back to shop</a></p>
    <div class="product">${gallery(p)}
      <form onsubmit="add(event,'${p.id}')">
        ${p.label ? `<span class="tag" style="position:static;display:inline-block;margin-bottom:.4rem">${esc(p.label)}</span>` : ""}<h1 style="font-size:2.2rem">${esc(p.name)}</h1>
        <p class="price" style="font-size:1.4rem">${money(p.price)}</p>
        <p>${esc(p.desc)}</p>${attrib(p) ? `<p class="attr">${attrib(p)}</p>` : ""}${p.details ? `<p style="color:var(--mute)">${esc(p.details)}</p>` : ""}${CARE.items.some(i => i.id === p.id) ? `<p><a href="#/care/${p.id}">How to use it</a></p>` : ""}${specs(p)}
        ${p.note ? `<p class="note">${esc(p.note)}</p>` : ""}${p.mystery ? `<p class="note">Mystery box: the items and colors are a surprise, so you can't choose them.</p>` : `<b>Color</b>
        <div class="sw">${swatches(p)}</div><small style="display:block;margin:-.5rem 0 1.2rem;color:var(--mute)">Colors vary slightly from spool to spool.</small><div id="chint" class="note" hidden>Colored means this one is hand-colored to look realistic.<label for="want" style="display:block;font-weight:600;margin:.6rem 0 .25rem">Want a main color? (optional)</label><input id="want" name="want" maxlength="40" placeholder="e.g. pink" autocomplete="off"><small style="display:block;margin-top:.3rem">We'll confirm if we can match it.</small></div>`}
        <b><label for="q">Quantity</label></b><br>
        <input id="q" type="number" name="q" min="1" max="20" value="1"><br><br>
        <button class="btn" ${p.mystery || avail(p).length ? "" : "disabled"}>Add to request list</button>
        <p id="added" role="status"></p>
      </form></div>`;
  },

  order: () => {
    if (!cart.length) return `<h2>Your request list</h2><p>It's empty. <a href="#/shop">Browse the shop</a></p>`;
    return `<h2>Your request list</h2>
    ${cart.map((c, i) => `<div class="row"><div class="n"><b>${esc(c.name)}</b><small>${esc(c.color)}${c.want ? ` (main color: ${esc(c.want)})` : ""} · ${money(c.price)} each</small></div>
      <div class="q"><button aria-label="Fewer" onclick="qty(${i},-1)">−</button> ${c.q} <button aria-label="More" onclick="qty(${i},1)">+</button></div>
      <b>${money(c.price * c.q)}</b><button class="link" onclick="rm(${i})">Remove</button></div>`).join("")}
    <div class="total">Total: ${money(total())}</div>
    <div class="note">This is a request, not a purchase. You won't be charged now. We'll email you to confirm availability and the total. For meetups, you pay with ${esc(SHOP.payment)} when you pick up. For shipping, we'll email you the shipping cost and payment info.</div>
    <form onsubmit="send(event)">
      <label class="f" for="name">Your name</label><input id="name" name="name" required autocomplete="name">
      <label class="f" for="email">Email</label><input id="email" name="email" type="email" required autocomplete="email">
      <label class="f" for="phone">Phone (optional)</label><input id="phone" name="phone" type="tel" autocomplete="tel">
      <label class="f" for="ful">How would you like to get your order?</label>
      <select id="ful" name="fulfillment" onchange="showFul()"><option>Meet up in person</option><option>Local delivery (there will be a small additional fee)</option><option>Ship it to me</option></select>
      <div id="spotbox"><label class="f" for="spot">Meetup spot</label>
      <select id="spot" name="meetup_spot">${(SHOP.meetupSpots || []).map(x => `<option>${esc(x)}</option>`).join("")}<option>We'll work out a public spot by email</option></select></div>
      <div id="addrbox" hidden><label class="f" for="addr">Delivery address</label><input id="addr" name="delivery_address" autocomplete="street-address" disabled></div>
      <div id="shipbox" hidden><label class="f" for="zip">ZIP code (so we can calculate shipping)</label><input id="zip" name="zip_code" inputmode="numeric" pattern="[0-9]{5}(-[0-9]{4})?" autocomplete="postal-code" disabled>
      <p class="note">Shipping cost will be emailed to you. You can cancel if it's too much.</p></div>
      <div id="whenbox"><label class="f" for="when">Days and times that work for you</label><input id="when" name="preferred_times" required placeholder="e.g. weekday evenings after 5, Saturday morning"></div>
      <label class="f" for="notes">Anything else we should know? (optional)</label><textarea id="notes" name="notes" rows="3"></textarea>
      <p><button class="btn">Send order request</button></p><p class="err" id="err" role="alert"></p>
    </form>`;
  },

  custom: () => `<h2>Custom prints</h2>
    <p>Have an idea? Tell us what you want and we'll let you know if we can make it.</p>
    <h3>What you can ask for</h3>
    <ul><li>A color combination that isn't listed, or a main color for a hand-colored (Colored) print.</li>
    <li>A design you found online. Send the link, and we'll check that it's okay to print and sell.</li>
    <li>A bigger batch of something from the shop, like party favors or gifts.</li>
    <li>Not sure? Just ask.</li></ul>
    <h3>What we may say no to</h3>
    <p>Copyrighted characters and branded items, weapons or weapon parts, and anything too big or too delicate for our printer.</p>
    <div class="note"><b>Price:</b> we quote after we see your request. It depends on the size, how long it takes to print, and the colors. Nothing is charged until you say yes.</div>
    <form onsubmit="sendCustom(event)">
      <label class="f" for="cname">Your name</label><input id="cname" name="name" required autocomplete="name">
      <label class="f" for="cemail">Email</label><input id="cemail" name="email" type="email" required autocomplete="email">
      <label class="f" for="cphone">Phone (optional)</label><input id="cphone" name="phone" type="tel" autocomplete="tel">
      <label class="f" for="creq">What would you like us to make?</label><textarea id="creq" name="request" rows="4" required></textarea>
      <label class="f" for="clink">Link to a design (optional)</label><input id="clink" name="design_link" type="url" placeholder="https://">
      <label class="f" for="csize">Size (optional)</label><input id="csize" name="size" placeholder="e.g. about the size of my hand">
      <label class="f" for="ccol">Colors (optional)</label><input id="ccol" name="colors" placeholder="e.g. blue with gold glitter, or mostly pink">
      <label class="f" for="cqty">How many?</label><input id="cqty" name="quantity" type="number" min="1" value="1">
      <label class="f" for="cwhen">When do you need it? (optional)</label><input id="cwhen" name="needed_by" placeholder="e.g. by Dec 15, or no rush">
      <label class="f" for="cful">How would you like to get it?</label>
      <select id="cful" name="fulfillment"><option>Meet up in person</option><option>Local delivery (there will be a small additional fee)</option><option>Ship it to me</option></select>
      <p><button class="btn">Send request</button></p><p class="err" id="cerr" role="alert"></p>
    </form>`,

  customsent: () => `<section class="hero"><h1>Request sent. Thank you!</h1>
    <p>We'll email you ${esc(SHOP.replyTime || "soon")} from ${esc(SHOP.contactEmail)} to say whether we can make it and what it would cost. Nothing is charged until you agree.</p>
    <a class="btn" href="#/shop">Back to the shop</a></section>`,

  care: () => `<h2>Care and how-to</h2>
    <h3>Looking after your prints</h3><ul>${CARE.prints.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
    <h3>How to use the unusual ones</h3>
    ${CARE.items.map(i => `<section id="c-${i.id}" style="margin:1.5rem 0"><h3>${esc(i.title)}</h3><p>${esc(i.text)}</p>${i.video ? `<video controls playsinline preload="metadata" src="${esc(i.video)}" style="max-width:100%;border-radius:8px" onerror="this.outerHTML='<p>Video coming soon.</p>'"></video>` : `<p><i>A video is coming soon.</i></p>`}</section>`).join("")}`,

  about: () => `<h1 style="font-size:2.2rem">About</h1>
    <section class="about">${SHOP.ownerPhoto ? `<img class="me" src="${esc(SHOP.ownerPhoto)}" alt="${esc(SHOP.ownerName || "The maker")}">` : ""}
    <p>${SHOP.ownerName ? `Hi, I'm ${esc(SHOP.ownerName)}. ` : ""}I got a 3D printer and started making things, and I've enjoyed it ever since. It's mostly fun. Sometimes a print fails, which is annoying, but that's part of the hobby. Now I'm selling a few of my favorites to people in ${esc(SHOP.area)} and beyond.</p></section>
    <div class="layers" aria-hidden="true"></div>
    <h2>Questions</h2>
    ${FAQ.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(fill(a))}</p></details>`).join("")}
    <p style="margin-top:1.5rem"><a class="btn" href="#/shop">Browse the shop</a></p>`,

  thanks: () => `<section class="hero"><h1>Request sent. Thank you!</h1>
    <p>Here's what happens next:</p>
    ${last && last.ship ? `<ol><li>We'll email you ${esc(SHOP.replyTime || "soon")} from ${esc(SHOP.contactEmail)} with the shipping cost and the total, and ask for your full shipping address.</li>
    <li>If you're happy with it, we'll send payment info (${esc(SHOP.shipPayment)}).</li>
    <li>We ship your order once you've paid.</li></ol>
    <p>If the shipping is too much, you can cancel your order.</p>` : `<ol><li>We'll email you ${esc(SHOP.replyTime || "soon")} from ${esc(SHOP.contactEmail)} to confirm availability and the total.</li>
    <li>We'll agree on a time and place to meet.</li>
    <li>You pay with ${esc(SHOP.payment)} when you pick up.</li></ol>`}
    <p>Nothing has been charged. If you don't hear back by then, check your spam folder or email us at ${esc(SHOP.contactEmail)}.</p>
    <a class="btn" href="#/shop">Keep browsing</a></section>`
};

function add(e, id) {
  e.preventDefault();
  const p = PRODUCTS.find(x => x.id === id), f = e.target;
  const color = f.color ? f.color.value : "Surprise", q = Math.max(1, Math.min(20, +f.q.value || 1));
  const want = color === "Colored" && f.want ? f.want.value.trim().slice(0, 40) : "";
  const ex = cart.find(c => c.id === id && c.color === color && (c.want || "").toLowerCase() === want.toLowerCase());
  ex ? ex.q += q : cart.push({ id, name: p.name, color, want, price: p.price, q });
  save(); nav(); $("#added").innerHTML = `Added! <a href="#/order">View request list</a>`;
}
const showFul = () => {
  const v = $("#ful").value, del = v.startsWith("Local"), shp = v.startsWith("Ship"), meet = !del && !shp;
  $("#spotbox").hidden = !meet; $("#spot").disabled = !meet;
  $("#whenbox").hidden = !meet; $("#when").disabled = !meet; $("#when").required = meet;
  $("#addrbox").hidden = !del; $("#addr").disabled = !del; $("#addr").required = del;
  $("#shipbox").hidden = !shp; $("#zip").disabled = !shp; $("#zip").required = shp;
};
const cnote = () => { const r = document.querySelector('input[name="color"]:checked'); $("#chint").hidden = !(r && r.value === "Colored"); };
const qty = (i, d) => { cart[i].q += d; if (cart[i].q < 1) cart.splice(i, 1); save(); render(); };
const rm = i => { cart.splice(i, 1); save(); render(); };
const nav = () => $("#cartlink").innerHTML = `Request list <span class="badge${count() ? "" : " zero"}">${count()}</span>`;

const mailLink = (subject, d) => { const body = Object.entries(d).filter(([k]) => !k.startsWith("_")).map(([k, v]) => `${k}: ${v}`).join("\n").slice(0, 1500); return `<a href="mailto:${esc(SHOP.contactEmail)}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}">Or click here to email this request to us.</a>`; };
async function sendCustom(e) {
  e.preventDefault();
  const f = e.target, b = f.querySelector(".btn"), d = Object.fromEntries(new FormData(f));
  d._subject = "Custom print request from " + d.name; d._template = "table"; d._captcha = "false"; d._honey = "";  // always sent empty, like the test that arrived (no form field, so autofill can't fill it)
  b.disabled = true; b.textContent = "Sending...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + SHOP.email, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) === "false") throw new Error(j.message || ("error " + r.status));
    location.hash = "/customsent";
  } catch (x) {
    b.disabled = false; b.textContent = "Send request";
    $("#cerr").innerHTML = esc("That didn't send" + (x && x.message ? " (" + x.message + ")" : "") + ". Please try again, or email us directly at " + SHOP.contactEmail + ".") + " " + mailLink("Custom print request", d);
  }
}
async function send(e) {
  e.preventDefault();
  const f = e.target, b = f.querySelector(".btn"), d = Object.fromEntries(new FormData(f));
  d.items = cart.map(c => `${c.q} x ${c.name} (${c.color}${c.want ? ", main color: " + c.want : ""}) - ${money(c.price * c.q)}`).join("\n");
  d.total = money(total());
  const wt = c => { const p = PRODUCTS.find(x => x.id === c.id); return ((p && p.parts) || []).reduce((t, x) => t + (+x.grams || 0), 0) * c.q; };
  const kg = cart.filter(c => wt(c) > 0), tg = kg.reduce((t, c) => t + wt(c), 0);
  if (tg) d.total_weight = `${Math.round(tg)} g (${g2oz(tg)} oz)` + (kg.length < cart.length ? " (some items have no weight entered)" : "");
  d._subject = "New order request from " + d.name;
  d._template = "table"; d._captcha = "false"; d._honey = "";  // always sent empty, like the test that arrived (no form field, so autofill can't fill it)
  b.disabled = true; b.textContent = "Sending...";
  try {
    const r = await fetch("https://formsubmit.co/ajax/" + SHOP.email, {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || String(j.success) === "false") throw new Error(j.message || ("error " + r.status));
    last = { ship: d.fulfillment.startsWith("Ship") }; cart = []; save(); location.hash = "/thanks";
  } catch (x) {
    b.disabled = false; b.textContent = "Send order request";
    $("#err").innerHTML = esc("That didn't send" + (x && x.message ? " (" + x.message + ")" : "") + ". Please try again, or email us directly at " + SHOP.contactEmail + ".") + " " + mailLink("Order request", d);
  }
}

function render() {
  const [, page, arg] = (location.hash.slice(1) || "/").split("/");
  const v = views[page || "home"] || views.home;
  $("#app").innerHTML = v(arg);
  document.title = SHOP.name;
  nav(); window.scrollTo(0, 0);
  if ($("#chint")) cnote();
  if (page === "care" && arg) { const el = $("#c-" + arg); el && el.scrollIntoView && el.scrollIntoView(); }
}
if (typeof SETTINGS !== "undefined" && SETTINGS.announcement && SETTINGS.announcement.on && SETTINGS.announcement.text) { $("#announce").textContent = SETTINGS.announcement.text; $("#announce").hidden = false; }
$("#brand").textContent = SHOP.name;
$("#foot").innerHTML = `${esc(SHOP.name)} · ${esc(SHOP.area)} · <a href="mailto:${esc(SHOP.contactEmail)}">${esc(SHOP.contactEmail)}</a> · <a href="#/custom">Custom prints</a> · <a href="#/care">Care &amp; how-to</a>`;
addEventListener("hashchange", render);
render();
