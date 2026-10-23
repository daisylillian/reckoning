# Handoff: how Reckoning works

The page is one HTML fragment, `dist/reckoning.html`, joined from `src/` in the order of `src/manifest.txt` by `tools/build.mjs` (a path ending `/*.css` or `/*.js` inserts every such file in the folder, sorted by name). The script is one IIFE split across pieces: `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`.

## Map of `src/`
| Piece | What it holds |
|---|---|
| `markup/00-head.html`, `01-body.html` | Title, fonts; the masthead (`.mast`: `.proscenium` with two `.curtain`s, the `.bar`, the `#bell`), `#tools`, `#subnav`, `#main`, footer, dialogs (`#dlg` Look closer, `#sdlg` search, `#edlg` secret, `#dlg-sw` My work), toast, overlay, ruler, `#edna-peek`, `#phone-ring`, `#sw-warn` |
| `styles/00-engine.css` | Rules the engine needs (Show levels, Recall, Present, calm motion, folding, dialogs). Keep these in any redesign |
| `styles/01-tokens.css to 90-motion.css (see docs/ART.md)` | The neutral base look, to be replaced: tokens on `:root`, three lightings, plain layout |
| `art/00-art.js, art/10-cast.js, art/20-scenery.js` | `const ART`: placeholder SVG strings (contract in the file) |
| `core/00-open.js` | Opens the IIFE; `lsGet`/`lsSet` |
| `features/savedwork-version.js` | `SW_VER` (starts at 1), `rk-ver`, `swFail` |
| `content/*.js` | The play’s content (shape: `docs/CONTENT-SCHEMA.md`) |
| `core/01-app-core.js` | Helpers, storage (`S`, `U`, `save()`, `nb`/`nbSet`), toasts, timers, Recall (`cover`, `kw`), settings and the bar, `TABS`, routing (`VIEWS`, `SECTION`, `SUB`, `render`, `trail`), events (`ACT`, `IN`, `CH`) |
| `core/02-data.js` | Guarded aliases for content, lookups (`QUOTE`, `PERSON`, `ACTN`, `IDEA`, `PQ`, `TERM`), `rich()`, `qcard()`, Keep, panels, `loose()`, the chain, `nextStep()` |
| `core/03-explode.js` | Look closer: `exHTML(id)`, `openExplode`, `ACT.explode` |
| `core/04-search.js` | Search index and dialog; Enter checks typed secrets |
| `features/fold.js` | `foldPanels` (sections to `<details>`), `FOLD_OPEN`, Open every section |
| `views/05-play.js` | `play` (acts, chain, timeline, stagecraft, irony), `act.<n>`, `chain` |
| `views/06-people-ideas.js` | `people`, `person.<id>` (nick, path, foil with why; ring and photograph tokens; Eva’s held mount), `ideas` (with Debates), `idea.<id>` |
| `views/07-context-quotes.js` | `context` (by era, Common mix-ups, Did you know?), `quotes` (filters), `glossary` (TERMS by group, filter) |
| `views/08-exam.js` | `exam` (paper, AOs, levels, advice, lenses, frames, examiners, practice), `pastq` (by year), `decode`, `models` (model note, annotated by AO, Guess the grade, the full essay); `PRL` practice questions live in `02-data.js` |
| `views/09-steps.js` | `steps` (past and practice groups), `steps.<n>.<question id>` (worked example with Recall covers, more help links) |
| `features/games.js` | `games`, `games.who`, `.order`, `.ledger`, `.interrogate`, `.tf`, `.review` |
| `features/secrets.js` | Edna’s list (`edna`), every secret mechanic, doorbell, sound |
| `features/soon-planner.js` | `soon`, `planner` |
| `views/10-book-classroom.js` | `book` (My notebook, Your trail, My work), `classroom`, `teachers` |
| `views/11-home-help.js` | `home` (title page), `help` |
| `features/savedwork.js` | My work: export, import with merge and preview, undo, storage warning |
| `init.js` | `boot()` |

## Routes
Hash routes, `#view.a.b`. Tabs (`TABS`; below 1100px they fold into a Menu): `play`, `people`, `ideas`, `context`, `quotes` · `steps`, `exam`, `soon`, `planner` · `games`, `book`, `classroom`. Menu extras: `edna`, `help`, `teachers`.

