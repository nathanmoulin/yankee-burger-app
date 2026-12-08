// Rejoue les 20 étapes de docs/DEMO-SCRIPT.md par de vrais clics (Chrome headless, profil jetable).
// Usage : npm run replay -- [dossier des captures] [adresse du serveur]
// Chrome ailleurs que sur le chemin Windows par défaut : variable d'environnement CHROME_PATH.
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? path.join(os.tmpdir(), "yankee-replay"));
const BASE = (process.argv[3] ?? "http://localhost:5173").replace(/\/$/, "");
// préfixe de publication (« /yankee-burger-app » contre la preview, vide contre le serveur de dev)
const PREFIX = new URL(BASE).pathname.replace(/\/$/, "");
const CHROME = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
if (!fs.existsSync(CHROME)) { console.error(`Chrome introuvable (${CHROME}) : indique son chemin dans CHROME_PATH.`); process.exit(2); }
try { await fetch(BASE); } catch { console.error(`Aucun serveur sur ${BASE} : lance d'abord « npm run dev ».`); process.exit(2); }
fs.mkdirSync(OUT, { recursive: true });
const PROFILE = fs.mkdtempSync(path.join(os.tmpdir(), "yankee-replay-profil-"));
const PORT = 9341;
const chrome = spawn(CHROME, [
  "--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  "--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE localhost, EXCLUDE 127.0.0.1", "--hide-scrollbars", "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 50 && !target; i++) {
  await sleep(300);
  try { target = (await (await fetch(`http://127.0.0.1:${PORT}/json`)).json()).find((t) => t.type === "page"); } catch {}
}
if (!target) { console.error(`Chrome ne répond pas sur le port ${PORT}.`); chrome.kill(); process.exit(2); }
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => (ws.onopen = r));
let id = 0; const wait = new Map(); const errors = []; const external = new Set(); const warnings = [];
let current = 0;
ws.onmessage = (e) => {
  const m = JSON.parse(e.data);
  if (m.method === "Runtime.exceptionThrown") errors.push(`étape ${current} : ${m.params.exceptionDetails.exception?.description?.split("\n")[0]}`);
  if (m.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(m.params.type)) (m.params.type === "error" ? errors : warnings).push(`étape ${current} : ${m.params.args.map((a) => a.value ?? a.description ?? "").join(" ").slice(0, 160)}`);
  if (m.method === "Log.entryAdded" && m.params.entry.level === "error") errors.push(`étape ${current} : ${m.params.entry.text} ${m.params.entry.url ?? ""}`);
  if (m.method === "Network.requestWillBeSent") { const u = m.params.request.url; if (!/^(https?:\/\/(localhost|127\.0\.0\.1|\[::1\])|data:|blob:|ws:\/\/localhost|about:)/.test(u)) external.add(u); }
  if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); }
};
const send = (method, params = {}) => new Promise((r) => { wait.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
const ev = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
  if (r.result?.exceptionDetails) throw new Error(r.result.exceptionDetails.exception?.description?.split("\n")[0]);
  return r.result?.result?.value;
};
for (const d of ["Page", "Runtime", "Log", "Network"]) await send(d + ".enable");
await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });

const HELPERS = `window.__n=(s)=>(s||'').replace(/[\\u00a0\\u202f]/g,' ').replace(/[’]/g,"'").replace(/\\s+/g,' ').trim().toLowerCase();
window.__find=(q)=>{const root=q.within?document.querySelector(q.within):document;if(!root)return{err:'zone absente '+q.within};
 const els=[...root.querySelectorAll(q.css||'button,a,[role=tab],[role=radio],[role=switch]')].filter(el=>{const r=el.getBoundingClientRect();if(!r.width||!r.height)return false;
  if(q.label!=null)return __n(el.getAttribute('aria-label'))===__n(q.label);
  if(q.starts!=null)return __n(el.innerText).startsWith(__n(q.starts));
  if(q.text!=null)return __n(el.innerText).includes(__n(q.text));return true});
 if(!els.length)return{err:'introuvable'};
 let covered='';for(const el of els){if(el.disabled){covered='désactivé';continue}el.scrollIntoView({block:'center',inline:'center'});const r=el.getBoundingClientRect();const x=r.x+r.width/2,y=r.y+r.height/2;const h=document.elementFromPoint(x,y);if(h&&el.contains(h))return{x,y};covered='recouvert par '+(h?h.tagName+'.'+String(h.className).slice(0,50):'rien')}
 return{err:covered}};`;
