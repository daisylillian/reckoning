# Reckoning: content schema

All content lives in `src/content/`, one file per constant (the names below). Each file is a **fragment of one IIFE** (no `import`/`export`, no top-level `"use strict"`): plain `const` declarations only, loaded before the engine. A constant that is missing is treated as empty; the page still builds. Write in **standard British English**; use typographic apostrophes ’ and the en dash – in copy. Keep copy short, warm and concrete (a Year 11 reader).

## Golden rules
1. **Every quotation must be an exact substring of a `QUOTES[].text`.** The play is in copyright, so no full text is embedded; `QUOTES` is the only source. This covers: any text in « » or “ ” inside any content string (except `PASTQ[].q`, `EDNA[].how` and ids); fields named `quote`; and references (`qid`, `first`, `eg`, `key`, `earlier`, `later`, `q:"q07"`) which must be ids that exist. An ellipsis (`…`) may join two exact fragments. Single quotes ‘ ’ are not treated as quotation marks by the check, so use « » or “ ” for every quotation you want checked, and keep other uses of “ ” to real quotations. `npm run check:quotes` fails otherwise.
2. **Readings are labelled as readings** (“One reading:”, “Another reading:”, “Some critics argue”). AOs and marks are facts from Daisy’s AIC and Teaching files; paragraph shapes and timings are labelled advice.
3. Pupil-facing copy never says “for SEND/EAL pupils” or “lower attainers”. Practical adaptations belong in `TEACH` only.
4. No AI-isms (no all-caps eyebrows, no “delve”, “tapestry”, “unlock”, “dive into”, “elevate”, no “It’s not X, it’s Y”).
5. Level tags: pages show three Show levels. **Must know** is the core; **Useful** adds context and links; **Stretch** adds rival readings, a word to zoom on and a question to argue. The engine decides which part of a field shows at which level (see each field).

## `quotes.js`: `QUOTES`, the bank
```js
const QUOTES=[{id:"q01", text:"We are members of one body.",   // exact words; keep fragments short (under ~30 words)
  who:"inspector",      // birling | sybil | sheila | gerald | eric | inspector | eva | edna | sd (stage direction)
  act:3,                // 1 | 2 | 3
  moment:"The Inspector’s final speech",   // short locator, shown on the card
  sd:false,             // true for stage directions (then who is "sd")
  src:"notes",          // "notes": verbatim in Daisy’s AIC files · "check": a well-known line written from memory, to be checked against the class edition
  themes:["R","C"],     // the idea ids: one of R, C, W, Y, H (named in the IDEAS file)
  ex:{                  // Look closer. Every field below is required when ex is present
    says:"Plain meaning.",                         // Must know. Covered in Recall
    method:["rhetoric","imperative"],              // TERMS ids; each is shown with its definition (Must know)
    how:"How the method works here (AO2).",        // Must know
    context:"Context that changes the reading (AO3).",   // Useful
    arg:"A claim a pupil could use as a topic sentence.",   // the box is headed “It helps prove” (AO1), so do not repeat those words. Must know
    earlier:["q02"], later:["q09"],                // quote ids; Useful. May be empty lists
    into:"A model sentence a pupil can adapt, with exact quotations.",   // Useful, behind “tap to compare”
    rv:[{label:"One reading",text:"…"},{label:"Another reading",text:"…"}],   // Stretch: exactly two, each labelled
    w:{word:"members",note:"What the word does."},   // Stretch: the zoom word (must appear in the quotation)
    st:"A question to argue."                      // Stretch
  }}];
```
Aim for 50–70 quotations, every character and act covered. A quotation without `ex` appears everywhere but has no Look closer button. Ids are `q` plus digits.