| Route | View |
|---|---|
| `home` | Title page: greeting, doors, line of the day, Did you know?, Edna’s list count, resume |
| `play` (`play.games` also opens Games) | The acts list, the chain of events, stagecraft, dramatic irony |
| `act.1`, `act.2`, `act.3`, `act.end` | Onstage beats, what is revealed, turning point, stagecraft, irony (Useful), key quotations, the part of the chain revealed here, Stretch |
| `chain` | The chain, with the toggle between “as it happened” and “as Priestley reveals it” |
| `people`, `person.<id>` | The cast and who changes; one person: summary, act by act, lines, their part in the chain, readings, foil |
| `ideas`, `idea.<R\|C\|W\|Y\|H>` | The five ideas; one idea through the play, every line that carries it, past questions |
| `context` | Context cards by era, with AO3 tag, and Did you know? |
| `quotes` | The bank, filtered by character, act, idea, words, kept only. Look closer and Keep on each |
| `steps`, `steps.<n>.<question id>` | Pick a past question (by year) or a practice question (`pr-01` …, its own group); six steps with what to do, a worked example (lines and moments covered by Recall), a common slip, links to more help, a teacher note and a box for your own work |
| `exam`, `pastq`, `decode[.<pastq id>]`, `models[.<pastq id>]` | The paper, AOs and marks, advice (labelled); every past question; the question decoder; models by AO and Guess the grade |
| `soon` | Plans by time (ten, thirty, night before, morning of), six sentences, Do Now, recall, five lines, one model, checklist, if you panic, a next step |
| `glossary` | Every term by group, with its example line and a sentence using it |
| `planner` | A date, then a day-by-day plan built from the content |
| `games`, `games.who`, `.order`, `.ledger`, `.interrogate`, `.tf`, `.review` | Games hub; Who said it?; Order the chain; the Responsibility ledger; Interrogation; True or false; the review queue |
| `book` | My notebook: kept lines (with notes), notes and drafts, terms, progress, Your trail, My work |
| `classroom` | Boards: Do Now, A line, Argue it, Cold call, The chain, A question, Timer |
| `teachers`, `help`, `edna` | Teachers (content `TEACH`, plus the secrets with answers), How to use (filterable, then About), Edna’s list (hints from the content) |
| `#mywork` (hash) | Opens the My work dialog at start-up |

## Storage
`rk-set` (settings `S`) and `rk-u-<field>` for each pupil-work field in `U_FIELDS`:

| Field | Holds |
|---|---|
| `saved` | Kept lines: `{id (quote id), p (same), q (text), l (moment), t}` |
| `words` | Kept terms `{w, m, h}` |
| `notes` | Everything else, by area: `play.who`, `play.order`, `play.tf`, `play.grade` (scores), `ledger.<person>` (0–100), `interrogate.<qid>`, `soon` (`last`, `n`, `ck` checklist ticks), `props.<person>` (props tapped), `photo.<person>` (answers), `decode.<pastq>.<n>`, `photo.<person>`, `rp` (planner `date`, `done`), `soon`, `seenEx`, `stepsQ`, `trail` (list of `"route\ttitle\tiso"`, max 30) |
| `ex` | Notes on a quotation: `ex.<qid>.note` |
| `steps` | Step by step work: `steps.<pastq id>.<n>` |
| `bookNotes` | Notes on kept lines: `bookNotes.<qid>` |
| `rc` | Spaced review records `{b,d,w,n}` for the games (`who.<qid>`, `tf.<i>`) |
| `studied` | `act.<n>` read |
| `eggs` | Ids of found secrets (Edna’s list) |
| `self`, `plan` | Reserved (self-assessment, plans) |

Reserved: `rk-ver`, `rk-sw-undo`, `rk-sw-return`. Later families `rk3-` … `rk9-`. Export file `reckoning-my-work-YYYY-MM-DD.json`, `app:"reckoning"`. `SW_VER` is 1: no migrations, and no migration from Commonplace (`cp-`) keys. `sessionStorage` holds one flag (`rk-curtain`) so the curtain rises once per visit.

## Hooks for the look
Set on `<html>` by the engine; style them, never test them in JS.
- `data-theme`: absent (auto: follows `prefers-color-scheme`), `pink` (pink and intimate), `hard` (brighter and harder), `black` (black-out, optional). The host may set `light` or `dark`; both are honoured in `01-base.css`.
- `data-show` 1/2/3, `data-size` s/m/l/xl, `data-read="clear"`, `data-calm`, `data-present`, `data-recall`.
- `data-morning` while the Morning setting is on (Settings; a secret). `black` is offered in Settings as Black-out.
- `data-act` 1/2/3/end: the act most recently opened (the page cools as acts progress).
- `data-curtain` `rising` then `up` (once per visit; instant under calm). `data-bell` for 0.7s after a doorbell ring. `data-flicker` for 1s when the lighting changes on the first ring or a lamp is tapped (not under calm or reduced motion).
- Dialogs: `#dlg` carries `data-who` and `data-actn` of the quotation being looked at.