const prep = () => ev(HELPERS);
const N = (s) => s.replace(/[\u00a0\u202f]/g, " ").replace(/[’]/g, "'").replace(/\s+/g, " ").trim().toLowerCase();
const text = async (css) => N((await ev(css ? `(document.querySelector(${JSON.stringify(css)})||{}).innerText||''` : "document.body.innerText")) || "");
const path_ = () => ev(`location.pathname.slice(${PREFIX.length})+location.search`);
const shot = async (name) => { const r = await send("Page.captureScreenshot", { format: "png" }); fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(r.result.data, "base64")); };

async function click(q, pause = 800) {
  await prep();
  let f = await ev(`__find(${JSON.stringify(q)})`);
  if (!f.err) { await sleep(250); f = await ev(`__find(${JSON.stringify(q)})`); }
  if (f.err) throw new Error(`clic impossible ${JSON.stringify(q)} : ${f.err}`);
  await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: f.x, y: f.y });
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: f.x, y: f.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: f.x, y: f.y, button: "left", clickCount: 1 });
  await sleep(pause);
}
const key = async (k, code, vk) => {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk, text: k.length === 1 ? k : undefined });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk });
  await sleep(700);
};
const PANEL = 'section[aria-label="Panneau de démo"]';
const openPanel = async () => { if (!(await ev(`!!document.querySelector('${PANEL}')`))) await click({ text: "Démo", css: "button[aria-expanded]" }); };
const closePanel = async () => { if (await ev(`!!document.querySelector('${PANEL}')`)) await click({ label: "Fermer le panneau" }); };
const asRole = async (who) => { await openPanel(); await click({ within: PANEL, starts: who }, 1300); };
const store = () => ev("JSON.parse(localStorage.getItem('yankee-burger-app-demo-v2')||'null')?.state");

const results = [];
let checks = [];
const expect = (label, ok, detail = "") => checks.push({ label, ok: !!ok, detail: ok ? "" : String(detail).slice(0, 260) });
const has = (hay, ...needles) => needles.every((n) => hay.includes(N(n)));
async function step(n, title, fn) {
  current = n; checks = [];
  try { await fn(); } catch (e) { checks.push({ label: "exécution", ok: false, detail: e.message.slice(0, 300) }); }
  await shot("s" + String(n).padStart(2, "0"));
  const ko = checks.filter((c) => !c.ok);
  results.push({ n, title, ok: !ko.length, passed: checks.length - ko.length, total: checks.length, ko });
  console.log(`${ko.length ? "KO" : "OK"}  ${String(n).padStart(2)}  ${title}  (${checks.length - ko.length}/${checks.length})  → ${await path_()}`);
  for (const c of ko) console.log(`        ✗ ${c.label} : ${c.detail}`);
}

// préparation : état vierge puis « Réinitialiser » depuis le panneau, comme le présentateur
await send("Page.navigate", { url: BASE + "/" }); await sleep(2500);
await ev("localStorage.clear()"); await send("Page.navigate", { url: BASE + "/" }); await sleep(2500);
await openPanel(); await click({ within: PANEL, text: "Réinitialiser la démo" }, 1500);
const initial = await store();

await step(1, "Accueil d'Inès", async () => {
  const t = await text();
  expect("bandeau rush 12:45", has(t, "Rush · prochain retrait 12:45"), t);
  expect("carte Stars Rookie 58 ★", has(t, "rookie", "58 ★"), t);
  expect("progression", has(t, "Plus qu'1 commande avant Yankee"), t);
  const u = await text('section[aria-label="Mon habituel"]');
  expect("Mon habituel Spicy Cancun en menu", has(u, "spicy cancun", "menu"), u);
  expect("best-seller en grand", await ev(`(()=>{const s=document.querySelector('section[aria-label="Best-seller du jour"]');const h=s&&s.querySelector('h2');if(!h)return false;const r=s.getBoundingClientRect(),t=h.getBoundingClientRect(),m=document.querySelector('main').getBoundingClientRect();return r.height>250&&r.width>300&&parseFloat(getComputedStyle(h).fontSize)>=64&&t.bottom<=m.bottom&&t.top>=m.top})()`), "affiche absente, petite, ou nom hors du premier écran");
});