## `people.js`: `PEOPLE`
```js
const PEOPLE=[{id:"sheila",           // inspector, birling, sybil, sheila, gerald, eric, eva, edna
  name:"Sheila Birling", also:"Miss Birling",
  nick:"A short epithet",                // card and page
  tag:"One witty line.",                 // shown on the card
  role:"What she is in the play.",
  arc:"changes",                         // changes | unchanged | between
  path:["spoilt","ashamed","independent"],   // one word for each act
  prop:"the ring",                       // an object really in the play (a tap target: data-egg="prop.<id>")
  first:"q03",                           // quote id: how Priestley first presents them
  summary:"…",
  byAct:{1:"…",2:"…",3:"…"},             // an array also works
  key:["q03","q20"],                     // quote ids
  readings:[{label:"One reading",text:"…"}],   // Useful
  stretch:"A question to argue.",        // Stretch
  foil:{id:"birling", why:"How each shows up the other."}}];   // a bare person id also works
```

## `acts.js`: `ACTS` and `CHAIN`
```js
const ACTS=[{n:1,                        // 1 | 2 | 3 | "end" (the telephone call); the route is #act.<n>
  title:"Act 1: the engagement dinner",
  onstage:["A beat.", {t:"A beat with a line.", q:"q02"}],   // beats: strings, or {t, q} to attach a quotation
  reveals:"What the audience learns (covered in Recall).",
  turning:"The turning point.",
  stage:["Stagecraft: lighting, the doorbell, the telephone, curtains …"],
  key:["q02","q03"],                     // quote ids
  irony:["Dramatic irony notes."],       // Useful
  stretch:"A question to argue."}];      // Stretch
const CHAIN=[{n:1, when:"September 1910", who:"birling", what:"What happened to Eva.",
  revealed:1,                            // the act it is revealed in (1 | 2 | 3 | "end")
  revealOrder:3, qid:"q22"}];            // its place in the order Priestley reveals it; n is its place in the order it happened; qid a line
const TIMELINE=[{when:"Late September 1910", what:"What happened.", why:"Why it matters."}];   // the Play page, Timeline panel
```
Eva’s story (check dates against the notes): Birling Sept 1910, Sheila Jan 1911, Gerald Mar–Sept 1911, Eric Nov 1911, Sybil spring 1912.

## `ideas.js`: `IDEAS`
```js
const IDEAS=[{id:"R", name:"Responsibility", line:"A short line.", summary:"…",
  through:[{act:1, moment:"Where it shows", qid:"q02"}],     // idea through the play, in order
  readings:[{label:"One reading",text:"…"}], stretch:"…", pastq:["pq01"]}];   // past question ids
```
Lines tagged with the idea’s id in `QUOTES[].themes` appear on the idea’s page.

## `context.js`: `CONTEXT`, `DYK`
```js
const CONTEXT=[{id:"titanic", era:"1912",   // 1912 | 1945 | priestley | form | after
  title:"The Titanic", fact:"…", why:"Why it matters in the play (AO3).", src:"notes"}];
const DYK=[{id:"d01", title:"A short title", text:"The fact.", label:"documented"}];   // label: how well documented (shown as a badge); strings also work
const DEBATES=[{id:"b1", q:"Was there one Eva Smith?", known:"What the evidence supports.", unknown:"What it does not settle, or what complicates it.", best:"A line you can defend."}];   // Ideas page, one fold each
const FIXES=[{wrong:"A common mix-up.", right:"The better version (covered in Recall)."}];   // Context page, Common mix-ups
```
Only facts in Daisy’s notes or that you are certain of.