## Class names the look should target
Semantic, not visual. All tokens are CSS custom properties on `:root` (see `01-base.css`).
- **Shell**: `.mast`, `.proscenium`, `.curtain-l`, `.curtain-r`, `.bar`, `.bar-in`, `.brand`, `.wm`, `.bell`, `.tabs`, `.ntab`, `.tsep`, `.menu`, `.menu-btn`, `.mg`, `.mg-h`, `.tools`, `.grp`, `.seg`, `.tog`, `.srch`, `.disp`, `.disp-panel`, `.dp-g`, `.dp-h`, `.disp-row`, `.ov-sw`, `.subnav`, `main`, `.view`, `.colophon`, `.toast`, `.t-undo`, `.recall-ban`, `.overlay`, `.ruler`
- **Page**: `.head`, `.kick`, `.h2`, `.h2s`, `.h3`, `.lede`, `.lh`, `.note`, `.lab`, `.mono`, `.btn` (`.sm`, `.pri`), `.link`, `.chip`, `.badge`, `.lvl`, `.ao-tag`, `.empty`, `.row`, `.list`, `.sr`, `.nextstep` (`.ns-h`, `.ns-row`, `.ns-go`), `.pn-all`
- **Panels**: `.panel` (`<details class="panel">` when folded), `.ph3`, `.flat`; folds inside a panel `details.fold` > `summary` + `.fold-body` (`.debate-fold`, `.ex-lenses`); `.badge.lab-note` (labels such as “Advice, not an AQA rule”), `.badge.pend`
- **Cards and grids**: `.cards`, `.card`, `.door`, `.doors`, `.act-card`, `.act-no`, `.person-card`, `.pc-main`, `.idea-card`, `.idea-k`, `.game-card`
- **Home**: `.home-hero`, `.greet`, `.home-title`, `.home-sub`, `.home-meta`, `.home-start`, `.home-sec`, `.lamp`, `.lot`, `.dyk`, `.resume`
- **Quotations**: `.quotes`, `.quote` (`.sd` stage direction, `.kept`), `.q-text`, `.q-meta`, `.q-who`, `.q-where`, `.q-actions`, `.btn.lens` (Look closer), `.btn.keep` (Keep), `.iq` (inline quotation, `button.iq` when it opens Look closer), `.qchip`, `.th`, `.th-R` … `.th-H`
- **Look closer** (`#dlg.ex-dlg`): `.dlg-top`, `.x`, `.ex-lvl`, `.ex-q`, `.ex-meta`, `.explode`, `.ex-box` with `.ex-says`, `.ex-method`, `.ex-how`, `.ex-context`, `.ex-arg`, `.ex-chain`, `.ex-into`, `.ex-stretch`, `.ex-h`, `.xb-terms`, `.xb-chain`, `.xb-here`, `.xb-lk`, `.xb-rev`, `.xb-into`, `.xb-rv`, `.xb-zoom`, `.xb-q`, `.xb-claim`, `.ex-notes`, `.dlg-foot`
- **People**: `.people`, `.mount` (`.big`, `.mount-<id>`, holds the silhouette SVG `.sil`), `.person-top`, `.role`, `.tag`, `.arc` (`.arc-changes`, `.arc-unchanged`, `.arc-between`), `.arcs`, `.arc-col`, `.prop`, `.nick`, `.path` (`.big`, `.pw` with `<small>` act), `.path-row`, `.byact`, `.foils`, `.foil-item`, `[data-hold]` (`[data-holding]` while pressed), `.ring-tok`, `.photo-bar`, `.photo-show`
- **Play and chain**: `.acts`, `.act-bar`, `.beats`, `.beat`, `.stage-block`, `.chain-wrap`, `.chain-toggle`, `.chain` (`.happened`, `.revealed`), `.chain-item`, `.chain-no`, `.chain-card`, `.chain-when`, `.chain-who`, `.chain-q`, `.when`, `.timeline`, `.tl-item`, `.tl-when`, `.tl-what`, `.tl-why`
- **Ideas and context**: `.ideas`, `.through`, `.through-item`, `.matrix`, `.matrix-wrap`, `.ctx-list`, `.ctx-card`, `.fact`, `.why`, `.readings`, `.reading`, `.debate` (dl), `.fixes`, `.fix`, `.fix-wrong`, `.fix-right`, `.dyk-item`, `.glossary`, `.gl-item`, `.gl-eg`, `.gl-use`
- **Exam**: `.aos` (`tr.ao-AO1` …), `.advice-label`, `.advice`, `.pastqs`, `.pastq`, `.pq-meta`, `.pq-q`, `.pq-focus`, `.decode`, `.decode-step`, `.model` (`.guess`, `.essay`), `.model-text`, `mark.ao` (`.ao-AO1` … `.ao-AO4`, with `<sup>`), `.ao-notes`, `.aokey`, `.lift`, `.guess-row`, `.guess-out`, `.stepnav`, `.stepdot` (`.cur`, `.done`), `.step-ex`, `.step-nav-row`, `.steps-ov`, `.recap`, `.levels` (`tr.lvl-1` …), `.lvl-key`, `.lenses`, `.lens-item`, `.lens-n`, `.frame`, `.slot`, `.pq-wa`, `.pq-bullets`, `.essay`, `.essay-para`, `.plan-list`, `.ex-lines`, `.ex-lab`, `.moments`, `.moment`, `.moment-why`, `.what`
- **Games**: `.games`, `.game-q`, `.choices`, `.opt` (`.right`, `.wrong`), `.gfb`, `.gend`, `.big`, `.ord-seq`, `.ord-pool`, `.ord-slot`, `.ord-item`, `.ord-label`, `.ord-clue`, `.ord-right`, `.ord-ans`, `.ord-grid`, `.ledger`, `.led-reading`, `.slider-row`, `.slider-top`, `.shares`, `.share-n`, `.share-bar`, `.interrogate`, `.inspector-asks`, `.ask`, `.tf-s`, `.count`
- **Secrets**: `.secrets`, `.secret` (`.found`), `.riddle`, `.reveal`, `.hint`, `.meter`, `.meter-bar`, `.edna-peek` (`.in`, `[data-corner]`), `.phone-ring`, `#edlg`
- **Notebook, test soon, planner, classroom**: `.kept-card`, `.words`, `.progress`, `.trail`, `.bp-sw`, `.soon-q`, `.cover` (`.force`, `.shown`, `.cover-in`), `.kw`, `.plan`, `.plan-day` (`.today`), `.tasks`, `.clock` (`.low`), `.clockrow`, `.board`, `.board-big`, `.board-q`, `.board-quote`, `.board-timers`, `.cls-pick`, `.hp`, `.about`, `.teach-items`, `.six`, `.plan-steps`, `.soon-ck`
- **My work dialog**: `.sw-dlg` and the `.sw-…` classes (`src/features/savedwork.js`); `.sw-warn`
- **Forms**: `.inp`, `.ta`, `.qf`, `.qf-f`, `select`, `input[type=range]`, `input[type=date]`

