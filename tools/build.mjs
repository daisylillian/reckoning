// Builds dist/<site>.html from the pieces listed in src/manifest.txt. <site> is the "name" in package.json.
// Kit file from revision-kit: change it there, then run `npm run sync-kit` in each site. `npm run kit-check` fails on local edits.
// Run: node tools/build.mjs            (writes dist/<site>.html)
//      node tools/build.mjs --verify   (fails unless dist/<site>.html is exactly what the build gives now)
// Plain Node, no dependencies. Files are read and written as bytes, so no line endings or encodings change.
// Manifest lines: a path inserts that file byte for byte; a path ending in /*.css or /*.js inserts every such file in
// that folder, sorted by name (so a content or art piece can be added or replaced without touching the manifest);
// a line starting ">" is literal text; "#" starts a comment; "= NAME folder" writes `const NAME={file:"data:…"}` holding every
// image in that folder (webp, png, jpg, svg) as a data URI, keyed by its name without the extension.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, extname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
export const SITE = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).name;
export const PAGE = `dist/${SITE}.html`;
const OUT = join(ROOT, PAGE);

export function build(opts = {}) {
  const manifest = readFileSync(join(ROOT, "src", "manifest.txt"), "utf8").split("\n");
  const parts = [];
  for (const line of manifest) {
    if (line === "" || line.startsWith("#")) continue;
    if (line.startsWith(">")) {
      parts.push(Buffer.from((line.startsWith("> ") ? line.slice(2) : line.slice(1)) + "\n", "utf8"));
    } else if (line.startsWith("= ")) {
      const [, name, dir] = line.match(/^= (\w+) (\S+)$/) || [];
      if (!name) throw new Error("manifest: unsupported line " + line);
      const MIME = { ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".svg": "image/svg+xml" };
      const files = readdirSync(join(ROOT, dir)).filter(f => MIME[extname(f)]).sort();
      const body = files.map(f => JSON.stringify(f.slice(0, -extname(f).length)) + ":\"data:" + MIME[extname(f)] + ";base64," + readFileSync(join(ROOT, dir, f)).toString("base64") + "\"").join(",\n");
      parts.push(Buffer.from(`const ${name}={\n${body}};\n`, "utf8"));
    } else if (opts.contentDir && line === "src/content/*.js") {
      // test fixtures: build with another folder of content, same engine and look
      for (const f of readdirSync(opts.contentDir).filter(f => f.endsWith(".js")).sort()) parts.push(readFileSync(join(opts.contentDir, f)), Buffer.from("\n"));
    } else if (line.includes("*")) {
      const m = line.match(/^(.*)\/\*(\.\w+)$/);
      if (!m) throw new Error("manifest: unsupported pattern " + line);
      const files = readdirSync(join(ROOT, m[1])).filter(f => f.endsWith(m[2])).sort();
      for (const f of files) parts.push(readFileSync(join(ROOT, m[1], f)), Buffer.from("\n"));
    } else {
      parts.push(readFileSync(join(ROOT, line)));
    }
  }
  return Buffer.concat(parts);
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain && process.argv.includes("--verify")) {
  const built = build();
  let current;
  try { current = readFileSync(OUT); } catch { current = Buffer.alloc(0); }
  if (built.equals(current)) {
    console.log(`verify: ${PAGE} is identical to the build (${built.length.toLocaleString("en-GB")} bytes)`);
  } else {
    console.log(`verify: FAILED. ${PAGE} is not the current build. Run: npm run build`);
    process.exit(1);
  }
} else if (isMain) {
  const built = build();
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, built);
  console.log(`built ${PAGE} (${built.length.toLocaleString("en-GB")} bytes)`);
}
