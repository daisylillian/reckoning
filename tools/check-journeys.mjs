// Journey checks: real clicks through the routes a pupil takes. Run: npm run check:journeys (builds dist/reckoning.html first).
// JOURNEY=name runs journeys whose name contains it; JOURNEY_SHARD=i/n runs every nth journey (CI splits them across three runners).
// Content-agnostic: they read what the page offers (and the content files for secrets), so they keep passing when the sample content is replaced.
// Needs Playwright + Chromium (PLAYWRIGHT_BROWSERS_PATH, or CHROMIUM=/path/to/chrome).
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createRequire } from "node:module";
import { loadContent } from "./content.mjs";
import { build } from "./build.mjs";
const require = createRequire(import.meta.url);
let pw; try { pw = require("playwright"); } catch { pw = require("/opt/npm-tools/node_modules/playwright"); }
const { C } = loadContent();
const html = readFileSync(new URL("../dist/reckoning.html", import.meta.url), "utf8");
const dir = mkdtempSync(join(tmpdir(), "reckoning-jy-"));
const FILE = join(dir, "test.html");
writeFileSync(FILE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + html + "\n</body></html>");
// a second page, built from tools/fixtures/content (all eight people, one secret for every mechanic), for the secrets journey
const FIXTURE = join(dir, "fixture.html");
writeFileSync(FIXTURE, "<!doctype html><html lang=en-GB><head><meta charset=utf-8><meta name=viewport content='width=device-width,initial-scale=1'></head><body>\n" + build({ contentDir: new URL("./fixtures/content", import.meta.url).pathname }).toString("utf8") + "\n</body></html>");
const browser = await pw.chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
let failures = 0; const ok = (c, m) => { if (c) console.log("  ✓ " + m); else { failures++; console.log("  ✗ " + m); } };
const until = async (page, fn, arg) => { try { await page.waitForFunction(fn, arg, { timeout: 3000 }); return true; } catch { return false; } };
const store = (page, k) => page.evaluate(k => localStorage.getItem(k), k);
const noOverflow = page => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const goto = async (page, h) => { await page.evaluate(h => { location.hash = h; }, h); await page.waitForTimeout(200); };

async function fresh(width = 1280, ctx0, file = FILE) {
  const ctx = ctx0 || await browser.newContext({ viewport: { width, height: 900 } });
  const page = await ctx.newPage(); const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !/fonts|net::|Failed to load resource/.test(m.text())) errors.push(m.text()); });
  await page.route("**/fonts.g*.com/**", r => r.abort());
  await page.goto("file://" + file); await page.waitForTimeout(300);
  return { ctx, page, errors };
}
const clean = (errors, label) => ok(!errors.length, (label || "no errors") + (errors.length ? ": " + errors.join(" | ") : ""));
const eggs = (C.EDNA || []);
const typedAll = eggs.filter(e => e.how === "type");
const typed = typedAll[0];
const typedWord = typed && String(typed.arg).split("|")[0].trim();