## `exam.js`: `EXAM`, `LEVELS`, `PASTQ`, `DECODE`, `EXAMINER`, `FRAMES`, `EXPLODE`, `PRACTICE`, `MODEL_NOTE`, `MODELS`, `ESSAY`
```js
const EXAM={paper:{name:"…", facts:["…"]},          // a string or list also works
  aos:[{ao:"AO1", marks:12, means:"…"}, …],          // AO1–AO3 add up to 30; AO4 is separate
  note:"Shown under the AO table.", levels:"Shown above the levels table.",
  advice:[{label:"Advice, not an AQA rule", text:"…"}]};   // one label for all is shown once
const LEVELS=[{lvl:4, marks:"16–20", desc:"Plain-English summary.", key:"Clear"}];   // key: the level word (hidden by Recall)
const PASTQ=[{id:"2024-01", year:2024 /* or "Specimen" */, series:"June 2024", paper:"8702/2 Section A", n:"01", q:"The question.", focus:"…", verified:true, note:"Optional."}];
   // verified:false shows “Reported, not checked against the paper”; years sort newest first, Specimen last
const DECODE=[{n:1, part:"How does Priestley use…", means:"What it means.", ask:"A question to answer (a box follows).", slip:"A common slip (covered)."}];
const EXAMINER=[{year:"2025", says:"A summary of the report, in our words.", use:"How to use it."}];   // labelled as a summary, not a quotation
const FRAMES=[{label:"For a theme question", text:"Frames with [slots]."}];   // [slots] are marked
const EXPLODE=[{lens:"meaning", ask:"…"}];          // the five lenses: Exam room, Step 4 links, and the foot of Look closer
const PRACTICE={note:"Not AQA past questions.", items:[{g:"Characters", q:"…", bullets:["…"]}]};   // ids pr-01, pr-02 … in order; grouped by g
const MODEL_NOTE="Shown at the top of Model answers.";
const MODELS=[{qid:"2024-01", grade:6, text:"One paragraph.",
  ao:[{span:"exact words inside text", ao:"AO2", note:"Why."}],   // annotated; spans must be inside text
  lift:"What would lift it."}];
const ESSAY={qid:"2024-02", label:"One possible grade 9 model essay", note:"…", q:"…", plan:["…"],
  paras:[{kind:"Introduction", text:"…", ao:[{span, ao, note}]}], why:"Why it works."};   // Model answers, its own panel
```
Practice questions are never mixed with past questions: they have their own group in the Exam room and in Step by step, labelled “Practice, not an AQA past question”.

## `steps.js`: `STEPS`
```js
const STEPS=[{n:1, id:"read", title:"Read the question", tag:"A one-line motto (the lede).", what:["Do this.","Then this."],
  example:{pq:"2024-01",                 // a past question id
    lines:["Label: text", …],            // the label before a colon stays; the rest is covered by Recall (the first line stays open)
    moments:[{q:"q40", why:"Start: …"}], // optional: quotation cards with a reason each
    q:"q40"},                            // optional: the one line being exploded
  slip:"A common slip.", teacher:"A teacher note (Useful)."}];
```
Step ids drive the “More help for this step” links (`read`, `stance`, `moments`, `closer`, `write`, `stretch`).

## `glossary.js`: `TERMS`
`const TERMS={"dramatic-irony":{term:"Dramatic irony", g:"Language", def:"…", eg:"q07", use:"A sentence using it about that line."}, …}`. The Glossary page (`#glossary`) groups by `g`. Ids are what `ex.method` uses. Cover dramatic irony, stage direction, entrance and exit, cliffhanger, mouthpiece, morality play, well-made play, cyclical structure, foil, euphemism, imperative, rhetoric, hyperbole and so on.

## `games.js`
```js
const WHOSAID=["q01","q02"];                         // quote ids
const WHOSAID_HINTS={q08:"A hint, shown before answering."};
const ORDER={note:"Caption for the both-orders grid.", happened:["birling",…], revealed:["birling",…],
  items:[{id:"birling", label:"Birling sacks Eva", clue:"…", when:"…", act:1, qid:"q22"}], why:"Why Priestley reveals it in this order."};
const LEDGER=[{id:"birling", who:"Arthur Birling", did:"…", power:"…", prompts:["…"], rv:[{label,text},{label,text}], share:"The kind of harm."}];
const INTERROGATE=[{qid:"q02", ask:"What the Inspector asks about the line.", model:"A model answer to reveal."}];
const TRUEFALSE=[{s:"A claim.", a:false, why:"Why."}];
```
Without ORDER the chain game is made from CHAIN; without LEDGER the five the Inspector questions are used.

