// Kit file from revision-kit: change it there, then run `npm run sync-kit` in each site.
// Phone and motion check. Run: npm run check:a11y (builds the page first).
// Opens the built page at 390px and walks its pages: from the title page it follows every in-page link (data-go, data-view,
// data-view-go), plus the routes listed in site.json under a11y.routes, at most a11y.perFamily pages per route family.
// On each page, with every fold opened, it fails on:
//   1. a button, link, field or other control with no accessible name;
//   2. a control smaller than 24 × 24px (WCAG 2.2 target size, minimum) that is not inline or inside a sentence, not a field with a label,
//      and not matched by a selector in site.json a11y.small (each entry {"sel": ".css-selector", "why": "the reason"});
//   3. a console error.
// Then it opens the same pages with reduced motion on and fails if any animation or transition longer than 50ms is still running.
// SVG shapes are not measured (their hit areas are drawn, not boxed). Needs Playwright + Chromium (CHROMIUM=/path/to/chrome).
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const pw = require("playwright");

const site = JSON.parse(readFileSync("site.json", "utf8"));
const conf = site.a11y || {};
const page = site.page || `dist/${site.name}.html`;
const url = new URL(page, `file://${process.cwd()}/`).href;
const SMALL = (conf.small || []).map(s => (typeof s === "string" ? s : s.sel)).filter(Boolean);
const SEEDS = conf.routes || [];
const PER = conf.perFamily || 3, MAX = conf.maxPages || 120, MIN = 24;

const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const problems = [];
const where = new Map();
const note = (kind, what, route) => { const k = kind + ": " + what; if (!where.has(k)) { where.set(k, []); problems.push(k); } where.get(k).push(route); };

async function walk(reduced, routes) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: reduced ? "reduce" : "no-preference" });
  const p = await ctx.newPage();
  const errors = [];
  p.on("pageerror", e => errors.push(e.message));
  p.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await p.goto(url);
  await p.waitForTimeout(1200);
  const seen = [], fam = {}, queue = routes ? [...routes] : ["", ...(conf.routes || [])];
  while (queue.length && seen.length < MAX) {
    const r = queue.shift();
    if (seen.includes(r)) continue;
    const f = r.split(/[.\-]/)[0];
    if (!routes && !SEEDS.includes(r) && (fam[f] = (fam[f] || 0) + 1) > PER) continue;
    seen.push(r);
    await p.evaluate(h => { if (location.hash.slice(1) === h) return; location.hash = h ? "#" + h : ""; }, r);
    await p.waitForTimeout(350);
    await p.evaluate(() => document.querySelectorAll("details").forEach(d => { if (!d.closest("dialog:not([open])")) d.open = true; }));
    await p.waitForTimeout(reduced ? 150 : 80);
    const res = await p.evaluate(({ SMALL, MIN, reduced }) => {
      const out = { names: [], small: [], go: [], moving: [] };
      const tag = el => el.tagName.toLowerCase() + (typeof el.className === "string" && el.className.trim() ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : "") + (el.dataset.act ? `[data-act=${el.dataset.act}]` : "");
      const sel = "button,a[href],summary,input:not([type=hidden]),select,textarea,[role=button],[role=link],[role=tab],[data-act],[data-go],[tabindex]:not([tabindex='-1'])";
      for (const el of new Set(document.querySelectorAll(sel))) {
        for (const a of ["data-go", "data-view", "data-view-go"]) { const g = el.getAttribute(a); if (g && !/^(https?:|#)/.test(g)) out.go.push(g); }
        if (reduced || el instanceof SVGElement) continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || el.closest("[hidden],[aria-hidden=true],[inert]")) continue;
        const name = (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby") || el.getAttribute("title") || el.textContent || el.value || el.getAttribute("alt") || el.getAttribute("placeholder") || "").trim();
        if (!name && !(el.labels && el.labels.length) && el.tagName !== "TEXTAREA" && !el.querySelector("img[alt]:not([alt=''])")) out.names.push(tag(el));
        if (r.width >= MIN && r.height >= MIN) continue;
        if (SMALL.some(s => el.matches(s))) continue;
        if (el.labels && el.labels.length) continue;                        // a checkbox or radio with its label: the label is the target
        if (cs.display === "inline") continue;                              // its size is set by the line of text it sits in
        const par = el.parentElement, own = (el.textContent || "").trim().length;
        if (par && /^(P|LI|SPAN|EM|I|B|STRONG|TD|DD|DT|BLOCKQUOTE|LABEL|SMALL|Q|CITE)$/.test(par.tagName) && (par.textContent || "").trim().length > own + 2) continue;   // inside a sentence
        out.small.push(`${tag(el)} ${Math.round(r.width)}×${Math.round(r.height)}`);
      }
      if (reduced) for (const a of document.getAnimations()) {
        const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : {}, el = a.effect && a.effect.target;
        if (a.playState === "running" && (+t.duration || 0) > 50) out.moving.push(`${a.animationName || "transition " + (a.transitionProperty || "")} on ${el ? tag(el) : "?"}`);
      }
      return out;
    }, { SMALL, MIN, reduced });
    for (const x of res.names) note("no name", x, r || "home");
    for (const x of res.small) note("under 24px", x, r || "home");
    for (const x of res.moving) note("moving under reduced motion", x, r || "home");
    for (const e of errors.splice(0)) note("console error", e.slice(0, 160), r || "home");
    if (!routes) for (const g of res.go) if (!seen.includes(g) && !queue.includes(g)) queue.push(g);
  }
  await ctx.close();
  return seen;
}

const pages = await walk(false);
await walk(true, pages);
await browser.close();

if (problems.length) {
  console.log(`check:a11y: FAILED on ${problems.length} thing${problems.length === 1 ? "" : "s"} (${pages.length} pages at 390px, then again with reduced motion):`);
  for (const k of problems) { const w = [...new Set(where.get(k))]; console.log(`  ${k}  (${w.slice(0, 3).map(x => "#" + x).join(", ")}${w.length > 3 ? ` and ${w.length - 3} more` : ""})`); }
  console.log("Make the control at least 24 × 24px, give it a name, or stop the motion under reduced motion. A deliberate exception goes in site.json a11y.small with its reason.");
  process.exit(1);
}
console.log(`check:a11y: ${pages.length} pages at 390px and again with reduced motion: every control named, none under 24px, nothing moving.`);