const JOURNEYS = {
  async "title page to an act and Look closer"() {
    const { ctx, page, errors } = await fresh();
    await page.click('.cat-e[data-go="play"]');
    ok(await until(page, () => location.hash === "#play"), "the play door opens the timeline");
    await page.click('#main .tl-go [data-go^="act."]');
    ok(await until(page, () => /^#act\./.test(location.hash)), "the timeline opens the act page");
    await page.waitForTimeout(250);
    ok(await page.$$eval("#main .quote", q => q.length) > 0, "the act shows its key quotations");
    await page.click('#main .quote [data-act="explode"]');
    ok(await until(page, () => document.querySelector("#dlg").open), "Look closer opens the explosion");
    ok(await page.$$eval("#dlg .xp-l", b => b.filter(x => x.offsetParent).length) === 5, "the five lenses show");
    ok(await page.$$eval("#dlg .hr-pic", b => b.filter(x => x.getClientRects().length).length) === 1, "a small stage shows who is in the room");
    await page.click('#dlg .xp-plain button');
    ok(await page.$eval("#dlg .xp-plain .lmodel", x => !!x.offsetParent && x.textContent.length > 20), "the line can be said in plain words");
    await page.click('#dlg [data-act="exPart"][data-v="method"]');
    ok(await page.$$eval("#dlg .ex-method", b => b.filter(x => x.offsetParent).length) === 1, "the second part names the method at Must know");
    await page.click('#dlg [data-act="exPart"][data-v="write"]');
    ok(await page.$$eval("#dlg .ex-try textarea", b => b.filter(x => x.offsetParent).length) === 1, "the third part has a box to write in");
    ok(await page.$$eval("#dlg .ex-stretch", b => b.every(x => !x.offsetParent)), "the Stretch box is hidden at Must know");
    await page.click('#dlg .ex-set > summary');
    await page.click('#dlg [data-act="setShow"][data-v="3"]');
    ok(await page.$$eval("#dlg .ex-stretch", b => b.length > 0 && b.every(x => x.offsetParent)), "Stretch inside the dialog shows two readings, a word and a question");
    await page.click('#dlg [data-act="exPart"][data-v="method"]');
    ok(await page.$$eval("#dlg .ex-context", b => b.every(x => x.offsetParent)), "Useful parts show at Stretch too");
    ok(await noOverflow(page), "no sideways scroll");
    await page.keyboard.press("Escape");
    ok(await until(page, () => !document.querySelector("#dlg").open), "Escape closes it");
    clean(errors); await ctx.close();
  },
  async "keep a line, find it in the notebook, undo"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    const id = await page.getAttribute('#main [data-act="keep"]', "data-q");
    await page.click(`#main [data-act="keep"][data-q="${id}"]`);
    ok(await page.getAttribute(`#main [data-act="keep"][data-q="${id}"]`, "aria-pressed") === "true", "the pin presses");
    await page.waitForTimeout(450);
    ok((await store(page, "rk-u-saved") || "").includes(`"id":"${id}"`), "the kept line is saved under rk-u-saved");
    await goto(page, "book");
    ok(await page.$$eval("#main .kept-card", k => k.length) === 1, "the notebook shows the kept line");
    await page.click('#main .kept-card [data-act="keep"]');
    ok(await until(page, () => !document.querySelector("#toast").hidden && !!document.querySelector('#toast [data-act="undoKeep"]')), "removing a line offers Undo (a toast, never confirm)");
    await page.click('#toast [data-act="undoKeep"]'); await page.waitForTimeout(450);
    ok((await store(page, "rk-u-saved") || "").includes(`"id":"${id}"`), "Undo puts the line back");
    clean(errors); await ctx.close();
  },
  async "my notebook pins up what is written, and opens it again"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "book"); ok(await page.$$eval("#main .bk-none .nb-art", l => l.length) === 1, "an empty notebook shows the empty board");
    await goto(page, "write.thesis"); const qid = await page.$eval("#main .q-bar select", s => { s.selectedIndex = 3; s.dispatchEvent(new Event("change", { bubbles: true })); return s.value; }); await page.waitForTimeout(150);
    await page.fill('#main textarea[data-store^="notes.thesis_text"]', "Priestley shows a pinned test sentence."); await page.waitForTimeout(500);
    await goto(page, "book");
    ok((await page.textContent("#main .bk-w")).includes("a pinned test sentence"), "the thesis is pinned up");
    await page.evaluate(() => { location.hash = "write.check"; }); await page.waitForTimeout(100); await page.evaluate(() => { const s = document.querySelector("#main select"); if (s) { s.selectedIndex = 0; s.dispatchEvent(new Event("change", { bubbles: true })); } });
    await goto(page, "book"); await page.click('#main .bk-w [data-act="nbGo"]'); await page.waitForTimeout(200);
    ok(await page.evaluate(() => location.hash) === "#write.thesis" && await page.$eval("#main .q-bar select", s => s.value) === qid, "Open goes back to the tool, with the same question");
    clean(errors); await ctx.close();
  },
  async "learn your lines: five goes, a bulb, and the line comes back"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes.learn.q14");
    const press = async t => { await page.click(`#main .ln-go .btn:has-text("${t}")`); await page.waitForTimeout(120); };
    await press("I have said it twice"); await page.click("#main .ln-gap"); ok((await page.textContent("#main .ln-back")).length > 2, "a gap shows its word");
    await page.click("#main .ln-go .btn.pri"); await page.waitForTimeout(120); await press("Check"); await press("I had it");
    await page.fill("#ln-t", "Community and that nonsence"); await page.keyboard.press("Enter"); await page.waitForTimeout(120);
    ok((await page.textContent("#main .ln-miss")) === "all" && (await page.textContent("#main .ln-sp")) === "nonsense", "a missing word and a misspelt one are marked apart");
    await press("Try it again"); await page.fill("#ln-t", "community and all that nonsense"); await press("Check it"); await press("Next");
    ok(/comes back tomorrow/.test(await page.evaluate(() => { document.querySelector("#main .ln-u").click(); return document.querySelector("#main .ln-end").textContent; })), "it comes back tomorrow");
    ok(await page.$$eval("#main .lb.a", l => l.length) === 1, "one bulb is lit");
    await page.waitForTimeout(500); await page.evaluate(() => { const k = "rk-u-notes", n = JSON.parse(localStorage.getItem(k)); n.learn.q14 = n.learn.q14.replace(/\d+$/, d => +d - 1); localStorage.setItem(k, JSON.stringify(n)); });
    await page.reload(); await goto(page, "quotes.learn"); ok(await page.$("#ln-t") !== null, "the next day it asks for the line from memory");
    await page.fill("#ln-t", "community and all that nonsense"); await press("Check it"); await press("Carry on"); await page.waitForTimeout(500); ok(await page.evaluate(() => /^2\|/.test(JSON.parse(localStorage.getItem("rk-u-notes")).learn.q14)), "known twice, so it waits longer");
    clean(errors); await ctx.close();
  },
  async "classroom: a lesson runs step by step, and a sheet has its own answers"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "classroom.lesson"); await page.click("#main .le-c"); await page.waitForTimeout(150);
    for (let i = 0; i < 5; i++) { await page.click("#main .sn-nav .btn.pri"); await page.waitForTimeout(100); }
    ok((await page.textContent("#main .sn-t h2")) === "Before you go", "six steps to the end");
    await page.click("#main .sn-nav .btn.pri"); await page.waitForTimeout(100); ok(/photograph-1$/.test(page.url()), "and on to the next lesson");
    for (const k of ["quiz", "gaps", "cards", "look", "plan", "paper", "board", "post"]) { await goto(page, "classroom.print." + k);
      for (const h of [0, 1, 2]) { await page.evaluate(n => { const b = document.querySelectorAll('#main [data-act="psHelp"]')[n]; if (b) b.click(); }, h); await page.waitForTimeout(40);
        const over = await page.$$eval("#main .ps-page", l => l.filter(p => p.scrollHeight > p.clientHeight + 2 || [...p.querySelectorAll(".ps-in *")].some(e => e.getBoundingClientRect().bottom > (p.querySelector(".ps-foot") ? p.querySelector(".ps-foot").getBoundingClientRect().top : p.getBoundingClientRect().bottom) + 2)).length); if (over) ok(false, k + " fits its page at help " + h); } }
    await goto(page, "classroom.print.quiz"); const bad = await page.evaluate(() => { const [q, a] = [...document.querySelectorAll("#main .ps-page")].map(p => [...p.querySelectorAll(".ps-ol > li")].map(x => x.textContent)); return q.slice(4, 7).filter((t, i) => !/True or false/.test(t) || !/^(True|False)\./.test(a[i + 4])).length + (q.length === 10 && a.length === 10 ? 0 : 10); });
    ok(bad === 0, "ten questions and ten answers of the same kinds");
    const same = async () => page.$$eval("#main .ps-page", l => { const g = [...l[0].querySelectorAll(".ps-gap,.ps-big")].length, A = [...l[1].querySelectorAll("li")].map(x => x.textContent.toLowerCase()), Q = [...l[0].querySelectorAll(".ps-big")].map(p => p.textContent.toLowerCase().replace(/[“”]/g, "").split(/\s+/).filter(w => w.length > 3)); return g && Q.every((ws, i) => ws.every(w => A[i].includes(w))); });
    await goto(page, "classroom.print.gaps"); await page.click('#main [data-act="psHelp"][data-v="0"]'); await page.waitForTimeout(100); ok(await same(), "the answers belong to the lines on the sheet");
    await page.click('#main [data-act="psNew"]'); await page.waitForTimeout(100); ok(await same(), "and still do in another version");
    clean(errors); await ctx.close();
  },
  async "word help: a hard word explains itself, once a page, and can be kept or switched off"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "person.birling"); const w = await page.$eval("#main .wh", x => x.textContent);
    await page.click("#main .wh"); ok((await page.textContent("#whp b")) === w, "the slip names the word");
    await page.click('#whp [data-act="whKeep"]'); await page.waitForTimeout(100); ok(await page.$("#whp") === null, "keeping it closes the slip");
    await page.focus("#main .wh"); await page.keyboard.press("Enter"); ok(await page.$("#whp") !== null, "it opens from the keyboard"); await page.keyboard.press("Escape"); ok(await page.$("#whp") === null && await page.evaluate(() => document.activeElement.className) === "wh", "and Escape goes back to the word");
    await goto(page, "book"); ok((await page.textContent("#main .bk-wall")).toLowerCase().includes(w.toLowerCase()), "the word is in the notebook");
    await page.click("#t-settings"); await page.click('#disp-panel [data-k="words"]'); await goto(page, "person.birling"); ok(await page.$("#main .wh") === null, "Settings turns it off");
    clean(errors); await ctx.close();
  },
  async "notes survive a reload"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    const id = await page.getAttribute('#main .quote [data-act="explode"]', "data-q");
    await page.click(`#main .quote [data-act="explode"][data-q="${id}"]`);
    await page.fill("#dlg textarea", "Priestley wants us to hear the plural pronoun.");
    await page.waitForTimeout(600);
    ok(((await store(page, "rk-u-notes")) || "").includes("plural pronoun") || ((await store(page, "rk-u-ex")) || "").includes("plural pronoun"), "the note is saved with the pupil’s work");
    await page.reload(); await page.waitForTimeout(300);
    await goto(page, "quotes");
    await page.click(`#main .quote [data-act="explode"][data-q="${id}"]`);
    ok((await page.inputValue("#dlg textarea")).includes("plural pronoun"), "the note is still there after a reload");
    clean(errors); await ctx.close();
  },
  async "Show and Recall change the page"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "act." + ((C.ACTS || [])[0] || { n: 1 }).n);
    const vis = d => page.$$eval(`#main [data-d="${d}"]`, l => l.filter(x => x.offsetParent).length);
    ok(await vis(2) === 0 && await vis(3) === 0, "Must know hides the Useful and Stretch parts");
    await page.click('#tools [data-act="setShow"][data-v="2"]');
    ok(await vis(3) === 0, "Useful still hides Stretch");
    await page.click('#tools [data-act="setShow"][data-v="3"]');
    ok(await page.$$eval('#main [data-d="2"],#main [data-d="3"]', l => l.length > 0 && l.every(x => x.offsetParent)), "Stretch shows everything");
    ok(await page.evaluate(() => document.documentElement.dataset.show) === "3", "html[data-show] follows the setting");
    await page.click("#t-recall");
    ok(await until(page, () => document.documentElement.hasAttribute("data-recall") && !!document.querySelector(".recall-ban")), "Recall turns on with its banner");
    const cov = page.locator("#main .cover").first();
    if (await cov.count()) { await cov.evaluate(e => e.click()); ok(await cov.evaluate(e => e.classList.contains("shown")), "a covered answer shows when tapped"); }
    else ok(true, "no covered answers on this page");
    await page.click("#t-recall");
    ok(await until(page, () => !document.documentElement.hasAttribute("data-recall")), "Recall turns off");
    clean(errors); await ctx.close();
  },
  async "the chain, in the order it happened and the order it is revealed"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "chain");
    const nums = () => page.$$eval(".chain-no", l => l.map(x => +x.textContent));
    const n = (await nums()).length;
    ok(n > 0 && await page.$eval(".chain", c => c.classList.contains("happened")), "the chain starts in the order it happened");
    ok(JSON.stringify(await nums()) === JSON.stringify([...Array(n)].map((_, i) => i + 1)), "numbered one to " + n);
    await page.click('[data-act="setChain"][data-v="revealed"]');
    ok(await page.$eval(".chain", c => c.classList.contains("revealed")), "the toggle switches to Priestley’s order");
    const want = (C.CHAIN || []).slice().sort((a, b) => (a.revealOrder ?? a.n) - (b.revealOrder ?? b.n)).map(c => String(c.n));
    const got = await page.$$eval(".chain-item", l => l.map(x => x.dataset.n));
    ok(JSON.stringify(got) === JSON.stringify(want), "the items follow revealOrder");
    await goto(page, "play");
    ok(await page.$$eval(".chain.revealed", c => c.length) > 0, "the choice carries to the play page");
    clean(errors); await ctx.close();
  },
  async "Name the method: a full round, choices and typed"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.terms");
    for (let i = 0; i < 8; i++) {
      const opts = await page.$$eval("#main .rd .opt", o => o.map(x => x.dataset.k)), shown = (await page.textContent("#main .tmq-d")).split(/\s+/);
      ok(opts.length === 4, "word " + (i + 1) + " has four choices");
      // the question is the glossary's meaning with the word itself blanked, so the right choice is the one whose meaning fits word for word
      const right = opts.find(k => { const d = C.TERMS[k].def.split(/\s+/); return shown.every((w, n) => w.includes("____") || w === d[n]); });
      ok(!!right, "the meaning belongs to one of the choices");
      await page.click(`#main .rd .opt[data-k="${right}"]`); await page.waitForTimeout(60);
      ok(await page.$(`#main .rd .opt.right[data-k="${right}"]`) !== null, "and it is marked right");
      await page.click("#main .rd [data-act='rdNext']"); await page.waitForTimeout(60);
    }
    ok(/8 of 8/.test(await page.textContent("#main .big")), "eight of eight");
    ok((await store(page, "rk-u-eggs") || "").includes(eggs.find(e => e.how === "perfect-terms").id), "a perfect round answers one of Edna’s bells");
    clean(errors); await ctx.close();
  },
  async "the keyboard keeps its place when a page is redrawn"() {
    const { ctx, page, errors } = await fresh();
    for (const [route, sel] of [["classroom", '[data-act="clsPick"][data-k="hinge"]'], ["classroom", '[data-act="clsNew"]'], ["glossary", '.gl-item[data-k="tone"]'], ["edna", '[data-act="blKind"][data-v="word"]'], ["write.slips", "button[data-act]"]]) {
      await goto(page, route); await page.locator("#main " + sel).first().focus(); await page.keyboard.press("Enter"); await page.waitForTimeout(200);
      ok(await page.evaluate(() => document.activeElement !== document.body && document.querySelector("#main").contains(document.activeElement)), route + ": still on the page after pressing " + sel);
    }
    clean(errors); await ctx.close();
  },
  async "Edna’s list: typed words, the doorbell and Search"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "edna");
    ok(await page.$$eval(".secret", s => s.length) === eggs.length, "there is a bell for every secret");
    await page.click("#main .secret >> nth=2");
    ok((await page.textContent("#bl-card .riddle")).trim() === eggs[2].riddle, "a bell shows its riddle");
    if (typedWord) {
      await page.locator("body").click({ position: { x: 5, y: 400 } });
      await page.keyboard.type(typedWord, { delay: 20 });
      ok(await until(page, id => (localStorage.getItem("rk-u-eggs") || "").includes(id), typed.id), "typing the word finds the secret (stored in rk-u-eggs)");
      ok(await page.$$eval(".secret.found", s => s.length) >= 1, "its bell is bright on Edna’s list");
      await page.keyboard.press("Escape");
    }
    const typed2 = typedAll[1];
    if (typed2) {
      await page.keyboard.press("/");
      await page.fill("#s-in", String(typed2.arg).split("|")[0].trim());
      await page.keyboard.press("Enter");
      ok(await until(page, id => (localStorage.getItem("rk-u-eggs") || "").includes(id), typed2.id), "a word typed into Search and Enter finds a secret");
      await page.keyboard.press("Escape");
    }
    const bell = eggs.find(e => e.how === "bell3");
    await page.click("#bell");
    ok(await until(page, () => document.documentElement.getAttribute("data-theme") === "hard"), "the first ring switches the lighting to brighter and harder");
    if (bell) {
      await page.click("#bell"); await page.click("#bell");
      ok(await until(page, id => (localStorage.getItem("rk-u-eggs") || "").includes(id), bell.id), "three taps on the doorbell find its secret");
    }
    ok(!(await page.evaluate(() => Object.keys(localStorage).some(k => /^(cp|lf)/.test(k)))), "no cp- or lf- keys anywhere");
    clean(errors); await ctx.close();
  },
  async "every secret mechanic: ring, photograph, tap, props, lamp, morning, hold, Konami, corner, telephone"() {
    const { ctx, page, errors } = await fresh(1280, null, FIXTURE);
    const has = id => page.evaluate(id => (localStorage.getItem("rk-u-eggs") || "").includes('"' + id + '"'), id);
    const close = async () => { await page.keyboard.press("Escape"); await page.waitForTimeout(120); };
    await page.locator("body").click({ position: { x: 5, y: 400 } });
    await page.keyboard.type("unsinkable", { delay: 15 }); await page.waitForTimeout(150);
    ok(await has("t1"), "a typed word is found"); await close();
    await page.keyboard.type("one body", { delay: 15 }); await page.waitForTimeout(150);
    ok(await has("t2"), "a typed phrase with a space is found"); await close();
    await page.click("#bell"); await page.click("#bell"); await page.click("#bell"); await page.waitForTimeout(150);
    ok(await has("bell"), "bell3: three doorbell taps"); await close();
    await goto(page, "person.sheila"); await page.click(".ring-tok");
    ok(await page.$eval(".ring-tok", b => b.getAttribute("aria-pressed")) === "true", "Sheila’s ring can be taken");
    await goto(page, "person.gerald"); await page.click('[data-act="giveRing"]'); await page.waitForTimeout(150);
    ok(await has("ring"), "ring-return: the ring handed back to Gerald is found"); await close();
    await goto(page, "people"); await page.click('[data-act="takePhoto"]');
    for (let i = 0; i < 5; i++) { await page.click(".photo-show:not(.done)"); await page.waitForTimeout(80); if (i < 4) await close(); }
    await page.waitForTimeout(150);
    ok(await has("photo"), "photo-each: the photograph shown to all five is found"); await close();
    await goto(page, "person.birling"); await page.click(".prop"); await page.waitForTimeout(150);
    ok(await has("tap"), "a tap target (Birling’s prop) is found"); await close();
    for (const id of ["inspector", "sybil", "sheila", "gerald", "eric"]) {
      ok(!(await has("props")), "props-all: not found before the sixth prop (" + id + ")");
      await goto(page, "person." + id); await page.click(".prop"); await page.waitForTimeout(120); await close();
    }
    ok(await has("props"), "props-all: the sixth different prop finds it");
    await goto(page, "home"); await page.evaluate(() => document.querySelector(".lamp").click()); await page.waitForTimeout(150);
    ok(await has("lamp"), "dim: tapping the lamp finds it"); await close();
    await page.click('#tools [data-act="toggleDisp"]');
    await page.click('#disp-panel [data-act="tglS"][data-k="morning"]'); await page.waitForTimeout(100);
    ok(!(await has("morning")) && await page.evaluate(() => document.documentElement.hasAttribute("data-morning")), "morning: switching it on sets html[data-morning] and finds nothing yet");
    await page.click('#disp-panel [data-act="tglS"][data-k="morning"]'); await page.waitForTimeout(150);
    ok(await has("morning"), "morning: switching it off again finds it"); await close();
    if (await page.isVisible("#disp-panel")) await page.click('#disp-panel [data-act="toggleDisp"]');
    await goto(page, "person.eva");
    const box = await page.locator(".mount.big[data-hold]").boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down(); await page.waitForTimeout(500); await page.mouse.up(); await page.waitForTimeout(100);
    ok(!(await has("hold")), "hold-eva: a short press finds nothing");
    await page.mouse.down(); await page.waitForTimeout(1900); await page.mouse.up(); await page.waitForTimeout(150);
    ok(await has("hold"), "hold-eva: pressing and holding the empty frame finds it"); await close();
    await goto(page, "context"); await page.waitForTimeout(150);
    ok(await has("visit"), "visiting a page finds its secret");
    await goto(page, "quotes"); if (await page.$('[data-act="qfAll"]')) await page.click('[data-act="qfAll"]'); await page.click('#main [data-act="explode"][data-q="q01"]'); await page.waitForTimeout(150); await close();
    ok(await has("look"), "looking closer at a line finds its secret");
    for (const k of ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"]) await page.keyboard.press(k);
    await page.waitForTimeout(150);
    ok(await has("konami"), "konami: the code on the keyboard finds it");
    for (let i = 0; i < 40 && !(await page.evaluate(() => !document.getElementById("edna-peek").hidden)); i++) await goto(page, ["play", "people", "ideas", "exam", "book", "help"][i % 6]);
    await page.evaluate(() => document.getElementById("edna-peek").click()); await page.waitForTimeout(150);
    ok(await has("corner"), "edna-corner: Edna in the corner is found when tapped"); await close();
    ok(await until(page, () => !document.querySelector("#phone-ring").hidden), "phone-last: the telephone rings once everything else is found");
    await page.click("#phone-ring"); await page.waitForTimeout(150);
    ok(await has("phone"), "answering finds the last secret"); await close();
    await goto(page, "edna");
    ok(await page.$$eval(".secret.found", s => s.length) === 15 && /15 of 15/.test(await page.textContent(".meter")), "Edna’s list shows fifteen of fifteen");
    clean(errors); await ctx.close();
  },
  async "Edna’s list on the real content: every typed word is found, hints are shown"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "edna");
    await page.locator("body").click({ position: { x: 5, y: 400 } });
    for (const e of typedAll) {
      await page.keyboard.type(String(e.arg).split("|")[0], { delay: 10 }); await page.waitForTimeout(80);
      ok(await page.evaluate(id => (localStorage.getItem("rk-u-eggs") || "").includes('"' + id + '"'), e.id), "typing “" + e.arg + "” finds " + e.id);
      await page.keyboard.press("Escape"); await page.waitForTimeout(60);
    }
    await goto(page, "edna");
    // the evening secret finds itself after six o'clock on the machine's clock, so it does not count as still to find then
    const evening = await page.evaluate(ids => ids.filter(id => (localStorage.getItem("rk-u-eggs") || "").includes('"' + id + '"')).length, eggs.filter(e => e.how === "evening").map(e => e.id));
    const left = eggs.length - typedAll.length - evening;
    ok(await page.$$eval(".secret:not(.found)", s => s.length) === left, left + " secrets are still to find (the other mechanics)");
    const hint = eggs.find(e => e.how !== "type" && e.hint);
    await page.locator("#main .secret:not(.found)").first().click();
    await page.locator("#main details.hint summary").first().click();
    ok((await page.locator("#main details.hint[open] p").first().textContent()).trim().length > 5, "a hint opens and has text");
    ok(!/\[object|undefined/.test(await page.textContent("#main")), "no stray text on Edna’s list");
    clean(errors); await ctx.close();
  },
  async "the chain game: place every event, check, see both orders"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.order");
    const ord = C.ORDER, byId = Object.fromEntries(ord.items.map(i => [i.id, i]));
    for (const id of ord.happened) await page.locator("#main .ord-pool .ord-item", { hasText: byId[id].label }).first().click();
    await page.click('[data-act="ordCheck"]');
    ok(await page.$$eval("#main .ord-slot.pinned", r => r.length) === ord.items.length && /Every one in place first time/.test(await page.textContent("#main")), "placing the events in the happened order pins every one");
    ok(await page.$$eval("#main .ox-row li", r => r.length) === 2 * ord.items.length, "both orders are shown at once");
    ok((await page.textContent("#main")).includes(ord.why.slice(0, 40)), "the reason for Priestley’s order is shown");
    await page.click('[data-act="ordMode"][data-v="revealed"]');
    for (const id of ord.revealed) await page.locator("#main .ord-pool .ord-item", { hasText: byId[id].label }).first().click();
    await page.click('[data-act="ordCheck"]');
    ok(await page.$$eval("#main .ord-slot.pinned", r => r.length) === ord.items.length, "the revealed order is also scored");
    clean(errors); await ctx.close();
  },
  async "step by step: the story, the people and the ideas"() {
    const { ctx, page, errors } = await fresh();
    const S = C.SBS_SPINE || [];
    await goto(page, "steps");
    ok(await page.$$eval("#main .sbpath li", l => l.length) === 5, "Step by step starts with five steps");
    await page.click('#main .sbpath [data-go="steps.story"]');
    ok(await until(page, () => /^#steps\.story/.test(location.hash)), "the first step opens the story");
    ok(await until(page, n => document.querySelectorAll("#main .sbspine li").length === n, S.length), "every moment has a dot");
    ok(await until(page, () => document.querySelectorAll("#main .sbfour dt").length === 4), "one moment shows four things: what happens, the people, ideas, a phrase");
    await page.click("#main .sbmnav .pri");
    ok(await until(page, () => location.hash === "#steps.story.2"), "Next moves to the second moment");
    await page.locator('#main .sbmc .opt').first().click();
    ok(await page.$$eval("#main .sbmc .gfb", g => g.length) === 1, "a quick check gives feedback");
    await page.click('#main [data-act="sbChk"][data-k="story:0"]');
    ok(/"story"/.test(await store(page, "rk-u-notes") || ""), "a tick is saved under rk-u-notes (notes.sbs.ck)");
    await goto(page, "steps.people");
    ok(await page.$$eval("#main .sbpeople li", l => l.length) === (C.SBS_PEOPLE || []).length, "every person has a card");
    await page.locator("#main .sbpc").first().click();
    ok(await until(page, () => /^#steps\.people\./.test(location.hash)), "a person opens");
    ok(await until(page, () => document.querySelectorAll("#main .sbfour dt").length === 4), "who, wants, how they end, do they change");
    await goto(page, "steps.ideas");
    ok(await page.$$eval("#main .sbtabs .sbtab", l => l.length) === 5, "five ideas");
    await page.click('#main .sbtabs [data-go="steps.ideas.H"]');
    ok(await until(page, () => location.hash === "#steps.ideas.H"), "an idea opens");
    ok(await page.$$eval("#main .sbone", l => l.length) === 1, "one sentence for the idea");
    ok(await noOverflow(page), "no sideways scroll");
    clean(errors); await ctx.close();
  },
  async "step by step: a quotation, five lenses, a gap and ticks"() {
    const { ctx, page, errors } = await fresh(390);
    const Q = C.SBS_Q || [], first = Q.find(q => q.tier === "m");
    await goto(page, "steps.quotes");
    ok(await page.$$eval("#main .sbquotes .sbqc", l => l.filter(x => x.offsetParent).length) === Q.filter(q => q.tier === "m").length, "Must know shows only the must-know quotations");
    await page.click('#tools [data-act="setShow"][data-v="3"]');
    ok(await page.$$eval("#main .sbquotes .sbqc", l => l.filter(x => x.offsetParent).length) === Q.length, "Stretch shows all of them");
    await goto(page, "steps.quotes." + first.qid);
    ok(await page.$$eval("#main .sbexc", l => l.length) === 5, "five lens buttons round the quotation");
    ok(await page.$$eval("#main .sblens", l => l.length) === 1, "one lens on screen at a time");
    await page.fill("#main .sblens textarea", "He means look after yourself.");
    await page.waitForTimeout(500);
    ok(/look after yourself/.test(await store(page, "rk-u-notes") || ""), "a lens note is saved under rk-u-notes");
    await page.click('#main .sblens [data-act="showModel"]');
    ok(await page.$$eval("#main .sblens .lmodel", m => m.every(x => !x.hidden)), "Show me reveals the model");
    await page.click('#main .sblnav .pri');
    ok(await page.$$eval("#main .sblens[data-lens=i]", l => l.length) === 1, "Next lens moves to imagery");
    await page.click('#main [data-act="sbHelp"][data-v="4"]');
    ok(await page.$$eval("#main .sbsolo textarea", l => l.length) === 1, "On your own gives one box");
    await page.click('#main [data-act="sbHelp"][data-v="1"]');
    const gap = page.locator("#main .sbgap").first();
    await gap.click();
    ok(await gap.getAttribute("aria-pressed") === "true" && (await gap.textContent()).length > 1, "a gap shows its word when tapped");
    await page.click('#main [data-act="sbQk"][data-j="0"]');
    ok(/"qk"/.test(await store(page, "rk-u-notes") || ""), "a quotation tick is saved");
    ok(await noOverflow(page), "a quotation fits a phone");
    clean(errors); await ctx.close();
  },
  async "step by step: the essay route, with a practice question"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "steps.essay");
    await page.selectOption("#sb-qsel", { index: 1 });
    ok(await until(page, () => /^#steps\.essay\./.test(location.hash)), "choosing a question opens the essay route");
    ok(await page.$$eval("#main .sbstages li", l => l.length) === 4, "four stages: read, pick, write, check");
    await page.locator("#main .sbw").first().click();
    await page.fill("#main .sbstagebody textarea", "Priestley presents responsibility as shared.");
    await page.waitForTimeout(500);
    ok(/presents responsibility as shared/.test(await store(page, "rk-u-notes") || ""), "the one-sentence answer is saved under rk-u-notes");
    await page.click('#main [data-act="sbIdea"][data-v="R"]');
    await page.click('#main .sbmnav .pri');
    ok(await page.$$eval("#main .sbpick", l => l.length) >= 6, "Pick three lists the quotations");
    const picks = page.locator("#main .sbpick");
    for (let i = 0; i < 4; i++) await picks.nth(i).click();
    ok(await page.$$eval("#main .sbqc.picked", l => l.length) === 3, "no more than three can be picked");
    await page.click('#main .sbmnav .pri');
    ok(await page.$$eval("#main .sbjob", l => l.length) === 4, "a paragraph has four jobs");
    await page.click('#main [data-act="sbIns"]');
    ok(/“/.test(await page.inputValue("#main .sbjob[data-j=e] textarea")), "Put the quotation in adds it to the Evidence box");
    await page.fill("#main .sbjob[data-j=p] textarea", "Priestley presents Birling as selfish.");
    await page.waitForTimeout(500);
    ok(/Birling as selfish/.test(await store(page, "rk-u-notes") || ""), "a paragraph box is saved");
    await page.click('#main .sbmnav .pri');
    ok(await page.$$eval("#main .sbchecks li", l => l.length) >= 5, "the checklist shows");
    await page.reload(); await page.waitForTimeout(300);
    ok(await page.$$eval("#main .sbchecks li", l => l.length) >= 5 || /^#steps\.essay/.test(await page.evaluate(() => location.hash)), "the essay is where you left it after a reload");
    await goto(page, "steps.1.pr-01");
    ok(/Practice, not an AQA past question/.test(await page.textContent("#main")), "an old link opens the essay route on a practice question, labelled");
    await goto(page, "steps.teachers");
    ok(/switched off/.test(await page.textContent("#main")), "teacher notes are off until the Teachers switch is on");
    await page.click('#main [data-act="sbTeach"]');
    ok(await page.$$eval("#main .sbtable", l => l.length) >= 2, "with Teachers on the notes and the diagnosis table show");
    ok(!/\b(SEND|EAL)\b/.test(await page.textContent("#main")) && !/lower attain|struggling/i.test(await page.textContent("#main")), "no SEND, EAL or ‘lower attainers’ wording");
    clean(errors); await ctx.close();
  },
  async "everything the content has is shown, and folds"() {
    const { ctx, page, errors } = await fresh();
    const count = (sel) => page.$$eval(sel, l => l.length);
    await goto(page, "ideas"); await page.waitForTimeout(100);
    await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main details.debate-fold") === C.DEBATES.length, "Ideas folds one debate for each in DEBATES");
    await page.locator("#main details.debate-fold summary").first().click();
    ok(await page.locator("#main details.debate-fold[open] dd").count() === 3, "a debate opens to what is known, unknown and a line to defend");
    await goto(page, "context"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .cx-card") === 1 && await count("#main .cx-li") === C.CONTEXT.filter(c => c.core).length, "Context lists the core cards at Must know, beside one open card");
    await page.locator('#main .bw-p').last().click();
    ok(/Voting/.test(await page.textContent("#main .cx-title")), "a year on the line opens its card");
    await page.locator('#main .cx-li').nth(1).click();
    ok((await page.locator("#main .cx-title").textContent()).trim() === C.CONTEXT[1].title, "a card in the list opens");
    await page.locator('#main [data-act="cxMark"][data-v="3"]').click();
    ok(await page.evaluate(() => /1 got it/.test(document.querySelector("#main .cx-prog").textContent)), "Could you use it marks the card");
    await page.locator('#main [data-act="cxTab"][data-k="fixes"]').click();
    ok(await count("#main .fix") === C.FIXES.length, "Context lists every common mix-up");
    await page.locator('#main [data-act="cxTab"][data-k="dyk"]').click();
    ok(await count("#main .dyk-item") === C.DYK.length, "Context lists every Did you know");
    await page.locator('#main [data-act="cxTab"][data-k="cards"]').click();
    await goto(page, "play"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .tl-item") === C.TIMELINE.length, "the play page shows the whole timeline");
    await goto(page, "models.2024-02"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .essay-para") === C.ESSAY.paras.length, "the model essay shows every paragraph");
    ok(/one possible grade 9 model essay/i.test(await page.textContent("#main")), "the essay is labelled one possible grade 9 model");
    await goto(page, "exam"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .lvst li") === C.LEVELS.length, "the exam room shows every level");
    ok(await page.$eval("#pn-examiner", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.EXAMINER.length, "the exam room folds each examiner year");
    ok(await page.$eval("#pn-frames", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.FRAMES.length, "the exam room folds each sentence frame");
    ok(await count("#main .lens-item") === C.EXPLODE.length, "the five lenses show");
    await goto(page, "person.inspector");
    ok(await count("#main .path .pw") === C.PEOPLE[0].path.length && (await page.textContent("#main")).includes(C.PEOPLE[0].tag), "a person shows their line and their path");
    await goto(page, "glossary.foil");
    ok(/foil/i.test(await page.textContent("#gl-w")), "a link to one word opens its card");
    await page.click('#main .gl-item[data-k="tone"]');
    ok(/tone/i.test(await page.textContent("#gl-w")) && await page.$eval('#main .gl-item[data-k="tone"]', b => b.getAttribute("aria-pressed")) === "true", "choosing a word opens it on the card");
    await goto(page, "glossary");
    ok(await count("#main .gl-item") === Object.keys(C.TERMS).length, "the glossary lists every term");
    await page.fill("#gl-q", "irony");
    ok(await page.$$eval("#main .gl-item:not([hidden])", l => l.length) > 0 && await page.$$eval("#main .gl-item:not([hidden])", l => l.length) < Object.keys(C.TERMS).length, "the glossary filter narrows the list");
    await goto(page, "soon");
    ok(await count("#main .sn-card") === C.SOON.plans.length, "Test soon offers each route");
    await page.click('#main .sn-card[data-go="soon.thirty.1"]'); await page.waitForTimeout(150);
    ok(await count("#main .sn-six li") === C.SOON.sixSentences.length && await count("#main .sn-ring .rg") === C.SOON.plans[1].run.length, "a route opens on the six sentences, with a piece of the ring for each step");
    await page.click('#main [data-act="soonShut"]'); await page.waitForTimeout(80);
    ok(await count("#main .sn-six .cover.force:not(.shown)") === C.SOON.sixSentences.length, "the six sentences can be covered");
    for (let i = 1; i < 5; i++) { await page.click("#main .sn-nav .btn.pri"); await page.waitForTimeout(120); }
    await page.fill("#main .sn-plan textarea", "Priestley shows a test plan"); await page.waitForTimeout(500);
    ok((await store(page, "rk-u-notes") || "").includes("Priestley shows a test plan"), "a plan typed on the way is saved");
    await page.click("#main .sn-nav .btn.pri"); await page.waitForTimeout(150);
    ok((await page.textContent("#main .sn-draft")).includes("Priestley shows a test plan"), "the plan is beside the paragraph on the next step");
    await page.goBack(); await page.waitForTimeout(150); ok(await page.evaluate(() => location.hash) === "#soon.thirty.5", "Back goes back one step");
    await goto(page, "soon.thirty.6"); await page.click('#main [data-act="soonDone"]'); await page.waitForTimeout(200);
    ok(await count("#main .sn-today") === 1, "finishing a route is noted for the day");
    await goto(page, "planner"); await page.click('#main [data-act="rpIn"][data-n="14"]'); await page.waitForTimeout(150);
    ok(await count("#main .pl-d") === 15 && await count("#main .pl-d.test") === 1, "the planner is a calendar from today to the test");
    const jobs0 = await count("#main .pl-day input"); await page.locator("#main .pl-day input").first().check(); await page.waitForTimeout(200);
    ok(await count("#main .pl-day input") === jobs0 && await count("#main .pl-js .done") === 1, "ticking a job does not bring in another today");
    await page.click("#main .pl-d.test"); await page.waitForTimeout(100); ok(await count('#main .pl-day [data-go="soon.morning.1"]') === 1, "the day of the test offers the morning route");
    await goto(page, "soon");
    await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    await page.locator('#main .soon-ck input').first().check(); await page.waitForTimeout(450);
    ok(/"ck"/.test(await store(page, "rk-u-notes") || ""), "a checklist tick is saved under rk-u-notes");
    await goto(page, "help"); ok(await page.evaluate(() => document.querySelector("#hdlg").open && location.hash === "#soon"), "an old #help link opens How to use over the same page");
    ok(await count("#hp-list .hp-items > li") >= C.HELP.length, "How to use lists a numbered line for each help item");
    ok(await count("#hp-list details.hp-g") >= 3 && await count("#hp-list details.hp-g[open]") === 1, "the groups fold, with only the first open");
    ok((await page.textContent("#hdlg")).includes(C.ABOUT.title), "the About text closes the guide");
    await page.fill("#hp-q", "Recall"); ok(await page.$$eval("#hp-list .hp-g", s => s.some(x => x.hidden) && s.some(x => !x.hidden && x.open)), "filtering hides the groups with nothing left and opens the rest");
    await page.click('#hdlg [data-act="closeHelp"]'); ok(!(await page.evaluate(() => document.querySelector("#hdlg").open)), "Close shuts the guide");
    await page.evaluate(() => document.activeElement && document.activeElement.blur());
    await page.keyboard.press("?"); ok(await page.evaluate(() => document.querySelector("#hdlg").open && location.hash === "#soon"), "? opens it over the page too");
    await page.keyboard.press("Escape");
    clean(errors); await ctx.close();
  },
  async "Classroom board controls"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await goto(page, "classroom");
      ok((await page.$$eval("#main .cls-tools button", b => b.map(x => x.textContent.trim()))).join(",") === "Board mode,Full screen,Copy text,Print", `${w}px: the four board controls, in order`);
      await page.click('#main [data-act="clsBoardMode"]');
      ok(await page.evaluate(() => document.documentElement.dataset.boardmode !== undefined && getComputedStyle(document.querySelector(".mast")).display === "none"), `${w}px: Board mode hides the bar`);
      await page.keyboard.press("Escape");
      ok(await page.evaluate(() => document.documentElement.dataset.boardmode === undefined), `${w}px: Escape leaves board mode`);
      await page.click('#main [data-act="clsBoardMode"]'); await page.click(".board-exit");
      ok(await page.evaluate(() => document.documentElement.dataset.boardmode === undefined), `${w}px: the button leaves it too`);
      clean(errors); await ctx.close();
    }
  },
  async "Board mode: every board fills the screen without a scroll, and the arrows work it"() {
    const { ctx, page, errors } = await fresh(1366); await page.setViewportSize({ width: 1366, height: 768 }); await goto(page, "classroom");
    const keys = await page.$$eval('#main [data-act="clsPick"]', l => l.map(x => x.dataset.k)); await page.click('#main [data-act="clsBoardMode"]');
    const at = () => page.evaluate(() => { const b = document.querySelector("#board"); return { k: b.dataset.board, w: b.getBoundingClientRect().width, z: +b.style.zoom, over: b.scrollHeight - b.clientHeight > 2 || b.scrollWidth - b.clientWidth > 2 }; });
    const seen = [], bad = []; for (let i = 0; i < keys.length; i++) { await page.waitForTimeout(120); const a = await at(); seen.push(a.k); if (a.over || a.w < 1300 || a.z < 1) bad.push(a.k); await page.click('.bd-bar [data-v="1"]'); }
    ok(new Set(seen).size === keys.length, "Next board goes through them all"); ok(!bad.length, `each one fills the screen and fits${bad.length ? ": not " + bad : ""}`);
    await page.keyboard.press("Escape"); await page.click('#main [data-act="clsPick"][data-k="hinge"]'); await page.click('#main [data-act="clsBoardMode"]');
    await page.keyboard.press("PageDown"); ok(await page.locator("#board .cover.shown").count() === 1, "forward shows the answer"); await page.keyboard.press("ArrowLeft"); ok(await page.locator("#board .cover.shown").count() === 0, "back covers it again");
    const q = await page.textContent("#board .board-big"); for (let i = 0; i < 2; i++) await page.keyboard.press("ArrowRight"); ok(await page.locator("#board .cover:not(.shown)").count() === 0 && /If many chose/.test(await page.textContent("#board")), "then what each wrong answer tells you"); await page.keyboard.press("ArrowRight"); ok(await page.textContent("#board .board-big") !== q, "forward again asks another question");
    await page.keyboard.press("Escape"); await page.click('#main [data-act="clsHinge"]'); ok(/Look again at/.test(await page.textContent("#main")) && await page.locator("#main .hinge-opt").count() === 0, "a hinge question has a second one for after it is taught again"); await page.click('#main [data-act="clsPick"][data-k="debate"]'); await page.click('.db-p[data-i="0"]'); await page.click('.db-p[data-i="0"]'); await page.click('[data-act="dbNow"][data-v="1"]'); await page.click('.db-p[data-i="4"]');
    ok(/was 2/.test(await page.textContent(".db-line")), "the second vote is set beside the first");
    await page.click('#main [data-act="clsPick"][data-k="bingo"]'); await page.click('[data-act="bgCall"]'); await page.click('[data-act="bgShow"]'); ok(await page.locator(".bg-w .now").count() > 0, "a called line always uses a word on the wall");
    clean(errors); await ctx.close();
  },
  async "games: Who said it? and the ledger"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.who");
    await page.click("#main .opt");
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "answering shows feedback with the act and a Look closer button");
    await page.click('[data-act="rdNext"]');
    ok(/Line 2 of 8/.test(await page.textContent("#main")), "Next moves to the second line");
    await goto(page, "games.ledger");
    const sl = page.locator('#main input[type="range"]').first();
    await sl.fill("85"); await page.waitForTimeout(450);
    ok(/ledger/.test(await store(page, "rk-u-notes") || ""), "the ledger value is saved under rk-u-notes");
    await page.click('[data-act="ledShow"]');
    ok(await page.$$eval("#main .gfb .reading", r => r.length) >= 2 || (await page.textContent("#main .gfb")).length > 20, "the two readings appear");
    await page.reload(); await page.waitForTimeout(300); await goto(page, "games.ledger");
    ok(await page.locator('#main input[type="range"]').first().inputValue() === "85", "the slider is where you left it after a reload");
    clean(errors); await ctx.close();
  },
  async "games: a round, the ones you missed, and Harder"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.tf");
    for (let i = 0; i < 10; i++) { await page.locator('#main [data-act="rdAns"]').first().click(); await page.click('[data-act="rdNext"]'); }
    ok(/\d+ of 10/.test(await page.textContent("#main .big")), "ten statements end in a score");
    const missed = await page.locator("#main .rd-miss li").count();
    ok(missed > 0 && missed === await page.locator("#main .rd-thread i.no").count(), `the ${missed} missed are listed, one open ring each`);
    await page.click('[data-act="rdMissed"]');
    ok(new RegExp(`1 of ${missed}`).test(await page.textContent("#main .count")), "Try those again asks only the missed ones");
    await goto(page, "games.gap");
    await page.click('[data-act="rdHard"]');
    ok(await page.locator("#rd-type").count() === 1 && await page.locator('#main [data-act="rdAns"]').count() === 0, "Harder takes the choices away and asks you to type");
    await page.fill("#rd-type", "zebra"); await page.keyboard.press("Enter");
    ok(/Not quite/.test(await page.textContent("#main .gfb")), "a typed answer is marked");
    await page.keyboard.press("Enter");
    ok(/Line 2/.test(await page.textContent("#main .count")), "Enter goes on to the next line");
    await page.reload(); await page.waitForTimeout(300); await goto(page, "games.gap");
    ok(await page.locator("#rd-type").count() === 1, "Harder is still on after a reload");
    await goto(page, "games.who");
    await page.keyboard.press("2");
    ok(await page.locator("#main .gfb").count() === 1, "a number key answers");
    clean(errors); await ctx.close();
  },
  async "games: the chain pins what is right and gives the rest back"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.order");
    const put = async id => page.click(`[data-act="ordAdd"][data-n="${id}"]`);
    for (const id of ["birling", "sheila", "gerald", "sybil", "eric"]) await put(id);
    await page.click('[data-act="ordCheck"]');
    ok(await page.locator(".ord-slot.pinned").count() === 3 && await page.locator('[data-act="ordAdd"]').count() === 2, "three are pinned and two come back");
    await put("eric"); await put("sybil"); await page.click('[data-act="ordCheck"]');
    ok(/3 of 5/.test(await page.textContent(".ord .big")) && await page.locator(".ox svg path.moved").count() === 2, "the first try is the score, and two threads cross");
    await page.click('[data-act="ordMode"][data-v="long"]');
    ok(await page.locator('[data-act="ordAdd"]').count() === 8, "Harder has eight events");
    clean(errors); await ctx.close();
  },
  async "steps and the exam room on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    await page.click("#menu-btn");
    ok(await page.isVisible("#menu"), "the Menu opens");
    ok(await page.isVisible('#menu [data-go="play"]') && !(await page.isVisible('#menu [data-go="exam"]')), "the Menu opens on its first group, the rest folded");
    await page.locator("#menu .mg", { has: page.locator('[data-go="exam"]') }).locator(".mg-h").click();
    await page.click('#menu [data-go="exam"]');
    ok(await until(page, () => location.hash === "#exam"), "Menu opens the exam room");
    ok(await noOverflow(page), "the exam room fits a phone");
    await goto(page, "pastq");
    await page.locator('#main [data-go^="steps."]:visible').first().click();
    ok(await until(page, () => /^#steps\./.test(location.hash)), "Plan it opens the essay route on that question");
    await page.fill("#main .sbstagebody textarea", "The focus is responsibility.");
    await page.waitForTimeout(600);
    ok(/focus is responsibility/.test(await store(page, "rk-u-notes") || ""), "the answer is saved under rk-u-notes");
    ok(await noOverflow(page), "the essay route fits a phone");
    await goto(page, "models");
    await page.click('[data-act="setMg"][data-v="guess"]');
    await page.click('#main [data-act="guessGrade"]');
    ok(await page.$$eval("#main .guess-out p", p => p.length) > 0, "Guess the grade reveals the grade");
    ok(await noOverflow(page), "models fit a phone");
    clean(errors); await ctx.close();
  },
  async "games: pick the evidence and link it"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "pastq");
    ok(await page.locator('[data-go^="games.pick."]').count() === (C.PICKS || []).length, "every past question with picks has a Pick evidence button");
    const pq = ((C.PICKS || [])[0] || {}).pq;
    await goto(page, "games.pick." + pq);
    ok(await page.locator(".pk-line").count() === 8, "eight lines to choose from");
    for (let i = 0; i < 3; i++) await page.locator(".pk-line").nth(i).click();
    await page.click('[data-act="pkCheck"]');
    ok(await until(page, () => !!document.querySelector(".pk-sum")), "Compare with ours shows the guide's three");
    ok(await page.locator(".pk-tag.pk-trap").count() === 1, "the tempting line is explained");
    ok(await until(page, pq => { try { return JSON.parse(localStorage.getItem("rk-u-notes") || "{}").pick[pq].done === true; } catch { return false; } }, pq), "the picks are saved under notes");
    await goto(page, "games.link");
    await page.locator(".lk-opt").first().click();
    ok(await until(page, () => !!document.querySelector(".rd-link .gfb")), "Link it explains the link after an answer");
    ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "games: the scales tip, hold their weight and give a judgement"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.scales.sheila");
    for (let i = 0; i < 6; i++) await page.locator(`.sc-wait [data-act="scPut"][data-v="${i < 4 ? "f" : "a"}"]`).first().click();
    ok(await page.locator(".sc-wait").count() === 0 && await page.locator('[data-act="scDone"]').isDisabled(), "all six lines are on, and the heaviest is still to choose");
    await page.locator('[data-act="scHeavy"]').first().click();
    ok(await page.$eval(".sc-beam", e => /rotate\(-/.test(e.style.transform)), "the beam tips towards the heavier side");
    await page.click('[data-act="scDone"]');
    ok(/^To a large extent/.test(await page.textContent(".sc-frame")) && await page.locator(".sc-why").count() === 6, "a judgement to start from, and a reason for each line");
    ok(await until(page, () => { try { return JSON.parse(localStorage.getItem("rk-u-notes") || "{}").scales.sheila.done === true; } catch { return false; } }), "the scales are saved under notes");
    ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "games: an easier way through some, and a harder board"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.post.dinner"); const n = await page.locator(".ep-f").count(); await page.click('[data-act="epOut"]');
    ok(await page.locator(".ep-f").count() === n - 2 && /, |errors found\.$/.test(await page.textContent(".ep-count")) && !/false/.test(await page.textContent(".ep-count")), "two sound facts are ruled out, with no false alarm");
    await goto(page, "games.seat"); await page.click('[data-act="seatClue"]'); ok(/^Five people are/.test(await page.textContent('.tb-say [role="status"]')), "the seating plan says how many are in the room");
    await goto(page, "games.prompt"); await page.click('[data-act="pcGive"]'); await page.click('[data-act="pcGive"]'); ok((await page.textContent(".pc-given")).split(" ").length === 2, "the prompter gives two words");
    await goto(page, "games.board"); ok(await page.locator(".cb-c").count() === 5 && await page.locator(".cb-when").count() === 5, "the board as it was: five clues with dates");
    await page.click('[data-act="cbHard"]'); ok(await page.locator(".cb-c").count() === 10 && await page.locator(".cb-when").count() === 0, "Harder: ten cards and no dates");
    await page.click('[data-act="cbSel"][data-who="eric"]'); await page.click('[data-act="cbPin"][data-i="s0"]'); ok(await page.locator(".cb-c.pinned").count() === 0, "a wrong pin does not hold");
    const who = ["birling", "sheila", "gerald", "eric", "sybil"];
    for (const i of ["s0", "0", "s1", "1", "s2", "2", "s3", "3", "s4", "4"]) { const w = who[+i.replace("s", "")]; if (await page.getAttribute(`[data-act="cbSel"][data-who="${w}"]`, "aria-pressed") !== "true") await page.click(`[data-act="cbSel"][data-who="${w}"]`); await page.click(`[data-act="cbPin"][data-i="${i}"]`); }
    ok(await page.locator(".cb-th").count() === 10 && await page.locator(".cb-tab tbody tr").count() === 5, "ten threads, then what they did beside what they say");
    await page.fill("#notes-board-gap, [data-path='notes.board.gap'], textarea", "He says it is his duty, but he saved half a crown.");
    ok(await until(page, () => { const u = JSON.parse(localStorage.getItem("rk-u-notes") || "{}"); return u.board && /half a crown/.test(u.board.gap) && u.play.board.hbest === 1; }), "the answer and the score are kept");
    ok(await noOverflow(page), "no sideways scroll at 390");
    await goto(page, "book"); ok(/Words and deeds/.test(await page.textContent("#main")), "and it is in the notebook");
    clean(errors); await ctx.close();
  },
  async "games: the Evening Post, corrected, and the title page knows"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.post.dinner");
    ok(await page.locator(".ep-f").count() >= 7, "the facts are underlined");
    const tap = t => page.locator(".ep-f", { hasText: t }).first().click();
    await tap("Sheila");
    ok(await page.locator(".ep-ok").count() === 1 && /1 false alarm/.test(await page.textContent(".ep-count")), "a sound fact is ticked and counted as a false alarm");
    for (const t of ["Eric", "Croft and Sons", "Sir George", "cocoa"]) await tap(t);
    ok(await page.locator(".ep-bad").count() === 4 && await page.isVisible(".ep-left"), "four corrections, then what the paper left out");
    ok(await page.locator(".ep-f").count() === 0, "nothing left to tap");
    const days = await page.evaluate(() => { const l = document.querySelectorAll(".ep-bk"); return l.length; });
    ok(days === 24, "24 back numbers");
    ok(await noOverflow(page), "no sideways scroll at 390");
    await goto(page, "home");
    ok(await page.locator(".three-b").count() === 3, "three things for today on the title page");
    await page.click('.three-b[data-k="line"]');
    ok(await until(page, () => document.querySelector("dialog[open]")), "the day's line opens in Look closer");
    await page.keyboard.press("Escape");
    ok(await page.locator('.three-b.on[data-k="line"]').count() === 1, "and is ticked");
    clean(errors); await ctx.close();
  },
  async "games: pack a case, test it, and hear a line twice"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.pack");
    await page.locator('[data-act="pcTog"]').first().click();
    ok(/^1 of 8 packed/.test(await page.textContent(".kase-say")), "one line packed");
    await page.click('[data-act="pcEmpty"]'); await page.click("#toast .t-undo");
    ok(await page.locator(".kase-slip:not(.none)").count() === 1, "emptying the case can be undone");
    await page.click('[data-act="pcEmpty"]'); await page.click('[data-act="pcEg"]');
    ok(/19 of 22/.test(await page.textContent(".kase-say")), "our case reaches 19 of 22 past questions");
    await page.click('[data-act="pcTest"]'); await page.locator('[data-act="pcPick"]').first().click(); await page.click('[data-act="pcCheck"]');
    ok(await page.locator(".kase-pool .opt:disabled").count() === 8, "the test marks all eight lines");
    ok(await noOverflow(page), "no sideways scroll at 390");
    await goto(page, "games.heard.q11");
    ok(await page.locator(".hd-b.dark").count() === 1, "1946 waits in the dark");
    await page.click('.hd-facts [data-k="0"]');
    ok(await page.locator(".hd-b.dark").count() === 0 && await page.isVisible(".gfb .sc-frame"), "the lights come up, with a sentence to use");
    clean(errors); await ctx.close();
  },
  async "games: Before and after compares two lines"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.before.eric");
    await page.click('[data-act="baFirst"][data-s="b"]');
    ok(/other way round/.test(await page.textContent(".ba")), "the wrong order is put right");
    await page.click('[data-act="baSay"][data-k="2"]');
    ok(await page.locator(".tn.is-turned").count() === 1, "the later figure turns when the change is found");
    await page.click('.ba-a [data-w="they"]'); await page.click('.ba-b [data-w="all"]');
    ok(await page.isVisible(".ba-end .sc-frame") && await page.locator(".ba-why").count() === 2, "two words, a reason for each, and a sentence to compare them");
    await page.reload(); await page.waitForSelector(".ba-end");
    ok(await page.locator(".ba-w.on").count() === 2, "the words are kept");
    ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "quotes: four tools for working with a line"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes.weigh");
    const claim = await page.textContent(".fw-claim"), w = C.WEIGH.find(x => x.claim.replace(/[«»]/g, "") === claim.trim().replace(/[“”«»]/g, "")) || C.WEIGH[0];
    await page.click(`.fw-slip[data-i="${w.against}"]`);
    ok(await page.locator(".fw-hang.cut").count() === 1 && /Yes\./.test(await page.textContent(".fw-weigh .gfb")), "cutting the line that argues against the claim is right");
    await page.click('[data-act="weighNext"]');
    ok(/Claim 2/.test(await page.textContent(".fw-weigh .count")), "and the next claim comes up");
    await goto(page, "quotes.clinic.c06");
    await page.locator(".fw-bad .fw-w").nth(3).click();
    ok(await page.locator(".fw-w.over").count() === 2, "the words that go too far are ringed");
    await page.click('[data-act="clinicShow"]'); ok(await page.isVisible(".fw-ours"), "one way to rewrite it is shown on request");
    await page.click('[data-act="clinicGo"][data-d="1"]'); ok(await until(page, () => location.hash === "#quotes.clinic.c07"), "each sentence has its own address");
    await goto(page, "quotes.echoes.kill");
    await page.locator(".fw-l1 button.fw-w").nth(5).click();
    ok((await page.getAttribute(".fw-thread path", "d") || "").startsWith("M") && await page.locator(".fw-l1 .echo").count() === 4, "a thread joins the words that come back");
    await goto(page, "quotes.newq.q43");
    ok(await page.isDisabled('[data-act="nqShow"]'), "pick before you compare");
    await page.locator(".fw-one .fw-w").nth(5).click(); await page.click('[data-act="nqShow"]');
    ok(await page.locator(".fw-one .fw-w.echo").count() >= 3, "our words are underlined");
    await page.reload(); await page.waitForSelector(".fw-one"); ok(await page.locator(".fw-one .fw-w.on").count() === 1, "the picked word is kept");
    for (const r of ["quotes.weigh", "quotes.clinic.c03", "quotes.echoes.light", "quotes.newq.q54"]) { await page.setViewportSize({ width: 390, height: 800 }); await goto(page, r); ok(await noOverflow(page), r + ": no sideways scroll at 390"); }
    clean(errors); await ctx.close();
  },
  async "games: One girl or five?"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.photo");
    ok(await page.isDisabled('.vw-nav [data-k="1"]'), "the proof waits until the links are done");
    for (const l of C.PHOTO.links) await page.click(`.vw .choices [data-k="${l.how}"]`);
    ok(await page.locator(".vw-ropes path").count() === 5 && /Three photographs/.test(await page.textContent(".vw-sum")), "five threads run to the one photograph");
    await page.click('.vw-go [data-act="vwPart"]');
    for (const [i, p] of C.PHOTO.proof.entries()) await page.locator(".vw-proof li").nth(i).locator(`[data-v="${p.sure ? 1 : 0}"]`).click();
    ok(await page.locator(".vw-proof li.right").count() === C.PHOTO.proof.length, "what they can and cannot be sure of");
    await page.click('.vw-go [data-act="vwPart"]');
    ok(await page.locator(".vw-pic.five .vw-card").count() === 5, "Gerald’s way, there are five photographs");
    await page.click('[data-act="vwView"][data-k="one"]'); ok(await page.locator(".vw-card").count() === 1, "and the other way, one");
    await page.fill(".vw-two .ta", "It matters less than he thinks."); await page.waitForTimeout(400); await goto(page, "book");
    ok(/It matters less than he thinks/.test(await page.textContent("#main")), "the answer is in the notebook");
    await page.setViewportSize({ width: 390, height: 800 }); await goto(page, "games.photo"); ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "write: the essay planner, one part at a time"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "write.plan");
    ok(await page.locator(".es-b").count() === 6 && await page.locator(".es-desk .ta").count() === 1, "six parts, and one of them to write");
    await page.fill(".es-desk .ta", "Sheila learns. The others do not.");
    ok(/Sheila learns/.test(await page.textContent(".es-list [aria-current] .es-pre")), "the plan follows the writing");
    await page.click('.es-desk [data-act="esGo"].pri');
    ok(/First paragraph/.test(await page.textContent(".es-desk .lh")), "Next opens the next part");
    const line = page.locator(".es-q").first(); await line.click();
    ok(/“.+” \(Act \d\)/.test(await page.inputValue(".es-desk .ta")) && /Lines from Act/.test(await page.textContent(".es-acts")), "a tapped line goes into the plan, with its act");
    await page.locator(".es-q").first().click(); ok(await page.inputValue(".es-desk .ta") === "", "tapping it again takes it out");
    await page.click('[data-act="esRead"]'); ok(/Sheila learns\./.test(await page.textContent(".es-say")) && !/The others/.test(await page.textContent(".es-say")), "the argument is read through, first sentences only");
    await page.reload(); await page.waitForSelector(".es"); ok((await page.inputValue(".es-desk .ta")).startsWith("Sheila learns"), "and the plan is kept");
    for (const s of await page.evaluate(() => [...document.querySelectorAll("#pl-q option")].map(o => o.value))) { await page.selectOption("#pl-q", s); await page.locator(".es-b").nth(1).click(); if (await page.locator(".es-q").count() < 3) ok(false, s + ": too few lines offered"); }
    clean(errors); await ctx.close();
  },
  async "The day itself: the times add up"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "day");
    const times = () => page.locator(".dy-to b").allTextContents();
    ok((await times()).join() === "9.45,10.30,11.00,11.15", "a nine o'clock start finishes at 11.15");
    await page.fill("#dy-t", "13:30"); await page.dispatchEvent("#dy-t", "change");
    await page.click('[data-act="dayX"][data-v="25"]');
    ok((await times()).pop() === "4.19", "with 25% extra from 1.30 it finishes at 4.19");
    await page.click('[data-act="dayO"][data-v="b"]');
    ok(/unseen poem/i.test(await page.textContent(".dy-run li")) && (await times()).pop() === "4.19", "a different order ends at the same time");
    ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "games: Eva's week adds up"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.week");
    ok(await page.isDisabled('[data-act="wkStart"]'), "a week cannot begin until it is planned");
    for (let i = 0; i < 4; i++) await page.locator(".wk-pick").nth(i).locator(".wk-o").nth(0).click();
    ok(/10s 9d/.test(await page.textContent(".wk-left")), "the plainest week leaves 10s 9d of 22s 6d");
    await page.click('[data-act="wkStart"]');
    for (let i = 0; i < 4; i++) await page.locator(".wk-c .opt").last().click();
    ok(await page.locator(".wk-log li").count() === 4 && /days?$/.test(await page.textContent(".wk-days b")), "four weeks, then how long the tin lasts");
    ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "games: Direct it on the model stage"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.direct");
    for (let i = 0; i < 6; i++) {
      const before = await page.innerHTML(".md-fig svg");
      await page.locator(".md-ch .opt").first().click();
      ok(await page.innerHTML(".md-fig svg") !== before, `cue ${i + 1}: the stage changes with the choice`);
      if (i < 5) await page.click('.md-side-p .row .btn:last-child');
    }
    ok(await page.locator(".dir-note li").count() === 6, "six choices make a programme note of six");
    await page.locator(".md-cue").nth(1).click();
    ok(/Cue 2 of 6/.test(await page.textContent(".md-side-p")), "a small picture opens its cue again");
    clean(errors); await ctx.close();
  },
  async "games: the ledger by three questions, and the laid table"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.ledger");
    await page.locator("#led-sybil").fill("100");
    const pence = async () => (await page.$$eval(".led-row output", o => o.map(x => x.textContent))).reduce((t, s) => t + (+(s.match(/(\d+)s/) || [0, 0])[1]) * 12 + (+(s.match(/(\d+)d/) || [0, 0])[1]), 0);
    ok(await pence() === 240, "the shares always add up to one pound");
    await page.click('[data-act="ledAsk"][data-k="learn"]');
    ok(await page.inputValue("#led-sybil") === "50", "a second question starts its own page");
    await page.locator("#led-birling").fill("100");
    ok(/changes with the question/.test(await page.textContent("#led-cmp")), "the two answers are compared");
    await page.click('[data-act="ledAsk"][data-k="harm"]');
    ok(await page.inputValue("#led-sybil") === "100", "the first question keeps its own answer");
    await goto(page, "games.seat");
    for (const w of ["birling", "sybil", "sheila", "gerald", "eric"]) await page.click(".seat-" + w);
    await page.click('[data-act="seatCheck"]');
    ok(/Yes\./.test(await page.textContent(".tb-say")), "everyone but the Inspector is there for the toast");
    ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "Class word: the board and a pupil's phone agree"() {
    const t = await fresh(), p = await fresh(390);
    await goto(t.page, "classroom");
    await t.page.click('[data-act="clsUp"][data-v="1"]');
    await t.page.click('[data-act="clsPick"][data-k="word"]');
    const words = (await t.page.textContent(".cw-words")).split("·").map(s => s.trim());
    ok(words.length === 3, "the board shows three words");
    await goto(p.page, "games.word");
    await p.page.fill("#cw-w", "port zoo bell"); await p.page.click('[data-act="cwGo"]');
    ok(/zoo/.test(await p.page.textContent("#cw-msg")), "a wrong word is named");
    await p.page.fill("#cw-w", words.map(w => w.slice(0, 3).toUpperCase()).join(" ")); await p.page.keyboard.press("Enter");
    ok(/Question 1 of 10/.test(await p.page.textContent("#main")) && /end of Act 1/.test(await p.page.textContent("#main")), "three letters of each word are enough, and the act limit travels with them");
    await t.page.click('[data-act="cwAt"][data-n="0"]');
    let same = 0;
    for (let i = 0; i < 10; i++) {
      const bare = s => s.replace(/[^a-z]/gi, "").toLowerCase(), board = bare(await t.page.textContent("#board .board-big")), q = bare(await p.page.textContent("#main .game-q blockquote"));
      if (board.includes(q.slice(0, 12)) || q.includes(board.slice(0, 12))) same++;
      await p.page.locator("#main .opt").first().click(); await p.page.click('[data-act="rdNext"]');
      if (i < 9) await t.page.click('#board .btn.pri');
    }
    ok(same === 10, `the ten questions are the same on both (${same} of 10)`);
    ok(/of 10/.test(await p.page.textContent("#main .big")), "the pupil sees a score out of ten");
    clean(t.errors); clean(p.errors); await t.ctx.close(); await p.ctx.close();
  },
  async "classroom and Present"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "classroom");
    await page.click('[data-act="clsPick"][data-k="timer"]');
    await page.click('#board [data-act="clsTime"][data-v="3"]');
    ok((await page.textContent("#board .clock")).trim() === "03:00", "the timer board sets a clock to three minutes");
    await page.click('#board [data-act="tStart"]');
    ok(await until(page, () => document.querySelector("#board .clock").textContent.trim() !== "03:00"), "the clock runs");
    await page.click('[data-act="clsPick"][data-k="donow"]');
    ok(await page.$$eval("#board .board-q li", c => c.length) > 0, "the Do Now board has questions");
    await page.click("#t-present");
    ok(await page.evaluate(() => document.documentElement.hasAttribute("data-present")), "Present turns on larger text");
    await page.click("#t-present");
    await page.click('#tools [data-act="toggleDisp"]');
    ok(await page.isVisible("#disp-panel"), "Settings opens");
    await page.click('#disp-panel [data-act="setTheme"][data-v="pink"]');
    ok(await page.evaluate(() => document.documentElement.getAttribute("data-theme")) === "pink", "the Lighting setting sets data-theme");
    await page.click('#disp-panel [data-sw-open]');
    ok(await until(page, () => document.querySelector("#dlg-sw").open), "My work opens from Settings");
    clean(errors); await ctx.close();
  },
  async "the new games: gap, pink or hard, review, grade, which character"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games");
    ok(await page.$$eval("#main .game-card", c => c.length) >= 8, "the games hub lists every game");
    ok(await page.$$eval("#main .game-card .chip", c => c.every(x => x.textContent.trim().length > 0)), "no game card carries an empty chip");
    await goto(page, "games.gap");
    await page.locator('#main [data-act="rdAns"]').first().click();
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "Fill the gap answers with feedback");
    await goto(page, "games.pink");
    await page.locator('#main [data-act="rdAns"]').first().click();
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "Pink or hard? answers with feedback");
    await goto(page, "games.review");
    ok((await page.textContent("#main")).trim().length > 40 && await noOverflow(page), "Review today draws");
    await goto(page, "games.grade");
    await page.locator('#main [data-act="rdAns"]').first().click();
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "Guess the grade reveals the mark");
    await goto(page, "games.quiz");
    for (let i = 0; i < 12; i++) { const b = page.locator('#main [data-act="quizAns"]').first(); if (!(await b.count())) break; await b.click(); }
    ok(/Inspector|Birling|Sheila|Eric|Gerald|Sybil/.test(await page.textContent("#main")), "Which character are you? gives a result");
    ok(await noOverflow(page), "the quiz fits");
    await goto(page, "games.cards"); ok(await page.$$eval("#main .pc", c => c.length) >= 1, "Postcards shows a card");
    clean(errors); await ctx.close();
  },
  async "Look closer: five lenses, scaffold levels and zoom are remembered"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    await page.locator('#main .quote [data-act="explode"]').first().click();
    ok(await page.$$eval("#dlg .xp-l", l => l.length) === 5, "five lenses");
    ok(await page.$eval("#dlg .xp", x => x.dataset.lvl) === "1", "the first level is Guided");
    ok(await page.$eval("#dlg .ex-set", d => !d.open), "the dialog's controls start folded, so the quotation comes first");
    await page.click('#dlg .ex-set > summary');
    await page.click('#dlg [data-act="exLvl"][data-v="4"]');
    ok(await page.$eval("#dlg .xp", x => x.dataset.lvl) === "4", "On your own sets level 4");
    await page.click('#dlg [data-act="exZoom"][data-v="whole"]');
    ok(await page.$eval("#dlg .xp", x => x.dataset.zoom) === "whole", "the whole-text zoom is chosen");
    await page.keyboard.press("Escape"); await page.waitForTimeout(500);
    ok(/"exl":4/.test(await store(page, "rk-set") || ""), "the level is saved in settings");
    clean(errors); await ctx.close();
  },
  async "First reading hides later acts and the notebook shows seals"() {
    const { ctx, page, errors } = await fresh();
    await page.click('#tools [data-act="toggleDisp"]');
    await page.click('#disp-panel [data-act="tglS"][data-k="first"]'); await page.waitForTimeout(150);
    await page.click('#tools [data-act="toggleDisp"]').catch(() => {});
    await goto(page, "act." + (C.ACTS ? C.ACTS[C.ACTS.length - 1].n : 3));
    ok(await page.$$eval("#main .locked", e => e.length) === 1, "a later act is under wraps");
    await goto(page, "book");
    ok(await page.$$eval("#main .seals .seal-item", s => s.length) >= 10, "the notebook lists seals");
    clean(errors); await ctx.close();
  },
  async "exam practice: slips, openings, proofreading, pens and the choice of question"() {
    const { ctx, page, errors } = await fresh();
    const tap = async (sel, text) => page.locator("#main " + sel, { hasText: text }).first().click();
    for (const x of C.SLIPS.filter(x => x.d !== 2)) {
      await goto(page, "write.slips"); await page.click(`#main .lab-t[data-id="${x.id}"]`);
      const wrong = x.stray ? [x.stray[0]].concat(x.slips.slice(1).map(s => s[1])) : [x.slips[1][1], x.slips[0][1]].concat(x.slips.slice(2).map(s => s[1]));
      for (const t of wrong) await tap(".sl-pool .slip", t);
      await page.click('#main [data-act="slCheck"]');
      ok(await page.$$eval("#main .sl-slot.pin", l => l.length) === x.slips.length - (x.stray ? 1 : 2), x.id + ": a wrong order pins what is right and sends the rest back");
      for (const t of x.stray ? [x.slips[0][1]] : [x.slips[0][1], x.slips[1][1]]) await tap(".sl-pool .slip", t);
      await page.click('#main [data-act="slCheck"]');
      for (const s of x.slips) await page.click(`#main [data-act="slJob"][data-k="${s[0]}"]`);
      ok(await page.$$eval("#main .sl-job", l => l.length) === x.slips.length && await page.$("#main .sl-desk textarea") !== null, x.id + ": in order, with every job named, there is a box to write in");
    }
    await goto(page, "write.ends");
    for (const x of C.ENDS) { await page.click(`#main .lab-t[data-id="${x.id}"]`); const no = x.o.findIndex(o => !o.ok), yes = x.o.findIndex(o => o.ok);
      await page.click(`#main [data-act="enPick"][data-i="${no}"]`); const early = await page.$("#main .en.won"); await page.click(`#main [data-act="enPick"][data-i="${yes}"]`);
      if (early || !(await page.$("#main .en.won textarea"))) ok(false, x.id + ": only the right one brings the box to write in"); }
    ok(await page.$$eval("#main .lab-t.done", l => l.length) === C.ENDS.length, "every opening and ending can be finished");
    await goto(page, "write.proof");
    for (const x of C.PROOF) { await page.click(`#main .lab-t[data-id="${x.id}"]`);
      for (const m of x.p.matchAll(/\{([^|]+)\|/g)) await page.evaluate(w => [...document.querySelectorAll("#main .pf-w")].find(b => b.textContent === w).click(), m[1]); }
    ok(await page.$$eval("#main .lab-t.done", l => l.length) === C.PROOF.length, "every mistake can be tapped and is put right");
    ok(/no wrong taps/.test(await page.textContent("#main .pf-say")), "and none of those taps counts as a wrong one");
    await goto(page, "write.mark");
    await page.click("#main .mk-s >> nth=0"); await page.click('#main [data-act="mkDone"]'); await page.click('#main [data-act="mkLift"]');
    ok(/This is a grade \d paragraph/.test(await page.textContent("#main .mk-adv")), "marking a paragraph ends with our advice");
    await page.click('#main [data-act="mkMode"][data-v="own"]'); await page.fill("#main .mk textarea", "Sheila learns. She says so. An audience in 1945 would notice."); await page.click('#main [data-act="mkRead"]');
    ok(await page.$$eval("#main .mk-s", l => l.length) === 3, "a paragraph of your own is cut into its sentences");
    await goto(page, "write.choose");
    for (const k of ["1view", "1three", "1words"]) await page.click(`#main [data-act="cqTick"][data-k="${k}"]`);
    ok(/more for the second/.test(await page.textContent("#main .cq-say")), "the ticks say which question you have more for");
    await page.click('#main [data-act="cqPick"][data-n="1"]'); await page.click('#main [data-act="cqPlan"]');
    ok(await until(page, () => location.hash === "#write.plan"), "the chosen question opens in the planner");
    await page.reload(); await page.waitForTimeout(400); await goto(page, "write.mark"); await page.click('#main [data-act="mkMode"][data-v="own"]');
    ok(/Sheila learns/.test(await page.inputValue("#main .mk textarea")), "the paragraph is still there after a reload");
    clean(errors); await ctx.close();
  },
  async "write: thesis, worked examples fade, saved"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "write.worked");
    await page.click('[data-act="wxFade"][data-v="half"]');
    ok(/"fade":"half"/.test(await store(page, "rk-u-notes") || ""), "the fade level is saved under rk-u-notes");
    for (const r of ["write.thesis", "write.plan", "write.upgrade", "write.check", "write.drc", "write.timed", "trace", "arcs", "quotes.weigh", "quotes.clinic", "organiser", "organiser.cards", "organiser.hunt"]) {
      await goto(page, r); ok(await noOverflow(page) && !!(await page.textContent("#main")).trim(), r + " draws and fits");
    }
    await goto(page, "arcs"); await page.locator('#main [data-act="mapPick"]').first().click(); await page.waitForTimeout(100);
    ok(!/Birling Birling/.test(await page.textContent("#main")), "the people map labels are first names");
    clean(errors); await ctx.close();
  },
  async "trace: a person's thread, step by step"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "trace");
    await page.click('#main [data-go="trace.person.sheila"]');
    ok(await until(page, () => location.hash === "#trace.person.sheila"), "a person opens their thread");
    ok(await page.$$eval("#main .tr-step", s => s.length) >= 3, "the thread lists their lines, step by step");
    ok(await page.$$eval("#main .tr-wide .tr-dot", d => d.length) >= 3, "their lines light up on the whole play");
    await page.locator('#main .tr-step [data-act="explode"]').first().click();
    ok(await page.isVisible("#dlg"), "Look closer opens from a step");
    await page.keyboard.press("Escape");
    await goto(page, "trace.idea.R");
    ok(await page.$$eval("#main .tr-step", s => s.length) >= 3, "an idea has its thread too"); ok(await page.$$eval("#main .tr-scene", s => s.length && s.every(x => x.querySelector(".tr-pic svg") && x.querySelector(".tr-st").textContent.trim().length > 6)), "each scene on the thread has its picture and its name");
    ok(/Trace: Responsibility/.test(await page.textContent("#crumbs")), "the trail names what was traced");
    clean(errors); await ctx.close();
  },
  async "reading: section numbers have no gaps, a quotation opens from the keyboard"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "act.1");
    await page.evaluate(() => document.querySelectorAll("#main details").forEach(d => { d.open = true; }));
    const iq = page.locator('#main .iq[role="button"]:visible').first();
    await iq.focus(); await page.keyboard.press("Enter");
    ok(await until(page, () => document.querySelector("#dlg").open), "Enter on a quotation inside a sentence opens it");
    await page.keyboard.press("Escape");
    ok(await page.$$eval("#main details.panel .pn-n", n => n.length > 2 && n.every(x => /counter/.test(getComputedStyle(x, "::before").content))), "section numbers are counted by the page");
    clean(errors); await ctx.close();
  },
  async "people map: portraits you can choose"() {
    for (const w of [1280, 390]) {
      const { ctx, page, errors } = await fresh(w);
      await goto(page, "arcs.x.map");
      await page.evaluate(() => document.querySelectorAll("#main details").forEach(d => { d.open = true; }));
      ok(await page.$$eval("#main .pm3 .map-node", g => g.length) >= 6, `${w}px: the map shows the people`);
      await page.locator('#main .tog[data-act="mapPick"][data-who=""]').click();   // Everyone; the map opens on Eva
      const all = await page.$$eval("#main .rel-item", l => l.length);
      await page.locator('#main .pm3 .map-node[data-who="sheila"]').click();
      ok(await until(page, () => document.querySelector('#main .pm3 .map-node[data-who="sheila"]').getAttribute("aria-pressed") === "true"), `${w}px: a portrait can be chosen`);
      ok(await page.$$eval("#main .rel-item", l => l.length) < all, `${w}px: only that person's ties are listed`);
      ok(await noOverflow(page), `${w}px: no sideways scroll`);
      clean(errors); await ctx.close();
    }
  },
  async "make a question: parts turn, and a plan is kept under it"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "pastq.make");
    const words = () => page.$eval("#main .qm-q", e => e.textContent.replace(/\s+/g, " ").trim());
    const seen = new Set();
    for (let i = 0; i < 3; i++) { await page.click('#main .qm-p[data-k="k"]'); seen.add((await words()).split(" Priestley ")[1].split(" ")[0] + (await words()).startsWith("How far")); }
    ok(seen.size === 3, "the first part turns through three kinds of question");
    while (!(await words()).startsWith("How does Priestley use")) await page.click('#main .qm-p[data-k="k"]');
    const a = await words(); await page.click('#main .qm-p[data-k="p"]'); ok(await words() !== a, "the person changes");
    ok(/not an AQA past question/.test(await page.textContent("#main .qm")), "it is labelled as practice");
    const id = await page.evaluate(() => document.querySelector('#main .qm [data-go^="steps.essay."]').dataset.go.slice(12)), q = await words();
    await page.click('#main [data-act="qmPlan"]');
    ok(await until(page, t => (document.querySelector("#main .q-bar") || { textContent: "" }).textContent.replace(/\s+/g, " ").includes(t), q), "the essay planner opens on that question");
    await page.reload(); await goto(page, "steps.essay." + id);
    ok(await until(page, t => document.querySelector("#main").textContent.replace(/\s+/g, " ").includes(t), q), "it opens again by its own address");
    await goto(page, "steps.essay.mk-use-nobody-class"); ok(!errors.length, "a made-up address does no harm");
    await page.setViewportSize({ width: 390, height: 800 }); await goto(page, "pastq.make"); ok(await noOverflow(page), "no sideways scroll at 390");
    clean(errors); await ctx.close();
  },
  async "lucky dip: seat numbers, nobody twice, and groups"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="dip"]');
    await page.fill("#hat-n", "6"); await page.press("#hat-n", "Tab"); await page.click('#main [data-act="dpOff"][data-n="2"]');
    const got = [];
    for (let i = 0; i < 5; i++) { await page.click('#main [data-act="dpDraw"]'); got.push(await page.textContent("#main .hat-tk b")); }
    ok([...got].sort().join() === "1,3,4,5,6", "every seat once, and not the one that is away");
    ok(await page.isDisabled('#main [data-act="dpDraw"]'), "then the hat is empty");
    await page.click('#main [data-act="dpMode"][data-v="2"]'); await page.click('#main [data-act="dpDeal"]');
    ok(await page.$$eval("#main .hat-gs li", l => l.map(x => x.children.length).sort().join()) === "2,3", "five in pairs: a two and a three");
    ok(await page.evaluate(() => JSON.parse(localStorage.getItem("rk-u-notes") || "{}").dipn) === 6, "the size of the class is remembered");
    clean(errors); await ctx.close();
  },
  async "the room answers the page; Edna takes a word on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "person.sheila"); ok(await page.evaluate(() => document.documentElement.dataset.room) === "ring", "Sheila's page: the ring is on the table");
    await goto(page, "people"); ok(await page.evaluate(() => document.documentElement.dataset.room === undefined), "a page with nothing of its own: the whole room");
    await goto(page, "edna"); await page.click('#main .secret[data-k="s01"]');
    await page.fill("#bl-w", "floating"); await page.press("#bl-w", "Enter"); ok(await page.textContent("#bl-no") !== "", "a wrong word gets an answer");
    await page.fill("#bl-w", "unsinkable"); ok(await until(page, () => !!document.querySelector('#main .secret.found[data-k="s01"]')), "the right word finds the secret");
    clean(errors); await ctx.close();
  },
  async "sixty seconds: the candle burns down, and the answer is kept"() {
    const { ctx, page, errors } = await fresh();
    await page.clock.install(); await goto(page, "games.minute");
    await page.click('#main [data-act="miWho"][data-k="edna"]'); await page.click('#main [data-act="miGo"]');
    await page.clock.runFor(20000); ok(+(await page.textContent("#main .mi-clock b")) <= 41, "the seconds go down");
    ok(!(await page.textContent("#main .mi-back")).trim(), "no second question yet");
    await page.clock.runFor(15000); ok(/Mrs Birling/.test(await page.textContent("#main .mi-back")), "half way, another question comes");
    await page.clock.runFor(30000); ok(await page.$$eval("#main .mi-tick", l => l.length) === 5, "at the end there are five things to tick");
    await page.click("#main .mi-tick"); await page.fill("#main .mi textarea", "Priestley keeps Edna in the room.");
    await page.clock.runFor(1000); await goto(page, "book"); await page.clock.runFor(500);
    ok(/Priestley keeps Edna/.test(await page.textContent("#main")), "the answer is in My notebook");
    clean(errors); await ctx.close();
  },
  async "spot the lie: find it, prove it, tell the whole truth"() {
    const { ctx, page, errors } = await fresh(1280); await goto(page, "games"); await page.click('#tools [data-act="setShow"][data-v="3"]'); await page.setViewportSize({ width: 390, height: 844 });
    for (const a of C.ALIBI) {
      await goto(page, "games.alibi"); await page.click(`#main [data-act="alGo"][data-k="${a.id}"]`);
      const wrong = a.lie === 0 ? 1 : 0; await page.click(`#main [data-act="alTap"][data-i="${wrong}"]`);
      ok(/^True/.test(await page.textContent("#main .al-sheet li.true .al-note")), `${a.id}: a true sentence says why it is true`);
      await page.click(`#main [data-act="alTap"][data-i="${a.lie}"]`); await page.click(`#main [data-act="alProof"][data-q="${a.proof[1]}"]`);
      ok(await page.$$eval("#main .al-proofs button:disabled", l => l.length) === 1, `${a.id}: a line that proves nothing is ruled out`);
      await page.click(`#main [data-act="alProof"][data-q="${a.proof[0]}"]`); await page.click(`#main [data-act="alTap"][data-i="${a.half}"]`);
      ok((await page.textContent("#main .al-sheet li.half")).includes(a.hides), `${a.id}: what it hides is shown`);
      ok(await noOverflow(page), `${a.id}: no sideways scroll at 390`);
    }
    await page.fill("#main .al textarea", "The whole truth is longer."); await goto(page, "book"); ok(/The whole truth is longer/.test(await page.textContent("#main")), "the new sentence is in My notebook");
    clean(errors); await ctx.close();
  },
  async "what kind of play is it: the playbill fills in, and reviewers can be answered"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "kind"); await page.click('#tools [data-act="setShow"][data-v="3"]'); ok(await page.$$eval("#main .kb-tabs button", l => l.length) === C.KINDS.length, "every kind at Stretch");
    for (const k of C.KINDS) { await page.click(`#main [data-act="kiGo"][data-k="${k.id}"]`); await until(page, id => location.hash === "#kind." + id, k.id);
      for (let i = 0; i < 4; i++) await page.click(`#main [data-act="kiPick"][data-i="${i}"][data-v="${k.ex[i].keep ? 1 : 0}"]`);
      ok(await page.$$eval("#main .kb-bill li.cut", l => l.length) === k.ex.filter(x => !x.keep).length && !/Look again/.test(await page.textContent("#main .kb-ex")), `${k.id}: right answers are right, and the bill agrees`); }
    await page.fill("#main .kb-end textarea", "Time turns back."); await page.click('#main [data-act="kiSay"][data-k="trewin"][data-v="2"]');
    ok(await page.$$eval("#main .kb-cut textarea", l => l.length) === 1, "taking a side opens a place to answer");
    await goto(page, "book"); ok(/Time turns back/.test(await page.textContent("#main")), "the sentence is in My notebook");
    clean(errors); await ctx.close();
  },
  async "five questions: climb an act, keep the answers, and the act page knows"() {
    const { ctx, page, errors } = await fresh(390); await goto(page, "games.stairs.2");
    await page.click('[data-act="srHint"]'); ok(await page.isVisible(".sts-h"), "a hint, before the answer");
    for (let i = 0; i < 5; i++) { if (i === 3) await page.fill(".sts-q textarea", "He lets us work it out before she does."); await page.click('[data-act="srShow"]'); ok(await page.isVisible(".sts-q .gfb"), "answer " + (i + 1)); await page.click(`[data-act="srMark"][data-v="${i === 1 ? 2 : 1}"]`); }
    ok(/You had 4 of the five/.test(await page.textContent(".sts-q")) && await page.locator(".sts-flight .on").count() === 5, "four of the five, and the carpet is laid to the top");
    ok(await until(page, () => { const u = JSON.parse(localStorage.getItem("rk-u-notes") || "{}"); return u.stairs && u.stairs["2"]["2"] === 2 && /work it out/.test(u.stairs_text["2"]["4"]); }), "kept under notes");
    ok(await noOverflow(page), "no sideways scroll at 390");
    await goto(page, "act.2"); await page.click("details.panel:has(#pn-stairs) > summary"); ok(/reached the top/.test(await page.textContent(".sts")), "the act page shows the same stairs");
    await goto(page, "book"); ok(/work it out before/.test(await page.textContent("#main")), "and the answer is in the notebook");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="stairs"]'); await page.click('[data-act="srShow"]'); ok(await page.locator('.sts [data-act="srMark"]').count() === 0, "on the class board nobody is marked");
    clean(errors); await ctx.close();
  },
  async "decoder: the question's own words open their part, and answers are kept"() {
    const { ctx, page, errors } = await fresh(1520); await goto(page, "decode.2018-01");
    ok(await page.locator(".dc-q .dc-w").count() === 6, "six parts are underlined in the question"); ok(/How far/.test(await page.textContent(".dc-h")), "it begins with the first");
    ok(await until(page, () => (document.querySelector(".dc-th path").getAttribute("d") || "").length > 20), "a thread runs to the explanation");
    await page.focus('.dc-q .dc-w[data-n="3"]'); await page.keyboard.press("Enter"); ok(/changes his attitudes/.test(await page.textContent(".dc-h")), "a part opens from the keyboard");
    await page.fill(".dc-i textarea", "He tells the truth in the end."); await page.click('[data-act="dcStep"][data-v="1"]'); await page.click('[data-act="dcAll"]');
    ok(await page.locator(".dc-i").count() === 7 && await page.inputValue('[data-store="notes.decode.2018-01.3"]') === "He tells the truth in the end.", "all seven at once, with the answer kept");
    await goto(page, "decode.pr-09"); ok(/the relationship between Eva and Gerald/.test(await page.textContent('.dc-w[data-n="2"]')), "it finds the people in a practice question");
    clean(errors); await ctx.close();
  },
  async "scenes: tell an act from its pictures, stop the play, and print a storyboard"() {
    const { ctx, page, errors } = await fresh(390); await goto(page, "act.2");
    ok(await page.locator(".beats .bts").count() === 5, "a scene for each thing that happens");
    await page.click('[data-act="btOnly"]'); ok(!/Fairy Prince|theatre bar/.test(await page.textContent(".beats")), "the words are put away");
    await page.click('[data-act="btSee"]'); ok(/theatre bar/.test(await page.textContent(".beats")), "and come back one scene at a time");
    await goto(page, "games.freeze"); await page.click('[data-act="rdAns"]'); ok(/In the picture/.test(await page.textContent(".fz")), "an answer says what to notice");
    await page.click('[data-act="rdHard"]'); ok(await page.locator(".fz-three .fz-o").count() === 3, "Harder: which picture comes next?");
    await page.click(".fz-o"); ok(await page.locator(".fz-o.right").count() === 1, "one of them is right"); ok(await noOverflow(page), "no sideways scroll at 390");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="freeze"]'); ok(!/In the picture/.test(await page.textContent("#board")), "the board keeps the answer back");
    await page.click('[data-act="fzGo"][data-v="1"]'); await page.click('[data-act="fzShow"]'); ok(/Titanic/.test(await page.textContent("#board")), "until it is asked for");
    await goto(page, "classroom.print.frames"); await page.click('[data-act="psHelp"][data-v="2"]'); ok(await page.locator(".ps-frames svg.bts").count() === 6 && /numbered \d, \d/.test(await page.textContent(".ps-answers")), "a storyboard out of order, with its answers");
    await goto(page, "steps.story.3"); ok(await page.locator(".sb-pic svg.bts").count() === 1 && await page.locator(".sbshort").count() === 0, "Step by step: a scene for the moment, and the introduction only once");
    await goto(page, "soon.thirty.1"); await page.click('[data-act="soonShut"]'); ok(await page.locator(".sn-scn svg.bts").count() === 6, "the six pictures stay as cues when the sentences are covered");
    clean(errors); await ctx.close();
  },
  async "people: where everyone stands, and they walk from one point to the next"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "people");
    const x = who => page.$eval(`.stn-f[data-w="${who}"]`, e => +e.style.getPropertyValue("--x"));
    const were = await x("sheila"); ok(await page.locator(".stn-f.gone").count() === 1 && await page.locator('.stn-f[data-w="inspector"].gone').count() === 1, "before the doorbell there is no Inspector");
    await page.click('[data-act="stnStep"][data-v="1"]'); ok(await x("sheila") > were && await page.locator(".stn-stage.hard").count() === 1, "Sheila crosses the room and the light is hard");
    ok(/Sheila Birling/.test(await page.textContent(".stn-one h4")), "the words are about the person who moved most");
    await page.click('.stn-f[data-w="birling"]'); ok(/did nothing wrong/.test(await page.textContent(".stn-one")), "press a figure to read about them");
    for (const s of C.STAND) { await page.click(`[data-act="stnGo"][data-k="${s.id}"]`); ok(await page.locator(".stn-f:not(.gone)").count() === Object.keys(s.p).length, s.title); }
    ok(await page.isDisabled('[data-act="stnStep"][data-v="1"]'), "and there it stops");
    await goto(page, "classroom"); await page.click('#main [data-act="clsPick"][data-k="stand"]'); await page.click('[data-act="stnGo"][data-k="one"]');
    ok(/Who has moved/.test(await page.textContent(".stn-words")), "the class is asked first"); await page.click('[data-act="stnShow"]'); ok(await page.locator(".stn-one h4").count() === 1, "then one answer");
    clean(errors); await ctx.close();
  },
  async "on paper: closed sections open for the printer, the organiser is two sheets, and nothing changes afterwards"() {
    const { ctx, page, errors } = await fresh(); const pages = async () => ((await page.pdf({ format: "A4" })).toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
    await goto(page, "act.1"); const open = () => page.$$eval("#main details.panel[open]", l => l.length), was = await open();
    await page.evaluate(() => { window.__n = 0; addEventListener("beforeprint", () => { window.__n = document.querySelectorAll("#main details.panel:not([open])").length; }); });
    ok(await pages() <= 5, "an act is five pages of A4 or fewer"); ok(await page.evaluate(() => window.__n) === 0, "every section is open for the printer"); ok(await until(page, n => document.querySelectorAll("#main details.panel[open]").length === n, was), "and closed again after it");
    await goto(page, "organiser"); ok(await pages() === 2, "the organiser is two sheets");
    clean(errors); await ctx.close();
  },
  async "the act pictures: press the button and they move, and the words come"() {
    const { ctx, page, errors } = await fresh();
    for (const k of ["1", "2", "3", "end"]) { await goto(page, "act." + k); ok(!(await page.textContent("#main .pt-say")).trim(), k + ": nothing given away"); await page.click("#main .pt-btn");
      ok(await page.$eval("#main .cover-art", f => f.classList.contains("go") && f.getAnimations({ subtree: true }).some(a => /^pt-/.test(a.animationName))), k + ": the picture moves"); ok((await page.textContent("#main .pt-say")).includes(C.TOUCH[k].happen), k + ": the words come"); }
    await page.click("#main .pt-say .qchip"); ok(await until(page, () => document.querySelector("#dlg").open), "the line opens in Look closer");
    clean(errors); await ctx.close();
  },
  async "first to last: one person's lines in order"() {
    const { ctx, page, errors } = await fresh(390);
    await goto(page, "games.road"); await page.click('#main [data-act="rlWho"][data-k="eric"]');
    let miss = 0;
    for (let i = 0; i < 40 && await page.$("#main .rl-card"); i++) { const n = await page.$$eval("#main .rl-card", l => l.length); await page.locator("#main .rl-card").nth(i % n).click(); if (await page.$$eval("#main .rl-card", l => l.length) === n) { miss++; ok(/Not yet/.test(await page.textContent("#main .rl-say")), "a line out of turn says where to look"); } }
    const order = await page.$$eval("#main .rl-road .qchip", l => l.map(x => x.dataset.q)); const bank = C.QUOTES.map(q => q.id);
    ok(order.length === 5 && order.every((q, i) => !i || bank.indexOf(q) > bank.indexOf(order[i - 1])), "five lines, in the order of the play");
    ok(await noOverflow(page), "no sideways scroll at 390");
    await page.setViewportSize({ width: 1280, height: 800 }); await goto(page, "book"); await page.click('#main [data-act="nbFace"][data-k="sybil"]');
    ok(await until(page, () => document.querySelector("#dlg").open && document.querySelector("#dlg").dataset.who === "sybil"), "a face in My notebook opens a line by that person");
    clean(errors); await ctx.close();
  },
  async "turn up the gas: writing lights the scenes, a question for the dark ones, and the count is kept"() {
    const { ctx, page, errors } = await fresh(); const lit = () => page.$$eval("#main .gas-c.on", l => l.map(x => x.dataset.id).join(" "));
    await goto(page, "games.gas.1"); await page.fill("#main .gas textarea", "Birling is a capitalist and he hates Eva."); ok(await lit() === "", "an opinion lights nothing");
    await page.fill("#main .gas textarea", "They celebrate the enguagement. Birling says the titanic wont sink. The inspector arrives"); ok(await lit() === "1.1 1.2 1.3", "three scenes, one of them misspelt");
    await page.click('[data-act="gasOn"]'); ok(await page.$$eval("#main .gas-ask", l => l.length) === 3, "a question for each dark scene");
    await page.type("#main .gas textarea", ". A girl has died from drinking disinfectant"); ok(await lit() === "1.1 1.2 1.3 1.4", "a question answered lights another");
    await page.click('[data-act="gasOn"]'); ok(/3 of 6/.test(await page.textContent("#main .gas-res")) && /1 more/.test(await page.textContent("#main .gas-res")), "the count before help is the one that is kept");
    await page.reload(); await goto(page, "games.gas.1"); ok(await page.$("#main .gas-res"), "still finished after a reload"); await page.click('[data-act="gasNew"]'); ok(await page.inputValue("#main .gas textarea") === "", "another go starts clean");
    await page.click("#toast .t-undo"); ok(/titanic/.test(await page.inputValue("#main .gas textarea")), "Undo brings the writing back"); await page.click('[data-act="gasNew"]');
    await page.fill("#main .gas textarea", "The engagement. The Titanic. Edna. She drank disinfectant. Eva was sacked after the strike. Daisy Renton."); await page.click('[data-act="gasOn"]'); ok(/All 6.*Last time it was 3/s.test(await page.textContent("#main .gas-res")), "all six, and last time's count");
    await goto(page, "games"); await page.click('#main .stk-b[data-k="story"]'); ok(await page.$$eval("#main .stk-g", l => l.length) === 3, "What do you need today? gives three games"); await page.click("#main .stk-g"); ok(await until(page, () => location.hash === "#games.gas"), "and the first opens");
    clean(errors); await ctx.close();
  },
  async "quotations by scene: core lines first at Must know, every line on request, and Cover the lines"() {
    const { ctx, page, errors } = await fresh(); const rows = () => page.$$eval("#main .qs-r", l => l.length), core = C.QUOTES.filter(q => q.core).length, all = C.QUOTES.length;
    await page.click('[data-act="setShow"][data-v="1"], [data-act="show"][data-v="1"]').catch(() => {}); await goto(page, "quotes");
    ok(await rows() === core, "Must know opens on the core lines"); await page.click('[data-act="qfAll"]'); ok(await rows() === all, "Show all shows every line");
    await page.click('[data-act="qsCover"]'); ok(await page.$$eval("#main .qs-hid", l => l.length) === all, "Cover the lines covers them all"); await page.click("#main .qs-h"); ok(await page.$$eval("#main .qs-hid", l => l.length) === all - 1, "a tap shows one");
    await page.click('#main [data-act="qfSet"][data-f="ch"][data-k="edna"]'); ok(await rows() === C.QUOTES.filter(q => q.who === "edna").length, "a filter still works"); await page.click('[data-act="qsView"][data-k="cards"]'); ok(await page.$("#main .quotes .quote"), "and so do the cards");
    clean(errors); await ctx.close();
    { const { ctx, page, errors } = await fresh(390); await goto(page, "quotes"); if (await page.$('[data-act="qfAll"]')) await page.click('[data-act="qfAll"]');
      ok(await page.$$eval("#main .qs-l:not([hidden])", l => l.length) === 1, "390px: one scene open at a time"); await page.click('#main .qs-p button[aria-expanded="false"]'); ok(await page.$$eval("#main .qs-l:not([hidden])", l => l.length) === 1, "opening another closes the first"); ok(await noOverflow(page), "no sideways scroll");
      clean(errors); await ctx.close(); }
  },
  async "a harder question: take a side on the thread, write, compare, and find it again"() {
    const { ctx, page, errors } = await fresh(); const st = '#main details.panel:has(.tk)';
    await goto(page, "act.2"); ok(!await page.isVisible("#main .tk"), "it is not on the page at Must know");
    await page.click('[data-act="setShow"][data-v="3"], [data-act="show"][data-v="3"]'); await goto(page, "act.2");
    ok(await page.$eval(st, d => d.open), "at Stretch it is open"); ok(await page.$$eval("#main .tk-s", l => l.length) === 3, "three answers for Act 2");
    await page.focus("#main .tk input"); await page.keyboard.press("End"); ok(/A trial/.test(await page.textContent("#main .tk-say")), "the knot moves by keyboard and says where it is");
    await page.click('[data-act="wayModel"]'); ok(!await page.$("#main .tk-m"), "with nothing written it asks for a sentence first"); await page.fill("#main .tk .ta", "It is a trap because she sets a rule for a stranger and it closes on her own son in front of everybody.");
    await page.click('[data-act="wayModel"]'); ok(await page.isVisible("#main .tk-m"), "then the good answer is there");
    await page.waitForTimeout(500); await page.reload(); await page.waitForTimeout(300); ok(await until(page, () => /A trial/.test((document.querySelector("#main .tk-say") || {}).textContent || "")), "the place on the thread is saved"); ok(/closes on her own son/.test(await page.inputValue("#main .tk .ta")), "so is the writing");
    await goto(page, "book"); ok(await page.evaluate(() => /A harder question, argued/.test(document.querySelector("#main").textContent)), "and it is in My notebook");
    await goto(page, "models.2024-01"); ok(await page.$eval("#main .oa-t[aria-current]", b => +b.textContent.replace(/\D/g, "")) >= 8, "at Stretch the models open on grade 8 or 9");
    clean(errors); await ctx.close();
  },
  async "context: which other line does the fact explain"() {
    const { ctx, page, errors } = await fresh(); const x = C.CTX_LINES["c-class"]; await goto(page, "context.c-class");
    ok(await page.$$eval("#main button.cxn-b", l => l.length) === 3, "three lines to choose from"); await page.click(`#main .cxn-b[data-q="${x.no[0]}"]`);
    ok(/Not that one/.test(await page.textContent("#main .cxn-say")) && await page.$$eval("#main button.cxn-b:not([disabled])", l => l.length) === 2, "a wrong one is crossed out and you choose again");
    await page.click(`#main .cxn-b[data-q="${x.q}"]`); ok((await page.textContent("#main .cxn-say")).startsWith(x.why.slice(0, 20)), "the right one says why"); clean(errors); await ctx.close();
  },
  async "dress rehearsal: every stage can be put right, from the picture or the list"() {
    const { ctx, page, errors } = await fresh(); await page.evaluate(() => { const s = JSON.parse(localStorage.getItem("rk-set") || "{}"); localStorage.setItem("rk-set", JSON.stringify({ ...s, show: 3 })); }); await page.reload(); await goto(page, "games.rehearse");
    for (const [i, r] of C.REHEARSE.entries()) {
      await page.click(`.rh-foot [data-k="${r.id}"]`); const w = (r.wrong + 1) % 4;
      if (!i) { await page.click(`.rh-list [data-i="${w}"]`); ok((await page.textContent(".rh-say")).includes(r.things[w][5]), "a right thing says why it is right"); }
      const hit = await page.evaluate(k => { const b = document.querySelector(`.rh-hit [data-i="${k}"]`).getBoundingClientRect(), l = []; for (let y = .15; y < 1; y += .1) for (let x = .15; x < 1; x += .1) { const e = document.elementFromPoint(b.x + b.width * x, b.y + b.height * y); if (e && e.dataset && e.dataset.act === "rhTap" && e.dataset.i === String(k)) l.push([b.x + b.width * x, b.y + b.height * y]); } return l; }, r.wrong);
      if (hit.length < 12) { ok(false, `${r.id}: the mistake is hard to tap (${hit.length} of 81 points)`); continue; }
      await page.mouse.click(...hit[Math.floor(hit.length / 2)]); await page.click(`.rh-proofs [data-q="${r.proof[1]}"]`); if (!i) ok(/does not settle/.test(await page.textContent(".rh-say")), "a line that proves nothing says so");
      await page.click(`.rh-proofs [data-q="${r.proof[0]}"]`); if (!await page.locator(".rh-pic .rh-ok, .rh-pic .bts.pink").count()) ok(false, r.id + ": the picture is not put right");
    }
    ok(await page.locator(".rh-foot .lit").count() === C.REHEARSE.length && /curtain can go up/.test(await page.textContent("#main")), "every footlight is lit");
    await page.fill("#main .rh textarea", "It would make the audience wait for the bell."); await page.waitForTimeout(500); await page.reload(); await goto(page, "book"); ok(/wait for the bell/.test(await page.textContent("#main")), "the answer is in My notebook");
    clean(errors); await ctx.close();
  },
  async "Classroom: a running order is built, changed, run from the keyboard and still there tomorrow"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "classroom"); const names = () => page.$$eval(".ro-l b", l => l.map(x => x.textContent));
    await page.click('[data-act="roReady"][data-i="2"]'); ok((await names()).join() === "Hinge question,Where everyone stands,Debate line,Sixty seconds,Exit ticket", "a ready-made order fills in");
    await page.click('[data-act="roMove"][data-v="1"]'); ok((await names())[1] === "Hinge question", "a board moves later"); await page.click('[data-act="roOut"]'); ok((await names()).length === 4, "a board comes out");
    await page.click('[data-act="roBack"], [data-act="undo"], .toast button'); ok((await names()).length === 5, "and goes back");
    await page.click('.cl-b[data-k="quote"]'); await page.click('.ro [data-act="roAdd"]'); ok((await names())[5] === "A line", "another is added at the end");
    await page.click('[data-act="roRun"]'); const seen = new Set(); for (let i = 0; i < 60 && seen.size < 6; i++) { seen.add(await page.getAttribute("#board", "data-board")); await page.keyboard.press("ArrowRight"); }
    ok([...seen].join() === "stand,hinge,debate,minute,exit,quote", "the arrow goes through every board in order: " + [...seen].join()); ok(/6 of 6/.test(await page.textContent(".ro-bar")), "the bar says where the lesson is");
    await page.keyboard.press("Escape"); await page.waitForTimeout(500); await page.reload(); ok((await names()).length === 6, "the order is kept"); clean(errors); await ctx.close();
  },
  async "games: a scene beside the question, and a portrait uncovered by the answers"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "games.gap"); ok(await page.$(".gp-pic svg") && await page.$(".gp-pic figcaption"), "Fill the gap shows the scene and names it");
    await goto(page, "games.tf"); ok(await page.$$eval(".gp-pic svg", l => l.length) === 1 && !(await page.$(".gp-pic figcaption")), "True or false has its picture, and the caption waits"); await page.click(".choices .opt"); ok(await page.$(".gp-pic svg"), "and keeps it");
    await goto(page, "games.quiz"); ok(await page.$(".qz-f .qz-s"), "the portrait starts under its sheet"); for (let i = 0; i < C.WHOAMI.questions.length; i++) await page.click(".qz .opt"); const bx = await page.$eval(".quiz-result", e => [".mount", ".big"].map(s => e.querySelector(s).getBoundingClientRect().left)); ok(bx[0] < bx[1], "the result has the portrait beside the name");
    clean(errors); await ctx.close();
  },
  async "ask me about it: somebody else asks, taps what they hear, and sees what was missed"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "askme"); ok((await page.$$(".am-set")).length === 6, "a mixture and five sets"); await page.click('[data-go="askme.people"]');
    const c = C.ASKME.cards.find(x => x.id === "pe1"); ok((await page.textContent(".am-ask")) === c.q, "the first question about the people"); for (let i = 0; i < c.hear.length; i++) await page.click(`.am-hear [data-i="${i}"]`);
    ok((await page.$$(".am-b.on")).length === c.hear.length, "a bead for each thing heard"); await page.click('.am-hear [data-i="0"]'); ok((await page.$$(".am-b.on")).length === c.hear.length - 1, "a tap can be taken back"); await page.click('[data-act="amMore"]'); ok((await page.textContent(".am-more")).includes(c.more.q), "the harder question opens");
    for (let i = 0; i < 5; i++) await page.click('[data-act="amStep"][data-v="1"]'); const t = await page.textContent("#main"); ok(t.includes("What was missed") && t.includes(c.hear[0]), "the end says what was missed");
    for (const x of C.ASKME.cards) { await goto(page, x.go); ok(!(await page.$(".view .head h2")) || (await page.evaluate(() => location.hash.slice(1))) === x.go, `${x.id} leads to a page`); }
    await goto(page, "classroom.print.askme"); ok((await page.$$(".ps-am > li")).length === 5, "the sheet has five questions"); let low = 0; for (let v = 0; v < 26; v++) { low = Math.max(low, await page.evaluate(() => { const p = document.querySelector(".ps-page"); return p.querySelector(".ps-am").getBoundingClientRect().bottom - p.querySelector(".ps-foot").getBoundingClientRect().top; })); await page.click('[data-act="psNew"]'); } ok(low <= 0, "every version of it stops above the foot of the page (" + Math.round(low) + ")"); clean(errors); await ctx.close();
  },
  async "the AO check: marks the words, does not take the writer's name for context, and gives one next step"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "write.check"); const run = async t => { await page.fill("#main .aos textarea", t); await page.click('[data-act="aoScan"]'); return { next: await page.textContent(".aos-next h3"), on: await page.$$eval(".aos-r", l => l.map(x => x.classList.contains("on"))) }; };
    let r = await run("Priestley presents Mr Birling, who was the Lord Mayor, as a selfish man in this play."); ok(/quotation/.test(r.next) && !r.on[2] && !r.on[4], "a name is not context, and a Mayor is not a careful word");
    r = await run("Priestley presents Birling as selfish. The audience hears “community and all that nonsense”. The word “nonsense” suggests that he does not care."); ok(r.on[0] && r.on[1] && !r.on[2] && /audience knew/.test(r.next), "evidence and method found; the audience is asked for what it knew");
    ok(await page.$$eval(".aos-t .aos-m.AO1", l => l.length) === 2 && (await page.textContent(".aos-t")).startsWith("Priestley presents"), "the paragraph comes back whole, with its quotations marked");
    r = await run("Birling says “community and all that nonsense”. The word “nonsense” suggests contempt. In 1945, after two wars, this may sound foolish. By the end of the play he has not changed."); ok(r.on.every(Boolean), "a full paragraph has something in every row");
    await page.click('[data-act="aoWho"][data-v="9"]'); ok(!(await page.$(".aos textarea")) && await page.$(".aos-t .aos-m"), "a model can be looked at the same way"); await page.click('[data-act="aoWho"][data-v=""]'); ok((await page.inputValue(".aos textarea")).startsWith("Birling says"), "and the pupil's own paragraph is still there"); clean(errors); await ctx.close();
  },
  async "draft, revise, compare: the rewrite is marked, and the planner shows the scene of a line"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "write.drc"); const t = await page.$$(".drc textarea"); await t[0].fill("Birling is selfish. He does not care."); await t[1].fill("Birling is proud. In 1945 this may sound foolish. He does not care.");
    await page.click('[data-act="drCmp"]'); const seen = k => page.$$eval(".dr-t " + k, l => l.map(x => x.textContent).join(" ")); ok((await seen("del")) === "selfish." && (await seen("ins")) === "proud. In 1945 this may sound foolish.", "what came out and what went in"); ok(/1912 and 1945: ‘1945’/.test(await page.textContent(".dr-cmp")), "and what is new");
    await goto(page, "write.plan"); await page.click('.es-b[data-k="p1"]'); ok(!(await page.$(".es-th svg")), "the frame waits"); await page.click(".es-q"); ok((await page.$$('.es-b[data-k="p1"] .es-th svg')).length === 1, "a line brings its scene"); clean(errors); await ctx.close();
  },
  async "portraits: the photograph stays in the Inspector's hand all the way through"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "people");
    const gaps = await page.evaluate(() => { const m = document.querySelector("#main .mount-inspector"); m.classList.add("play"); const [hand, card] = m.querySelectorAll(".cprop path"), a = m.getAnimations({ subtree: true }).find(x => x.animationName === "rk-photo"); a.pause();
      return [0, .2, .4, .6, .8, 1].map(t => { a.currentTime = 2400 * t; const h = hand.getBoundingClientRect(), c = card.getBoundingClientRect(); return c.bottom >= h.top && c.top < h.top && c.left < h.right && c.right > h.left }) });
    ok(gaps.length === 6 && gaps.every(Boolean), "the card touches the hand at every point"); clean(errors); await ctx.close();
  },
  async "after a game: an easier place and a harder one, and every one of them opens"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "games.tf");
    ok((await page.$$eval(".nu-if", l => l.map(x => x.textContent).join("|"))) === "If that was hard|If that was easy", "two ways on");
    const { C } = await (await import("./content.mjs")).loadContent(), to = [...new Set(Object.values(C.NEXTUP).flatMap(u => u.n.map(x => x[2])))];
    for (const r of to) { await goto(page, r); ok((await page.evaluate(() => location.hash.slice(1))) === r && (await page.$("#v-" + r.split(".")[0])), r + " opens") }
    await goto(page, "games.tf"); await page.click(".ns-2"); ok(/games\.alibi/.test(page.url()), "and the button goes there"); clean(errors); await ctx.close();
  },
  async "New Year resolutions: whose card, then whether they will keep it"() {
    const { ctx, page, errors } = await fresh(); await goto(page, "games.resolve");
    for (let i = 0; i < C.RESOLVE.length; i++) {
      const t = await page.textContent(".rz-t"), x = C.RESOLVE.find(r => r.t === t); await page.click(`.rz-who [data-k="${x.who}"]`); await page.click(`[data-act="rzKeep"][data-k="${i ? x.keep : x.keep === "yes" ? "no" : "yes"}"]`);
      if (i < 2) ok((await page.textContent(".rz-keep")).includes(i ? "This guide thinks so too" : "This guide would say"), "the reading answers the choice"); await page.click('[data-act="rdNext"]');
    }
    ok(/7 of 7/.test(await page.textContent("#main")) && /no card from Eva/.test(await page.textContent("#main")), "seven cards, and none from Eva"); clean(errors); await ctx.close();
  },
  async "the wireless reads a page aloud, skips what is hidden, and stops when you leave"() {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await ctx.addInitScript(() => Object.defineProperty(window, "speechSynthesis", { configurable: true, value: { speak(u) { window.__say = u; }, cancel() { window.__say = null; }, getVoices() { return []; } } }));
    const { page, errors } = await fresh(1280, ctx); await goto(page, "act.2");
    const said = () => page.evaluate(() => (window.__say ? window.__say.text : "").trim()), end = () => page.evaluate(() => window.__say.onend());
    await page.click(".wl-go"); const first = await said(), h = await page.textContent("#main .h2"); ok(first === h.trim(), "it begins with the heading of the page");
    const all = []; for (let i = 0; i < 400 && await said(); i++) { all.push(await said()); await end(); }
    ok(all.length > 20 && await page.$eval("#wl", e => e.hidden), "it reads to the end, then the set goes away"); ok(!all.some(t => /Mark as read|Open all|Freeze frame/.test(t)), "it leaves the buttons out");
    ok(all.some(t => /[“”]/.test(t)), "it reads the lines of the play");
    await page.click(".wl-go"); await page.click('#wl [data-wl="next"]'); ok(/^Part 2 of/.test(await page.textContent("#wl .wl-t span")), "Next goes on a paragraph");
    await page.evaluate(() => window.__say.onboundary({ name: "word", charIndex: 0 })); ok(await page.evaluate(() => CSS.highlights.has("wl-w") && CSS.highlights.has("wl-s")), "the word and the sentence are lit");
    await page.click('#wl [data-wl="play"]'); ok(!(await said()) && /Go on/.test(await page.textContent("#wl")), "Pause stops the voice"); await page.click('#wl [data-wl="play"]');
    const p = page.locator("#main li p:visible").nth(3); const t = (await p.textContent()).trim().slice(0, 12); await p.click({ position: { x: 4, y: 6 } }); ok((await said()).startsWith(t.slice(0, 8)), "tapping a paragraph goes on from there");
    await goto(page, "people"); ok(!(await said()) && await page.$eval("#wl", e => e.hidden), "leaving the page stops it");
    clean(errors); await ctx.close();
  },
  async "coming back: the next act is offered, and review goes by the day"() {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } }), T0 = Date.parse("2027-01-11T17:00:00Z");
    const page = await ctx.newPage(); await page.clock.setFixedTime(new Date(T0)); await page.route("**/fonts.g*.com/**", r => r.abort());
    const open = async h => { await page.goto("about:blank"); await page.goto("file://" + FILE + (h || "")); await page.waitForTimeout(400); }, rc = () => page.evaluate(() => JSON.parse(localStorage.getItem("rk-u-rc") || "{}"));
    await open("#act.1"); await page.click('#main [data-act="markStudied"]'); await goto(page, "games.review");
    for (let i = 0; i < 2; i++) { await page.locator("#main .opt").first().click(); await page.waitForTimeout(200); const n = page.locator('#main [data-act="rdNext"]'); if (await n.count()) await n.first().click(); await page.waitForTimeout(200); }
    await page.waitForTimeout(500); const a = Object.values(await rc()); ok(a.length === 2 && a.every(r => r.d > T0 && r.d <= T0 + 864e5 && r.b <= 1), "a question asked today is due tomorrow, whatever the time of day");
    await page.clock.setFixedTime(new Date(T0 + 15 * 36e5)); await open(); const run = await page.textContent(".bk-run");
    ok(/2 due today/.test(run), "by the next morning both are due"); ok(/Go on with the play/.test(run) && /Act 2/.test(run), "and the title page offers Act 2"); await ctx.close();
  },
  async "always in reach: Menu, Search and Top"() {
    const { ctx, page, errors } = await fresh(390);
    await page.evaluate(() => { location.hash = "quotes"; }); await page.waitForTimeout(300);
    ok(await page.evaluate(() => document.getElementById("reach").hidden), "the strip is hidden while the header is in view");
    await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" }));
    ok(await until(page, () => !document.getElementById("reach").hidden), "scrolled down: Menu, Search and Top are in reach");
    await page.click('[data-reach="menu"]');
    ok(await until(page, () => scrollY === 0 && !document.getElementById("menu").hidden), "Menu opens the real menu");
    await page.keyboard.press("Escape");
    ok(await until(page, () => Math.abs(scrollY - 1500) < 4), "closed without choosing: back to the same place");
    await page.click('[data-reach="search"]');
    ok(await until(page, () => document.getElementById("sdlg").open), "Search opens");
    await page.keyboard.press("Escape");
    await page.click('[data-reach="top"]');
    ok(await until(page, () => scrollY === 0 && document.getElementById("reach").hidden), "Top goes to the top");
    ok(await page.evaluate(() => document.querySelectorAll("#main .nextstep").length === 1), "the page ends with one Next step");
    ok(!errors.length, "no errors" + (errors.length ? ": " + errors.join(" | ") : "")); await ctx.close();
    { const { ctx, page, errors } = await fresh(1280);
      await page.evaluate(() => { location.hash = "quotes"; }); await page.waitForTimeout(300);
      await page.evaluate(() => window.scrollTo({ top: 1500, behavior: "instant" })); await page.waitForTimeout(200);
      ok(await page.evaluate(() => { const r = document.getElementById("tabs").getBoundingClientRect(); return r.top >= 0 && r.bottom < 80; }), "1280px: the tabs stay in view");
      ok(!errors.length, "no errors"); await ctx.close(); }
  },
};

let names = Object.keys(JOURNEYS);
if (process.env.JOURNEY) names = names.filter(n => n.includes(process.env.JOURNEY));
if (process.env.JOURNEY_SHARD) { const [i, n] = process.env.JOURNEY_SHARD.split("/").map(Number); names = names.filter((_, k) => k % n === i - 1); }
for (const n of names) { console.log(n); try { await JOURNEYS[n](); } catch (e) { failures++; console.log("  ✗ threw: " + e.message.split("\n").slice(0, process.env.JDEBUG ? 12 : 1).join("\n")); } }
await browser.close();
console.log(failures ? `\n${failures} failure${failures === 1 ? "" : "s"}` : `\n${names.length} journeys passed`);
process.exit(failures ? 1 : 0);