await step(2, "Carte : Menu, Épicé, Chicken", async () => {
  await click({ css: `a[href="${PREFIX}/carte"]` }, 1200);
  await click({ starts: "Menu + frites" });
  await click({ css: "button[aria-pressed]", starts: "Épicé" });
  let t = await text("main");
  expect("filtre actif", await ev(`[...document.querySelectorAll('button[aria-pressed=true]')].some(b=>/épicé/i.test(b.innerText))`));
  expect("Spicy Cancun 13,40 € en menu", has(await ev(`[...document.querySelectorAll('li')].find(l=>/spicy cancun/i.test(l.innerText))?.innerText.replace(/[\\u00a0\\u202f]/g,' ').toLowerCase()||''`), "13,40 €"), t);
  await click({ css: "button[aria-pressed]", starts: "Épicé" });
  await click({ css: "[role=tab]", text: "Chicken" }, 1000);
  const club = await ev(`(()=>{const l=[...document.querySelectorAll('li')].find(l=>/chicken club/i.test(l.innerText));if(!l)return null;return{t:l.innerText,disabled:l.querySelector('button').disabled}})()`);
  expect("Chicken Club listé", club, "absent");
  expect("raison « Plus de chèvre frais »", club && has(N(club.t), "Plus de chèvre frais"), club?.t);
  expect("Chicken Club grisé (non cliquable)", club?.disabled);
});

await step(3, "Composer le Spicy Cancun", async () => {
  await click({ css: "[role=tab]", text: "Bœuf" });
  // on revient en « Seul » pour constater le passage 9,50 € → 13,40 €
  await click({ starts: "Seul le burger" });
  await click({ css: "li button", text: "Spicy Cancun" }, 120);
  const early = await ev(`(()=>{const s=document.querySelector('[aria-label^="Burger"]');return s?[...s.children].map(c=>+getComputedStyle(c).opacity):[]})()`);
  await sleep(1800);
  const late = await ev(`(()=>{const s=document.querySelector('[aria-label^="Burger"]');return s?[...s.children].map(c=>+getComputedStyle(c).opacity):[]})()`);
  await shot("s03a");
  expect("le burger s'empile couche par couche", early.length > 3 && early.some((o) => o < 0.9) && late.every((o) => o > 0.95), `début ${early} / fin ${late}`);
  let t = await text();
  expect("prix de départ 9,50 €", has(t, "9,50 €"), t);
  expect("upsell +3,90 € frites maison + boisson", has(t, "+3,90 € frites maison + boisson"), t);
  const stack = () => ev(`document.querySelector('[aria-label^="Burger"]').getAttribute('aria-label')`);
  const before = await stack();
  await click({ css: "button[aria-pressed]", starts: "Oignons" }, 1100);
  const after = await stack();
  expect("la couche oignons quitte la pile", /Oignons/.test(before) && !/Oignons/.test(after), after);
  await click({ starts: "Menu 13,40" }, 900);
  await click({ css: "[role=radio]", text: "Coca-Cola zéro" });
  t = await text();
  expect("prix 13,40 €", has(t, "ajouter · 13,40 €"), t);
  expect("+3,90 € affiché en menu", has(t, "+3,90 €"), t);
});

await step(4, "Panier puis Tournée", async () => {
  await click({ starts: "Ajouter · 13,40" }, 1400);
  expect("route /panier", (await path_()) === "/panier", await path_());
  const t = await text("main");
  expect("ligne « Spicy Cancun · Menu »", has(t, "Spicy Cancun · Menu"), t);
  expect("« SANS oignons »", has(t, "sans oignons"), t);
  await shot("s04a");
  await click({ text: "En faire une Tournée" }, 1500);
  let s = await store();
  if (!s.group) { await shot("s04b"); await click({ css: "button", text: "Lancer" }, 1500); s = await store(); expect("un second geste est nécessaire (écran d'introduction)", true); }
  expect("la Tournée se crée", !!s.group, "aucun groupe dans l'état");
  expect("route /tournee", (await path_()) === "/tournee", await path_());
});

