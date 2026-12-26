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
  src:"notes",          // "notes": verbatim in Daisy’s AIC files · "text": checked word for word against a full printed text of the play · "check": a well-known line written from memory, to be checked against the class edition
  core:true,           // optional: a core line (◆ on the card, the Core lines only filter); about sixteen lines that answer the most questions
  themes:["R","C"],     // the idea ids: one of R, C, W, Y, H (named in the IDEAS file)
  ex:{                  // Look closer. Every field below is required when ex is present
    says:"Plain meaning.",                         // Must know. Covered in Recall
    method:["rhetoric","imperative"],              // TERMS ids; each is shown with its definition (Must know)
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

**Plain first.** `ACTS[].onstage` is the Must know version (short sentences, what happens and nothing else) and `ACTS[].detail`, line for line beside it, is what Useful adds. `IDEAS[].plain` and `PEOPLE[].plain` do the same for `summary`. Write the plain one for somebody who has seen the play once.

## `people.js`: `PEOPLE`
```js
const PEOPLE=[{id:"sheila",           // inspector, birling, sybil, sheila, gerald, eric, eva, edna
  name:"Sheila Birling", also:"Miss Birling",
  nick:"A short epithet",                // card and page
  tag:"One witty line.",                 // shown on the card
  role:"What she is in the play.",
  arc:"changes",                         // changes | unchanged | between | unseen (Eva)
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
const CONTEXT=[{id:"c-titanic", era:"1912",   // 1912 | 1945 | priestley | form | after
 core:1,                 // shows at Must know
 title:"The Titanic", fact:"What was true.", why:"What it does in the play.",
 care:"A common overstatement to avoid (Useful).", use:"One sentence with the fact worked in, quoting a bank line."}];
const BETWEEN=[{y:1926.3, t:"General Strike", c:"c-labour"}];   // the line of years; w:1 and to: for a war, dn:1 to write it below the line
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
const EXAMINER=[{year:"2025", asked:"The two questions, in a few words", worked:["What stronger answers did, in our words"], slipped:["What lost marks"], use:"How to use it."}];   // labelled as a summary, not a quotation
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
`const TERMS={"dramatic-irony":{term:"Dramatic irony", g:"Language", def:"…", eg:"q07", use:"A sentence using it about that line."}, …}`. The Glossary page (`#glossary[.<term>]`) groups by `g`; a picture for each group is in `GL_SYM` (`src/features/words.js`). `TERMS_CORE` lists the ids shown at Must know; the rest appear from Useful. The meaning is also the question in Name the method, with the word itself blanked, so do not give the answer away in other words. Ids are what `ex.method` uses. Cover dramatic irony, stage direction, entrance and exit, cliffhanger, mouthpiece, morality play, well-made play, cyclical structure, foil, euphemism, imperative, rhetoric, hyperbole and so on.

## `games.js`
```js
const WHOSAID=["q01","q02"];                         // quote ids
const WHOSAID_HINTS={q08:"A hint, shown before answering."};
const ORDER={note:"Caption for the both-orders grid.", happened:["birling",…], revealed:["birling",…],
  items:[{id:"birling", label:"Birling sacks Eva", clue:"…", when:"…", act:1, qid:"q22"}], why:"Why Priestley reveals it in this order."};
const LEDGER=[{id:"birling", who:"Arthur Birling", did:"…", power:"…", prompts:["…"], rv:[{label,text},{label,text}], share:"The kind of harm."}];
const INTERROGATE=[{qid:"q02", ask:"What the Inspector asks. It opens with the person’s name (Mr Birling, … / Inspector, …), which decides who sits in the chair.", model:"An honest answer in their voice (made up, and the page says so).", shows:"What the line shows, for an essay."}];
const TRUEFALSE=[{s:"A claim.", a:false, why:"Why.", pic:"2.2"}];   // pic: a moment (act.number) or a context card id
```
Without ORDER the chain game is made from CHAIN; without LEDGER the five the Inspector questions are used.

## `soon.js`: `SOON`
`const SOON={intro, plans:[{id:"ten"|"thirty"|"night"|"morning", title, tag, run:[[minutes, heading, what to do, part]]}], calm[], sixSentences[], doNow:[{q,a}], recall:[{id,prompt,answer}], five:[quote ids], checklist[], panic[]}`. `part` is a key of `SOON_PART` in `soon-planner.js` (`six`, `donow.N`, `five`, `lines`, `chain`, `words`, `who`, `plan.N`, `draft`, `calm`, `sleep`); a step of 0 minutes has no timer.

## `teachers.js`: `TEACH`
`const TEACH=[{k:"starters", h:"Lesson starters", note:"…", items:[{t:"Title", how:"How."}]}, …]`. Practical adaptations for SEND and EAL pupils go here and nowhere else.

## `help.js`: `HELP`, `ABOUT`
`const HELP=[{id:"what", g:"Start here", title:"…", body:["paragraph", …]}]` (filterable on How to use, which opens over the page you are on); items with the same `g` sit under one heading, in the order the groups first appear (Hereafter’s order: Start here, Quotations, the play and its people, revision and the exam, finding your way); no `g` means “More”. `const ABOUT={title, body:[…]}` closes the guide.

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
| `dim` (older name `flicker`) | Tap the lamp on the title page (the lighting dims gently; nothing flashes) |
| `tap` | Tap the target named in `arg` (`brand`, `footer`, `lamp`, a prop, …) |
| `visit` | Open the page named in `arg` (a route such as `context`) |
| `look` | Look closer at the quotation id in `arg` |
| `evening` | Open the site in the evening hours |
| `ledger-equal` | In the ledger game, move every slider to the same place and show the readings |
| `perfect-who` | Finish Who said it? with every answer right |
| `direct-all` | Make every choice in Direct it |
| `quiz-ins` | Which character are you? with five answers that point at the Inspector (the joke card) |
| `morning` | In Settings, switch Morning on, then off (sets `html[data-morning]` while on) |
| `hold-eva` | Press and hold Eva’s empty mount on her page for 1.5 seconds (Enter or Space held works too) |
| `props-all` | Tap the prop line (“On stage with them”) on `arg` different people’s pages (default: all) |

Older forms still work (used by the test fixture): `type:word`, `tap:<target>`, `visit:<route>`, `look:<quote id>`, `evening`, and `word`/`words`/`target`. Tap targets: `brand`, `footer`, `lamp`, `title`, `title.<route>`, `prop.<id>`, `mount.<id>`, `q.<quote id>`, `bell`. Found ids are kept in `U.eggs`.

## Newer content files (engine overhaul)
Each is one plain `const` per name, listed in `tools/content.mjs` `NAMES`, with a guarded alias in `src/core/02-data.js`; a missing file means the feature hides itself. `npm run check` tests their shape, and every quotation inside them must be a bank substring (use ‘ ’ for non-bank phrases).
- `support.js`: `QUIPS` (toast lines by moment: seal, keep, read, strike …), `NOWUSE` (a task offered after each game), `CNOTES` (content notes, shown only when the pupil turns them on).
- `argue.js`: `WEIGH` (a claim, three `lines` of qids with one `against`, shown in a shuffled order, so `why` must not say “the third line”; why, a fairer claim), `CLINIC` (`bad`, `over`: the words in it that go too far, `fix`, `why`), `RIVALS` (a question, readings `a` and `b`, evidence lines tagged `a`, `b` or `both`).
- `arcs.js`: `ARC_STOPS` (five points), `ARCS` (per person, a 0 to 10 reading at each point), `RELATIONS` (who is tied to whom, and how).
- `write.js`: `THESIS` (stems), `UPGRADES` (a weak sentence and a better one), `REVISE_TASKS`, `AOCHECK` (scan words, not a mark: `ctx` dates, laws and conditions only, `method` real terms only, no words of ideas).
- `playgames.js`: `GAPLINES` (`qid`, `word`, three `near` words that would fit, `why` Priestley’s does more), `PINKHARD`, `SEATING` (moments, facts from acts.js), `DIRECT` (choices with `short`, `wait` (the stage before a choice) and options `k`, `label`, `see` (the stage after it), `effect`), `WHOAMI` (questions, characters, `ins` the joke result).
- `classroom.js`: `HINGES` (one right answer and three mistakes pupils really make, with `no[]` saying what to do about each and `again {go,see,q,a}`, a place to go back to and a second question; options are shown shuffled, so a `why` must never name an option by letter or position), `CLS_DEBATES`.
- Quotations: each `QUOTES` entry may carry `lens:{m,i,f,a,l}` (a model note per lens: Meaning, Imagery, Feeling, Writer’s aims, Link) and `ask:{m,i,f,a,l}` (the guiding question per lens). Until some exist the check only notes the gap; once one entry has them every entry with `ex` must.

## `evidence.js`: `PICKS`, `LINKS`
```js
const PICKS=[{pq:"2024-01",                       // a PASTQ id; one entry per past question
  best:[{id:"q04",role:"Above her husband",why:"…"}, …],   // exactly three: the guide’s picks, with a short role and why
  alt:[{id:"q43",why:"…"}],                        // optional: lines that also serve well (count as strong)
  trap:{id:"q44",why:"…"},                         // one line that looks right and does less, and why
  other:["q14","q23","q56"]}];                     // the rest: eight different lines in all
const LINKS=[{a:"q11",b:"q55",kind:"A contrast",how:"…"}];   // a before b in the bank; none should repeat an ECHOES pair (ECHOES also has `same`: the words that come back, one phrase from each line)
```
Used by Pick the evidence (`games.pick[.<past question id>]`, and a Pick evidence button on each past question) and Link it (`games.link`). `npm run check:views` checks the ids, the eight lines and the order of each pair.

## `sbs.js`: Step by step (`SBS_*`)
Plain-English, chunked content for the calmer route (no “SEND”, “EAL” or “lower attainers”). Quotations follow the golden rules: `quote` and `learn` are short exact phrases of the bank entry named by `qid`; “ ” inside any string must be in the bank; a `[[word]]` marks a gap in a model sentence.
```js
const SBS_STEPS=[{id:"story", n:1, t:"Story", h:"…", goal:"…", short:["3 short lines"], chk:["3 ticks"], chk5:"a tick for a 5", words:[["word","meaning"]]}];   // five: story people ideas quotes essay
const SBS_SPINE=[{id:"dinner", act:1, t:"…", people:["birling"], ev:"What happens", who:"How the people are", idea:["C","H"], qid:"q11", quote:"exact phrase"}];   // 8 to 10 moments
const SBS_PEOPLE=[{id:"sheila", who:"…", wants:"…", end:"…", change:"yes|no|little", how:"…"}];
const SBS_IDEAS=[{id:"R", one:"One sentence.", more:"…", ask:"…", see:["spine ids"], who:["people ids"], qids:["q54"], words:[["word","meaning"]]}];   // five
const SBS_Q=[{qid:"q13", tier:"m|u|x", quote:"exact phrase", learn:"short part to learn", say:"what it says", k:[["word","meaning"]],
  L:{m:[question, model], i:[…], f:[…], a:[…], l:[…]},   // the five lenses, plain words
  w:"model sentence", gap:"the same with [[gaps]]", use:[["R","how it helps"]], up:"for a 5 (Stretch)"}];   // 12 to 15, about 6 / 5 / 3
const SBS_ESSAY={read:{do,words,answer}, pick:{do,note}, jobs:[{k:"p|e|x|l", n, d, st}], open, end, check:[…], stuck:[[problem, help]], context};
const SBS_TEACH={intro, how:[…], steps:{story:"…"}, diag:[[symptom, quick check, goes to (label), step id]], sessions:[[n, step, what]], more};
```
`tools/check.mjs` checks every reference, that each phrase is inside its bank entry, the five lenses, gaps, tiers, counts, and the banned words.

## `scales.js`: `SCALES`; `directions.js`: `DIRECTIONS`
`SCALES`: eight practice questions (`id`, `claim`, and `yes` and `no`, the two judgements) with six bank lines each and the side each one helps (`f` for, `a` against, `e` either). `tools/check.mjs` checks the ids and sides. `DIRECTIONS`: page name to a stage direction in this guide's own words; no quotations.

## The Christmas-round tools
- `post.js`: `POST` (`id`, `a` the latest act it needs, `sec`, `h`, `t`, `left`). In `t`, `[right as printed]` and `[wrong>right|where the play says so]`; exactly four errors and at least three sound facts. No quotation marks in the copy, because none of it is from the play. `ADS`: small ads, three a day.
- `heard.js`: `HEARD` (`q` bank id, `then`, `facts` three, `k` the one that matters, `now`, `use`).
- `before.js`: `BEFORE` (`a` and `b` bank ids in play order, three `say` with `k` the best and `no` for the others, `wa` and `wb` words worth choosing, `cmp`, `push`, `turn`).
- `pack.js`: `PACK`, past question id to every bank line that would earn its place. Add a line here when a past question is added. A judgement, never described as AQA's.
- `actnotes.js`: `ACT_NOTES`, the teacher’s page for each act (`aim`, `read`, `care`, `slips` of `t` and `fix`, `ask`, `go` and `gl`, `light`, `far`). A slip is a pupil’s wrong idea in plain words, without quotation marks.
- `qmaker.js`: `QMAKE`, the parts of Make a question (`people` with `use` and `far`, `ideas`, `alone`, `kinds`). A question’s id is its keys (`mk-far-sheila-strong`) and plans are saved under it, so never rename a key.
- `minute.js`: `MINUTE`, the charges in Sixty seconds (`who`, `by`, `charge`, `get` three things to get in, `use` bank ids, `ban` a word they may not say, `start`, `back` the second question, `after`). The charges are made up from what happens in the play and the page says so. Nobody speaks for Eva.
- `touch.js`: `TOUCH`, one entry for each act (`1`, `2`, `3`, `end`): `btn`, `happen`, `q`, `see`, `far`.
- `kinds.js`: `KINDS` (four `ex` each, with `keep` and `why`; some kept and some changed) and `SAID` (`words` must be exactly what the reviewer wrote, without quotation marks; `src` shown as `where`).
- `alibi.js`: `ALIBI`, five sentences each with a note; the note begins with True for every sentence but the `lie`; `half` is true but hides something (`hides`); the first of `proof` is the right one.
- `stand.js`: `STAND`, six points in the evening. `p` gives each person `x` (3 to 97, across the room), `f` (1 right, -1 left), `t` (one plain sentence) and `q` (a line that shows it, when there is one); `out:1` is out of the room, and a person left out is not in the picture. `look` is who the picture opens on.
- `stairs.js`: `STAIRS`, one entry for each act (`1`, `2`, `3`, `end`) with five questions in rising order: `q`, a hint `h` and an answer `a`. From the third question on the page calls it one good answer.
- `tableaux.js`: `TABLEAUX`, keyed by act and place in `ACTS[n].onstage` (`"2.3"`): `see` puts the drawn scene into words, `why` says what to notice in it. Each key needs a scene in `src/art/65-beats.js` and a title in `MOMENTS`.
- `gas.js`: `GAS`, keyed like `TABLEAUX` for Acts 1 to 3. `w` lists what a pupil might write about the scene: each entry is a few word beginnings that must appear near each other in one sentence (`=ring` is that exact word). `ask` is the question shown if the scene stays dark.
- `tableaux.js` also holds `SCENE_LINES {scene:[quote ids]}`: every line of the bank under one scene of its own act. Add a new line here as well as in `quotes.js`.
- `ways.js`: `WAYS {page:{on,ev,m}}`, for the `stretch` question of each act, person and theme. `on` is the two or three answers; `ev` has, for each answer, a list of `[quote id, how the line supports it]`; `m` is one good answer of about sixty words, which uses the words of the play and answers the other side.
- `ctxlines.js`: `CTX_LINES {context id:{q,no,why}}`. `q` is another line that the fact helps to explain, `no` two that it does not, and `why` what the fact adds to the line.
- `rehearse.js`: `REHEARSE [{id, act, t, things[4 of [name, x, y, width, height, why it is right]], wrong, proof[3 bank ids, the first settles it], fix, why, whatif}]`; the wrong thing has an empty last field.
- `resolve.js`: `RESOLVE [{id, who, t, clue, keep: yes|no|maybe, qid, why}]`. Invented cards, so no quotations in `t`. Eva has none.
- `askme.js`: `ASKME {story[5], sets[{id, t, d}], cards[{id, set, act, q, qid?, hear[3 to 5], more {q, a}, go}]}`. Things to listen for are ideas, never exact words.
- `nextup.js`: `NEXTUP {game:{n:[[title,line,route],[title,line,route]],plain?}}`, the two ways on after a game: easier first, then harder.
- `stuck.js`: `STUCK [{id,t,g:[[game,why]]}]`, the buttons at the top of Games. `t` is what a pupil might say; `g` is up to three games, best first.
- `asks.js`: `ASKS`, one entry for each past question id: `plain` (the question in plain words, ours), and `who` and `idea`, copied exactly from the question, where the decoder could not find them itself. A new past question needs an entry.
- `week.js`: `WEEK`, in old pence. Prices are rounded from surveys of 1910 to 1914 (Pember Reeves's Lambeth budgets; the Board of Trade's retail prices), and the page says so.

## Ids and checks
- Idea ids: `R`, `C`, `W`, `Y`, `H`. Person ids: inspector, birling, sybil, sheila, gerald, eric, eva, edna.
- `tools/check.mjs` enforces: unique quote ids; `who`, `act`, `src` valid; `ex` complete (with `w.word` inside the quotation and every `method` in `TERMS`, `earlier`/`later` existing); every reference exists; every quoted string is in the bank; every `MODELS[].qid` exists in `PASTQ` and every `ao[].span` is inside its text; every secret’s `how` is one the engine implements (typed ones need `arg`, only one `phone-last`); and the shapes of TIMELINE, DEBATES, FIXES, LEVELS, EXAMINER, FRAMES, EXPLODE, DECODE, PRACTICE, ESSAY (spans inside paragraphs), STEPS examples (`pq` in PASTQ), ORDER (happened and revealed list every item), LEDGER (person ids), WHOSAID_HINTS, TEACH and HELP.

## Exam practice (`writing.js`)
`SLIPS` `{id, pq, d, t, slips:[[job, sentence]], stray?:[sentence, why], next}`: a paragraph in the right order. Each sentence needs a word that points back (this, that, she, yet), so that only one order works. `ENDS` `{id, pq, k:"open"|"end", o:[{t, ok?, why}] (three, one right), start}`. `PROOF` `{id, d, t, p}` with six `{wrong|right|why}`. `CHOICE` one line for each past question on what its wording asks for. `check:quotes` checks all four.

## Added in version 52
- `LESSONS` (`lessons.js`): six lessons, `{id, t, act, scene, aim, start:[[q, a]×3], words:[[word, meaning]], read:{what, parts[], jobs[3]}, line (a QUOTES id), write:{q, frame, more}, exit:{q, a}, notes[6]}`. A job is written `Topic: what to listen for`.
- `PLAIN` (`plainwords.js`): `["form form form", "plain meaning"]`. One meaning per entry, in words easier than the word itself.
- `QUOTES` is in the order of the play, checked against the script. Keep it so: `MOMENTS`, `IDEAS[].through`, `ACTS[].key` and `PEOPLE[].key` must follow the same order (`check:quotes` fails otherwise).

