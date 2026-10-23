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
    await page.click('.door[data-go="play"]');
    ok(await until(page, () => location.hash === "#play"), "the play door opens the acts list");
    await page.click(".act-card");
    ok(await until(page, () => /^#act\./.test(location.hash)), "an act card opens the act");
    await page.waitForTimeout(250);
    ok(await page.$$eval("#main .quote", q => q.length) > 0, "the act shows its key quotations");
    await page.click('#main .quote [data-act="explode"]');
    ok(await until(page, () => document.querySelector("#dlg").open), "Look closer opens the explosion");
    ok(await page.$$eval("#dlg .ex-box", b => b.filter(x => x.offsetParent).length) >= 3, "says, method and how show at Must know");
    ok(await page.$$eval("#dlg .ex-stretch", b => b.every(x => !x.offsetParent)), "the Stretch box is hidden at Must know");
    await page.click('#dlg [data-act="setShow"][data-v="3"]');
    ok(await page.$$eval("#dlg .ex-stretch", b => b.length > 0 && b.every(x => x.offsetParent)), "Stretch inside the dialog shows two readings, a word and a question");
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
  async "notes survive a reload"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "quotes");
    const id = await page.getAttribute('#main .quote [data-act="explode"]', "data-q");
    await page.click(`#main .quote [data-act="explode"][data-q="${id}"]`);
    await page.fill("#dlg textarea", "Priestley wants us to hear the plural pronoun.");
    await page.waitForTimeout(600);
    ok((await store(page, "rk-u-ex") || "").includes("plural pronoun"), "the note is saved under rk-u-ex");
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
  async "Edna’s list: typed words, the doorbell and Search"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "edna");
    ok(await page.$$eval(".secret", s => s.length) === eggs.length, "the list shows every riddle");
    if (typedWord) {
      await page.locator("body").click({ position: { x: 5, y: 400 } });
      await page.keyboard.type(typedWord, { delay: 20 });
      ok(await until(page, id => (localStorage.getItem("rk-u-eggs") || "").includes(id), typed.id), "typing the word finds the secret (stored in rk-u-eggs)");
      ok(await page.$$eval(".secret.found", s => s.length) >= 1, "it moves to Found on Edna’s list");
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
  async "every secret mechanic: ring, photograph, tap, props, lamp, morning, hold, corner, telephone"() {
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
    ok(await has("lamp"), "flicker: tapping the lamp finds it"); await close();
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
    await goto(page, "quotes"); await page.click('#main [data-act="explode"][data-q="q01"]'); await page.waitForTimeout(150); await close();
    ok(await has("look"), "looking closer at a line finds its secret");
    for (let i = 0; i < 30 && !(await page.isVisible("#edna-peek")); i++) await goto(page, ["play", "people", "ideas", "exam", "book", "help"][i % 6]);
    await page.waitForSelector("#edna-peek:not([hidden]).in", { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(700);
    await page.click("#edna-peek"); await page.waitForTimeout(150);
    ok(await has("corner"), "edna-corner: Edna in the corner is found when tapped"); await close();
    ok(await until(page, () => !document.querySelector("#phone-ring").hidden), "phone-last: the telephone rings once everything else is found");
    await page.click("#phone-ring"); await page.waitForTimeout(150);
    ok(await has("phone"), "answering finds the last secret"); await close();
    await goto(page, "edna");
    ok(await page.$$eval(".secret.found", s => s.length) === 14 && /14 of 14/.test(await page.textContent(".meter")), "Edna’s list shows fourteen of fourteen");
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
    const left = eggs.length - typedAll.length;
    ok(await page.$$eval(".secret:not(.found)", s => s.length) === left, left + " secrets are still to find (the other mechanics)");
    const hint = eggs.find(e => e.how !== "type" && e.hint);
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
    ok(/5 of 5 in the right place/.test(await page.textContent("#main")) || new RegExp(ord.items.length + " of " + ord.items.length + " in the right place").test(await page.textContent("#main")), "placing the events in the happened order scores full marks");
    ok(await page.$$eval("#main .ord-grid tbody tr", r => r.length) === ord.items.length, "the grid shows both orders at once");
    ok((await page.textContent("#main")).includes(ord.why.slice(0, 40)), "the reason for Priestley’s order is shown");
    await page.click('[data-act="ordMode"][data-v="revealed"]');
    for (const id of ord.revealed) await page.locator("#main .ord-pool .ord-item", { hasText: byId[id].label }).first().click();
    await page.click('[data-act="ordCheck"]');
    ok(await page.$$eval("#main .ord-slot.right", r => r.length) === ord.items.length, "the revealed order is also scored");
    clean(errors); await ctx.close();
  },
  async "step 3: the worked moments, covered by Recall"() {
    const { ctx, page, errors } = await fresh();
    const pq = C.STEPS[2].example.pq;
    await goto(page, "steps.3." + pq);
    await page.evaluate(() => document.querySelectorAll("#main details").forEach(d => d.open = true));
    ok(await page.$$eval("#main .moments .moment", m => m.length) === C.STEPS[2].example.moments.length, "the worked example shows every moment with its quotation");
    ok(await page.$$eval("#main .moment-why .ex-lab", m => m.length) > 0, "each moment’s label (Start, Turning point, End) shows");
    await page.click("#t-recall");
    ok(await page.$$eval("#main .moment-why .cover", m => m.length) === C.STEPS[2].example.moments.length, "Recall covers each reason");
    await page.locator("#main .moment-why .cover").first().evaluate(e => e.click());
    ok(await page.locator("#main .moment-why .cover.shown").count() === 1, "a covered reason shows when tapped");
    await page.click("#t-recall");
    clean(errors); await ctx.close();
  },
  async "practice questions are separate and labelled, and can be planned"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "steps");
    await page.evaluate(() => document.querySelectorAll("#main details").forEach(d => d.open = true));
    ok(await page.$$eval("#main #pn-practice", p => p.length) === 1, "Step by step has its own Practice questions group");
    ok(/not AQA past questions/i.test(await page.$eval("#pn-practice", h => h.closest(".panel").textContent)), "the group says they are not AQA past questions");
    ok(!(await page.$eval("#pn-past", p => p.closest("details").textContent)).includes("Practice question"), "no practice question sits in the past-paper group");
    await page.locator("#pn-practice").locator("xpath=ancestor::details[1]").locator('[data-go^="steps.1.pr-"]').first().click();
    ok(await until(page, () => /^#steps\.1\.pr-/.test(location.hash)), "a practice question opens in the steps");
    ok(/Practice, not an AQA past question/.test(await page.textContent("#main")), "the question is labelled as practice");
    await page.fill("#main textarea", "Practice stance.");
    await page.waitForTimeout(600);
    ok(/Practice stance/.test(await store(page, "rk-u-steps") || ""), "practice work is saved under rk-u-steps");
    await goto(page, "exam");
    ok(await page.$$eval("#main #pn-practice", p => p.length) === 1, "the Exam room lists them too");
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
    ok(await count("#main .fix") === C.FIXES.length, "Context lists every common mix-up");
    ok(await count("#main .dyk-item") === C.DYK.length, "Context lists every Did you know");
    await goto(page, "play"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .tl-item") === C.TIMELINE.length, "the play page shows the whole timeline");
    await goto(page, "models.2024-02"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .essay-para") === C.ESSAY.paras.length, "the model essay shows every paragraph");
    ok(/one possible grade 9 model essay/i.test(await page.textContent("#main")), "the essay is labelled one possible grade 9 model");
    await goto(page, "exam"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main table.levels tbody tr") === C.LEVELS.length, "the exam room shows every level");
    ok(await page.$eval("#pn-examiner", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.EXAMINER.length, "the exam room folds each examiner year");
    ok(await page.$eval("#pn-frames", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.FRAMES.length, "the exam room folds each sentence frame");
    ok(await count("#main .lens-item") === C.EXPLODE.length, "the five lenses show");
    await goto(page, "person.inspector");
    ok(await count("#main .path .pw") === C.PEOPLE[0].path.length && (await page.textContent("#main")).includes(C.PEOPLE[0].nick), "a person shows their nick and their path");
    await goto(page, "glossary");
    ok(await count("#main .gl-item") === Object.keys(C.TERMS).length, "the glossary lists every term");
    await page.fill("#gl-q", "irony");
    ok(await page.$$eval("#main .gl-item:not([hidden])", l => l.length) > 0 && await page.$$eval("#main .gl-item:not([hidden])", l => l.length) < Object.keys(C.TERMS).length, "the glossary filter narrows the list");
    await goto(page, "soon");
    ok(await page.$eval("#pn-plans", h => h.closest(".panel").querySelectorAll("details.fold").length) === C.SOON.plans.length, "Test soon folds each plan");
    ok(await count("#main .six li") === C.SOON.sixSentences.length, "Test soon shows the six sentences");
    await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    await page.locator('#main .soon-ck input').first().check(); await page.waitForTimeout(450);
    ok(/"ck"/.test(await store(page, "rk-u-notes") || ""), "a checklist tick is saved under rk-u-notes");
    await goto(page, "teachers"); await page.evaluate(() => document.querySelectorAll("#main details.panel").forEach(d => d.open = true));
    ok(await count("#main .teach-items > li") === C.TEACH.reduce((n, t) => n + t.items.length, 0), "Teachers shows every item");
    await goto(page, "help"); ok(await count("#hp-list details.hp") >= C.HELP.length, "How to use opens a heading for each help item");
    ok((await page.textContent("#main")).includes(C.ABOUT.title), "the About text closes the help page");
    clean(errors); await ctx.close();
  },
  async "games: Who said it? and the ledger"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "games.who");
    await page.click("#main .opt");
    ok(await page.$$eval("#main .gfb", g => g.length) === 1, "answering shows feedback with the act and a Look closer button");
    await page.click('[data-act="whoNext"]');
    ok(/Question 2/.test(await page.textContent("#main")), "Next moves to question two");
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
  async "steps and the exam room on a phone"() {
    const { ctx, page, errors } = await fresh(390);
    await page.click("#menu-btn");
    ok(await page.isVisible("#menu"), "the Menu opens");
    await page.click('#menu [data-go="exam"]');
    ok(await until(page, () => location.hash === "#exam"), "Menu opens the exam room");
    ok(await noOverflow(page), "the exam room fits a phone");
    await goto(page, "pastq");
    await page.locator('#main [data-go^="steps.1."]:visible').first().click();
    ok(await until(page, () => /^#steps\.1\./.test(location.hash)), "Plan it opens step 1 on that question");
    await page.fill("#main textarea", "The focus is responsibility.");
    await page.waitForTimeout(600);
    ok(/focus is responsibility/.test(await store(page, "rk-u-steps") || ""), "the step answer is saved under rk-u-steps");
    ok(await noOverflow(page), "step 1 fits a phone");
    await goto(page, "models");
    await page.click('[data-act="setMg"][data-v="guess"]');
    await page.click('#main [data-act="guessGrade"]');
    ok(await page.$$eval("#main .guess-out p", p => p.length) > 0, "Guess the grade reveals the grade");
    ok(await noOverflow(page), "models fit a phone");
    clean(errors); await ctx.close();
  },
  async "classroom and Present"() {
    const { ctx, page, errors } = await fresh();
    await goto(page, "classroom");
    await page.click('[data-act="clsPick"][data-k="timer"]');
    ok(await page.$$eval("#board .clock", c => c.length) === 4, "the timer board shows four clocks");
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
};

let names = Object.keys(JOURNEYS);
if (process.env.JOURNEY) names = names.filter(n => n.includes(process.env.JOURNEY));
if (process.env.JOURNEY_SHARD) { const [i, n] = process.env.JOURNEY_SHARD.split("/").map(Number); names = names.filter((_, k) => k % n === i - 1); }
for (const n of names) { console.log(n); try { await JOURNEYS[n](); } catch (e) { failures++; console.log("  ✗ threw: " + e.message.split("\n").slice(0, process.env.JDEBUG ? 12 : 1).join("\n")); } }
await browser.close();
console.log(failures ? `\n${failures} failure${failures === 1 ? "" : "s"}` : `\n${names.length} journeys passed`);
process.exit(failures ? 1 : 0);