await step(5, "QR, lien, trois amis", async () => {
  expect("QR code affiché", await ev(`[...document.querySelectorAll('svg title')].some(t=>t.textContent.includes('QR code'))`));
  expect("lien affiché", has(await text(), "yankee.example/t/"), await text());
  await click({ text: "Copier" });
  expect("« Copier » répond", has(await text(), "Simulé dans la démo"), await text());
  const names = ["Léo", "Maya", "Yanis"];
  await openPanel();
  for (let i = 0; i < 3; i++) {
    await click({ within: PANEL, text: "Un ami rejoint la Tournée" }, 1300);
    const members = (await store()).group.members.map((x) => x.name);
    const m = await text("main");
    expect(`arrivée ${i + 1} : ${names[i]} rejoint, un seul de plus`, members.length === i + 2 && members.at(-1) === names[i] && has(m, `La bande · ${i + 2}`), members.join());
  }
  await closePanel();
  const m = await text("main");
  expect("Léo : Yankee", has(m, "Léo", "Yankee"), m);
  expect("Maya : Chicken Country", has(m, "Chicken Country"), m);
  expect("note sur le Chicken Club en rupture", has(m, "Voulait un Chicken Club (rupture)"), m);
  expect("Yanis : M4", has(m, "M4"), m);
  expect("total 53,40 €", has(await text(), "53,40 €"), await text());
});

await step(6, "Valider la Tournée", async () => {
  await click({ text: "Valider la Tournée" }, 1600);
  expect("redirection /creneau", (await path_()) === "/creneau", await path_());
  const s = await store();
  expect("Tournée figée", s.group?.status === "validee", s.group?.status);
});

await step(7, "Créneaux 12:30 puis 12:45", async () => {
  const Z = "section[aria-labelledby=slots-title]";
  await click({ within: Z, starts: "12:30" }, 600);
  let t = await text();
  expect("12:30 refusé « Complet »", has(t, "12:30 · Complet") && !(await store()).checkout.slotId?.includes("1230"), (await store()).checkout.slotId);
  await click({ within: Z, starts: "12:45" }, 900);
  t = await text();
  expect("12:45 « 2 places »", has(await text(Z), "2 places"), await text(Z));
  expect("12:45 sélectionné, heure promise", has(t, "Prête à retirer à") && (await store()).checkout.slotId === "s-1245", (await store()).checkout.slotId);
  expect("livraison : 2 km et 2,50 €", has(t, "2 km · 2,50 €"), t);
  await shot("s07a");
  await click({ starts: "Continuer · 53,40" }, 1400);
  expect("route /paiement", (await path_()) === "/paiement", await path_());
});

let orderPath = "";
await step(8, "Paiement titres-resto", async () => {
  await click({ css: "[role=radio]", text: "Titre" });
  const t = await text();
  expect("bandeau « Paiement simulé »", has(t, "Paiement simulé"), t);
  expect("+53 ★ au retrait", has(t, "+53 ★ au retrait"), t);
  expect("titres-resto sélectionné", await ev(`/titre/i.test(document.querySelector('[role=radio][aria-checked=true]')?.innerText||'')`));
  await shot("s08a");
  await click({ starts: "Payer 53,40" }, 2200);
  orderPath = await path_();
  expect("redirection vers le suivi", orderPath.startsWith("/suivi/"), orderPath);
  expect("commande Y-52", has(await text(), "Y-52"), await text());
});

await step(9, "Suivi", async () => {
  const t = await text();
  expect("Y-52 en géant", await ev(`[...document.querySelectorAll('p')].some(p=>p.textContent.trim()==='Y-52'&&parseFloat(getComputedStyle(p).fontSize)>=64)`));
  expect("« Programmée pour 12:45 »", has(t, "Programmée pour 12:45"), t);
  expect("bouton « J'arrive dans ~5 min »", has(t, "J'arrive dans ~5 min"), t);
});

