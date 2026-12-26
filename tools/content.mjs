// Loads src/content/*.js the way the page does (one scope), for the checks. Returns {C, files}.
import { readFileSync, readdirSync } from "node:fs";
const ROOT = new URL("../", import.meta.url).pathname;
export const NAMES = ["QUOTES", "HEARS", "NEXTUP", "YEAR_DAYS", "ACT_NOTES", "PEOPLE", "ACTS", "CHAIN", "IDEAS", "CONTEXT", "BETWEEN", "PHOTO", "QMAKE", "MINUTE","TOUCH","KINDS","STAIRS","TABLEAUX","SCENE_LINES","WAYS","CTX_LINES","GAS","STUCK","ASKS","STAND","MOMENTS","SAID","ALIBI", "REHEARSE", "RESOLVE", "ASKME", "DYK", "EXAM", "PASTQ", "DECODE", "MODELS", "STEPS", "TERMS", "WHOSAID", "ORDER", "LEDGER", "INTERROGATE", "TRUEFALSE", "SOON", "TEACH", "EDNA", "HELP", "TIMELINE", "DEBATES", "FIXES", "LEVELS", "EXAMINER", "FRAMES", "EXPLODE", "PRACTICE", "MODEL_NOTE", "ESSAY", "WHOSAID_HINTS", "ABOUT", "QUIPS", "NOWUSE", "CNOTES", "WEIGH", "CLINIC", "RIVALS", "ARCS", "ARC_STOPS", "RELATIONS", "THESIS", "UPGRADES", "REVISE_TASKS", "AOCHECK", "PINKHARD", "SEATING", "DIRECT", "WHOAMI", "HINGES", "CLS_DEBATES", "GAPLINES", "SBS_STEPS", "SBS_SPINE", "SBS_PEOPLE", "SBS_IDEAS", "SBS_Q", "SBS_ESSAY", "SBS_TEACH", "KNOWS", "ECHOES", "NEWQ", "CASEBOARD", "BLACKOUT", "POSTER", "PRINTS", "RESOURCES", "PICKS", "PQ_ABOUT", "SLIP_JOBS", "SLIPS", "ENDS", "PROOF", "CHOICE", "LINKS", "SCALES", "DIRECTIONS", "SCENES", "SCENE_ACT", "POST", "ADS", "HEARD", "BEFORE", "PACK", "WEEK", "LESSONS", "PLAIN", "TERMS_CORE"];
export function loadContent() {
  const CONTENT = process.env.CONTENT_DIR ? process.env.CONTENT_DIR.replace(/\/?$/, "/") : ROOT + "src/content/";
  const files = readdirSync(CONTENT).filter(f => f.endsWith(".js")).sort();
  const code = files.map(f => readFileSync(CONTENT + f, "utf8")).join("\n;\n");
  const C = new Function(code + "\nreturn {" + NAMES.map(n => `${n}:typeof ${n}!=='undefined'?${n}:undefined`).join(",") + "}")();
  return { C, files };
}
