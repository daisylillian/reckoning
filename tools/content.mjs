// Loads src/content/*.js the way the page does (one scope), for the checks. Returns {C, files}.
import { readFileSync, readdirSync } from "node:fs";
const ROOT = new URL("../", import.meta.url).pathname;
export const NAMES = ["QUOTES", "PEOPLE", "ACTS", "CHAIN", "IDEAS", "CONTEXT", "DYK", "EXAM", "PASTQ", "DECODE", "MODELS", "STEPS", "TERMS", "WHOSAID", "ORDER", "LEDGER", "INTERROGATE", "TRUEFALSE", "SOON", "TEACH", "EDNA", "HELP", "TIMELINE", "DEBATES", "FIXES", "LEVELS", "EXAMINER", "FRAMES", "EXPLODE", "PRACTICE", "MODEL_NOTE", "ESSAY", "WHOSAID_HINTS", "ABOUT"];
export function loadContent() {
  const CONTENT = process.env.CONTENT_DIR ? process.env.CONTENT_DIR.replace(/\/?$/, "/") : ROOT + "src/content/";
  const files = readdirSync(CONTENT).filter(f => f.endsWith(".js")).sort();
  const code = files.map(f => readFileSync(CONTENT + f, "utf8")).join("\n;\n");
  const C = new Function(code + "\nreturn {" + NAMES.map(n => `${n}:typeof ${n}!=='undefined'?${n}:undefined`).join(",") + "}")();
  return { C, files };
}