const col = (name) => text(`section[aria-label="${name}"]`);
await step(10, "Cuisine : écran cuisine", async () => {
  await asRole("Cuisine");
  expect("route /cuisine", (await path_()) === "/cuisine", await path_());
  expect("4 colonnes", await ev(`['Programmées','À lancer','En préparation','Prêtes'].every(n=>document.querySelector('section[aria-label="'+n+'"]'))`));
  const p = await col("Programmées");
  expect("Y-52 en Programmées", has(p, "Y-52"), p);
  const y52 = await ev(`(()=>{const li=[...document.querySelectorAll('section[aria-label="Programmées"] li')].find(l=>l.innerText.includes('Y-52'));if(!li)return null;const mod=[...li.querySelectorAll('span')].find(s=>/^sans oignons$/i.test(s.textContent.trim()));return{t:li.innerText,bg:mod&&getComputedStyle(mod).backgroundColor}})()`);
  expect("badge Tournée", y52 && has(N(y52.t), "tournée"), y52?.t);
  expect("« SANS oignons » en rouge", y52?.bg === "rgb(227, 38, 46)", y52?.bg);
  const all = await ev(`Object.fromEntries(['Y-44','Y-45'].map(c=>{const li=[...document.querySelectorAll('section li')].find(l=>l.innerText.includes(c));const el=li&&(li.querySelector('button,div'));return[c,li?{col:li.closest('section').getAttribute('aria-label'),t:li.innerText,border:getComputedStyle(el).borderColor}:null]}))`);
  expect("Y-44 en retard +5 min", all["Y-44"] && has(N(all["Y-44"].t), "+5 min"), all["Y-44"]?.t);
  expect("Y-44 en rouge", all["Y-44"] && !/rgba\(0, 0, 0, 0\)/.test(all["Y-44"].border), all["Y-44"]?.border);
  expect("Y-45 prête non retirée", all["Y-45"]?.col === "Prêtes", JSON.stringify(all["Y-45"]));
});

await step(11, "Inès : « J'arrive »", async () => {
  await asRole("Inès");
  expect("retour sur son suivi", (await path_()) === orderPath, await path_());
  await click({ text: "J'arrive dans ~5 min" }, 900);
  const t = await text();
  expect("toast « La cuisine lance ta commande »", has(t, "La cuisine lance ta commande"), t);
  expect("frise « En cuisine »", has(t, "en cuisine : on la lance"), t);
});

await step(12, "Cuisine : Y-52 en tête", async () => {
  await asRole("Cuisine");
  const first = await ev(`(()=>{const li=document.querySelector('section[aria-label="À lancer"] li');if(!li)return null;const els=[li,...li.querySelectorAll('*')];return{t:li.innerText,anim:els.map(e=>getComputedStyle(e).animationName).filter(a=>a!=='none').join()}})()`);
  expect("Y-52 en tête de « À lancer »", first && first.t.includes("Y-52"), first?.t);
  expect("pulsation rouge", /alert/.test(first?.anim || ""), first?.anim);
  await shot("s12a");
  await prep();
  await click({ css: 'button[aria-label^="Notifications"]' }, 800);
  expect("notification « Y-52 arrive dans ~5 min »", has(await text(), "Y-52 arrive dans ~5 min"), await text());
  await shot("s12b");
  await key("Escape", "Escape", 27);
  if (await ev("!!document.querySelector('[role=dialog]')")) await click({ css: '[role=dialog] button[aria-label^="Fermer"]' });
});

await step(13, "Lancer puis Prête", async () => {
  await click({ within: 'section[aria-label="À lancer"]', css: "li button", text: "Y-52" }, 1200);
  const p = await col("En préparation");
  expect("Y-52 en préparation", has(p, "Y-52"), p);
  expect("minuteur", await ev(`/en cuisine|\\d+:\\d\\d|\\d+ ?min/i.test([...document.querySelectorAll('section[aria-label="En préparation"] li')].find(l=>l.innerText.includes('Y-52'))?.innerText||'')`), p);
  await shot("s13a");
  await click({ within: 'section[aria-label="En préparation"]', css: "li button", text: "Y-52" }, 1200);
  expect("Y-52 dans « Prêtes »", has(await col("Prêtes"), "Y-52"), await col("Prêtes"));
  const s = await store();
  expect("notification envoyée à Inès", s.notifications.some((n) => n.audience === "client" && n.title.includes("Y-52")), "aucune");
});

await step(14, "Gérant : tableau de bord", async () => {
  await asRole("Gérant");
  await sleep(900);
  const t = await text();
  expect("route /gerant", (await path_()) === "/gerant", await path_());
  expect("CA du midi", has(t, "CA du midi"), t);
  expect("panier moyen", has(t, "Panier moyen"), t);
  expect("commissions économisées", has(t, "Commissions économisées"), t);
  expect("pic 12:30 lissé (8 contre 15)", has(t, "À 12:30 : 8 commandes contre 15 mardi dernier"), t);
  expect("part des Tournées", /(part des tournées|tournées? [:·]? ?\d|\d ?% .{0,30}tournée|tournée.{0,40}\d ?%)/.test(t), t);
  await ev("document.querySelectorAll('*').forEach(e=>{if(e.scrollHeight>e.clientHeight+60&&/(auto|scroll)/.test(getComputedStyle(e).overflowY))e.scrollTop=e.scrollHeight});scrollTo(0,document.body.scrollHeight)");
  await sleep(600); await shot("s14a");
});

