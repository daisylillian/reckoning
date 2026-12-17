// Copies the shared files from revision-kit into this site, and checks that nobody has edited them here.
// Kit file from revision-kit: change it there, then run `npm run sync-kit` in each site. `npm run kit-check` fails on local edits.
// Run: npm run sync-kit                 (copies the kit in from ../revision-kit, or from the folder in KIT=…)
//      npm run sync-kit -- <kit folder>  (the same, from that folder)
//      npm run kit-check                 (needs no kit: fails if a kit file here differs from what the last sync wrote)
// The kit lists its files in kit.json: "owned" files are always replaced; "seeded" files are copied only when the
// site has none, then belong to the site. kit.lock.json records the kit version and a hash of every owned file.
// Plain Node, no dependencies. Files are copied as bytes, so no line endings change.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const LOCK = join(ROOT, "kit.lock.json");
const SCRIPTS = { "sync-kit": "node tools/sync-kit.mjs", "kit-check": "node tools/sync-kit.mjs --check", "check:a11y": "node tools/build.mjs && node tools/check-a11y.mjs" };
const hash = buf => createHash("sha256").update(buf).digest("hex").slice(0, 16);
const read = p => { try { return readFileSync(p); } catch { return null; } };
const args = process.argv.slice(2);

if (args.includes("--check")) {
  const lock = read(LOCK);
  if (!lock) { console.log("kit-check: no kit.lock.json. Run npm run sync-kit first."); process.exit(1); }
  const { version, files } = JSON.parse(lock);
  const bad = Object.entries(files).filter(([p, h]) => { const b = read(join(ROOT, p)); return !b || hash(b) !== h; }).map(([p]) => p);
  if (bad.length) {
    console.log(`kit-check: FAILED. ${bad.length} kit file${bad.length === 1 ? "" : "s"} changed here since kit ${version}:`);
    for (const p of bad) console.log("  " + p);
    console.log("Make the change in revision-kit instead, then run npm run sync-kit in every site.");
    process.exit(1);
  }
  console.log(`kit-check: all ${Object.keys(files).length} kit files match kit ${version}.`);
  process.exit(0);
}

const KIT = resolve(ROOT, args.find(a => !a.startsWith("--")) || process.env.KIT || "../revision-kit");
const kitJson = read(join(KIT, "kit.json"));
if (!kitJson) {
  console.log(`sync-kit: no kit at ${KIT}.`);
  console.log("Clone daisylillian/revision-kit next to this site, or pass its folder: npm run sync-kit -- <folder>");
  process.exit(2);
}
const kit = JSON.parse(kitJson);
let commit = "";
try { commit = execFileSync("git", ["rev-parse", "--short", "HEAD"], { cwd: KIT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim(); } catch {}

const old = read(LOCK) ? JSON.parse(read(LOCK)) : { files: {} };
const files = {}, changed = [], seeded = [];
for (const p of kit.owned) {
  const src = readFileSync(join(KIT, "site", p)), dest = join(ROOT, p), cur = read(dest);
  if (cur && old.files[p] && hash(cur) !== old.files[p] && !cur.equals(src)) {
    console.log(`sync-kit: ${p} was edited in this site since the last sync; replacing it with the kit's copy.`);
  }
  if (!cur || !cur.equals(src)) { mkdirSync(dirname(dest), { recursive: true }); writeFileSync(dest, src); changed.push(p); }
  files[p] = hash(src);
}
for (const p of kit.seeded || []) {
  const dest = join(ROOT, p);
  if (existsSync(dest)) continue;
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, readFileSync(join(KIT, "site", p)));
  seeded.push(p);
}
const gone = Object.keys(old.files).filter(p => !kit.owned.includes(p));
// rewrite the lock only when the kit version or a file changed, so a sync that changes nothing leaves no diff
if (old.version !== kit.version || JSON.stringify(old.files) !== JSON.stringify(files)) {
  writeFileSync(LOCK, JSON.stringify({ kit: "daisylillian/revision-kit", version: kit.version, commit, files }, null, 2) + "\n");
}

const pkgPath = join(ROOT, "package.json"), pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
const missing = Object.entries(SCRIPTS).filter(([k, v]) => pkg.scripts?.[k] !== v);
if (missing.length) {
  pkg.scripts = { ...pkg.scripts, ...Object.fromEntries(missing) };
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
  console.log("sync-kit: added to package.json scripts: " + missing.map(([k]) => k).join(", "));
}

console.log(`sync-kit: kit ${kit.version}${commit ? ` (${commit})` : ""}. ${changed.length} of ${kit.owned.length} kit files updated${changed.length ? ":" : "."}`);
for (const p of changed) console.log("  " + p);
if (seeded.length) { console.log("Started from the kit's templates (now this site's own):"); for (const p of seeded) console.log("  " + p); }
if (gone.length) { console.log("No longer in the kit (kept here; delete them if nothing uses them):"); for (const p of gone) console.log("  " + p); }
if (changed.length || seeded.length) console.log("Next: npm run verify and the quick checks, then commit these files with kit.lock.json.");
