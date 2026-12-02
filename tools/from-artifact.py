"""Turn a saved copy of the live artifact (Artifact tool, action "read") back into a plain page.

Kit file from revision-kit: change it there, then run `npm run sync-kit` in each site. For the usual check, prefer
`npm run live-check -- <saved file>`, which also says which commit is live.

The artifact host wraps the page in its own skeleton (<!doctype html><html><head>…</head><body> … </body></html>).
This strips that wrapper so the result can be compared with dist/. Never copy it over the built page: change src/ and rebuild.

Usage: python3 tools/from-artifact.py <saved-artifact.html> <out.html>
"""
import json, os, sys
if len(sys.argv) < 3: sys.exit("Usage: python3 tools/from-artifact.py <saved-artifact.html> <out.html>")
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
site = json.load(open(os.path.join(root, "package.json"), encoding="utf-8"))["name"]
first = open(os.path.join(root, "dist", site + ".html"), encoding="utf-8").readline().rstrip("\n")
src = open(sys.argv[1], encoding="utf-8").read()
start = src.find(first)
if start < 0:
    sys.exit(f"No {first} found: is this the right file?")
end = src.rfind("</body></html>")
body = src[start:end if end > start else len(src)]
out = sys.argv[2]
open(out, "w", encoding="utf-8").write(body)
print(f"Wrote {out} ({len(body):,} characters)")