## Art contract
`const ART` (`src/art/`): `lens`, `pin`, `pinned`, `bell`, `ring`, `photo`, `phone`, `edna`, `tile` (strings of inline SVG using `currentColor`), and `person: {birling, sybil, sheila, gerald, eric, inspector, eva, edna, _}` (silhouette on its mount, with its prop; `{{i}}` and `{{name}}` are replaced; `_` is the fallback). Missing keys draw nothing. The engine inserts `ART.person[id]` inside `.mount`; `ART.bell` into `#bell`; `ART.edna` into `#edna-peek`.

## Checks
- `tools/check.mjs`: the quotation bank (every quotation and reference, every `ex` has the full field set, `QUOTES_ONLY=1` runs this alone), then every view at 1280 and 390 at Must know and Stretch, Look closer on each quotation, Recall, no console errors, no sideways scroll, no stray text (`[object …]`, `undefined`, `null`, `NaN`, field names) and no empty panels, and that every secret’s `how` is understood.
- `tools/check-journeys.mjs`: fifteen real-click journeys, including a fixture build for every secret mechanic (bell3, ring-return, photo-each, props-all, flicker, morning, hold-eva, edna-corner, phone-last and the older forms), every typed word in the real content, the chain game, step 3’s covered moments, practice questions, and a pass that every content constant is shown.
- `tools/check-savedwork.mjs`: export, import, merge, undo, refusals, storage warning, `rk-` keys.
- `tools/content.mjs` (loads content for the checks; `CONTENT_DIR=…` points it elsewhere), `tools/build.mjs` (`build({contentDir})` for fixtures).

## Known gaps
- How to use (content) says a model paragraph can be kept; Keep works on quotations only.
- The look is the neutral base; silhouettes, tiles, fonts and the curtain are the look layer’s work.
- Teachers’ printables and the pupils’ Resources shelf from Commonplace are not carried over.