let pauseShown = "";
await step(15, "Pause +30 min, 13:15 à 10", async () => {
  await click({ css: `a[href="${PREFIX}/gerant/rush"]` }, 1200);
  await click({ text: "Pause +30 min" }, 900);
  let t = await text();
  pauseShown = t.match(/pause jusqu'à (\d\d:\d\d)/)?.[1] ?? "";
  expect("bandeau « Pause jusqu'à 12:50 »", pauseShown === "12:50", "affiché : " + pauseShown);
  for (let i = 0; i < 4; i++) {
    const s = await store();
    if (s.slots.find((x) => x.id === "s-1315").capacity >= 10) break;
    await click({ label: "Augmenter : capacité du créneau 13:15" }, 500);
  }
  const card = N(await ev(`[...document.querySelectorAll('li')].find(l=>l.innerText.trim().toUpperCase().startsWith('13:15'))?.innerText||''`));
  expect("jauge 13:15 à 3/10", card.includes("3/10"), card);
});

await step(16, "Chicken Club en vente", async () => {
  await click({ css: `a[href="${PREFIX}/gerant/carte"]` }, 1200);
  await click({ label: "Chicken Club en vente" }, 1100);
  const sw = await ev(`(()=>{const e=document.querySelector('[role=switch][aria-label="Chicken Club en vente"]');return{c:e.getAttribute('aria-checked'),bg:getComputedStyle(e).backgroundColor}})()`);
  expect("interrupteur activé", sw.c === "true", sw.c);
  expect("interrupteur vert", sw.bg === "rgb(31, 168, 85)", sw.bg);
  const s = await store();
  expect("notification « Chicken Club est de retour »", s.notifications.some((n) => n.audience === "client" && n.title === "Chicken Club est de retour"), "aucune");
});

await step(17, "Inès : « Hot and ready »", async () => {
  await asRole("Inès");
  await sleep(900);
  const t = await text();
  expect("retour sur le suivi", (await path_()) === orderPath, await path_());
  expect("écran « Hot and ready »", has(t, "hot and ready") || has(t, "hot and", "ready"), t);
  expect("« Montre Y-52 au comptoir »", has(t, "Montre Y-52 au comptoir"), t);
  expect("plein écran rouge", await ev(`[...document.querySelectorAll('*')].some(e=>{const r=e.getBoundingClientRect();return getComputedStyle(e).backgroundColor==='rgb(227, 38, 46)'&&r.width>=370&&r.height>=600})`));
  await shot("s17a");
  await prep();
  await click({ css: 'a[aria-label="Retour"],button[aria-label="Retour"]' }, 1300);
  const home = await text();
  expect("bandeau pause sur l'accueil", /pause · prochain retrait \d\d:\d\d/.test(home), home);
});

await step(18, "Cuisine : « Remis »", async () => {
  await asRole("Cuisine");
  if ((await path_()) !== "/cuisine/comptoir") await click({ css: "button", starts: "Comptoir ·" }, 1200);
  expect("route /cuisine/comptoir", (await path_()) === "/cuisine/comptoir", await path_());
  await shot("s18a");
  await click({ label: "Remis : Y-52" }, 1600);
  const ready = await text('section[aria-label="Retraits prêts"]');
  expect("Y-52 quitte les prêtes", !ready.includes("y-52"), ready);
  expect("Y-52 dans les dernières remises", has(await text('section[aria-label="Dernières remises"]'), "Y-52"), await text('section[aria-label="Dernières remises"]'));
});

await step(19, "Yankee Stars", async () => {
  await asRole("Inès");
  if ((await path_()) !== "/") await click({ css: `a[href="${PREFIX}/"]` }, 1000);
  await click({ css: `a[href="${PREFIX}/stars"]` }, 350);
  const D = '[role=dialog][aria-label="Tes nouvelles Yankee Stars"]';
  const early = await text(D);
  await shot("s19a");
  expect("célébration ouverte, départ à 58", has(early, "58"), early);
  expect("les étoiles tombent", await ev(`[...document.querySelectorAll('${D} span')].filter(s=>s.textContent==='★').length>20`));
  await sleep(5000);
  const t = await text(D);
  expect("111 ★", has(t, "111"), t);
  expect("Rookie → Yankee", has(t, "rookie", "yankee"), t);
  expect("« Classique offert débloqué »", has(t, "Classique offert débloqué"), t);
});

await step(20, "Retour à l'accueil", async () => {
  await click({ text: "Super !" }, 900);
  await click({ css: `a[href="${PREFIX}/"]` }, 1300);
  const t = await text();
  expect("Chicken Club disponible", has(t, "Chicken Club est de retour"), t);
  expect("prochain retrait décalé à 13:00", has(t, "prochain retrait 13:00"), t);
  const card = N(await ev(`[...document.querySelectorAll('main a[href="${PREFIX}/stars"]')].map(a=>a.innerText).join(' | ')`));
  expect("carte Yankee, 111 ★", has(card, "yankee stars · yankee", "111 ★"), card);
  expect("palier et solde au premier écran", await ev(`(()=>{const m=document.querySelector('main');const sc=m.querySelector('div.overflow-y-auto');sc.scrollTo(0,0);const a=m.querySelector('header a[href="${PREFIX}/stars"]');if(!a)return false;const r=a.getBoundingClientRect(),b=sc.getBoundingClientRect();return /yankee · 111/i.test(a.innerText.replace(/[\u00a0\u202f]/g,' '))&&r.top>=b.top&&r.bottom<=b.bottom})()`), card);
});
const clockEnd = (await store()).clock;

// ── contrôles transverses ──
current = 99;
const routes = ["/", "/carte", "/produit/spicy-cancun", "/panier", "/tournee", "/tournee", "/creneau", "/paiement", orderPath, "/cuisine", orderPath, "/cuisine", "/cuisine", "/gerant", "/gerant/rush", "/gerant/carte", orderPath, "/cuisine/comptoir", "/stars", "/"];
const panelKo = [];
for (let n = 1; n <= 20; n++) {
  try {
    await openPanel();
    await prep();
    await click({ within: PANEL, css: "li button", starts: n + " " }, 900);
    const p = await path_();
    const blank = await ev("document.body.innerText.trim().length<40");
    // /creneau et /paiement renvoient ailleurs si le panier est vide : état normal après la commande
    if (p !== routes[n - 1] || blank) panelKo.push(`${n} → ${p} (attendu ${routes[n - 1]})`);
  } catch (e) { panelKo.push(`${n} : ${e.message.slice(0, 120)}`); }
}
console.log("\nPanneau, 20 raccourcis :", panelKo.length ? panelKo.join(" | ") : "tous mènent à la bonne route");
await openPanel(); await click({ within: PANEL, css: "li button", starts: "1 " }, 900);
await key("ArrowRight", "ArrowRight", 39); const kr = await path_();
await key("ArrowLeft", "ArrowLeft", 37); const kl = await path_();
console.log("Flèches → ← :", kr, kl);
await key("d", "KeyD", 68); const dOpen = await ev(`!!document.querySelector('${PANEL}')`);
console.log("Touche D ouvre le panneau :", dOpen);
await openPanel(); await click({ within: PANEL, text: "Réinitialiser la démo" }, 1600);
const again = await store();
const diff = Object.keys({ ...initial, ...again }).filter((k) => JSON.stringify(initial[k]) !== JSON.stringify(again[k]));
console.log("Réinitialiser : état", diff.length ? "différent sur " + diff.join(", ") : "identique au départ", "· route", await path_());
console.log("Horloge en fin de scénario :", clockEnd, "· pause affichée à l'étape 15 :", pauseShown);
console.log("Erreurs console :", errors.length ? "\n  " + errors.join("\n  ") : 0);
console.log("Avertissements console :", warnings.length ? "\n  " + [...new Set(warnings)].slice(0, 8).join("\n  ") : 0);
console.log("Requêtes hors localhost :", external.size ? [...external].join(" ") : 0);
fs.writeFileSync(path.join(OUT, "results.json"), JSON.stringify({ results, errors, external: [...external] }, null, 1));
const passed = results.filter((r) => r.ok).length;
console.log(`\n${passed}/20 OK · captures : ${OUT}`);
ws.close();
await new Promise((r) => { chrome.once("exit", r); chrome.kill(); });
try { fs.rmSync(PROFILE, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch {}
// sortie en échec si une étape, la console ou une requête hors localhost pose problème
process.exit(passed === 20 && !errors.length && !external.size ? 0 : 1);
