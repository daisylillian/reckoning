// Compares a saved copy of the live artifact with the built page, and says which build is live.
// Kit file from revision-kit: change it there, then run `npm run sync-kit` in each site. `npm run kit-check` fails on local edits.
// 1. Read the live artifact with the Artifact tool (action "read"); it saves the page to a file.
// 2. npm run live-check -- <saved-artifact.html>
// Answers one of: live matches dist/ on this branch; live matches an earlier commit (merged but not yet live:
// lists the commits since); or live matches no recent build (stop: commit the live page as live-copy.html first,
// with --save, then find the change in src/). Never copy the live page over dist/.
import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).name;
const PAGE = `dist/${SITE}.html`;
const saved = process.argv.slice(2).find(a => !a.startsWith("--"));
if (!saved) {
  console.log("Usage: npm run live-check -- <saved-artifact.html> [--save]");
  try { const s = JSON.parse(readFileSync(join(ROOT, "site.json"), "utf8")); console.log(`Live: ${s.live}\nTest: ${s.test}`); } catch {}
  process.exit(2);
}

// the artifact host wraps the page in its own skeleton; the page starts at its <title> line and ends before </body></html>
const dist = readFileSync(join(ROOT, PAGE), "utf8");
const first = dist.slice(0, dist.indexOf("\n"));
const src = readFileSync(saved, "utf8");
const start = src.indexOf(first);
if (start < 0) { console.log(`live-check: ${first} not found in ${saved}. Is this the right artifact?`); process.exit(2); }
const end = src.lastIndexOf("</body></html>");
const live = src.slice(start, end > start ? end : src.length);
const same = (a, b) => a.replace(/\n+$/, "") === b.replace(/\n+$/, "");
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 64 << 20 });

if (same(live, dist)) { console.log(`live-check: live matches ${PAGE} on this branch.`); process.exit(0); }
const commits = git("log", "--format=%h", "-40", "--", PAGE).trim().split("\n").filter(Boolean);
for (const [i, c] of commits.entries()) {
  if (same(live, git("show", `${c}:${PAGE}`))) {
    console.log(`live-check: live is the build from ${git("log", "-1", "--format=%h %s (%ad)", "--date=short", c).trim()}.`);
    console.log(`Merged but not yet live (${i} commit${i === 1 ? "" : "s"} changing the page since):`);
    console.log(git("log", "--format=  %h %s", `${c}..HEAD`, "--", PAGE).trimEnd() || "  (none on this branch)");
    process.exit(0);
  }
}
console.log(`live-check: live matches no build in the last ${commits.length} commits that changed ${PAGE}.`);
if (process.argv.includes("--save")) { writeFileSync(join(ROOT, "live-copy.html"), live); console.log("Saved the live page as live-copy.html: commit it before any other work."); }
else console.log("Stop: run again with --save, commit live-copy.html, then find the change in src/.");
process.exit(1);
