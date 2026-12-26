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
  /* a quotation that opens a sentence may take a capital */
  return !part || BANK.some(b => b.includes(part) || b.includes(part[0].toLowerCase() + part.slice(1)));
});
const FIELDS = ["says", "method", "context", "arg", "earlier", "later", "into", "rv", "w", "st"];
QUOTES.forEach(q => {
  const at = `quote ${q.id}`;
  if (!q.text || typeof q.text !== "string") bad(`${at}: no text`);
  if (!WHOS.includes(q.who)) bad(`${at}: who “${q.who}” is not one of ${WHOS.join(", ")}`);
  if (![1, 2, 3].includes(q.act)) bad(`${at}: act must be 1, 2 or 3`);
  if (!["notes", "text", "check"].includes(q.src)) bad(`${at}: src must be "notes", "text" or "check"`);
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
// quotations inside the bank's own ex fields, lens model notes and guided prompts
QUOTES.forEach(q => { if (q.ex) walk(q.ex, `quote ${q.id}.ex`, "", null); if (q.lens) walk(q.lens, `quote ${q.id}.lens`, "", null); if (q.ask) walk(q.ask, `quote ${q.id}.ask`, "", null); });
// the five-lens explosion: every quotation with Look closer needs lens (model notes) and ask (guided prompts), keys m i f a l, each a sentence or more
{ const L5 = ["m", "i", "f", "a", "l"], have = QUOTES.filter(q => q.ex && (q.lens || q.ask)).length;
  if (!have) console.log("  note: no quotation has lens/ask yet (the five-lens explosion falls back to the older ex fields)");
  else QUOTES.filter(q => q.ex).forEach(q => ["lens", "ask"].forEach(f => {
    const o = q[f]; if (!o || typeof o !== "object") { bad(`quote ${q.id}.${f}: missing (five keys ${L5.join(", ")})`); return; }
    L5.forEach(k => { if (typeof o[k] !== "string" || o[k].trim().length < 12) bad(`quote ${q.id}.${f}.${k}: needs a sentence`); });
    Object.keys(o).forEach(k => { if (!L5.includes(k)) bad(`quote ${q.id}.${f}.${k}: not one of ${L5.join(", ")}`); });
  })); }
// the bank's reference lists
/* exam practice (src/content/writing.js): real questions, one right answer, every past question with its line */
{ const PQS = new Set((C.PASTQ || []).map(p => p.id));
  (C.SLIPS || []).forEach(x => { if (!PQS.has(x.pq)) bad(`SLIPS ${x.id}: no such question`); if (x.slips.some(s => !C.SLIP_JOBS[s[0]] || !s[1])) bad(`SLIPS ${x.id}: every sentence needs a job from SLIP_JOBS`); });
  (C.ENDS || []).forEach(x => { if (!PQS.has(x.pq)) bad(`ENDS ${x.id}: no such question`); if (x.o.length !== 3 || x.o.filter(o => o.ok).length !== 1 || x.o.some(o => !o.why)) bad(`ENDS ${x.id}: three choices, one right, each with a why`); });
  (C.PROOF || []).forEach(x => { const m = x.p.match(/\{[^}]*\}/g) || []; if (m.length !== 6 || m.some(t => t.slice(1, -1).split("|").length !== 3)) bad(`PROOF ${x.id}: six mistakes, each {wrong|right|why}`); });
  Object.keys(C.CHOICE || {}).forEach(k => { if (!PQS.has(k)) bad(`CHOICE: ${k} is not in PASTQ`); }); }
Object.entries(C.HEARS || {}).forEach(([id, h]) => { if (!BY[id]) bad(`HEARS: ${id} is not in QUOTES`); if (!Array.isArray(h.on) || !h.on.length || h.on.some(p => !WHOS.includes(p) || p === "eva")) bad(`HEARS ${id}: on must list people who are on stage`); if (BY[id] && h.on.includes(BY[id].who)) bad(`HEARS ${id}: the speaker is listed as a listener`); if (!String(h.n || "").trim()) bad(`HEARS ${id}: needs n`); });
(C.WHOSAID || []).forEach(id => { if (!BY[id]) bad(`WHOSAID: ${id} is not in QUOTES`); });
(C.PEOPLE || []).forEach(p => { ["key"].forEach(k => (p[k] || []).forEach(id => { if (!BY[id]) bad(`PEOPLE ${p.id}.${k}: ${id} is not in QUOTES`); })); if (p.foil) { const f = typeof p.foil === "string" ? { id: p.foil } : p.foil; if (!f || !PEOPLE_IDS.has(f.id)) bad(`PEOPLE ${p.id}.foil: ${f && f.id} is not a person`); else if (typeof p.foil === "object" && !String(f.why || "").trim()) bad(`PEOPLE ${p.id}.foil needs a why`); } });
/* QUOTES is in the order of the play, so every list that walks through the play must be in that order too */
{ const at = new Map((C.QUOTES || []).map((q, i) => [q.id, i])), run = (name, ids) => ids.forEach((id, i) => { if (!at.has(id)) bad(`${name}: ${id} is not in QUOTES`); else if (i && at.get(id) < at.get(ids[i - 1])) bad(`${name}: ${id} comes before ${ids[i - 1]} in the play`); });
  run("MOMENTS", [1, 2, 3].flatMap(n => (((C.MOMENTS || {})[n] || {}).moments || []).flatMap(m => m.q || [])));
  (C.IDEAS || []).forEach(i => run(`IDEAS ${i.id}.through`, (i.through || []).map(t => t.qid).filter(Boolean)));
  (C.ACTS || []).forEach(a => run(`ACTS ${a.n}.key`, a.key || [])); (C.PEOPLE || []).forEach(p => run(`PEOPLE ${p.id}.key`, p.key || [])); }
(C.IDEAS || []).forEach(i => (i.pastq || []).forEach(id => { if (!PQ_IDS.has(id)) bad(`IDEAS ${i.id}.pastq: ${id} is not in PASTQ`); }));
(C.PASTQ || []).forEach(p => { const a = (C.ASKS || {})[p.id]; if (!a || !a.plain) return bad(`ASKS: ${p.id} has no plain words`); ["who", "idea"].forEach(k => { if (a[k] && !p.q.includes(a[k])) bad(`ASKS ${p.id}.${k}: “${a[k]}” is not in the question`); }); });
(C.CHAIN || []).forEach(c => { if (c.who && !WHOS.includes(c.who)) bad(`CHAIN ${c.n}: who “${c.who}” is not a known speaker`); });
/* the other content: shapes the views read */
const str = (v, at) => { if (typeof v !== "string" || !v.trim()) bad(`${at}: needs text`); };
(C.TIMELINE || []).forEach((t, i) => ["when", "what", "why"].forEach(k => str(t[k], `TIMELINE[${i}].${k}`)));
(C.CONTEXT || []).forEach(c => ["title", "fact", "why", "use"].forEach(k => str(c[k], `CONTEXT ${c.id}.${k}`)));
(C.BETWEEN || []).forEach((b, i) => { if (!(C.CONTEXT || []).some(c => c.id === b.c)) bad(`BETWEEN[${i}]: ${b.c} is not a context card`); });
(C.DEBATES || []).forEach((d, i) => ["q", "known", "unknown", "best"].forEach(k => str(d[k], `DEBATES[${i}].${k}`)));
(C.FIXES || []).forEach((d, i) => ["wrong", "right"].forEach(k => str(d[k], `FIXES[${i}].${k}`)));
(C.LEVELS || []).forEach((d, i) => ["lvl", "marks", "desc"].forEach(k => d[k] == null && bad(`LEVELS[${i}].${k} is missing`)));
(C.EXAMINER || []).forEach((d, i) => { ["year", "use"].forEach(k => str(String(d[k] ?? ""), `EXAMINER[${i}].${k}`)); ["worked", "slipped"].forEach(k => { if (!(d[k] || []).length) bad(`EXAMINER[${i}].${k} is empty`); (d[k] || []).forEach(t => str(t, `EXAMINER[${i}].${k}`)); }); });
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
/* Step by step (src/content/sbs.js): shapes, and that every phrase is inside the bank entry it names */
{ const SP = C.SBS_SPINE || [], SQ = C.SBS_Q || [], inside = (id, ph) => BY[id] && flat(BY[id].text).includes(flat(ph).replace(/[.,;:!?]+$/, ""));
  const ids = new Set(SP.map(m => m.id)), LK = ["m", "i", "f", "a", "l"], ST = new Set((C.SBS_STEPS || []).map(x => x.id));
  if ((C.SBS_STEPS || []).length && (C.SBS_STEPS || []).length !== 5) bad("SBS_STEPS: five steps expected");
  (C.SBS_STEPS || []).forEach(x => { ["id", "t", "h", "goal", "chk5"].forEach(k => str(x[k], `SBS_STEPS ${x.id}.${k}`)); if ((x.chk || []).length !== 3) bad(`SBS_STEPS ${x.id}: three ticks expected`); if ((x.short || []).length !== 3) bad(`SBS_STEPS ${x.id}: three short lines expected`); });
  SP.forEach(m => { ["t", "ev", "who"].forEach(k => str(m[k], `SBS_SPINE ${m.id}.${k}`)); if (!inside(m.qid, m.quote)) bad(`SBS_SPINE ${m.id}: “${m.quote}” is not in ${m.qid}`); (m.idea || []).forEach(k => { if (!IDEA_IDS.has(k)) bad(`SBS_SPINE ${m.id}: idea ${k}`); }); (m.people || []).forEach(k => { if (!PEOPLE_IDS.has(k)) bad(`SBS_SPINE ${m.id}: person ${k}`); }); });
  if (SP.length && (SP.length < 8 || SP.length > 10)) bad(`SBS_SPINE: about 8 to 10 moments expected, found ${SP.length}`);
  (C.SBS_PEOPLE || []).forEach(p => { if (!PEOPLE_IDS.has(p.id)) bad(`SBS_PEOPLE: ${p.id} is not a person`); ["who", "wants", "end", "how"].forEach(k => str(p[k], `SBS_PEOPLE ${p.id}.${k}`)); if (!["yes", "no", "little"].includes(p.change)) bad(`SBS_PEOPLE ${p.id}: change must be yes, no or little`); });
  (C.SBS_IDEAS || []).forEach(d => { if (!IDEA_IDS.has(d.id)) bad(`SBS_IDEAS: ${d.id}`); ["one", "more", "ask"].forEach(k => str(d[k], `SBS_IDEAS ${d.id}.${k}`)); (d.see || []).forEach(k => { if (!ids.has(k)) bad(`SBS_IDEAS ${d.id}: moment ${k}`); }); });
  if ((C.SBS_IDEAS || []).length && (C.SBS_IDEAS || []).length !== 5) bad("SBS_IDEAS: five ideas expected");
  if (SQ.length && (SQ.length < 12 || SQ.length > 15)) bad(`SBS_Q: 12 to 15 quotations expected, found ${SQ.length}`);
  SQ.forEach(q => { const at = `SBS_Q ${q.qid}`; if (!BY[q.qid]) { bad(`${at}: not in QUOTES`); return; }
    if (!["m", "u", "x"].includes(q.tier)) bad(`${at}: tier`);
    ["quote", "learn"].forEach(k => { if (!inside(q.qid, q[k])) bad(`${at}.${k}: “${q[k]}” is not in the bank entry`); });
    ["say", "w", "gap", "up"].forEach(k => str(q[k], `${at}.${k}`));
    if (!/\[\[.+?\]\]/.test(q.gap || "")) bad(`${at}.gap needs [[gaps]]`);
    if (!(q.k || []).length) bad(`${at}.k needs key words`);
    LK.forEach(k => { const l = (q.L || {})[k]; if (!Array.isArray(l) || l.length !== 2 || !l.every(t => typeof t === "string" && t.trim().length > 8)) bad(`${at}.L.${k}: [question, model] expected`); });
    (q.use || []).forEach(u => { if (!IDEA_IDS.has(u[0])) bad(`${at}.use: idea ${u[0]}`); }); if (!(q.use || []).length) bad(`${at}.use needs ideas`); });
  if (SQ.length) { const n = t => SQ.filter(q => q.tier === t).length; if (n("m") < 5 || n("u") < 3 || n("x") < 2) bad("SBS_Q: tiers need roughly 6 must know, 5 useful, 3 stretch"); }
  const E = C.SBS_ESSAY; if (E) { if ((E.jobs || []).length !== 4) bad("SBS_ESSAY.jobs: four jobs expected"); (E.jobs || []).forEach(j => ["k", "n", "d", "st"].forEach(k => str(j[k], `SBS_ESSAY.jobs ${j.k}.${k}`))); if (!(E.check || []).length) bad("SBS_ESSAY.check is empty"); }
  const T = C.SBS_TEACH; if (T) (T.diag || []).forEach((d, i) => { if (!ST.has(d[3]) && !["story", "people", "ideas", "quotes", "essay"].includes(d[3])) bad(`SBS_TEACH.diag[${i}]: ${d[3]}`); });
  const all = JSON.stringify([C.SBS_STEPS, C.SBS_SPINE, C.SBS_PEOPLE, C.SBS_IDEAS, C.SBS_Q, C.SBS_ESSAY]); if (/\b(SEND|EAL)\b/.test(all) || /lower.attain|struggling/i.test(all)) bad("Step by step pupil content must not say SEND, EAL, lower attainers or struggling"); }
/* the newer content: shapes and references the games and views read */
{ const PP = new Set([...PEOPLE_IDS, "inspector", "eva", "edna"]);
  (C.GAPLINES || []).forEach((g, i) => { if (!BY[g.qid]) bad(`GAPLINES[${i}]: ${g.qid} is not in QUOTES`); else if (!BY[g.qid].text.toLowerCase().includes(String(g.word).toLowerCase())) bad(`GAPLINES[${i}]: “${g.word}” is not in ${g.qid}`);
    else { const t = BY[g.qid].text.toLowerCase().split(/[^\p{L}’]+/u).filter(w => w === String(g.word).toLowerCase()); if (t.length !== 1) bad(`GAPLINES[${i}] ${g.qid}: “${g.word}” must be a whole word, once in the line`); if (new Set(g.near || []).size !== 3 || g.near.includes(g.word)) bad(`GAPLINES[${i}] ${g.qid}: near needs three other words`); str(g.why, `GAPLINES[${i}] ${g.qid}.why`); } });
  (C.PINKHARD || []).forEach((p, i) => { if (!BY[p.qid]) bad(`PINKHARD[${i}]: ${p.qid} is not in QUOTES`); if (!["pink", "hard"].includes(p.side)) bad(`PINKHARD[${i}]: side must be pink or hard`); str(p.why, `PINKHARD[${i}].why`); });
  if (C.SEATING) (C.SEATING.moments || []).forEach((m, i) => { str(m.title, `SEATING[${i}].title`); str(m.fact, `SEATING[${i}].fact`); (m.present || []).forEach(w => { if (!PP.has(w)) bad(`SEATING[${i}]: ${w} is not a person`); }); });
  if (C.DIRECT) (C.DIRECT.choices || []).forEach((c, i) => { if (c.qid && !BY[c.qid]) bad(`DIRECT[${i}].qid ${c.qid} is not in QUOTES`); if ((c.options || []).length < 2) bad(`DIRECT[${i}] needs two options`); (c.options || []).forEach((o, j) => { str(o.label, `DIRECT[${i}].options[${j}].label`); str(o.effect, `DIRECT[${i}].options[${j}].effect`); }); });
  if (C.WHOAMI) { const W = C.WHOAMI, ks = new Set([...(W.people || []), "ins"]); (W.questions || []).forEach((q, i) => (q.a || []).forEach((o, j) => Object.keys(o.w || {}).forEach(k => { if (!ks.has(k)) bad(`WHOAMI q${i} a${j}: unknown character ${k}`); }))); (W.people || []).forEach(k => { if (!(W.results || {})[k]) bad(`WHOAMI: no result for ${k}`); else if (W.results[k].qid && !BY[W.results[k].qid]) bad(`WHOAMI result ${k}: ${W.results[k].qid} is not in QUOTES`); }); if (Object.keys(W.results || {}).includes("inspector") || (W.people || []).includes("inspector")) bad("WHOAMI: the Inspector must never be a result"); }
  (C.WEIGH || []).forEach((w, i) => { if ((w.lines || []).length !== 3 || !(w.lines || []).every(id => BY[id])) bad(`WEIGH[${i}] needs three lines from QUOTES`); if (!(w.against >= 0 && w.against < 3)) bad(`WEIGH[${i}].against must be 0, 1 or 2`); ["claim", "why", "fairer"].forEach(k => str(w[k], `WEIGH[${i}].${k}`)); });
  (C.CLINIC || []).forEach((c, i) => ["bad", "fix", "why"].forEach(k => str(c[k], `CLINIC[${i}].${k}`)));
  (C.RIVALS || []).forEach((r, i) => { str(r.q, `RIVALS[${i}].q`); ["a", "b"].forEach(s => { if (!r[s] || !r[s].label || !r[s].text) bad(`RIVALS[${i}].${s} needs label and text`); }); (r.ev || []).forEach((x, j) => { if (!BY[x.qid]) bad(`RIVALS[${i}].ev[${j}]: ${x.qid} is not in QUOTES`); if (!["a", "b", "both"].includes(x.side)) bad(`RIVALS[${i}].ev[${j}].side must be a, b or both`); }); });
  (C.ARCS || []).forEach((a, i) => { if (!PEOPLE_IDS.has(a.who)) bad(`ARCS[${i}].who ${a.who} is not a person`); if ((a.pts || []).length !== (C.ARC_STOPS || []).length) bad(`ARCS[${i}] needs one point for each of the ${(C.ARC_STOPS || []).length} stops`); (a.pts || []).forEach((p, j) => { if (!(p.v >= 0 && p.v <= 10)) bad(`ARCS[${i}].pts[${j}].v must be 0 to 10`); str(p.why, `ARCS[${i}].pts[${j}].why`); }); });
  (C.RELATIONS || []).forEach((r, i) => { if (!PP.has(r.a) || !PP.has(r.b)) bad(`RELATIONS[${i}]: ${r.a} or ${r.b} is not a person`); str(r.label, `RELATIONS[${i}].label`); });
  (C.UPGRADES || []).forEach((u, i) => { str(u.weak, `UPGRADES[${i}].weak`); str(u.better && u.better.t, `UPGRADES[${i}].better`); str(u.best && u.best.t, `UPGRADES[${i}].best`); });
  (C.HINGES || []).forEach((h, i) => { if (h.no && (h.no.length !== 4 || h.no.some((x, j) => !x !== (j === h.right)))) bad(`HINGES[${i}].no needs a line for each wrong answer and none for the right one`); if ((h.opts || []).length !== 4 || !(h.right >= 0 && h.right < 4)) bad(`HINGES[${i}] needs four options and a right answer 0 to 3`); str(h.q, `HINGES[${i}].q`); str(h.why, `HINGES[${i}].why`); for (const f of ["go", "see", "q", "a"]) str((h.again || {})[f], `HINGES[${i}].again.${f}`); });
  (C.CLS_DEBATES || []).forEach((d, i) => { str(d.s, `CLS_DEBATES[${i}].s`); [...(d.for || []), ...(d.against || [])].forEach(id => { if (!BY[id]) bad(`CLS_DEBATES[${i}]: ${id} is not in QUOTES`); }); });
  (C.REHEARSE || []).forEach((r, i) => { const at = `REHEARSE[${i}]`; ["t", "fix", "why", "whatif"].forEach(k => str(r[k], `${at}.${k}`)); if ((r.things || []).length !== 4 || !(r.wrong >= 0 && r.wrong < 4)) bad(`${at} needs four things and one of them wrong`); (r.things || []).forEach((t, j) => { if (!t[5] !== (j === r.wrong)) bad(`${at}.things[${j}]: each right thing says why it is right, and the wrong one says nothing`); if (t[1] < 0 || t[2] < 0 || t[1] + t[3] > 300 || t[2] + t[4] > 190) bad(`${at}.things[${j}]: the place to tap runs off the picture`); }); if ((r.proof || []).length !== 3 || r.proof.some(id => !BY[id])) bad(`${at} needs three lines from the bank`); });
  (C.TRUEFALSE || []).forEach((t, i) => { const [n, b] = String(t.pic || "").split("."), m = C.MOMENTS && C.MOMENTS[n]; if (t.pic && !(m && m.moments.some(x => x.beat === b - 1)) && !(C.CONTEXT || []).some(c => c.id === t.pic)) bad(`TRUEFALSE[${i}].pic: ${t.pic} is not a moment or a context card`); });
  if (C.ASKME) { const A = C.ASKME; A.cards.forEach((c, i) => { const at = `ASKME.cards[${i}]`; ["q", "go"].forEach(k => str(c[k], `${at}.${k}`)); str(c.more && c.more.q, `${at}.more.q`); str(c.more && c.more.a, `${at}.more.a`); if (!A.sets.some(s => s.id === c.set)) bad(`${at}.set: no set ${c.set}`); if (!(c.hear || []).length || c.hear.length < 3 || c.hear.length > 5) bad(`${at}.hear needs three to five things`); if (c.qid && !BY[c.qid]) bad(`${at}: ${c.qid} is not in QUOTES`); }); if (A.story.length !== 5) bad("ASKME.story is five sentences"); }
  (C.RESOLVE || []).forEach((r, i) => { const at = `RESOLVE[${i}]`; ["t", "clue", "why"].forEach(k => str(r[k], `${at}.${k}`)); if (!PP.has(r.who) || r.who === "eva") bad(`${at}: ${r.who} cannot have a card`); if (!["yes", "no", "maybe"].includes(r.keep)) bad(`${at}.keep is yes, no or maybe`); if (!BY[r.qid]) bad(`${at}: ${r.qid} is not in QUOTES`); });
  if (C.SCENE_LINES) { const l = Object.values(C.SCENE_LINES).flat(); QUOTES.forEach(q => { const n = l.filter(x => x === q.id).length; if (n !== 1) bad(`SCENE_LINES: ${q.id} is under ${n} scenes, and should be under one`); }); Object.entries(C.SCENE_LINES).forEach(([k, ids]) => ids.forEach(id => { if (!BY[id]) bad(`SCENE_LINES ${k}: ${id} is not in QUOTES`); else if (String(BY[id].act) !== k.split(".")[0]) bad(`SCENE_LINES ${k}: ${id} is from Act ${BY[id].act}`); })); }
  if (C.CTX_LINES) (C.CONTEXT || []).forEach(c => { const x = C.CTX_LINES[c.id]; if (!x) return bad(`CTX_LINES: nothing for ${c.id}`); if ([x.q, ...x.no].length !== 3 || new Set([x.q, ...x.no]).size !== 3) bad(`CTX_LINES ${c.id}: needs three different lines`); [x.q, ...x.no].forEach(q => { if (!BY[q]) bad(`CTX_LINES ${c.id}: ${q} is not in QUOTES`); }); if (BY[x.q] && String(c.use).toLowerCase().includes(BY[x.q].text.toLowerCase())) bad(`CTX_LINES ${c.id}: ${x.q} is already the example`); str(x.why, `CTX_LINES ${c.id}.why`); });
  Object.entries(C.WAYS || {}).forEach(([k, w]) => {   // the harder questions: two or three answers, lines for each, one good answer
    const [v, id] = k.split("."), of = { act: C.ACTS, person: C.PEOPLE, idea: C.IDEAS }[v] || [], it = of.find(x => String(v === "act" ? x.n : x.id) === id);
    if (!it || !it.stretch) bad(`WAYS ${k}: no stretch question on that page`);
    if (![2, 3].includes((w.on || []).length) || (w.ev || []).length !== w.on.length) bad(`WAYS ${k}: needs two or three answers, and lines for each`);
    (w.ev || []).forEach(l => l.forEach(([q, t]) => { if (!BY[q]) bad(`WAYS ${k}: ${q} is not in QUOTES`); str(t, `WAYS ${k} ${q}`); })); str(w.m, `WAYS ${k}.m`);
  });
  Object.entries(C.GAS || {}).forEach(([id, g]) => { const [n, k] = id.split("."); if (!((((C.ACTS || []).find(a => String(a.n) === n) || {}).onstage || [])[k - 1])) bad(`GAS ${id}: no such scene in ACTS`); str(g.ask, `GAS ${id}.ask`); if (!(g.w || []).length) bad(`GAS ${id}: no words`); });
  (C.THESIS ? C.THESIS.methods || [] : []).forEach(m => { if (!TERM_IDS.has(m)) bad(`THESIS.methods: ${m} is not in TERMS`); });
  Object.keys(C.NOWUSE || {}).forEach(k => str(C.NOWUSE[k], `NOWUSE.${k}`));
  /* the case file (src/content/casefile.js) */
  (C.KNOWS || []).forEach((k, i) => { if (!BY[k.qid]) bad(`KNOWS[${i}].qid ${k.qid} is not in QUOTES`); ["title", "set", "audience", "ask"].forEach(f => str(k[f], `KNOWS[${i}].${f}`)); (k.rows || []).forEach((r, j) => { if (!PP.has(r.who)) bad(`KNOWS[${i}].rows[${j}].who ${r.who} is not a person`); str(r.knows, `KNOWS[${i}].rows[${j}].knows`); str(r.not, `KNOWS[${i}].rows[${j}].not`); }); });
  (C.ECHOES || []).forEach((e, i) => { ["a", "b"].forEach(s => { if (!BY[e[s]]) bad(`ECHOES[${i}].${s} ${e[s]} is not in QUOTES`); }); str(e.what, `ECHOES[${i}].what`); str(e.ask, `ECHOES[${i}].ask`); });
  (C.NEWQ || []).forEach((n, i) => { if (!BY[n.qid]) { bad(`NEWQ[${i}].qid ${n.qid} is not in QUOTES`); return; } (n.pick || []).forEach(w => { if (!BY[n.qid].text.includes(w)) bad(`NEWQ[${i}].pick “${w}” is not in ${n.qid}`); }); str(n.ask, `NEWQ[${i}].ask`); str(n.why, `NEWQ[${i}].why`); });
  (C.PICKS || []).forEach((k, i) => { const at = `PICKS[${i}] ${k.pq}`; if (!PQ_IDS.has(k.pq)) bad(`${at}: not in PASTQ`);
    const ids = [...(k.best || []).map(x => x.id), ...(k.alt || []).map(x => x.id), k.trap && k.trap.id, ...(k.other || [])];
    if ((k.best || []).length !== 3) bad(`${at}: needs three best lines`); if (!k.trap || !k.trap.why) bad(`${at}: needs a trap with why`);
    if (ids.length !== 8 || new Set(ids).size !== 8) bad(`${at}: needs eight different lines`); ids.forEach(id => { if (!BY[id]) bad(`${at}: ${id} is not in QUOTES`); });
    [...(k.best || []), ...(k.alt || [])].forEach(x => str(x.why, `${at} ${x.id}.why`)); (k.best || []).forEach(x => str(x.role, `${at} ${x.id}.role`)); });
  (C.LINKS || []).forEach((l, i) => { const at = `LINKS[${i}]`; if (!BY[l.a] || !BY[l.b]) bad(`${at}: ${l.a} or ${l.b} is not in QUOTES`); else if (l.a >= l.b) bad(`${at}: a must come before b`); str(l.kind, `${at}.kind`); str(l.how, `${at}.how`); });
  (C.SCALES || []).forEach((q, i) => { const at = `SCALES[${i}] ${q.id}`; ["claim", "yes", "no", "judge", "t"].forEach(f => str(q[f], `${at}.${f}`)); const ids = (q.lines || []).map(l => l.q);
    if (ids.length !== 6 || new Set(ids).size !== 6) bad(`${at}: needs six different lines`); (q.lines || []).forEach(l => { if (!BY[l.q]) bad(`${at}: ${l.q} is not in QUOTES`); if (!/^[fae]$/.test(l.s)) bad(`${at} ${l.q}: side must be f, a or e`); str(l.why, `${at} ${l.q}.why`); });
    if (!(q.lines || []).some(l => l.s === "f") || !(q.lines || []).some(l => l.s === "a")) bad(`${at}: needs lines on both sides`); });
  (C.POST || []).forEach((p, i) => { const at = `POST[${i}] ${p.id}`; ["sec", "h", "t", "left"].forEach(f => str(p[f], `${at}.${f}`)); if (![1, 2, 3].includes(p.a)) bad(`${at}: a must be 1, 2 or 3`);
    const m = [...String(p.t).matchAll(/\[([^\]]+)\]/g)].map(x => x[1]), w = m.filter(x => x.includes(">")); if (w.length !== 4 || m.length - w.length < 3) bad(`${at}: needs four errors and at least three sound facts`); if (w.some(x => !/^[^>|]+>[^|]+\|.+/.test(x))) bad(`${at}: an error is written [wrong>right|why]`); });
  (C.HEARD || []).forEach((h, i) => { const at = `HEARD[${i}] ${h.q}`; if (!BY[h.q]) bad(`${at} is not in QUOTES`); ["then", "now", "use"].forEach(f => str(h[f], `${at}.${f}`)); if ((h.facts || []).length !== 3 || !h.facts[h.k]) bad(`${at}: needs three facts, and k pointing at one`); });
  if (C.QMAKE) { const M = C.QMAKE, ids = Object.keys(M.ideas);
    Object.entries(M.ideas).forEach(([k, i]) => { str(i.t, `QMAKE.ideas.${k}.t`); if (!/^[RCWYH]$/.test(i.th)) bad(`QMAKE.ideas.${k}: th must be a theme`); (i.look || []).forEach(q => { if (!BY[q]) bad(`QMAKE.ideas.${k}: ${q} is not in QUOTES`); }); });
    M.alone.forEach(k => { if (!ids.includes(k)) bad(`QMAKE.alone: ${k} is not an idea`); });
    Object.entries(M.people).forEach(([k, p]) => { str(p.name, `QMAKE.people.${k}.name`); p.use.forEach(i => { if (!ids.includes(i)) bad(`QMAKE.people.${k}.use: ${i} is not an idea`); }); (p.look || []).forEach(q => { if (!BY[q]) bad(`QMAKE.people.${k}: ${q} is not in QUOTES`); });
      Object.entries(p.far).forEach(([f, x]) => { str(x.t, `QMAKE ${k}.${f}.t`); ["yes", "no"].forEach(s => { if (!BY[x[s][0]]) bad(`QMAKE ${k}.${f}.${s}: ${x[s][0]} is not in QUOTES`); str(x[s][1], `QMAKE ${k}.${f}.${s}`); }); }); }); }
  if (C.MINUTE) { const ids = new Set(); C.MINUTE.forEach(m => { const at = `MINUTE ${m.id}`; if (ids.has(m.id)) bad(`${at}: the id is used twice`); ids.add(m.id);
    [m.who, m.by || "inspector"].forEach(w => { if (!(C.PEOPLE || []).some(p => p.id === w)) bad(`${at}: ${w} is not in PEOPLE`); }); if (m.who === "eva") bad(`${at}: nobody speaks for Eva`);
    ["charge", "ban", "start", "back", "after"].forEach(k => str(m[k], `${at}.${k}`)); if (m.get.length !== 3) bad(`${at}: three things to get in`); m.get.forEach((g, i) => str(g, `${at}.get[${i}]`)); m.use.forEach(q => { if (!BY[q]) bad(`${at}: ${q} is not in QUOTES`); }); }); }
  (C.ALIBI || []).forEach(a => { const at = `ALIBI ${a.id}`; if (a.say.length !== 5) bad(`${at}: five sentences`); a.say.forEach((x, i) => { str(x[0], `${at}.say[${i}]`); str(x[1], `${at}.say[${i}] note`); if ((i === a.lie) === /^True/.test(x[1])) bad(`${at}.say[${i}]: the note must begin with True for every sentence but the lie`); });
    if (a.half === a.lie) bad(`${at}: the half-truth cannot be the lie`); if (a.proof.length !== 3) bad(`${at}: three lines to choose from`); a.proof.forEach(q => { if (!BY[q]) bad(`${at}: ${q} is not in QUOTES`); }); ["why", "hides", "name"].forEach(f => str(a[f], `${at}.${f}`)); });
  (C.KINDS || []).forEach(k => { const at = `KINDS ${k.id}`; ["name", "bill", "what", "claim", "from"].forEach(f => str(k[f], `${at}.${f}`)); if (k.ex.length !== 4) bad(`${at}: four expectations`); if (new Set(k.ex.map(x => x.keep)).size !== 2) bad(`${at}: some kept, some changed`);
    k.ex.forEach((x, i) => { str(x.t, `${at}.ex[${i}].t`); str(x.why, `${at}.ex[${i}].why`); }); k.use.forEach(q => { if (!BY[q]) bad(`${at}: ${q} is not in QUOTES`); }); });
  (C.STAIRS || []).forEach(s => { if (s.q.length !== 5) bad(`STAIRS ${s.act}: five questions`); s.q.forEach((x, i) => ["q", "h", "a"].forEach(f => str(x[f], `STAIRS ${s.act} ${i + 1}.${f}`))); });
  (C.STAND || []).forEach(s => { const at = `STAND ${s.id}`; ["title", "say"].forEach(f => str(s[f], `${at}.${f}`)); if (!s.p[s.look]) bad(`${at}: look is not in the picture`); Object.entries(s.p).forEach(([id, p]) => { if (!(C.PEOPLE || []).some(x => x.id === id)) bad(`${at}: no person ${id}`); str(p.t, `${at}.${id}`); if (p.x < 3 || p.x > 97) bad(`${at}.${id}: off the stage`); if (p.q && !(C.QUOTES || []).some(q => q.id === p.q)) bad(`${at}.${id}: no quotation ${p.q}`); }); });
  (C.SAID || []).forEach(s => { const at = `SAID ${s.id}`; if (!(C.KINDS || []).some(k => k.id === s.kind)) bad(`${at}: no kind ${s.kind}`); ["who", "where", "words", "plain", "ask"].forEach(f => str(s[f], `${at}.${f}`)); [...s.yes, ...s.no].forEach(q => { if (!BY[q]) bad(`${at}: ${q} is not in QUOTES`); }); });
  if (C.TOUCH) ["1", "2", "3", "end"].forEach(k => { const t = C.TOUCH[k]; if (!t) return bad(`TOUCH: nothing for ${k}`); ["btn", "happen", "see", "far"].forEach(f => str(t[f], `TOUCH ${k}.${f}`)); if (!BY[t.q]) bad(`TOUCH ${k}: ${t.q} is not in QUOTES`); });
  if (C.PHOTO) { const P = C.PHOTO; if (P.links.length !== 5 || new Set(P.links.map(l => l.who)).size !== 5) bad("PHOTO.links: one for each of the five"); P.links.forEach(l => { if (!P.ways[l.how]) bad(`PHOTO.links ${l.who}: how must be photo, name or told`); str(l.why, `PHOTO.links ${l.who}.why`); str(l.name, `PHOTO.links ${l.who}.name`); });
    P.proof.forEach((p, i) => { if (typeof p.sure !== "boolean") bad(`PHOTO.proof[${i}]: sure must be true or false`); str(p.t, `PHOTO.proof[${i}].t`); str(p.why, `PHOTO.proof[${i}].why`); }); P.views.forEach(v => { if (!BY[v.q]) bad(`PHOTO.views ${v.k}: ${v.q} is not in QUOTES`); }); }
  (C.BEFORE || []).forEach((x, i) => { const at = `BEFORE[${i}] ${x.id}`, words = q => String((BY[q] || {}).text || "").split(/\s+/).map(w => w.replace(/^[^\wÀ-ÿ]+|[^\wÀ-ÿ]+$/g, ""));
    if (!BY[x.a] || !BY[x.b]) return bad(`${at}: a and b must be in QUOTES`); ["name", "cmp", "push"].forEach(f => str(x[f], `${at}.${f}`)); if (!/^(turned|same|back)$/.test(x.turn)) bad(`${at}: turn must be turned, same or back`);
    const ids = (C.QUOTES || []).map(q => q.id); if (ids.indexOf(x.a) >= ids.indexOf(x.b)) bad(`${at}: a must come before b in the play`);
    if ((x.say || []).length !== 3 || !x.say[x.k]) bad(`${at}: needs three statements, and k pointing at one`); [0, 1, 2].filter(k => k !== x.k).forEach(k => str((x.no || {})[k], `${at}.no.${k}`));
    [["wa", x.a], ["wb", x.b]].forEach(([f, q]) => Object.keys(x[f] || {}).forEach(w => { if (!words(q).includes(w)) bad(`${at}.${f}: ${w} is not a word in ${q}`); })); });
  (C.CLINIC || []).forEach((c, i) => { if (!(c.over || []).length) bad(`CLINIC[${i}]: over needs the words that go too far`); (c.over || []).forEach(w => { if (!String(c.bad).includes(w)) bad(`CLINIC[${i}].over: “${w}” is not in the sentence`); }); });
  (C.ECHOES || []).forEach((e, i) => ["a", "b"].forEach((k, j) => { if (!(e.same || [])[j] || !String((BY[e[k]] || {}).text).includes(e.same[j])) bad(`ECHOES[${i}] ${e.id}: same[${j}] is not in ${e[k]}`); }));
  (C.NEWQ || []).forEach((n, i) => (n.pick || []).forEach(w => { if (!String((BY[n.qid] || {}).text).includes(w)) bad(`NEWQ[${i}].pick: “${w}” is not in ${n.qid}`); }));
  Object.entries(C.YEAR_DAYS || {}).forEach(([k, d]) => { if (!BY[d.qid]) bad(`YEAR_DAYS ${k}: ${d.qid} is not in QUOTES`); if (!d.name || !d.when || !d.charm || !d.title || !d.note) bad(`YEAR_DAYS ${k}: needs name, when, charm, title and note`); });
  (C.ACT_NOTES || []).forEach(n => { if (!n.aim || !n.read || !n.care || !n.go || !(n.slips || []).every(s => s.t && s.fix) || (n.ask || []).length < 2) bad(`ACT_NOTES ${n.act}: needs aim, read, care, slips {t, fix}, two questions and go`); });
  ((C.DIRECT || {}).choices || []).forEach(c => { if (!c.wait || !c.short || c.options.some(o => !o.see || !o.effect)) bad(`DIRECT ${c.id}: needs short and wait, and see and effect on every option`); });
  if (C.PACK) (C.PASTQ || []).forEach(p => { const l = C.PACK[p.id]; if (!l || l.length < 4) bad(`PACK: ${p.id} needs at least four lines`); (l || []).forEach(id => { if (!BY[id]) bad(`PACK ${p.id}: ${id} is not in QUOTES`); }); (C.PICKS || []).filter(k => k.pq === p.id).forEach(k => k.best.concat(k.alt || []).forEach(b => { if (l && !l.includes(b.id)) bad(`PACK ${p.id}: ${b.id} is one of ours in PICKS but not here`); })); });
  (C.CASEBOARD || []).forEach((c, i) => { if (!PP.has(c.who)) bad(`CASEBOARD[${i}].who ${c.who} is not a person`); str(c.clue, `CASEBOARD[${i}].clue`); str(c.beside, `CASEBOARD[${i}].beside`); if (!C.QUOTES.some(q => q.id === c.say && q.who === c.who)) bad(`CASEBOARD[${i}].say ${c.say} is not a line of theirs`); });
  (C.BLACKOUT || []).forEach((b, i) => { if (!(C.QUOTES || []).some(q => q.who === b.who)) bad(`BLACKOUT[${i}].who ${b.who} has no lines in QUOTES`); str(b.ask, `BLACKOUT[${i}].ask`); });
  if (C.POSTER) (C.POSTER.lines || []).forEach(id => { if (!BY[id]) bad(`POSTER.lines: ${id} is not in QUOTES`); });
  (C.PRINTS || []).forEach((f, i) => { str(f.route, `PRINTS[${i}].route`); str(f.sel, `PRINTS[${i}].sel`); str(f.hint, `PRINTS[${i}].hint`); });
  (C.RESOURCES || []).forEach((r, i) => { str(r.title, `RESOURCES[${i}].title`); if (!/^https:\/\//.test(r.url || "")) bad(`RESOURCES[${i}].url must start https://`); });
  const eggTotal = (C.EDNA || []).length; if (eggTotal && eggTotal < 32 && !process.env.CONTENT_DIR) bad(`EDNA: ${eggTotal} secrets, the brief asks for at least 32`);
  (C.EDNA || []).forEach(e => { if (["tap", "visit", "look"].includes(e.how) && !String(e.arg || "").trim()) bad(`EDNA ${e.id}: ${e.how} needs arg`); if (e.how === "look" && !BY[e.arg]) bad(`EDNA ${e.id}: look arg ${e.arg} is not in QUOTES`); });
}
/* Edna’s list: the engine implements these mechanic ids (src/features/secrets.js) */
const HOWS = ["type", "bell3", "ring-return", "photo-each", "phone-last", "edna-corner", "dim", "morning", "hold-eva", "props-all", "tap", "visit", "look", "evening", "ledger-equal", "perfect-who", "direct-all", "quiz-ins", "konami", "learn-line", "perfect-terms", "town-lit", "gas-all", "alibi-all", "candle"];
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
  const fixed = ["home", "play", "chain", "kind", ...(C.KINDS || []).map(k => "kind." + k.id), "people", "ideas", "context", "quotes", "steps", "exam", "pastq", "decode", "models", "day", "glossary", "soon", "planner", "soon.ten.1", "soon.ten.2", "soon.ten.3", "soon.thirty.2", "soon.thirty.4", "soon.thirty.5", "soon.thirty.6", "soon.night.2", "soon.night.3", "soon.night.5", "soon.morning.3", "write.choose", "write.slips", "write.ends", "write.proof", "write.mark", "games", "games.who", "games.order", "games.ledger", "games.interrogate", "games.tf", "games.prompt", "games.review", "games.gap", "games.pink", "games.seat", "games.direct", "games.grade", "games.quiz", "games.cards", "games.ransom", "games.alibi", "games.stairs", "games.stairs.end", "games.board", "games.blackout", "games.poster", "games.prints", "games.pick", "games.pick.2024-01", "games.link", ...(C.SCALES || []).map(q => "games.scales." + q.id), "games.post", ...(C.POST || []).map(p => "games.post." + p.id), "games.word", "games.word.port-ring-bell", "games.pack", "games.week", "games.heard", ...(C.HEARD || []).map(h => "games.heard." + h.q), "knows", "quotes.echoes", "quotes.newq", "shelf", "trace", "trace.person.sheila", "trace.idea.R", "arcs", "quotes.weigh", "quotes.clinic", "quotes.learn", "quotes.learn.q54", "classroom.lesson", ...(C.LESSONS || []).flatMap((l, i) => [1, 2, 3, 4, 5, 6].filter(n => !i || n % 6 === i).map(n => "classroom.lesson." + l.id + "-" + n)), ...["cards", "gaps", "quiz", "look", "plan", "paper", "board", "post"].map(k => "classroom.print." + k), "write", "write.thesis", "write.plan", "write.worked", "write.upgrade", "write.check", "write.drc", "write.timed", "organiser", "organiser.cards", "organiser.hunt", "ideas..rivals", "book", "classroom", "edna", "act.nope", "person.nobody", "idea.nothing", "steps.9.nope"];
  const routes = fixed.concat((C.ACTS || []).map(a => "act." + a.n), (C.PEOPLE || []).map(p => "person." + p.id), (C.IDEAS || []).map(i => "idea." + i.id),
    ["play..timeline", "ideas..debates", "context..fixes", "exam..frames", "exam..practice", "models.2024-02", "steps.1.pr-01", "decode.pr-01", "pastq..y2025"],
    ["steps.story", "steps.story.10", "steps.people", "steps.ideas", "steps.quotes", "steps.essay", "steps.teachers"].concat((C.SBS_PEOPLE || []).map(p => "steps.people." + p.id), (C.SBS_IDEAS || []).map(i => "steps.ideas." + i.id), (C.SBS_Q || []).map(q => "steps.quotes." + q.qid), (C.PASTQ || []).slice(0, 2).map(p => "steps.essay." + p.id)),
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
        const lens = await page.evaluate(() => ({ n: document.querySelectorAll("#dlg .xp-l").length }));
        if (lens.n !== 5) bad(`${w}px show ${show} look closer ${id}: expected five lenses, found ${lens.n}`);
        await page.keyboard.press("Escape");
      }
    }
    // Recall on: a few views, no errors
    await page.evaluate(() => { const b = document.querySelector('[data-act="setRecall"]'); if (b && !document.documentElement.hasAttribute("data-recall")) b.click(); });
    for (const r of ["play", "act.1", "person." + ((C.PEOPLE || [])[0] || {}).id, "quotes", "soon", "games.who", "exam", "steps.1.2024-01", "steps.3.2024-01", "steps.4.2024-01", "context", "ideas", "models.2024-02", "glossary", "games.ledger", "games.order", "games.gap", "trace.person.sheila", "arcs", "write.check", "organiser", "classroom", "quotes.weigh"]) {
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
