// Content and view checks. Run: npm run check:views (builds dist/reckoning.html first). QUOTES_ONLY=1 runs the quotation checks alone (no browser).
// 1. The quotation bank: every quotation anywhere on the site is an exact fragment of a QUOTES[].text (the play is in copyright, so no full text
//    is embedded: the bank is the only source). Every reference to a quotation exists. Every explosion (ex) has the full set of fields.
// 2. Views: every view renders at 1280 and 390, at Must know and at Stretch, with no console errors, no "Something went wrong" and no sideways scroll.
//    The Look closer dialog is opened at both widths too.
// Needs Playwright + Chromium for part 2 (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { loadContent } from "./content.mjs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const ROOT = new URL("../", import.meta.url).pathname;
let failures = 0;
const bad = m => { failures++; console.log("  ✗ " + m); };

/* ---------- 1. the quotation bank ---------- */
console.log("Quotation bank");
import { NAMES } from "./content.mjs";
let C;
try { C = loadContent().C; }
catch (e) { console.log("  ✗ the content files do not run together: " + e.message); process.exit(1); }
const QUOTES = C.QUOTES || [];
if (!QUOTES.length) bad("src/content/quotes.js: QUOTES is missing or empty");
const BY = {}; QUOTES.forEach(q => { if (BY[q.id]) bad(`quotes: duplicate id ${q.id}`); BY[q.id] = q; });
const apos = s => String(s).replace(/'/g, "’");
const flat = s => apos(String(s).replace(/\s+/g, " ").trim());
const BANK = QUOTES.map(q => flat(q.text));
const WHOS = ["birling", "sybil", "sheila", "gerald", "eric", "inspector", "eva", "edna", "sd"];
const IDEA_IDS = new Set(["R", "C", "W", "Y", "H"].concat((C.IDEAS || []).map(i => i.id)));
const PQ_IDS = new Set((C.PASTQ || []).map(p => p.id));
const PEOPLE_IDS = new Set((C.PEOPLE || []).map(p => p.id));
const TERM_IDS = new Set(Object.keys(C.TERMS || {}));
let nq = 0;

/* a quotation segment (the text between « » or “ ”) must be inside one bank entry; “…” may join two exact fragments */
const segOk = seg => String(seg).split(/\s*(?:…|\.\.\.)\s*/).every(part => {
  part = flat(part).replace(/^[«“‘"]+|[»”’"]+$/g, "").replace(/[.,;:!?]+$/, "").replace(/^[.,;:!?]+/, "").trim();
  return !part || BANK.some(b => b.includes(part));
});
const FIELDS = ["says", "method", "how", "context", "arg", "earlier", "later", "into", "rv", "w", "st"];
QUOTES.forEach(q => {
  const at = `quote ${q.id}`;
  if (!q.text || typeof q.text !== "string") bad(`${at}: no text`);
  if (!WHOS.includes(q.who)) bad(`${at}: who “${q.who}” is not one of ${WHOS.join(", ")}`);
  if (![1, 2, 3].includes(q.act)) bad(`${at}: act must be 1, 2 or 3`);
  if (!["notes", "check"].includes(q.src)) bad(`${at}: src must be "notes" or "check"`);
  if (q.who === "sd" && q.sd !== true) bad(`${at}: stage directions need sd:true`);
  (q.themes || []).forEach(t => { if (IDEA_IDS.size && !IDEA_IDS.has(t)) bad(`${at}: unknown theme ${t}`); });
  if (!q.ex) { if (!q.sd) console.log(`  note: ${q.id} has no ex (no Look closer for it)`); return; }
  const e = q.ex;
  for (const f of FIELDS) if (e[f] == null || e[f] === "" || (Array.isArray(e[f]) && f !== "earlier" && f !== "later" && !e[f].length)) bad(`${at}.ex: missing ${f}`);
  if (!Array.isArray(e.method)) bad(`${at}.ex.method must be a list of TERMS ids`); else e.method.forEach(m => { if (!TERM_IDS.has(m)) bad(`${at}.ex.method: “${m}” is not in TERMS`); });
  ["earlier", "later"].forEach(k => { if (!Array.isArray(e[k])) bad(`${at}.ex.${k} must be a list of quote ids`); else e[k].forEach(id => { if (id === q.id) bad(`${at}.ex.${k}: a quotation cannot link to itself`); }); });   // that they exist is checked with every other reference
  if (!Array.isArray(e.rv) || e.rv.length !== 2 || !e.rv.every(r => r && r.label && r.text)) bad(`${at}.ex.rv must be two {label, text} readings`);
  if (!e.w || !e.w.word || !e.w.note) bad(`${at}.ex.w must be {word, note}`);
  else if (!q.text.toLowerCase().includes(String(e.w.word).toLowerCase())) bad(`${at}.ex.w.word “${e.w.word}” is not in the quotation`);
});

/* every string in the content: quotations in « » or “ ” must be in the bank; references must exist */
const SKIP_ROOTS = new Set(["QUOTES"]);     // the bank itself
const SKIP_KEYS = new Set(["how", "id", "src"]);   // EDNA.how may hold a typed word
const refKeys = new Set(["qid", "first", "eg"]), refListKeys = new Set(["key", "qids", "earlier", "later", "five"]);
function walk(v, root, path, parentKey) {
  if (typeof v === "string") {
    if (SKIP_KEYS.has(parentKey) || (root === "PASTQ" && parentKey === "q")) return;
    for (const m of v.matchAll(/«([^»]*)»|“([^”]*)”/g)) { const seg = m[1] ?? m[2]; nq++; if (!segOk(seg)) bad(`${root}${path}: “${seg}” is not in the quotation bank`); }
    return;
  }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, root, `${path}[${i}]`, parentKey && refListKeys.has(parentKey) ? "__ref" : parentKey)); return; }
  if (v && typeof v === "object") {
    for (const [k, x] of Object.entries(v)) {
      if ((root === "MODELS" || root === "ESSAY") && k === "qid") continue;   // a past question id, checked below
      if (k === "pq" && typeof x === "string") { nq++; if (!PQ_IDS.has(x)) bad(`${root}${path}.pq: ${x} is not in PASTQ`); continue; }
      if (refKeys.has(k) && typeof x === "string" && x) { nq++; if (!BY[x]) bad(`${root}${path}.${k}: ${x} is not in QUOTES`); continue; }
      if (refListKeys.has(k) && Array.isArray(x)) { x.forEach(id => { nq++; if (typeof id === "string" && !BY[id]) bad(`${root}${path}.${k}: ${id} is not in QUOTES`); }); continue; }
      if (k === "q" && typeof x === "string" && /^q\d+$/.test(x)) { nq++; if (!BY[x]) bad(`${root}${path}.q: ${x} is not in QUOTES`); continue; }
      if (k === "quote" && typeof x === "string") { nq++; if (!BY[x] && !segOk(x)) bad(`${root}${path}.quote: “${x}” is not in the quotation bank`); continue; }
      walk(x, root, `${path}.${k}`, k);
    }
  }
}
for (const n of NAMES) { if (SKIP_ROOTS.has(n) || C[n] == null) continue; walk(C[n], n, "", null); }
// quotations inside the bank's own ex fields
QUOTES.forEach(q => { if (q.ex) walk(q.ex, `quote ${q.id}.ex`, "", null); });
// the bank's reference lists
(C.WHOSAID || []).forEach(id => { if (!BY[id]) bad(`WHOSAID: ${id} is not in QUOTES`); });
(C.PEOPLE || []).forEach(p => { ["key"].forEach(k => (p[k] || []).forEach(id => { if (!BY[id]) bad(`PEOPLE ${p.id}.${k}: ${id} is not in QUOTES`); })); if (p.foil) { const f = typeof p.foil === "string" ? { id: p.foil } : p.foil; if (!f || !PEOPLE_IDS.has(f.id)) bad(`PEOPLE ${p.id}.foil: ${f && f.id} is not a person`); else if (typeof p.foil === "object" && !String(f.why || "").trim()) bad(`PEOPLE ${p.id}.foil needs a why`); } });
(C.IDEAS || []).forEach(i => (i.pastq || []).forEach(id => { if (!PQ_IDS.has(id)) bad(`IDEAS ${i.id}.pastq: ${id} is not in PASTQ`); }));
(C.CHAIN || []).forEach(c => { if (c.who && !WHOS.includes(c.who)) bad(`CHAIN ${c.n}: who “${c.who}” is not a known speaker`); });
/* the other content: shapes the views read */
const str = (v, at) => { if (typeof v !== "string" || !v.trim()) bad(`${at}: needs text`); };
(C.TIMELINE || []).forEach((t, i) => ["when", "what", "why"].forEach(k => str(t[k], `TIMELINE[${i}].${k}`)));
(C.DEBATES || []).forEach((d, i) => ["q", "known", "unknown", "best"].forEach(k => str(d[k], `DEBATES[${i}].${k}`)));
(C.FIXES || []).forEach((d, i) => ["wrong", "right"].forEach(k => str(d[k], `FIXES[${i}].${k}`)));
(C.LEVELS || []).forEach((d, i) => ["lvl", "marks", "desc"].forEach(k => d[k] == null && bad(`LEVELS[${i}].${k} is missing`)));
(C.EXAMINER || []).forEach((d, i) => ["year", "says", "use"].forEach(k => str(String(d[k] ?? ""), `EXAMINER[${i}].${k}`)));
(C.FRAMES || []).forEach((d, i) => ["label", "text"].forEach(k => str(d[k], `FRAMES[${i}].${k}`)));
(C.EXPLODE || []).forEach((d, i) => ["lens", "ask"].forEach(k => str(d[k], `EXPLODE[${i}].${k}`)));
(C.DECODE || []).forEach((d, i) => ["part", "means", "ask", "slip"].forEach(k => str(d[k], `DECODE[${i}].${k}`)));
if (C.PRACTICE) { str(C.PRACTICE.note, "PRACTICE.note"); (C.PRACTICE.items || []).forEach((d, i) => { str(d.g, `PRACTICE.items[${i}].g`); str(d.q, `PRACTICE.items[${i}].q`); if (!Array.isArray(d.bullets)) bad(`PRACTICE.items[${i}].bullets must be a list`); }); }
if (C.ESSAY) { const e = C.ESSAY; if (!PQ_IDS.has(e.qid)) bad(`ESSAY.qid ${e.qid} is not in PASTQ`); ["label", "note", "q", "why"].forEach(k => str(e[k], `ESSAY.${k}`)); (e.paras || []).forEach((p, i) => { str(p.kind, `ESSAY.paras[${i}].kind`); (p.ao || []).forEach(a => { if (!String(p.text || "").includes(a.span)) bad(`ESSAY.paras[${i}]: annotation span “${String(a.span).slice(0, 40)}” is not in the paragraph`); }); }); }
Object.keys(C.WHOSAID_HINTS || {}).forEach(id => { if (!BY[id]) bad(`WHOSAID_HINTS: ${id} is not in QUOTES`); });
(C.STEPS || []).forEach((s, i) => { const x = s.example; if (!x) bad(`STEPS[${i}] has no example`); else if (!(x.lines || x.moments)) bad(`STEPS[${i}].example needs lines or moments`); if (!Array.isArray(s.what)) bad(`STEPS[${i}].what must be a list`); });
if (C.ORDER) { const o = C.ORDER, ids = (o.items || []).map(x => x.id); ["happened", "revealed"].forEach(k => { if ([...(o[k] || [])].sort().join() !== [...ids].sort().join()) bad(`ORDER.${k} must list every ORDER.items id once`); }); }
(C.LEDGER || []).forEach((l, i) => { if (!PEOPLE_IDS.has(l.id)) bad(`LEDGER[${i}].id ${l.id} is not a person`); if (!Array.isArray(l.rv) || l.rv.length < 1) bad(`LEDGER[${i}].rv needs readings`); });
(C.TEACH || []).forEach((t, i) => { if (!t.h || !Array.isArray(t.items)) bad(`TEACH[${i}] needs h and items`); });
(C.HELP || []).forEach((t, i) => { if (!t.title || !Array.isArray(t.body)) bad(`HELP[${i}] needs title and body`); });
/* Edna’s list: the engine implements these mechanic ids (src/features/secrets.js) */
const HOWS = ["type", "bell3", "ring-return", "photo-each", "phone-last", "edna-corner", "flicker", "morning", "hold-eva", "props-all"];
const seenEdna = new Set();
(C.EDNA || []).forEach((e, i) => {
  if (seenEdna.has(e.id)) bad(`EDNA[${i}]: duplicate id ${e.id}`); seenEdna.add(e.id);
  if (!HOWS.includes(e.how)) bad(`EDNA ${e.id}: how “${e.how}” is not a mechanic the engine implements (${HOWS.join(", ")})`);
  if (e.how === "type" && !String(e.arg || "").trim()) bad(`EDNA ${e.id}: a typed secret needs arg (the word)`);
  ["riddle", "hint", "reveal"].forEach(k => str(e[k], `EDNA ${e.id}.${k}`));
});
if ((C.EDNA || []).filter(e => e.how === "phone-last").length > 1) bad("EDNA: only one secret can be phone-last");
const modelsN = (C.MODELS || []).length, qs = new Set((C.MODELS || []).map(m => m.qid));
(C.MODELS || []).forEach((m, i) => {
  if (m.qid && !PQ_IDS.has(m.qid)) bad(`MODELS[${i}]: qid ${m.qid} is not in PASTQ`);
  (m.ao || []).forEach(a => { if (a.span && m.text && !m.text.includes(a.span)) bad(`MODELS[${i}]: annotation span “${a.span}” is not in the paragraph`); });
});
console.log(`  ${QUOTES.length} quotations in the bank (${QUOTES.filter(q => q.ex).length} with Look closer), ${nq} references and quotations checked, ${modelsN} models across ${qs.size} question${qs.size === 1 ? "" : "s"}`);