## `soon.js`: `SOON`
`const SOON={intro, plans:[{id:"ten"|"thirty"|…, title, tag, steps[]}], sixSentences[], doNow:[{q,a}], recall:[{id,prompt,answer}], five:[quote ids], checklist[], panic[]}`. Every part is optional. `ten` and `thirty` plans get a timer.

## `teachers.js`: `TEACH`
`const TEACH=[{k:"starters", h:"Lesson starters", note:"…", items:[{t:"Title", how:"How."}]}, …]`. Practical adaptations for SEND and EAL pupils go here and nowhere else.

## `help.js`: `HELP`, `ABOUT`
`const HELP=[{id:"what", title:"…", body:["paragraph", …]}]` (filterable on How to use); `const ABOUT={title, body:[…]}` closes that page.

## `secrets.js`: `EDNA` (Edna’s list)
```js
const EDNA=[{id:"s01", riddle:"A riddle (no spoilers).", how:"type", arg:"unsinkable", hint:"A hint (Edna’s list).", qid:"q11" /* optional */, reveal:"What the pupil learns, tied to a real line."}];
```
The content says which secrets exist; the engine implements the mechanics (`eggMech` in `src/features/secrets.js`). `how` is one of:

| `how` | Mechanic |
|---|---|
| `type` | `arg` typed anywhere on the page (outside a box), or into Search then Enter. Case and punctuation ignored; `a\|b` gives two words |
| `bell3` | Tap the doorbell in the masthead `arg` times (default 3). The first ring ever also switches the lighting |
| `ring-return` | Take Sheila’s ring on her page, hand it back on Gerald’s |
| `photo-each` | Take the Inspector’s photograph on the People page, show it to Birling, Sybil, Sheila, Gerald and Eric |
| `phone-last` | The telephone rings once every other secret is found; answer it |
| `edna-corner` | Edna looks in from the corner of the page a few pages into a visit; tap her |
| `flicker` | Tap the lamp on the title page (the lighting flickers) |
| `morning` | In Settings, switch Morning on, then off (sets `html[data-morning]` while on) |
| `hold-eva` | Press and hold Eva’s empty mount on her page for 1.5 seconds (Enter or Space held works too) |
| `props-all` | Tap the prop line (“On stage with them”) on `arg` different people’s pages (default: all) |

Older forms still work (used by the test fixture): `type:word`, `tap:<target>`, `visit:<route>`, `look:<quote id>`, `evening`, and `word`/`words`/`target`. Tap targets: `brand`, `footer`, `lamp`, `title`, `title.<route>`, `prop.<id>`, `mount.<id>`, `q.<quote id>`, `bell`. Found ids are kept in `U.eggs`.

## Ids and checks
- Idea ids: `R`, `C`, `W`, `Y`, `H`. Person ids: inspector, birling, sybil, sheila, gerald, eric, eva, edna.
- `tools/check.mjs` enforces: unique quote ids; `who`, `act`, `src` valid; `ex` complete (with `w.word` inside the quotation and every `method` in `TERMS`, `earlier`/`later` existing); every reference exists; every quoted string is in the bank; every `MODELS[].qid` exists in `PASTQ` and every `ao[].span` is inside its text; every secret’s `how` is one the engine implements (typed ones need `arg`, only one `phone-last`); and the shapes of TIMELINE, DEBATES, FIXES, LEVELS, EXAMINER, FRAMES, EXPLODE, DECODE, PRACTICE, ESSAY (spans inside paragraphs), STEPS examples (`pq` in PASTQ), ORDER (happened and revealed list every item), LEDGER (person ids), WHOSAID_HINTS, TEACH and HELP.