/* ---------- 2. views ---------- */
if (process.env.QUOTES_ONLY) { console.log(failures ? `\n${failures} problem${failures === 1 ? "" : "s"}` : "\nQuotations OK"); process.exit(failures ? 1 : 0); }
let pw; try { pw = require("playwright"); } catch { try { pw = require("/opt/npm-tools/node_modules/playwright"); } catch { pw = null; } }
if (!pw) { console.log("Views: Playwright not found, skipped"); }
else {
  console.log("Views");
  let html = readFileSync(ROOT + "dist/reckoning.html", "utf8");
  const TAIL = "\nboot();\n})();";
  if (!html.includes(TAIL)) { bad("dist/reckoning.html: cannot find the end of the page script"); }
  html = html.replace(TAIL, "\nwindow.__rk={EGGS,eggMech,EDL,PRL};" + TAIL);
  const dir = mkdtempSync(join(tmpdir(), "reckoning-views-"));
  const FILE = join(dir, "test.html");
  writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
  const fixed = ["home", "play", "chain", "people", "ideas", "context", "quotes", "steps", "exam", "pastq", "decode", "models", "glossary", "soon", "planner", "games", "games.who", "games.order", "games.ledger", "games.interrogate", "games.tf", "games.review", "book", "classroom", "teachers", "help", "edna", "act.nope", "person.nobody", "idea.nothing", "steps.9.nope"];
  const routes = fixed.concat((C.ACTS || []).map(a => "act." + a.n), (C.PEOPLE || []).map(p => "person." + p.id), (C.IDEAS || []).map(i => "idea." + i.id),
    ["play..timeline", "ideas..debates", "context..fixes", "exam..frames", "exam..practice", "models.2024-02", "steps.1.pr-01", "decode.pr-01", "pastq..y2025"],
    (C.STEPS || []).map(s => "steps." + s.n + "." + ((C.STEPS[0].example || {}).pq || (C.PASTQ || [])[0].id)),
    (C.PASTQ || []).slice(0, 3).flatMap(p => ["steps.1." + p.id, "steps.6." + p.id, "decode." + p.id, "models." + p.id]));
  const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
  for (const w of [1280, 390]) {
    const page = await browser.newPage({ viewport: { width: w, height: 900 } });
    await page.route("**/fonts.googleapis.com/**", r => r.abort());
    await page.route("**/fonts.gstatic.com/**", r => r.abort());
    const errs = [];
    page.on("pageerror", e => errs.push(e.message));
    page.on("console", m => { if (m.type() === "error" && !/fonts|net::|Failed to load resource/.test(m.text())) errs.push(m.text()); });
    await page.goto("file://" + FILE); await page.waitForTimeout(300);
    if (errs.length) bad(`${w}px load: ${errs.join(" | ")}`);
    // the secrets mechanics are recognised
    const eg = await page.evaluate(() => window.__rk.EDL.map(e => ({ id: e.id, how: e.how, m: window.__rk.eggMech(e) })));
    eg.forEach(e => { if (e.m.mech === "type" && e.how !== "type") bad(`EDNA ${e.id}: the engine does not recognise how:"${e.how}"`); if (e.m.mech === "type" && !(e.m.words || []).length) bad(`EDNA ${e.id}: no word to type`); });
    for (const show of [1, 3]) {
      await page.evaluate(v => { const b = document.querySelector(`[data-act="setShow"][data-v="${v}"]`); if (b) b.click(); }, show);
      for (const r of routes) {
        errs.length = 0;
        await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(70);
        const info = await page.evaluate(() => {
          const m = document.querySelector("#main"), e = m && m.querySelector(".empty b");
          const txt = m ? m.textContent : "";
          const stray = (txt.match(/\[object \w+\]|\bundefined\b|\bnull\b|\bNaN\b|\b(?:qid|revealOrder|byAct|sixSentences|doNow|WHOSAID|MODEL_NOTE)\b/g) || []);
          const emptyPanels = [...document.querySelectorAll("#main .panel, #main details.fold")].filter(p => { const h = p.querySelector(".ph3, summary"); return (p.textContent.replace(h ? h.textContent : "", "").trim().length < 2) && !p.querySelector("img,svg,input,textarea,button"); }).map(p => (p.querySelector(".ph3, summary") || p).textContent.trim().slice(0, 40));
          return { sx: document.documentElement.scrollWidth > innerWidth + 1, broke: !!e && e.textContent === "Something went wrong", len: m ? m.innerText.length : 0, stray: [...new Set(stray)], emptyPanels };
        });
        if (errs.length) bad(`${w}px show ${show} #${r}: ${errs.slice(0, 2).join(" | ")}`);
        if (info.broke) bad(`${w}px show ${show} #${r}: the view did not render`);
        if (info.sx) bad(`${w}px show ${show} #${r}: the page scrolls sideways`);
        if (info.len < 60) bad(`${w}px show ${show} #${r}: the view is nearly empty`);
        if (info.stray.length) bad(`${w}px show ${show} #${r}: stray text in the page: ${info.stray.join(", ")}`);
        if (info.emptyPanels.length) bad(`${w}px show ${show} #${r}: empty panel: ${info.emptyPanels.join(", ")}`);
      }
      // Look closer, for every quotation that has it (first four at Must know, all at Stretch), and with Recall on
      const ids = QUOTES.filter(q => q.ex).map(q => q.id);
      for (const id of show === 3 ? ids : ids.slice(0, 4)) {
        errs.length = 0;
        await page.evaluate(i => { location.hash = "quotes"; }, id); await page.waitForTimeout(40);
        await page.evaluate(i => { const b = document.createElement("button"); b.dataset.act = "explode"; b.dataset.q = i; document.body.appendChild(b); b.click(); b.remove(); }, id);
        await page.waitForTimeout(40);
        const d = await page.evaluate(() => { const x = document.querySelector("#dlg"); return { open: x.open, sx: x.scrollWidth > x.clientWidth + 1, len: x.innerText.length }; });
        if (errs.length) bad(`${w}px show ${show} look closer ${id}: ${errs.slice(0, 2).join(" | ")}`);
        if (!d.open || d.len < 40) bad(`${w}px show ${show} look closer ${id}: the dialog did not open`);
        if (d.sx) bad(`${w}px show ${show} look closer ${id}: the dialog scrolls sideways`);
        await page.keyboard.press("Escape");
      }
    }
    // Recall on: a few views, no errors
    await page.evaluate(() => { const b = document.querySelector('[data-act="setRecall"]'); if (b && !document.documentElement.hasAttribute("data-recall")) b.click(); });
    for (const r of ["play", "act.1", "person." + ((C.PEOPLE || [])[0] || {}).id, "quotes", "soon", "games.who", "exam", "steps.1.2024-01", "steps.3.2024-01", "steps.4.2024-01", "context", "ideas", "models.2024-02", "glossary", "games.ledger", "games.order"]) {
      errs.length = 0; await page.evaluate(h => { location.hash = h; }, r); await page.waitForTimeout(60);
      if (errs.length) bad(`${w}px recall #${r}: ${errs.slice(0, 2).join(" | ")}`);
      if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)) bad(`${w}px recall #${r}: the page scrolls sideways`);
    }
    await page.close();
  }
  await browser.close();
  console.log(`  ${routes.length} views at 1280 and 390, Show at Must know and Stretch, Look closer, and Recall`);
}
console.log(failures ? `\n${failures} problem${failures === 1 ? "" : "s"}` : "\nAll clear");
process.exit(failures ? 1 : 0);
