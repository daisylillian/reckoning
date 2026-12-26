# Handoff: how Reckoning works

The page is one HTML fragment, `dist/reckoning.html`, joined from `src/` in the order of `src/manifest.txt` by `tools/build.mjs` (a path ending `/*.css` or `/*.js` inserts every such file in the folder, sorted by name). The script is one IIFE split across pieces: `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`.

## Map of `src/`
| Piece | What it holds |
|---|---|
| `markup/00-head.html`, `01-body.html` | Title, fonts; the masthead (`.mast`: the `.bar` with the `.crest`, `#bell`, `.brand`, `.proscenium` with two `.curtain`s, `.tabs`, `.menu`), `#tools`, `#subnav`, `#crumbs`, `#main`, the phone dock `#dock` (at 640px and below), the footer `.colophon` (`.col-band`, `.col-crest`, `.col-school`), dialogs (`#dlg` Look closer, `#sdlg` search, `#edlg` secret, `#dlg-sw` My work), `#eggcard` (a found secret), toast, overlay, ruler, `#edna-peek`, `#phone-ring`, `#sw-warn` |
| `styles/00-engine.css` | Rules the engine needs (Show levels, Recall, Present, calm motion, folding, dialogs). Keep these in any redesign |
| `styles/01-tokens.css` to `90-motion.css` | The look, one file per part: tokens and the four lightings (`01-tokens.css`), the print inks (`66-plates.css`), then the rest (see docs/ART.md) |
| `art/00-art.js, 10-cast.js, 20-scenery.js, 30-prints.js, 50-loom.js` | `const ART`: the icons, the cast, the CSS masks, every drawing in the print style (`30-prints.js`), the evidence board (contract in docs/ART.md) |
| `art/47-moments.js`, `48-stepline.js`, `49-write.js` | The seventeen moments, the Step by step picture and the writing tools (23 Dec 2026), drawn with `ART.kit` |
| `art/45-stamps.js` | The stamps: the symbol set `S`, and every emblem (`ART.emblem`, `ART.page`, `ART.game`), plate (`ART.plate`, `ART.cover`, `ART.era`), poster motif (`ART.motif`), the headpiece, colophon and doors (docs/ART.md, “Stamps”) |
| `styles/67-stamps.css`, `styles/97-refine.css` | The stamps' inks; and the refinement layer: programme stock, IBM Plex Mono controls (`--f-mono`), tabs from 900px, On this page with Open all and Close all (`.otp`, `.pn-all`, built by `foldPanels`), calmer quotation and game cards, the cameo edge, Edna's slip |
| `styles/95-identity.css` | The programme and case-file touches: stamp ring round page emblems, ticket-stub kickers, file-tab section numerals |
| `styles/98-wayfinding.css` | The wayfinding set (12 Nov 2026, Hereafter's patterns): Your trail (`.crumbs`, `.tr-h`, `.tr-x`), section views as chips (`.subnav`), the compact page head, the one-screen games hub (`.ghub`, `.ghub-g`, `.ghub-h`, `.ghub-l`, `.gstub`, `.due`), the quotation filter chips (`.qfc`, `.qfc-r`, `.qfc-l`, `.qfc-o`, `.qchipf`, `.qf-count`), Step by step as a calm mode (`html[data-view="steps"]`), person pages with the cameo only, and Look closer's folded controls (`details.ex-set`, `.ex-set-h`, `.ex-set-now`) |
| `styles/99-ease.css` | The ease set (12 Nov 2026, from Hereafter and Commonplace): the stage framed in the masthead beside the wordmark (`.bar-in .proscenium`; a strip of its own below 900px), the tabs on one row from 1180px (Menu below), the tools strip on one row from 1180px, the page at 1280px with running text at 78ch, quotation cards in a grid (`.quotes`) with Show all (`.q-few`, `.q-x`, `.btn.q-more`), the Glossary three to a row, Act by act in three columns (`.byact.by3`, `.ba`), and How to use's three first moves (`.hp-start`, `.hp-n`) |
| No `img/` | No raster picture reaches the page and there is no `const PICS` |
| `core/00-open.js` | Opens the IIFE; `lsGet`/`lsSet` |
| `features/savedwork-version.js` | `SW_VER` (starts at 1), `rk-ver`, `swFail` |
| `content/*.js` | The play’s content (shape: `docs/CONTENT-SCHEMA.md`) |
| `core/01-app-core.js` | Helpers, storage (`S`, `U`, `save()`, `nb`/`nbSet`), toasts, timers, Recall (`cover`, `kw`), settings and the bar, `TABS`, routing (`VIEWS`, `SECTION`, `SUB`, `render`, `trail`), events (`ACT`, `IN`, `CH`) |
| `core/02-data.js` | Guarded aliases for content, lookups (`QUOTE`, `PERSON`, `ACTN`, `IDEA`, `PQ`, `TERM`), `rich()`, `qcard()`, Keep, panels, `loose()`, the chain, `nextStep()` |
| `core/03-explode.js` | Look closer: `exHTML(id)`, `openExplode`, `ACT.explode` |
| `core/04-search.js` | Search index and dialog; Enter checks typed secrets |
| `features/oneat.js` | One at a time: `oneAt(key, [{t, h}], {num, label})` shows one part of a job with named tabs, Back, Next and Show them all; the rest stays on the page, hidden, so Search, Print and typed work are safe. Used by Model answers, the full essay and the decoder. The place is in `V.oa` |
| `art/46-scenes.js`, `art/52-town.js`, `content/scenes.js` | A lit scene for each person and theme (`ART.scene`, `sceneArt(id)`), with its caption in `SCENES` (`SCENE_ACT` hides it until that act in First reading); Brumley at night (`ART.town(lit, phone)`, `townHTML()` on the title page), a window for each line in `notes.seenEx` |
| `styles/zz-10-shape.css`, `zz-20-scenes.css` | The Christmas round (25 Dec 2026): shorter pages, one voice for labels (`--f-lab`, Bodoni italic), the scenes. New files for this round start `zz-` so they load last |
| `features/fold.js` | `foldPanels` (sections to `<details>`), `FOLD_OPEN`, Open every section |
| `views/05-play.js` | `play` (acts, chain, timeline, stagecraft, irony), `act.<n>`, `chain` |
| `views/06-people-ideas.js` | `people`, `person.<id>` (nick, path, foil with why; ring and photograph tokens; Eva’s held mount), `ideas` (with Debates), `idea.<id>` |
| `views/07-context-quotes.js` | `context` (by era, Common mix-ups, Did you know?), `quotes` (filters), `glossary` (TERMS by group, filter) |
| `views/08-exam.js` | `exam` (paper, AOs, levels, advice, lenses, frames, examiners, practice), `pastq` (by year), `decode`, `models` (model note, annotated by AO, Guess the grade, the full essay); `PRL` practice questions live in `02-data.js` |
| `views/09-steps.js` | Step by step, the calmer route: `steps` (start), `steps.story[.<n>]`, `steps.people[.<id>]`, `steps.ideas[.<id>]`, `steps.quotes[.<quote id>]`, `steps.essay[.<question id>]`, `steps.teachers`. Content `SBS_*` in `content/sbs.js` |
| `features/games.js` | `games`, `games.who`, `.order`, `.ledger`, `.interrogate`, `.tf`, `.review` |
| `features/evidence.js` | Pick the evidence (`games.pick[.<past question id>]`: eight lines shuffled the same way per question, choose three, Compare with ours, a linking sentence; `U.notes.pick.<id>` {c, done, good, line}) and Link it (`games.link`: six rounds, alternating “sets up” and “answers”, two distractors kept away from the line’s own links; `U.notes.play.link`). Both join Detective work on the hub. Content `PICKS`, `LINKS` in `content/evidence.js`; look in `styles/99-evidence.css` (`.pk`, `.pk-lines`, `.pk-li` `.on` `.ours` `.right` `.wrong` `.mine` `.dim`, `.pk-line`, `.pk-q`, `.pk-who`, `.pk-v`, `.pk-tag.pk-best|alt|trap`, `.pk-sum`, `.pk-count`, `.lk`, `.lk-opt`, `.lk-ask`); stamps `ART.game.pick` (the case file) and `ART.game.link` (the spool) |
| `features/secrets.js` | Edna’s list (`edna`), every secret mechanic, doorbell, sound |
| `features/soon-planner.js` | `soon`, `planner` |
| `views/10-book-classroom.js` | `book` (My notebook, Your trail, My work), `classroom` |
| `views/11-home-help.js` | `home` (title page), `help` |
| `features/savedwork.js` | My work: export, import with merge and preview, undo, storage warning |
| `init.js` | `boot()` |

## Step by step (the calmer route for grades 3 to 5)
Content `SBS_STEPS, SBS_SPINE, SBS_PEOPLE, SBS_IDEAS, SBS_Q, SBS_ESSAY, SBS_TEACH` (`src/content/sbs.js`, shape in `docs/CONTENT-SCHEMA.md`); view `src/views/09-steps.js`. Short sentences, plain words, one thing on screen at a time. Show decides the tier: Must know (6 quotations), + Useful (5 more and “Learn it by heart”), + Stretch (3 more and “Push it to a 5”). The lens help level is `S.exl`, the same control as Look closer. The pupil route never says SEND, EAL, lower attainers or struggling; teacher notes are behind the Teachers switch (`notes.sbs.teach`).
- **Storage** (all under `U.notes.sbs`): `ck.<step id>` (four ticks: three, then one for a 5), `qk.<quote id>` (three ticks), `q.<quote id>.<m|i|f|a|l|solo|w|up>` (notes), `essay.<question id>.{at, ul, idea, one, pick, p.<quote id>.<p|e|x|l>, open, end, chk}`, `teach`, `last`. The picked question is shared with Write (`nb("wq")`).
- **Hooks for the look**: `ART.sbs[<step id>]` (a stamp for each step: story, people, ideas, quotes, essay; drawn in `src/art/45-stamps.js`) in `.sb-ic` on the start tickets and in `.sbhead-ic` at the head of each step (the numeral `.sbnum` shows only if a step has no stamp); `ART.sbm[<moment id>]` (a stamp for each of the ten moments) in the story strip; `ART.sbhero` (the plate on the start page); idea symbols come from `ART.idea`; people from `ART.person` (`.mount.sb-mount`); lens icons from `ART.lens5`.
- **Frame**: `.sbv[data-sb]`, `.sbbar` (`.sbdots`, `.sbdot` `.cur` `.done` `.part`, `.sbhome`, `.sbteach`), `.sbhead` (`.sbnum`, `.sbht`, `.sbkick`), `.sbshort` (`.sbsl`, `.sbhear`), `.sbsec`, `.sbcard`, `.sbcheck` (`.sbtick`, `.sbchk5`, `.sbkept`), `.sbnext`, `.sbtn` (teacher fold), `.sbfold`, `.sbwords` (dl), `.sbt[data-t=m|u|x]` (tier badge), `.sbmc` (quick check; uses `.choices`, `.opt`, `.gfb`).
- **Start** (laid out like Hereafter's, 6 Dec 2026): `.sbhero` (`.sbhero-t`, `.sbepi` a line from the bank, q21, `.sbhero-art`), `.sbthree`, `.sbpath` > `.sbstep` tickets in a row (`.done`, `.part`, `.n`, `.sb-ic`, `.sbgoal`, `.sbst`; a list below 900px), `.sbgo`, `.sbaim` > `.sbaimc` (`.on`, `.sbg` the big grade numeral), `.sbtwo` > `.sbbox.sbao` (`.sbaol`, `.sbaom`) and `.sbbox.sblev` (`.sblevs`), `.sbtcta` (`.sbtc-em`).
- **Story**: `.sbspine` > `.sbsp` (`.cur`, `li.newact`, `.sb-ic` the moment's stamp, `.n`, `.t`), `.sbmoment[data-act-n]`, `.sbmk`, `.sbmounts`, `.sbfour` (dl: what happens, the people, big ideas, one phrase), `.sbphrase`, `.sbmnav`, `.sbglance`, `.sb-idea` and `.sb-sym` (idea chip with its symbol).
- **People**: `.sbpeople` > `.sbpc[data-who]` with `.sbchg-yes|no|little`; `.sbperson`, `.sbpt` (mount and name), `.sbq1`.
- **Ideas**: `.sbtabs` > `.sbtab` (`.th-R` …), `.sbidea[data-idea]`, `.sbit`, `.sb-sym.big`, `.sbone`, `.sbask`, `.sbsee`, `.sbmb`.
- **Quotations list**: `.sbhow`, `.sbforget`, `.sbquotes` > `.sbqc[data-who]` (`.picked` in the essay), `.sbqsay`, `.sbuse`, `.sbqd`.
- **One quotation**: `.sbcrumb`, `.sbexpl` > `.sbexp` (`.sbexq` the quotation, `.sbexs` the five `.sbexc[data-lens]` buttons round it, `.sbcl`, `.sbdot-note`), `.sbplain`, `.sbhelp`, `#sblensbox` > `.sblens[data-lens]` (`.sblh`, `.sbicon`, `.sbln`, `.sbq`, `.sblnav`) or `.sbsolo`, `.sbgapline` with `.sbgap` buttons (show a word on tap, `.shown`), `.sbstem`, `.sbusel`, `.sbtmr` (learn by heart), `.sbcmp`.
- **Essay**: `.sbessay[data-stage]`, `.sbstages` > `.sbstage` (`.cur`), `.sbstagebody`, `.sbul` > `.sbw` (`.on`), `.sbdo`, `.sbcount`, `.sbpicks` > `.sbpick` (`.sbpk`), `.sbqline`, `.sbjobs` > `.sbjob[data-j=p|e|x|l]` (`.sbjh`), `.sbchecks`, `.sbstuck`.
- **Teacher notes** (`steps.teachers`): `.sbtable`, `.sbsess`.
Not in `STEPS`: the older six-step content (`src/content/steps.js`) now feeds only Write > Worked examples.

## Routes
Hash routes, `#view.a.b`. Tabs (`TABS`; below 1100px they fold into a Menu): `play`, `people`, `ideas`, `context`, `quotes` · `steps`, `exam`, `soon`, `planner` · `games`, `book`, `classroom`. Menu extras: `edna`, `help`.

| Route | View |
|---|---|
| `home` | Title page as a theatre programme: cover, leaf with Tonight’s performance (continue, begin, review, test soon, step by step), Your seat (year, Show), the cast; then the line of the day as a ticket, doors, Did you know?, Edna’s list count |
| `play` (`play.games` also opens Games) | The acts list, the chain of events, stagecraft, dramatic irony |
| `act.1`, `act.2`, `act.3`, `act.end` | Onstage beats, what is revealed, turning point, stagecraft, irony (Useful), key quotations, the part of the chain revealed here, Stretch |
| `chain` | The chain, with the toggle between “as it happened” and “as Priestley reveals it” |
| `people`, `person.<id>` | The cast and who changes; one person: summary, act by act, lines, their part in the chain, readings, foil |
| `ideas`, `idea.<R\|C\|W\|Y\|H>` | The five ideas; one idea through the play, every line that carries it, past questions |
| `context` | Context cards by era, with AO3 tag, and Did you know? |
| `quotes` | The bank, filtered by character, act, idea, words, kept only. Look closer and Keep on each |
| `steps`, `steps.story`, `steps.people`, `steps.ideas`, `steps.quotes`, `steps.essay`, `steps.teachers` | Step by step: five short steps (the ten moments, the seven people, the five ideas, the quotations with five lenses, an essay in four stages), three ticks each, a Teachers switch. An old `steps.<n>.<question id>` opens `steps.essay.<question id>` |
| `exam`, `pastq`, `decode[.<pastq id>]`, `models[.<pastq id>]` | The paper, AOs and marks, advice (labelled); every past question; the question decoder; models by AO and Guess the grade |
| `soon` | Four routes as four scenes (`ART.soon`). `soon.<route>.<step>` is one step of a route: the ring clock (`ART.soonRing`), the timer and the task (`SOON_PART` in `soon-planner.js`, words in `SOON.plans[].run`) |
| `glossary` | Every term by group, with its example line and a sentence using it |
| `planner` | A date, then a calendar from today to the test; jobs not ticked are shared out again each day, and today's own jobs are fixed when the day is first opened (`rp.day`) |
| `games`, `games.who`, `.order`, `.ledger`, `.interrogate`, `.tf`, `.review`, `.gap`, `.pink`, `.seat`, `.direct`, `.grade`, `.quiz`, `.cards` | Games hub; Who said it?; Order the chain; the Responsibility ledger; Interrogation; True or false; the review queue; Fill the gap; Pink or hard?; Seating plan; Direct it; Guess the grade; Which character are you?; Postcards. `games.pick[.<past question id>]` Pick the evidence; `games.link` Link it |
| `book` | My notebook: kept lines (with notes), notes and drafts, terms, progress, Your trail, My work |
| `classroom` | Boards: Do Now, A line, Argue it, Cold call, The chain, A question, Timer |
| `help`, `edna` | How to use (filterable, then About), Edna’s list (hints from the content). The standalone `teachers` route and its content (`TEACH`, `src/content/teachers.js`) were removed in Phase 4; the teacher notes are `steps.teachers` |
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
- `data-theme`: absent (auto: follows `prefers-color-scheme`), `pink` (pink and intimate), `hard` (brighter and harder), `black` (black-out, optional), `curtain` (curtain call). The host may set `light` or `dark`; both are honoured in `01-tokens.css` and `66-plates.css`.
- `data-show` 1/2/3, `data-size` s/m/l/xl, `data-read="clear"`, `data-calm`, `data-present`, `data-recall`.
- `data-morning` while the Morning setting is on (Settings; a secret). `black` is offered in Settings as Black-out.
- `data-act` 1/2/3/end: the act most recently opened (the page cools as acts progress).
- `data-view`: the open view (`home`, `play`, `steps` …). The stage sits in the masthead, the same on every page; on `steps` the tabs, Menu, trail, section chips, Class, Recall, Search and How to use step aside and the Step by step button reads Full site.
- `data-curtain` `rising` then `up` (once per visit; instant under calm). `data-bell` for 0.7s after a doorbell ring. `data-dim` while the lamp secret dims the room. Nothing flashes: the engine no longer toggles `data-flicker`.
- `--mast-h` on `<html>`: `#mast` height minus `#tools` height (ResizeObserver, resize, settings), and `data-stick` once measured, for a sticky masthead that leaves the tools strip in view.
- Dialogs: `#dlg` carries `data-who` and `data-actn` of the quotation being looked at.

## Class names the look should target
Semantic, not visual. All tokens are CSS custom properties on `:root` (see `01-tokens.css`).
- **Shell**: `.mast`, `.proscenium`, `.curtain-l`, `.curtain-r`, `.bar`, `.bar-in`, `.brand`, `.wm`, `.bell`, `.tabs`, `.tgrp`, `.tg-h`, `.tg-b`, `.ntab`, `.menu`, `.menu-btn`, `.mg`, `.mg-h`, `.tools`, `.grp`, `.seg`, `.tog`, `.srch`, `.disp`, `.disp-panel`, `.dp-g`, `.dp-h`, `.disp-row`, `.ov-sw`, `.subnav`, `main`, `.view`, `.colophon`, `.toast`, `.t-undo`, `.recall-ban`, `.overlay`, `.ruler`
- **Page**: `.head`, `.kick`, `.h2`, `.h2s`, `.h3`, `.lede`, `.lh`, `.note`, `.lab`, `.mono`, `.btn` (`.sm`, `.pri`), `.link`, `.chip`, `.badge`, `.lvl`, `.ao-tag`, `.empty`, `.row`, `.list`, `.sr`, `.nextstep` (`.ns-h`, `.ns-row`, `.ns-go`), `.pn-all`
- **Panels**: `.panel` (`<details class="panel">` when folded), `.ph3`, `.flat`; folds inside a panel `details.fold` > `summary` + `.fold-body` (`.debate-fold`, `.ex-lenses`); `.badge.lab-note` (labels such as “Advice, not an AQA rule”), `.badge.pend`
- **Cards and grids**: `.cards`, `.card`, `.door`, `.doors`, `.act-card`, `.act-no`, `.person-card`, `.pc-main`, `.idea-card`, `.idea-k`, `.game-card`
- **Home**: `.prog` (`.seen`), `.prog-cover`, `.pg-price`, `.prog-leaf`, `.pg-pres`, `.pg-play`, `.pg-h`, `.pg-run`, `.pg-item` (`.pri`), `.pg-n`, `.pg-t`, `.pg-seat`, `.prog-cast`, `.pg-cast`, `.pg-c`, `.pg-cn`, `.pg-cr`, `.ticket`, `.tk-stub`, `.tk-body`, `.ribbon`, `.home-hero`, `.greet`, `.home-title`, `.home-sub`, `.home-meta`, `.home-start`, `.home-sec`, `.lamp`, `.lot`, `.dyk`, `.resume`
- **Quotations**: `.quotes` (a grid; `qcards(ids,{limit})` shows the first 8, or `limit`, then `.btn.q-more` Show all, `ACT.qMore`), `.quote` (`.sd` stage direction, `.kept`, `.q-x` waiting behind Show all), `.q-text`, `.q-meta`, `.q-who`, `.q-where`, `.q-actions`, `.btn.lens` (Look closer), `.btn.keep` (Keep), `.iq` (inline quotation, `button.iq` when it opens Look closer), `.qchip`, `.th`, `.th-R` … `.th-H`
- **Look closer** (`#dlg.ex-dlg`): `.dlg-top`, `.x`, `.ex-lvl`, `.ex-q`, `.ex-meta`, `.explode`, `.ex-box` with `.ex-says`, `.ex-method`, `.ex-how`, `.ex-context`, `.ex-arg`, `.ex-chain`, `.ex-into`, `.ex-stretch`, `.ex-h`, `.xb-terms`, `.xb-chain`, `.xb-here`, `.xb-lk`, `.xb-rev`, `.xb-into`, `.xb-rv`, `.xb-zoom`, `.xb-q`, `.xb-claim`, `.ex-notes`, `.dlg-foot`
- **People**: `.people`, `.mount` (`.big`, `.mount-<id>`, holds the silhouette SVG `.sil`), `.person-top`, `.role`, `.tag`, `.arc` (`.arc-changes`, `.arc-unchanged`, `.arc-between`), `.arcs`, `.arc-col`, `.prop`, `.nick`, `.path` (`.big`, `.pw` with `<small>` act), `.path-row`, `.byact`, `.foils`, `.foil-item`, `[data-hold]` (`[data-holding]` while pressed), `.ring-tok`, `.photo-bar`, `.photo-show`
- **Play and chain**: `.acts`, `.act-bar`, `.beats`, `.beat`, `.stage-block`, `.chain-wrap`, `.chain-toggle`, `.chain` (`.happened`, `.revealed`), `.chain-item`, `.chain-no`, `.chain-card`, `.chain-when`, `.chain-who`, `.chain-q`, `.when`, `.timeline`, `.tl-item`, `.tl-when`, `.tl-what`, `.tl-why`
- **Ideas and context**: `.ideas`, `.through`, `.through-item`, `.matrix`, `.matrix-wrap`, `.ctx-list`, `.ctx-card`, `.fact`, `.why`, `.readings`, `.reading`, `.debate` (dl), `.fixes`, `.fix`, `.fix-wrong`, `.fix-right`, `.dyk-item`, `.glossary`, `.gl-item`, `.gl-eg`, `.gl-use`
- **Exam**: `.aos` (`tr.ao-AO1` …), `.advice-label`, `.advice`, `.pastqs`, `.pastq`, `.pq-meta`, `.pq-q`, `.pq-focus`, `.decode`, `.decode-step`, `.model` (`.guess`, `.essay`), `.model-text`, `mark.ao` (`.ao-AO1` … `.ao-AO4`, with `<sup>`), `.ao-notes`, `.aokey`, `.lift`, `.guess-row`, `.guess-out`, `.stepnav`, `.stepdot` (`.cur`, `.done`), `.step-ex`, `.step-nav-row`, `.steps-ov`, `.recap`, `.levels` (`tr.lvl-1` …), `.lvl-key`, `.lenses`, `.lens-item`, `.lens-n`, `.frame`, `.slot`, `.pq-wa`, `.pq-bullets`, `.essay`, `.essay-para`, `.plan-list`, `.ex-lines`, `.ex-lab`, `.moments`, `.moment`, `.moment-why`, `.what`
- **Games**: `.games`, `.game-q`, `.choices`, `.opt` (`.right`, `.wrong`), `.gfb`, `.gend`, `.big`, `.ord-seq`, `.ord-pool`, `.ord-slot`, `.ord-item`, `.ord-label`, `.ord-clue`, `.ord-right`, `.ord-ans`, `.ord-grid`, `.ledger`, `.led-reading`, `.slider-row`, `.slider-top`, `.shares`, `.share-n`, `.share-bar`, `.interrogate`, `.inspector-asks`, `.ask`, `.tf-s`, `.count`
- **Secrets**: `.secrets`, `.secret` (`.found`), `.riddle`, `.reveal`, `.hint`, `.meter`, `.meter-bar`, `.edna-peek` (`.in`, `[data-corner]`), `.phone-ring`, `#edlg`
- **Notebook, test soon, planner, classroom**: `.kept-card`, `.words`, `.progress`, `.trail`, `.bp-sw`, `.sn-*`, `.cover` (`.force`, `.shown`, `.cover-in`), `.kw`, `.pl-cal`, `.pl-d` (`.today`, `.test`), `.pl-day`, `.tasks`, `.clock` (`.low`), `.clockrow`, `.board`, `.board-big`, `.board-q`, `.board-quote`, `.board-timers`, `.cls-pick`, `.hp`, `.about`, `.teach-items`, `.six`, `.plan-steps`, `.soon-ck`
- **My work dialog**: `.sw-dlg` and the `.sw-…` classes (`src/features/savedwork.js`); `.sw-warn`
- **Forms**: `.inp`, `.ta`, `.qf`, `.qf-f`, `select`, `input[type=range]`, `input[type=date]`

- **Look art wrappers** (drawn only when the look supplies the art): `figure.cover-art[data-cover=home|1|2|3|end]` (title page hero, each act page), `.act-cov` inside `.act-card`, `.era-art[data-era]` at the top of each Context era panel, `figure.poster-art` in the 1945 panel (when `ART.poster` exists), `figure.plate[data-plate]` from `plateArt(key,cls)` (`collage.<id>` and `person.<id>` on person pages, `idea.<id>`, `ctx.<id>`), `figure.page-art` beside a page head from `pageArt()` (`.head.has-art`), `figure.loom-art` (play page chain panel, `#chain`; on a person page with `data-hl="<id>"`), `.idea-sym` beside `.idea-k`, `.album` around the People grid. `data-who="<id>"` on `.person-card`, `.chain-item`, `.quote`, `.kept-card`, and `.board` (A line, Cold call; `.board` also has `data-board`).

## Engine overhaul: what was added
Files: `features/shell.js` (quips, Your trail, arrive, ribbon bookmark, Next step defaults, First reading helpers, content notes, shortcuts, the clock strike, the school crest), `features/progress.js` (counters `bump`/`cnt`, seals, progress, port level, curtain call, hat peg), `features/newgames.js`, `views/12-trace-arcs.js`, `views/13-write.js`, `views/14-organiser.js`.
- **Routes added**: `trace`, `trace.person.<id>`, `trace.idea.<id>`, `arcs` (arcs chart and people map), `quotes.weigh`, `quotes.clinic`, `ideas..rivals` (rival readings panel), `write`, `write.thesis`, `.plan`, `.worked`, `.upgrade`, `.check`, `.drc`, `.timed`, `organiser`, `organiser.cards`, `.hunt`, `games.review`, `.gap`, `.pink`, `.seat`, `.direct`, `.grade`, `.quiz`, `.cards`. The thesis builder, faded worked examples and past-question picker live in Write now (`nb("wq")`, `nb("fade")`), not in Step by step. Exam room has a “Plan an essay” card.
- **Look closer** is five lenses (`LENSES`: Meaning, Imagery, Feeling, Writer’s aims, Link) at four scaffold levels (`S.exl` 1 Guided, 2 Prompted, 3 Icons, 4 Alone; the names Hereafter and Tidings use) and three zooms (`V.exZoom` word, passage, whole). Notes save under `notes.lens.<id>.<k>`; “Beyond the five” holds the older boxes. `lensStrip()` is a small reusable strip.
- **Answer order**: Weigh the evidence shuffles its three lines per claim (`GS.weigh.ord`, keyed by claim id; buttons keep the original `data-i`), and the hinge board shuffles its options (`V.clsHo`, keyed by hinge id; the revealed letter is found from the shuffled order). View state only, nothing saved.
- **Settings added**: `year`, `timed`, `first` (First reading: later acts held back, `frAllowed(n)`, `spoilGate`), `cnotes`, `big`, `curtainCall`, `exl`.
- **Progress**: 20 seals (`SEALS`, derived from state and checked after each render), port level, “hat peg” on the Inspector’s page, Review today (spaced boxes, 0/1/3/7/14 days), Edna’s list (41 secrets at the time; 52 now, see Phase 4) with mechanics `dim`, `tap`, `visit`, `look`, `evening`, `ledger-equal`, `perfect-who`, `direct-all`, `quiz-ins`.
- **Keyboard**: `/` search, `?` help, `[` and `]` previous or next in the section, Alt+H S G W Q P T R O B go to a page, Alt+C Recall, Alt+M Menu. No single letters, because typed secrets listen to letters.
- **Print**: `ACT.printPage` sets `html[data-printing=X]`; elements with `data-print=X` stay visible (organiser sheets, postcards).
- **Masthead**: breakpoint for the Menu is 1240px; at 640px and below the masthead is not sticky (look2). The crest in the footer (`.col-crest`) turns purple when clicked (`.lit`); `.col-school`, `.col-imprint`, `.col-note` hold the school lines.
- **New hooks for the look** (`html` attributes): `data-dim`, `data-clock="strike"`, `data-year`, `data-timed`, `data-first`, `data-printing`. Art keys read when present: `ART.lens5` (object by lens key m,i,f,a,l), `ART.lens` (string or object), `ART.lensIcon`, `ART.seal`, `ART.glass`, `ART.hat`, `ART.decanter`.
- **Class names** to style: Look closer `.xp`, `.xp-q`, `.xp-l[data-lens]`, `.xp-ic`, `.xp-h`, `.xp-p`, `.xp-core`, `.xp-note`, `.xp-solo`, `.xp-zoom`, `.xp-lvls`, `.ex-beyond-h`; trace and arcs `.thread`, `.th-node`, `.arc-*`, `.people-map`, `.map-node`; games `.seat*`, `.gap-q`, `.gap-blank`, `.pink-q`, `.pc`, `.pc-main`; notebook `.seals`, `.seal-item`, `.port-level`; organiser `.org-sheet`; others `.hat-peg`, `.ribbon-mark`, `.crumbs`, `.locked`, `.spoil`.
- **Sister-site features adopted**: see the report; left out on purpose are the woodcut look, the folio and navy cloth, dot grid, crayon emblems, ✳ and ☞ (house rule 8), the poetry units, and any full play text (copyright).

## Art contract
`const ART` (`src/art/`). The full contract, with what each key draws, is in docs/ART.md: `cover`, `era`, `plate`, `page`, `emblem`, `game`, `door`, `glass`, `colophon`, `lamp`, `ednaCard`, `motif`, `prints`, `stage`, `person`. The icons are `lens`, `lens5`, `lensIcon`, `pin`, `pinned`, `bell`, `ring`, `photo`, `phone`, `edna`, `tile`, `idea` (read with `artOf(k, sub)`), and `loom` (the evidence board). Icons are strings of inline SVG using `currentColor` or the print classes. Missing keys draw nothing. The engine inserts `personArt(id, cls)` inside `.mount`; `ART.bell` into `#bell`; `ART.edna` into `#edna-peek`.

## Checks
- `tools/check.mjs`: the quotation bank (every quotation and reference, every `ex` has the full field set, `QUOTES_ONLY=1` runs this alone), then every view at 1280 and 390 at Must know and Stretch, Look closer on each quotation, Recall, no console errors, no sideways scroll, no stray text (`[object …]`, `undefined`, `null`, `NaN`, field names) and no empty panels, and that every secret’s `how` is understood. Each bank entry's `src` is `notes` (verbatim in Daisy’s files), `text` (checked word for word against a full printed text, 15 Nov 2026) or `check` (from memory, for Daisy to check).
- `tools/check-journeys.mjs`: fifteen real-click journeys, including a fixture build for every secret mechanic (bell3, ring-return, photo-each, props-all, dim, morning, hold-eva, edna-corner, phone-last, konami and the older forms), every typed word in the real content, the chain game, step 3’s covered moments, practice questions, and a pass that every content constant is shown.
- `tools/check-savedwork.mjs`: export, import, merge, undo, refusals, storage warning, `rk-` keys.
- `tools/content.mjs` (loads content for the checks; `CONTENT_DIR=…` points it elsewhere), `tools/build.mjs` (`build({contentDir})` for fixtures).

## Known gaps
- How to use (content) says a model paragraph can be kept; Keep works on quotations only.
- Teachers’ printables from Commonplace are not carried over. The Resources shelf is in (`shelf`, empty until Daisy adds links to `RESOURCES`).
- `ART.hat` has no drawing, so the hat peg on the Inspector’s page shows its label only. `ART.poster` has none either, so the 1945 panel on Context draws no figure.
- The games and revision features of Hereafter and Commonplace that are not here yet are the next set (docs/ROADMAP.md).

## The case-file set (Phase 2)
`src/features/casefile.js` (after `14-organiser.js` in the manifest), content `src/content/casefile.js` (`KNOWS`, `ECHOES`, `NEWQ`, `CASEBOARD`, `BLACKOUT`, `POSTER`, `PRINTS`, `RESOURCES`), look `src/styles/80-casefile.css`.
- **Routes**: `knows` (SECTION play), `quotes.echoes`, `quotes.newq`, `games.ransom`, `games.board`, `games.blackout`, `games.poster`, `games.prints`, `shelf`. The games hub is grouped by `GAME_GROUPS`; `SUB.games` shows All games, Review today and the current game. Read my argument is a panel added under `write.plan`.
- **Storage** (all under `U.notes`): `knows.<id>`, `echo.<id>`, `newq.<qid>.w` (word indices) and `.s`, `blackout.<who>` (`"qid:index"` list), `blackout_why.<who>`, `poster.{line,head,pal,fig,why}`, `fp.<n>` (date found), `fp.name`, `play.ransom.best`, `play.board.{done,best}`.
- **Fingerprints** are placed by a MutationObserver on `#main` (`fpPlace`), at `PRINTS[].sel` on `PRINTS[].route` (top-level routes only).
- **Phones**: below 900px the proscenium is a strip of its own under the wordmark, the room's middle band (`99-ease.css`).

## The visual overhaul (Phase 4)
Built 29 Oct 2026; not yet on a test or live link (see docs/ROADMAP.md, Phase 4).
- **Pictures**: the plates, covers, eras, motifs and emblems are screen-prints traced from Daisy's pictures (docs/ART.md, “Screen-prints”); the rest is drawn in code in `src/art/30-prints.js` (`print()`, `ART.prints`, the contract in docs/ART.md). Its inks are classes mapped to `--lp-*` tokens in `src/styles/66-plates.css`. The shared defs (halftones, glow, beam, sky) are injected once at load.
- **Removed**: `src/img/`, `const PICS`, `src/art/30-pictures.js`, the standalone `teachers` route and `src/content/teachers.js`, and the Playfair, Anton, Courier and Kalam faces. Fonts are now Bodoni Moda (`--f-head`, `--f-poster`), Literata (`--f-body`) and Jost (`--f-ui`, `--f-type`, `--f-bill`); Atkinson Hyperlegible for Clear reading.
- **Masthead and footer**: `.mast`, `.bar`, `.crest` (plain, no circle), `.mast-div`, `.brand`, `.wm`, `.tools`. The footer is a drawn band and two lines: `.colophon`, `.col-band`, `.col-crest` (`.seal`), `.col-school` (`.sc`, `.motto`).
- **Phone dock**: `#dock` (`.dock`, five buttons, at 640px and below). Each `button` has an `i[data-emb]` filled from `ART.emblem`; the Menu one is `.dk-menu`.
- **Emblems**: `ART.emblem` for pages, the menu and the doors (`ART.page` maps routes to them). Game tickets carry `ART.game` in `.gc-e` inside `.game-card`.
- **Prints**: `svg.lp` (every print, with `.keyl` the printer's keyline; `.lp-defs` holds the shared defs). Ink classes `xp xk xr xg xb xo xd`; halftones `hk hr hg`; `gl`, `bm`, `sk`, `wp`; strokes `sk1 sp sr sg th`; `ghost` for Eva's outline. Other classes on prints: `.motif` (the 1945 motifs), `.pl-glass` (the port glass, `--lv`), `.band` (the title-page doors), `.colo` (the footer vignette). Plates are `figure.plate[data-plate]`.
- **Cameos**: `ART.person` is inside `.mount`; its prop path has class `cprop`, which moves on hover, focus or tap of the mount, and when the holding card (`.person-card`, `.quote`, `.pg-c`, `.sbpc`, `.kn-row`) is hovered. All off under `data-calm` and reduced motion.
- **Motion hooks** (`90-motion.css`): `.an-glow`, `.an-win` (with `--i`), `.an-th`, `.an-smoke`, `.an-sway`, `.an-ring`, `.an-flick`. Not `an-rise`: it is named in the header of `30-prints.js` but has no rule.
- **Drawing-room banner**: `ART.stage` (`svg.stage-svg`, 1200 by 170) goes into `.proscenium` at load. Its parts are `st-*` (for example `st-sky`, `st-wall`, `st-window`, `st-lamp`, `st-fire`, `st-clock`, `st-pend`, `st-cord`, `st-port`, `st-ship`). Tap targets are `[data-egg]`: `cord`, `edna-door`, `lamp`, `fire`, `clock`, `portrait`, `ship`, `pendulum`, and `moon` on the title page.
- **Hooks**: `data-cord` on `<html>` (the curtain cord, toggled by a click on `[data-egg="cord"]`) and `data-pend` (the pendulum). Both are set in `30-prints.js`; style them, never test them in JS.
- **Secret card**: `#eggcard` (`.eggcard`, `.in`, `.ec-row`), bottom left above the dock. It shows once per found secret, hides itself, and closes on Escape or its button (`ACT.closeE`). The tapped thing gets a ripple.
- **Secrets**: 52 in Edna’s list. `konami` is a mechanic (the Konami code on the keyboard). `tap` works on any `[data-egg]` target. `HOWS` in `tools/check.mjs` lists every mechanic the engine implements.
- **Edna’s list**: a ruled, numbered notepad (`60-rooms.css`).
- **Naming**: “Reckoning” is the site title only; everywhere else “An Inspector Calls”.

## The refinement (29 Oct 2026, after version 5)
- **Art**: the traced screen-prints (`40-screenprints.js`, `41-screenprints-use.js`) are gone; `45-stamps.js` overrides `ART.cover`, `ART.era`, `ART.plate`, `ART.emblem`, `ART.page`, `ART.game`, `ART.door`, `ART.motif`, `ART.headpiece`, `ART.colophon`, `ART.ednaCard` and `ART.poster`. `30-prints.js` still draws the banner (`ART.stage`, now flat walls and the `#st-p` edge) and the building blocks. The page went from 2.3 MB to 1.3 MB.
- **On this page**: `foldPanels` (`src/features/fold.js`) now writes `.otp` with a jump to each folded section (`data-act="jump"`, full id `pn-x`) and `.pn-all` with Open all and Close all (`data-act="foldAll"`, `data-v` 1 or 0). The title page keeps its own list and gets the two buttons.
- **Type**: IBM Plex Mono for controls (`--f-mono`; Atkinson under Clear reading), still sentence case.

## Wayfinding set (12 Nov 2026)
From a side-by-side walk through Hereafter: every page now opens on its content.
- **Your trail** (`crumbs()` in `features/shell.js`) replaces the breadcrumbs: the places opened in this visit (up to six, memory only, no key), shown from the second place on; tapping one goes back to it at the same scroll position and drops the places after it; Clear keeps only this page. The title page empties it. `U.notes.trail` (the notebook's 30-place trail) is unchanged.
- **Page head**: `head()` drops the kicker "An Inspector Calls"; other kickers stay. The stamp is smaller.
- **Games hub** (`VIEWS.games` in `features/casefile.js`): no folded panels; `GAME_GROUPS` drawn as three columns of stubs (`.game-card.gstub`, emblem, name, best or due chip; the description is the title and screen-reader text).
- **Quotations** (`views/07-context-quotes.js`): the selects are chip rows (`ACT.qfSet`, `data-f` ch/act/th); speakers in cast order; no panels round the filters or the list.
- **Step by step mode**: CSS on `html[data-view="steps"]`; `render()` relabels `#t-steps` (Full site goes back to `V.fullKey`).
- **Person pages**: the collage plate is gone from Who they are; the cameo sits beside the facts on phones.
- **Look closer**: Show, Recall, How much help and Zoom sit in `details.ex-set` (closed at first, open state kept for the visit in `V.exSet`), so the quotation comes first. The journeys open it before clicking the levels.

## Recall and reference set (15 Nov 2026)
- `src/features/recall.js` (after `casefile.js` in the manifest): `games.prompt`, From the prompt corner. Spoken bank lines of 4 to 16 words; first letters by `pcHint`, an in-order word match by `pcMatch`; self-marked, and the line's `who.<id>` review item is marked. Best under `U.notes.play.prompt`. In the Remember it group; its stamp is `book` (`GM.prompt` in `45-stamps.js`).
- Quotation cards: `copyBtn` / `ACT.copyQ` copy `qRef(q)` (line, speaker, act, moment). Look closer's Into writing model has `ACT.copyInto` (copies `ex.into`). Both in `02-data.js`.
- Glossary: `V.glG` group chips (`ACT.glGroup`); `glLines(term)` lists bank lines whose `ex.method` names the term (`.gl-more`, at Useful).
- People: `peopleMapHTML()` (first panel, `pn-map`) reuses `relationMap` and `V.mapSel`.
- Title page: Whose line is it? (`lotWhoHTML`, `ACT.lotWho`, `V.lotAns`) on the line of the day; marks `who.<id>`.
- Games hub: `trophyShelf()` in `casefile.js` (games with a stat, and seals).
- Fixed: `dueToday()` returns a number, so the title page's Review today row and the “(n due)” notes now show. `ACT.qfClear` resets `V.qfAll`.
- Look: `src/styles/99-recall.css`.


## Shared tools: the kit (2 Dec 2026)
`tools/build.mjs`, `tools/live-check.mjs`, `tools/from-artifact.py`, `tools/sync-kit.mjs`, the CI workflow, its Playwright setup and `.gitattributes` are kit files from `daisylillian/revision-kit` (each starts "Kit file"; the list and their hashes are in `kit.lock.json`). Change them in the kit, then run `npm run sync-kit` in every site with the kit cloned beside it; CI's `npm run kit-check` fails if one is edited here. `site.json` holds the site's links, storage prefix and quotation source. They read the site name from `package.json`. `npm run live-check -- <saved artifact>` says whether the live page is this build, an earlier commit (and lists what is merged but not live), or no recent build (`--save` writes `live-copy.html`). CI skips commits that change only `docs/` and Markdown files.

## Consistency set (2 Dec 2026)
Small changes so the three sites behave alike (audit: https://claude.ai/artifact/Kp1HRfvr5qMHHK8TxsJr6h). How to use is no longer a page: `openHelp()` (in `src/views/11-home-help.js`) draws `helpBody()` into `<dialog id="hdlg">`; `go("help")`, `data-go="help"`, the ? key and an old `#help` hash open it over the current page. HELP items carry `g` (group), shown in Hereafter's order; the filter hides empty groups. Classroom: `.cls-tools` with Board mode (`html[data-boardmode]`, not `data-board`, which the board section already uses), Full screen, Copy text and Print (`printPage`, `data-what="board"`), and `.board-exit`. Settings: Lighting after the overlay, Present and Bigger buttons under How it looks, Your work before About the book. Journeys: "Classroom board controls" and new How to use checks in "everything the content has is shown, and folds".

## Header and toolbar set (2 Dec 2026)
The three sites' headers now behave alike. Here: the toolbar buttons, labels (Show, Class) and the Menu word use Hereafter's spaced capitals (Daisy, 2 Dec 2026; the one exception to the no-capitals rule, noted in CLAUDE.md), in `99-ease.css`. The Step by step stairs (`STAIRS_IC`) is the same drawing as on the sister sites. The hint after Show (`.showhint`) now appears whenever the strip fits on one row without spilling (`fitHint()` in `01-app-core.js`, from `drawTools`, resize and font load) instead of only above 1500px; the Show and Class labels stay on tablets (hidden only at 1180–1240px, where the one-row strip is tight). The Look closer lens stays Reckoning's own icon (rule 8: no ✳).

- **Proportions (6 Dec 2026).** On phones (max 640px) buttons are full tap targets as in Hereafter (44px; small buttons, chips and the toolbar 40px) and the toolbar capitals are Hereafter's size (about 11.9px). Rules at the end of the stylesheet that holds the toolbar style.

## Plainer look (6 Dec 2026)
Daisy: some features and some of the styling read as bolted on beside Hereafter and Commonplace. Cut: the clock greeting and "Tonight, at eight" on the title page; the port meter (the title page now says how many parts of the play you have opened and how many lines you have looked closer at; `portLevel` and `PORT_LINES` are gone, and the glass secret, s33, is now the glasses on the sideboard in the banner); the evening secret (s35 is now found by visiting Chain of events, so nothing pops up on arrival); the "Admit one" ticket number on the line of the day; the Did you know slip at the foot of pages (`DYK_ON` is empty; Context keeps its Did you know panel); the person-page tagline shown twice and the Changes chip beside the arc note. Look: `--lift` is `none` in Pink, Black-out and Curtain call (Brighter and harder keeps its printed offset shadow); no soft shadows on panels, cards, Next step buttons or the tools strip; no coloured stripes down the left of cards and notes (kept: `.timeline`, `.trail`, `.thread`, the AO table and the five-lens colours); idea tags (`.chip.th`), arc labels and `.sbchg` are plain ink labels; the page emblem has no rubber-stamp ring (`STAMP_RING` is no longer drawn).


## Through the year set (7 Dec 2026)
Seasonal touches on all three sites, each in its own look (Hereafter: blood-red bulbs and holly; Commonplace: crayon lights and the poem's emblem). Here: `src/features/year.js` hangs `#yr` from the foot of `#mast` on certain days (`yrToday()`): gaslight bulbs on the red thread 1 Dec to 6 Jan (24 bulbs, one more lit each day to the 24th; today's bulb, `ACT.yrDoor`, opens door n, a bank quotation taken evenly through `QB` in play order, with Who said it? under a `<details>` and Look closer), then the Christmas cracker opens Christmas, or New Year on 31 Dec and 1 Jan; other days hang their own charm (`ACT.yrDay`, art in `YR_ART`): a ghost 24–31 Oct, a poppy 5–11 Nov (still), a ring 7–14 Feb, a liner 10–15 Apr. Day content is `YEAR_DAYS` in `src/content/year.js` (added to `NAMES` in `tools/content.mjs`, so check:quotes walks it). Cards use Edna's calling card (`#eggcard`) with their own words; `VIEWS.edna` is wrapped to add a Through the year section (plain, not a `panel`: a third panel would fold Edna’s list). Found ids live in `notes.yr` (covered by saved work). First reading hides a card's line from an act not reached. Styles `src/styles/96-year.css` (calm and reduced motion: still; hidden in print). Bulb colours are fixed gaslight values (theme tokens change in dark mode). The string hangs from a picture rail (`.yr-advent::before` etc.), with paper chains (`YR_CHAIN`) and baubles (`YR_BAUBLE`) on its hooks, mistletoe and a cracker; the trim hides while the menu or a panel is open. Over Christmas `yr-xmas` on `<html>` adds holly to the programme card (`.bk-card::after`) and slow snow on the cover (`.bk-cover::after`, off under calm and reduced motion). To see another day, set the browser's date (Playwright `page.clock.setFixedTime`).

## Menu and Trace like Hereafter's (7 Dec 2026)
Daisy asked for every site's Menu to work like Hereafter's, and for Trace to work more like Hereafter's. Live as version 18, 7 Dec 2026 (PR #21).
- **Menu**: `menuHTML()` in `01-app-core.js` builds a Title page button (`.m-top`, `data-tab="home"`), then one `.mg` per `TABS` group plus About the book: a heading button (`.mg-h`, `data-act="mgTog"`, `aria-expanded`) and its cards (`.mg-l` of `mItem` buttons, emblems kept). `ACT.menu` calls `mgOpenCurrent()`; Escape returns focus to the Menu button. Styles in `20-stage.css` (spaced capitals for headings, cards three to a row, two at 360–640px); the phone full-sheet rule is gone, so the Menu drops down under the masthead at every width.
- **Trace** (`views/12-trace-arcs.js`): `traceSteps(kind,id)` gives the thread in play order (a person's `key` lines, else the lines they speak; an idea's `through` moments, else every line tagged with it). `traceScope()` draws the whole play as one line (act bands sized by bank lines, a tick per line, the thread's lines as dots joined by arcs; a narrower drawing below 640px, `.tr-ph`). The thread (`.tr-trail`, `.tr-head`, `.tr-steps`, `.tr-act`, `.tr-step`, `.tr-no`) and the closing boxes (`.tr-essay`) are styled in `75-case.css`. First reading covers acts not reached. `threadHTML()` (the bead string) stays for The play page. `routeTitle` names traces ("Trace: Sheila Birling") in Your trail. Journey: "trace: a person's thread, step by step".

## Advent and secret cards like the other sites (9 Dec 2026)
Daisy asked for Reckoning's advent and secret cards to be laid out like Hereafter's, Commonplace's and Tidings'. `#eggcard` now sits bottom left, framed with a double gilt rule on the band wine (`src/styles/99zz-cards.css`, which overrides the corner slip in `97-refine.css`). Every card has a small italic label line (`.ec-top`), a heading (`.ec-h`), the line as a `blockquote.ec-q`, then what to do and the buttons. `yrCard(art,top,body,title)` in `features/year.js` takes the heading: advent doors use “Who said it?” or “Where is it?”, with “Name the speaker, then check”, “Then say what one word in it does.” and a Close button; the other days use the day's title. `eggReveal` in `features/secrets.js` heads the card with the riddle under “Secret found · n of N on Edna’s list”, then the reveal. The stamp sits on a small paper mount so it reads on the dark card.

## Cross-site set A (11 Dec 2026)
Names and wayfinding aligned with the sister sites: Ideas is Themes and Quotations is Quotes (tabs, Menu, page titles, Trace, organiser, Step by step; route ids unchanged); kept lines go to My notebook and the saving panel is Save or move my work; How to use opens with "Choose your year and how much to show". Version 20. Shared vocabulary from now on: **My notebook** (kept lines and notes), **Save or move my work** (the saving dialog), **How much to show** and **year** together as How to use's first step.

## Shared pages, set 1 (12 Dec 2026)
Daisy asked for the shared pages and Settings to work the same on every site, Hereafter as the model. `src/styles/99zzz-shared.css` holds it: the Settings panel laid out as Hereafter's (hangs under the button, spaced-capital title and heads, ruled groups, full-width segmented rows with the label above, a four-option Lighting row in two columns, toggles with a radio circle in two columns; pressed toggles were white on cream before); pages arrive with Hereafter's .24s fade; `.view.within` (set in `render()` when the route changes but the page does not) stops the whole page fading again; a fold fades in only when the pupil opens it (`fold.js`, `.opening`). Trace (`12-trace-arcs.js`) is rebuilt on Hereafter's layout: no page heading, the telescope with a point per bank moment (`TR_PTS`), act brackets, lit moments joined by arcs that draw in order (`--d`, `pathLength="1"`) and pop; the thread as moments with a round act badge, Open the act and Look closer. The per-act paragraphs left the thread (they are on each person's page).

## Shared pages, set 2: Context (12 Dec 2026)
`VIEWS.context` (`07-context-quotes.js`) is Hereafter's card viewer: tabs (Cards, Common mix-ups, Did you know?) in `V.cx`, a search and era chips, a list of cards beside one open card (or All cards, the old grid via `ctxCard`). Each card: plate, the fact, "So what? How it changes the reading" (`why`), the bank lines it quotes (`cxLines`), a sentence to weave it in (`notes.ctxw.<id>`), and Could you use it in an essay? (`notes.ctx.<id>`: 1 not yet, 2 shaky, 3 got it). Cards opened are kept in `notes.ctxseen.<id>`; the dots above the tabs show explored and got it. All under U.notes, so no new storage key. CSS in `99zzz-shared.css`.

## Shared pages, set 3: Organiser (12 Dec 2026)
`VIEWS.organiser` (`14-organiser.js`) on screen is Hereafter's shape: the big question (`SOON.bigQ` in `soon.js`), a Revise it strip (Cover the answers, Flashcards, Word hunt, Games, Test soon), then each box of the A4 sheets as a numbered fold (`orgSecs()` reads them out of `organiserSheets()`, so the sheets stay the one source). The sheets themselves (`.org-print`) are hidden on screen and are what Print the organiser prints. CSS in `99zzz-shared.css`. The Glossary already works the same on Reckoning and Tidings (Hereafter has no glossary page), so it is unchanged.

## Shared pages follow-ups (12 Dec 2026)
Did you know facts sit on their context cards (`ctx:` on each `DYK` item names the card). A card shows its first sentence as a summary, then the rest of the fact in an open fold, The facts, then So what?, the weave box, Did you know?, See it in and Could you use it?. Colour tokens change at once; only `html[data-fade]` (the bell secret) cross-fades them. The arrival curtain is gone: the page shows at once (Curtain call still raises it). On phones (640px and under) the side ornaments hide and the page drops a little lower when the advent lights hang, so the bulbs clear the cover (12 Dec 2026).

## Set C part 2: shared tools (12 Dec 2026)
Quotes: `core:true` on sixteen bank lines, ◆ on the card (`.q-core`) and a ◆ Core lines only filter (`V.qf.core`). Look closer: lenses placed as on Hereafter (Meaning, Imagery; Feeling, Writer's aims; Link across the foot), AO tags (`LENS_AO`), help levels Guided, Prompted, Icons, Alone. Games hub: each stub shows its one-line description (`.gc-d`).

## Set D: Classroom and teacher notes (12 Dec 2026)
Classroom: We have read up to (`V.clsUp`, `upOk`): boards never use a line from beyond the act the class has reached; it narrows `inFocus`, `tagFocus` and `focusQ`.

## Like Hereafter (12 Dec 2026)
- `#play` is now a Timeline in Hereafter's shape: the whole the play as a line of acts and lit moment dots, then the act heading, a big question, moment cards and one open moment (what happens, lines, Look closer, previous/next). Code in `src/views/04-timeline.js`; moments in `src/content/moments.js` (`MOMENTS`). Route `#play.<n>.<i>`, last pick kept in `V.tl`.
- Long pages fold into numbered sections (`src/features/fold.js`): number, title, a one-line note from `PANEL_NOTES` (`src/content/sections.js`, keyed `view.panelId`), Open/Close label. The old "On this page" list is a Sections bar.
- Person pages open with a dossier (`dossierHTML` in `06-people-ideas.js`): what the writer uses them for, two readings, their path per act.
- Styles for all of this: the last style file (`*-hlike.css`).

## How to use like Hereafter's (16 Dec 2026)
How to use is laid out as Hereafter's and Commonplace's: three first steps in one row, a Find a feature box, then folding groups (`details.hp-g`, first open, with a count) holding numbered lines (`.hp-items > li`, title in bold, then the text). Groups follow `HELP_ORDER` in `views/11-home-help.js`; a help item may carry `go` (a route, or `@settings`), drawn as a small Open button. New items: Go step by step, Find anything, Retrace your steps, Make it comfortable, and a Teaching with it group (Classroom, Present, Teacher notes). On phones the Timeline moment dots and today's advent light have taller tap areas.

## Phone and motion check (16 Dec 2026)
- `tools/check-a11y.mjs` (kit 1.1.0, `npm run check:a11y`, its own CI job) walks the page at 390px from the title page, opens every fold, and fails on a control with no name, a control under 24 × 24px that is not inline in text, a console error, or anything still animating with reduced motion on. Deliberate exceptions live in `site.json` `a11y.small`, each with its reason.

## Visual polish pass (17 Dec 2026)
- `--gutter` is `clamp(16px,3vw,38px)` (was 16px), so the masthead, toolbar, trail and page sit 38px in on a laptop, as on Hereafter and Commonplace; phones keep 16px.
- Bodoni Moda headings use a lower optical size so hairlines (the 4 in 1945, the e in the wordmark) stay visible: `h1–h4` and `.h2` at `"opsz" 16`, the wordmark at 28. `.home-title` keeps 36.
- Dark and black-out themes: the title page's main button (`.bk-btn.pri`) is deep red (#a8262e) behind cream type, as Tidings does; the coral was 2.6:1.

## Craft pass (22 Dec 2026)
- Section numbers on folding panels are CSS counters (`.pn-n::before`), so sections hidden by the Show level leave no gap.
- Quotations inside sentences (`rich()`) are now `<span role="button" tabindex="0" class="iq">`, because a `<button>` cannot wrap across lines and left holes in paragraphs. Style and select them as `.iq[role="button"]`, never `button.iq`. Enter and Space still open them (`01-app-core.js`).
- `arcChart` (`src/views/12-trace-arcs.js`) is drawn for the width it has, with each name at the end of its line, and sits beside the reasons on a laptop.
- The people map (`relationMap`) uses the cameos, with Eva's empty mount in the middle and everyone else round it. People opens on Eva's ties (it was the Inspector's).
- Styles for all of this: `src/styles/99zzzzz-craft.css`. Journeys: "people map", "reading: section numbers…".

## Quality pass (22 Dec 2026)
Improving what was there, no new tools.
- **Plates** (`src/art/46-plates.js`, `src/styles/99zzzzz-plates.css`): the title page and the four act plates are lit scenes, still one ink, the red thread, and gold for light only. The file replaces `ART.cover.home`, `1`, `2`, `3` and `end`; every other plate is still a stamp from `45-stamps.js`. The moon keeps its secret. Small motions (light, smoke, fire, the ringing telephone) stop under Calmer motion and reduced motion.
- **Always in reach** (`src/features/reach.js`, `src/styles/99zzzzzz-reach.css`). Where the tabs fold into the Menu (1179 px and narrower, or a very short window), a fixed strip `#reach` appears once the header has scrolled away: Menu with the page's name, Search, Top. Menu goes to the top and opens the real menu; closed with the button or Escape, it returns to the same place. Wider, the brand row scrolls away and the tabs and tools stay: `headPin()` measures the row and `--mast-h` lifts `.mast`; `--mast-v` is what stays, for anything sticky below it. A Top button appears after a screen or so. No storage.
- **Your trail on a phone** is one line that swipes sideways, scrolled to this page.
- Quotes now ends with a Next step (`NEXT_DEFAULT.quotes`).

## Improving what exists (23 Dec 2026)
Every page of the four sites looked at again on a laptop and a phone, light and dark, and the weak parts redone. No new tools and nothing new saved.
- **A picture for every moment** (`src/art/47-moments.js`, `ART.moment["1.1"]` to `["3.5"]`): seventeen stamps on The play’s moment cards and at the head of the open moment. The red thread leaves each picture at the height it enters the next, so a row reads as one line.
- **Step by step** (`src/art/48-stepline.js`, `ART.sbhero`): five evidence tags on the red thread, one for each step; a tag is sealed when its step has its three ticks (`k-<step id>` on the figure).
- **Write** (`src/views/13-write.js`): the tools in three groups, Plan it, Write it, Check it (`WRITE_GROUPS`), each with a stamp (`src/art/49-write.js`, `ART.write`); a tool already begun says so. The Essay planner is a grid on a laptop. Worked examples shows its question once, the common slip at the end of a step, and the teacher’s note only with the Teachers switch on. The menu of questions names each by its focus (`pqText`, `questionPick(id,label)`).
- **Past questions** are one list (`src/views/08-exam.js`): year, question, what to do with it. The key to the AO numbers sits above the notes it explains.
- **Who said it?** and the character flashcards show the cameo beside the name (`faceArt()` in `src/features/games.js`; `choices()` takes a picture as an answer’s third item). A flashcard is a card that turns when it is tapped (`ACT.fcFlip`), and its answer is the person’s role.
- **Look closer**: the quotation stays in view while a pupil writes in the five boxes (`src/features/pinquote.js` sets `--pin-h`); each lens has its icon beside its name.
- **On a phone** a section with five or more views keeps them on one line that slides sideways, with the current one in the middle (`subStrip()` in `01-app-core.js`; `data-more` says which edge fades).
- A secret’s card closes when the page changes (`EGGAT` in `secrets.js`).
- No coloured stripes down the left edge of a box anywhere: a box is ruled all round.
- `src/art/45-stamps.js` hands its drawing tools on as `ART.kit`; anything drawn after it uses them. New styles are in `src/styles/99zzz-shared.css`, `78-steps.css` and `40-quotes.css`. Rules in `docs/ART.md`.

## More its own, and new tools (24 Dec 2026)
- **The thread on the Timeline** (`tlThread()`, `tlRun()` in `src/views/04-timeline.js`): one pen. The red thread draws through the act's pictures from left to right, each starting as the last one ends (`TL_PEN` is its speed), and only when an act is newly opened. The dots line has a thread of its own that runs on to the moment you choose.
- **Edna** (`#edna-peek`, now inside `.proscenium`; `src/features/secrets.js`): she no longer leans in from the edge of the page. Now and then she opens the drawing-room door in the banner and stands there with a tray. Same secret, same ids; the hints say where to look.
- **The banner lights the room by act**: `data-act` follows the page and the act open on the Timeline; the light is `.proscenium::before` in `src/styles/99-scales.css`.
- **Stage directions** (`src/content/directions.js`, `DIRECTIONS`): a few words in brackets beside a page's kicker. They are this guide's words about the page, never the play's, and the heading stays plain.
- **Running foot** (`runFoot()`, `#runfoot`): the act and the page, as in a programme.
- **The scales** (`src/features/scales.js`, content `src/content/scales.js`, route `games.scales`): eight “how far” practice questions; put six lines on the side they help, choose the one that weighs most, write the judgement. Saved in `notes.scales.<id>`.
- Trail and page titles name the step (“Step 2: People”).
- **Settings panel** (`fitPanel()` in `src/core/01-app-core.js`, after Hereafter's `fitDisp`): when the toolbar wraps and Settings lands near the left edge, the panel lines up with the button's left instead of running off the page; it is never taller than the space below it.

## New tools of the Christmas round (25 Dec 2026)
- **The Brumley Evening Post** (`src/features/post.js`, content `post.js`, route `games.post[.<id>]`): the daily puzzle. The story is chosen by the date (`epToday()`). Saved in `notes.post.<id>`.
- **Pack your case** (`src/features/pack.js`, content `pack.js`, `games.pack`): eight lines against the past questions; its styles use `kase-`, because `pc-` belongs to the postcards. Saved in `notes.pack`.
- **Eva's week** (`src/features/week.js`, content `week.js`, `games.week`). `money()` writes old pence as £ s d. Saved in `notes.week`.
- **Heard twice** (`src/features/heard.js`, content `heard.js`, `games.heard[.<quote id>]`), with `ART.ear` in `src/art/53-round.js`. Saved in `notes.heard.<quote id>`.
- **Three for today** (`threeHTML()` in `src/views/11-home-help.js`), on the programme card: the paper, the line of the day, one exam job from `THREE_JOBS`. Saved in `notes.three`.
- The games hub has four groups (`GAME_GROUPS` in `casefile.js`); a new game is added to `gameCards` in its own file and to a group there.
- `goole()` in `46-plates.js` is the one drawing of the Inspector for the plates and scenes: hat, neck, sloping shoulders, coat to the calf, one hand in a pocket. Chimneys on the title page run down behind the roof line.
- Styles: `src/styles/zz-30-round.css`.

- **A round of questions** (`src/features/round.js`, `zz-50-round.css`): the shared table for who, gap, tf, pink, ransom, link, grade, prompt, review and Class word. A game is `rdDef(key,{title,each,say,list,q,right,hard,step,miss,end,…})`; the comment at the top of the file lists every field. The round draws the thread of beads, marks (`ACT.rdAns`, `rdFinish`), keeps the best score, offers the ones you missed again, and holds the Harder switch (`notes.hard.<key>`, best on Harder in `play.<key>.hbest`). Number keys choose and Enter goes on. `itemHTML(it,st)` draws any review item.
- **Order the chain** (`games.js`): Check pins what is right and gives the rest back; `play.order.best` is the first try. The third order, Harder, is made from `TIMELINE`. `orderCross` draws both orders with a thread for each person. **Interrogation**: `ART.interview(who)` in `54-model.js`; `intWho` reads who is being asked from the question.
- **Direct it** (in `newgames.js`): one cue at a time beside a model stage, `ART.model(cue, picks, small)` in `src/art/54-model.js`. The light chosen stays on for later cues, and an Inspector who stays is still there for the telephone. `V.dirAt` is the cue shown; choices are in `notes.direct.<id>` as before. Each option in `DIRECT` has `see` (what the stage shows) as well as `effect`.
- **The Responsibility ledger** (`src/features/ledger.js`, taken out of `games.js`): shares are pence out of £1 and always add up. Three questions (`LED_Q`): the first saves where it always did, `notes.ledger.<id>`, the others in `notes.ledq.<question>.<id>`.
- **Seating plan**: `ART.laid(tall)` in `src/art/55-table.js` is the table from above; the chairs are buttons placed by CSS (`zz-40-model.css`). Seven moments.
- **Class word** (`src/features/classword.js`): `games.word[.<three-words>]` for pupils, the `word` board in Classroom for the teacher. The words carry 15 bits (acts read, kind, seed); `cwList` picks the ten with a seeded shuffle over `ITEMS`, so **changing the order or number of items changes which ten a set of words gives**. That is fine from one lesson to the next, since the words are made fresh.
- **Notes for each act** (`src/content/actnotes.js`, `ACT_NOTES`), folded under the boards in Classroom.
- **Through the year** has twelve days (`YR_ORDER`, `yrToday`, charms in `YR_ART`).

### Version 53: plain at Must know, the glossary, the bells
- **Must know in plain words**: see “Plain first” in `CONTENT-SCHEMA.md`. `beatsHTML` in `05-play.js` sets each moment beside its Timeline picture.
- **Glossary and Name the method**: `src/features/words.js`, `zz-82-words.css`. The card changes in place (`ACT.glOpen`), and on a phone it moves under the group you tapped.
- **Edna's list as servants' bells**: `src/features/bells.js`, `zz-84-bells.css`; the mechanics stay in `secrets.js`. Three new ones: `learn-line`, `perfect-terms`, `town-lit`.
- **Classroom**: boards down the side in the order of a lesson (`CLS_GROUPS`), one select for what they are about, and the timer as a mantel clock (`clsDial`). Styles in `zz-86-boards.css`.
- **Keyboard place**: `focusWas` and `focusBack` in `01-app-core.js` put the focus back after every redraw. A handler that moves the focus itself still wins.
- **Paper**: the listeners at the end of `reach.js` borrow the bright lighting while a page is printing. `zz-88-safe.css` marks right and wrong with a tick and a cross, and covers Windows high contrast.

### Version 54: context, Before and after, The day itself
- **Context**: cards are `fact`, `why`, `care` (from Useful) and `use`; `core:1` shows at Must know. `BETWEEN` is the line of years (`cxYears`; class prefix `bw-`, because `yr-` belongs to the seasonal trim). A click on a year opens a card. `zz-96-years.css`.
- **Before and after**: `src/features/before.js`, content `before.js`, picture `ART.turn` in `62-before.js` (one room under two lights; the later figure turns if the person has changed). `tools/check.mjs` checks that every word it explains is in its line.
- **The day itself**: `src/features/day.js`, route `#day`, under Exam room. Minutes are advice (45, 45, 30, 15) and scale with extra time.
- **Games that make something**: `zz-92-making.css` puts each beside its controls. On a wide screen both sides of a postcard lie on the table and the button covers the line.

## The desktop scale (25 Dec 2026)
- `src/styles/zz-90-desk.css`, from 1101px up. One root size (14.12px) scales everything, because the styles are in rem. `--page` (1320 to 1520px, 84vw) is the one page width: header, tabs, trail, page and footer all use it. Phones and tablets are untouched.
- `--fmin` (12.5px there, 0 elsewhere) is the smallest letter: small text is written `font-size:max(var(--fmin),.78rem)`. Do the same for any new size under .9rem.
- Room gained goes to side-by-side layouts, not longer lines: `.head` puts the page's purpose beside its name, `.folds` (made in `fold.js` from a run of four or more sections) sets closed sections two to a row, and `.way` puts the section's views and Your trail on one line.
- Present stays large (20px) and `#board` keeps its old size through `zoom`.
- Fixed on the way: a pressed Present or Recall in the toolbar was white on white.
- Check at 1520 by 650 as well as 1280 and 390.

## Look closer in three parts, and the wording pass (25 Dec 2026)
- `core/03-explode.js`: `EX_PARTS` (lens, method, write), kept for the visit in `V.exPart`; `ACT.exPart` switches. Every part is in the DOM and the others are `hidden`. `ACT.showModel` reads its button's `data-lab` and `data-hide`.
- **Who hears it**: `HEARS` (`src/content/hears.js`) lists who is on stage for each quotation, with a staging note; `exHears` draws it with `ART.hears` (`src/art/56-hears.js`). The wall turns from pink to plain at q17. A line whose company is not certain (q57) is left out: do not guess. `check:quotes` checks the ids.
- The writing box saves in `U.notes.lens.<id>.w`. The styles are in `zz-60-look.css`.
- **Wording**: `/this may encourage us|is positioned/` had been in nearly every note; each of the 62 has its own sentences now, and `into` is a model of two or three sentences, as the task asks. The unused `how` field has gone. Interrogation items have `model` (an honest answer in character, made up) and `shows` (what the line shows).
- A quotation that opens a sentence may take a capital (`segOk` in `tools/check.mjs`).

### Exam practice (version 49)
- **Five tools** in `src/features/writelab.js`, words in `src/content/writing.js` (`SLIPS`, `SLIP_JOBS`, `ENDS`, `PROOF`, `CHOICE`), pictures in `src/art/57-lab.js` (`ART.lab`: clock, curtain, pens, 45-minute dial; five more `ART.write` stamps), look in `zz-62-lab.css`. Routes `write.choose`, `write.slips`, `write.ends`, `write.proof`, `write.mark`.
- State for the visit is `V.labs["tool.id"]`; what a pupil writes is `U.notes.lab.<tool>.<id>`, finished ones `U.notes.lab.done`. Both are under `notes`, so saved work covers them.
- `labHead` is the short heading for every tool on the Write page. `qBar(id)` is the question with the list to change it, in one bar.
- **The Write page** is three columns (`.wflow`); a new tool needs a row in `WRITE_CARDS`, a place in `WRITE_GROUPS`, a stamp in `ART.write` and a next step in `shell.js`. The row of tools above a tool shows its own group only (`SUB.write` in `13-write.js`).
- `PROOF` passages: six mistakes each, written `{wrong|right|why}`. A single short word joins the one before it, so that every piece is wide enough to tap.
- Marking uses the `ao` spans of `MODELS`: a sentence counts for an objective if one of our spans touches it. The grade is shown only with our advice.
- **Exam room set (version 50)**: marks are tickets (`tix()`), the four objectives and the six levels are pictures (`.aoc`, `.lvst`), Past questions has What has come up (`pqGrid()`, from `PQ_ABOUT` in `exam.js`), Context is a cabinet of tiles (`zz-64-exam.css`). Test soon and the planner: `zz-66-soon.css`, `58-soon.js`. Two steps of one page count as one place in Your trail.
- **My notebook (version 51)** is `src/features/notebook.js`: a wall of everything kept or written, read from where each tool already saves it (`NB_FROM`). A new tool that saves text needs one line there. Art in `59-notebook.js`.
- **The bank is in play order** (`quotes.js`): Trace and every list follow it. After moving or adding a line, check that `earlier`/`later` still point the right way.
- **Learn your lines (version 52)**: `#quotes.learn[.<quotation id>]`, `src/features/learn.js`, art `60-learn.js`. Five goes at one line, a word-for-word check that forgives one slip of spelling (`lnMark`), then the line is due again after 1, 3, 7, 21 and 45 days. `U.notes.learn.<id>` is `"<times known>|<day number due>"`. Due lines replace the second job in Three for today.
- **Things to print (version 52)**: `#classroom.print[.<sheet>]`, `src/features/press.js`. A sheet is one entry in `PS`. The sheet and its answers must each start from a fresh `psOpt()`, or a version deals them different questions (a journey checks this). The page styles in `zz-74-press.css` are not in a media query on purpose.
- **A whole lesson (version 52)**: `#classroom.lesson[.<id>-<step>]`, `src/features/lessons.js`, content `src/content/lessons.js` (six lessons that read the play). Laid out by Test soon's styles.
- **Word help (version 52)**: `src/features/wordhelp.js` underlines the first use of a hard word on a page, after the page is drawn, from `PLAIN` (`src/content/plainwords.js`) and the one-word glossary names. `WH_NOT` lists where it must keep out. Settings, Word help turns it off (`S.words`).
- **Working with a line (version 55)**: `src/features/fairwork.js`, look in `zz-97-fair.css`. Weigh the evidence (a claim on three threads: cut the line that argues against it), Interpretation clinic (`#quotes.clinic.<id>`, ring the words in `over`), Echoes (`#quotes.echoes.<id>`, `fwThread()` measures the page and joins the words in `same`), Old line, new question (`#quotes.newq.<quotation id>`).
- **Essay planner (version 55)**: `src/features/plan.js`, `zz-98-plan.css`. One part at a time beside the whole plan. Saved where it always was (`U.notes.plan2.<question>.<part>`). Lines come from `PACK`; for a practice question, from whoever it names, otherwise the core lines. Printing prints the plan, not the writing side.
- **One girl or five? (version 56)**: `#games.photo`, `src/features/photo.js`, content `src/content/photo.js`, look `zz-99-photo.css`. Three parts; the threads are one SVG stretched over five columns, so give its paths no `pathLength` (the dashes tell a photograph from a name from a story).
- **Fill the gap (version 56)**: each `GAPLINES` entry has three `near` words that would fit and a `why`. Must know offers three words, the other levels four. The lines about how Eva died are left out on purpose.
- **Cleared out (version 56)**: `30-prints.js` now holds only the banner and the figures; covers and act plates are in `46-plates.js`, everything stamped in `45-stamps.js`.
- **The room answers the page (version 57)**: `src/features/room.js`, look `zz-99a-room.css`, drawings `TB` in `30-prints.js`. `roomSet(r)` runs in `render()` and sets `html[data-room]`; CSS moves the drawing room in (`--rx`, `--ry`, `--rs`) and shows one thing on the table. While Edna looks in, it stands back. At this size the hand-printed edge uses its own finer filter, `#st-pz`.
- **Make a question (version 57)**: `#pastq.make`, `src/features/qmaker.js`, content `src/content/qmaker.js`. A question’s id is its parts (`mk-use-gerald-class`), and `PQ()` rebuilds it anywhere, so plans saved under it open again. `pqPractice(cur)` puts the made question at the head of the practice list wherever questions are chosen. The board A question can make one too.
- **Lucky dip (version 57)**: a Classroom board, `src/features/dip.js`. Only the size of the class is kept (`U.notes.dipn`). No names.
- **Sixty seconds (version 58)**: `games.minute`, `src/features/minute.js`, content `src/content/minute.js`, picture `ART.minute` (`63-minute.js`; the candle’s height is `--c`). The clock stops when the page changes. Answers in `U.notes.minute_text.<id>`. Also a Classroom board.
- **First to last (version 58)**: `games.road`, `src/features/road.js`. Lines come from the bank, which is in the order of the play. `U.notes.road_text.<who>`, `U.notes.roads`.
- **The act pictures move (version 59)**: `src/features/touch.js`, words in `src/content/touch.js`, moving parts are the `pt-` groups in `46-plates.js`, moved by `zz-99c-touch.css` when the figure has `.go`. At rest they look as they always did.
- **What kind of play is it? (version 59)**: `#kind.<id>`, `src/features/kind.js`, content `src/content/kinds.js` (`KINDS`, `SAID`). The reviews are word for word from their sources; the comment at the top of the file says which. Notes in `U.notes.kind_text`, `said`, `said_text`.
- **Spot the lie (version 59)**: `games.alibi`, `src/features/alibi.js`, content `src/content/alibi.js`. `U.notes.alibis`, `alibi_text`.
- **On paper (version 60)**: `zz-99z-print.css` is the last stylesheet and holds what every page does under Ctrl+P; `reach.js` opens closed sections on `beforeprint` and closes them after. Sheets printed by a button (`data-printing`) keep their own rules.
- **Side by side (version 60)**: `zz-99f-bench.css`. From 1101px, `.sc-bench`, `.hd-two`, `.kase-room` and `.ask-row` put the pressing and the result together.
- **Case board, Harder (version 60)**: `cbCard`, `cbNew` in `casefile.js`; `say` and `beside` in `CASEBOARD`. Kept under `U.notes.hard.board`, `play.board.hbest`, `board.gap`. Under 700px the thread runs down the edge of the board.
- **Where everyone stands (version 61)**: `src/features/stand.js`, content `src/content/stand.js` (`STAND`), room and figures `src/art/64-stand.js`, look `zz-99g-stand.css`. Figures are buttons that stay in the page between points, so `stnSet` only changes `--x` and `--f` and the walk is a CSS transition. `U.notes.stand` holds the Stretch answer. Where people stand is a reading, labelled as one.
- **Hear it, Slowly (version 61)**: `sbSayTwo` in `09-steps.js`.
- **Five questions (version 62)**: `games.stairs.<act>`, `src/features/stairs.js`, content `src/content/stairs.js` (`STAIRS`), look `zz-99h-stairs.css`. `srHTML(act, board)` draws it on the act page, in Games and on the board; `PS.stairs` in `press.js` prints it. Kept under `U.notes.stairs.<act>` {step: 1 had it, 2 not yet} and `stairs_text`.
- **Morning in Brumley (version 62)**: `ART.town` adds the class `dawn`, a sun and the crowd when every window is lit.
- **The ways in, themes on a thread (version 63)**: `CATALOGUE()` in `11-home-help.js` is now three named groups. On `idea.<id>`, `throughThread` and `throughFace` hang whoever speaks at each stop on one thread; it runs across from 1101px and down below that. Look: `zz-99i-ways.css`.
- **The act in pictures (version 64)**: `ART.beat["<act>.<place>"]` in `src/art/65-beats.js`, one scene for each line of `ACTS[n].onstage`, built from `ART.figIn` (64-stand.js) and the stamps. Used by `beatsHTML` (act pages, with `V.btOnly` for Tell it from the pictures), the moment on the Timeline, Freeze frame and the Storyboard sheet. Add or reorder a line in `onstage` and its scene must follow. Look: `zz-99j-beats.css`.
- **Freeze frame (version 64)**: `src/features/freeze.js` (a round, `games.freeze`, and the board `freeze`), content `src/content/tableaux.js` (`TABLEAUX`: `see` is the picture in words, `why` is what to notice). `PS.frames` in `press.js` is the printed Storyboard.
- **Question decoder (version 65)**: `src/features/decoder.js`, content `DECODE` (exam.js) and `ASKS` (asks.js), look `zz-99k-decode.css`. `dcParts(p)` finds the parts in any question, practice and made ones included; parts not in the words are listed under it. The parts are spans with `role="button"`, because a button cannot wrap inside a line. `dcThread` draws the thread, only from 1101px. Answers are still `notes.decode.<question>.<n>`.
- **Scenes in Step by step and Test soon (version 66)**: `SB_SCENE` (`09-steps.js`) and `SOON_SCENE` (`soon-planner.js`) say which picture in `ART.beat` goes with each moment and sentence; `s.sacked` and `s.milwards` were drawn for them. `sbHead(st,true)` is the small heading without the introduction, for any page past the first of a step. `rpSample()` is the Planner’s example fortnight and saves nothing. The head has its own `<meta charset>`, so a saved copy opened on its own reads properly.
- **Board mode (version 67)**: `src/features/bigboard.js`, look `zz-99l-boards.css`. `bdFit()` sets `zoom` on `#board` to the largest size at which nothing scrolls (1 to 2.7; it runs again when the contents change, but not for the timer’s ticks). Forward keys (→, Page Down) open the first closed `.cover`, then press the board’s `.btn.pri`, or its `clsNew`; so on a new board make the next thing to do the primary button. The Debate line (`dbBoard`, `V.dbl`) and Bingo (`bgBoard`, `V.bg`) live there too and save nothing. `HINGES[].no` says what each wrong answer tells the teacher. The journey “Board mode” fails if any board does not fill the screen or needs a scroll at 1366×768.
- **First screen (version 68)**: the end of `zz-99l-boards.css` makes page headings smaller in a window under 780px high, drops the word Games above a game’s name, and folds the Quotes filters on a phone (`V.qfOpen`). `hardOn(key)` (`round.js`): until Harder has been pressed for a game, the Show level decides, and Stretch means Harder.
- **Models (version 69)**: 36 paragraphs for nine questions in `MODELS` (`src/content/exam.js`), four grades each. `VIEWS.models` shows the essay (`ESSAY`) only under the question it answers; the others have a Read a whole essay button. On phones `.beats.bt` is a row to swipe (end of `zz-99l-boards.css`).
- **Turn up the gas (version 70)**: `src/features/gas.js`, words in `src/content/gas.js`. `gasLit(act,text)` decides which scenes a piece of writing mentions (word beginnings near each other, one spelling slip allowed); `IN.gas` patches the page and never redraws it while somebody is typing. Saved: `U.notes.gas_text.<act>`, `gas_why.<act>` and the counts in `play.gas.<act>` (`last` is the count before any help). **Games hub**: `stkHTML` in `casefile.js` reads `STUCK`; `GAME_TOP` are the two games beside it; the last two groups share a column (`.ghub-two`).
- **Quotations by scene (version 71)**: `qsBody` in `07-context-quotes.js` groups the bank by `SCENE_LINES` (`tableaux.js`; every line under one scene, checked). `V.qf.core` is null until somebody uses the switch: null means core lines at Must know with no filter on. Secrets `gas-all`, `alibi-all` and `candle` are fired by `eggDo` in those games.
- **The Stretch question, to argue (version 72)**: `src/features/ways.js`, content in `src/content/ways.js` (`WAYS`, keyed `act.2`, `person.sheila`, `idea.R`; checked). Classes are `tk-` because `.way` is the breadcrumb bar. Saved as `U.notes.way_at` and `U.notes.way_text`; listed in My notebook. The `stretch` panel opens by itself at Stretch (`fold.js`). `ART.ask(id,text)` in `src/art/66-asks.js` draws who a question is about: a set picture for each past question, and one put together from the names for any other.
- **Context: which other line? (version 73)**: `cxnHTML` in `07-context-quotes.js`, content in `src/content/ctxlines.js` (`CTX_LINES`, one entry for each context card; checked, and it may not repeat the line in the card’s own `use`). `nick` in `people.js` is now a plain cast-list description, shown only on the title page. Eva’s `arc` is `unseen`. CI has no web lettering, so its phones are a little wider than ours: when a page overflows there and not here, try it at 320px or with system fonts.
- **The wireless (version 74)**: `src/features/wireless.js` (`WL`, `wlGather`, `wlSentences`), `src/art/67-wireless.js`, `zz-99t-wireless.css`. It walks the text on show, a sentence at a time, and lights it with CSS highlights, so the page itself never changes. Anything it should leave out goes in `WL_SKIP`; a button is read only when it is a line of the play or part of a sentence. `S.rate` is the pace. Not on the title page, Games, Write, Classroom or in Board mode.
- **Coming back (version 74)**: `mark()` in `01-app-core.js` sets what is due from the start of a day, and an answer moves up a box only when it was due. `VIEWS.home` offers the next unread act (`nextA`). `routeTitle` for an act is now Act 1, Act 2 and so on, not its heading. `HINGES[].again` is the second question (`ACT.clsHinge`).
- **Dress rehearsal (version 75)**: `src/features/rehearse.js` (`rh-`), content `REHEARSE`, pictures `ART.rehearse[id](wrong)` in `68-rehearse.js`, made with `ART.beatKit` from `65-beats.js`. The places to tap are numbers in the content (300 by 190); a journey taps every one. `.bts` pictures keep light paper in the dark lighting.
- **New Year resolutions (version 75)**: `src/features/resolve.js` (`rz-`), content `RESOLVE`; `rzSeason()` decides when it is on Games, and the route `games.resolve` always works.
- **The running order (version 76)**: `src/features/running.js` (`ro-`), saved as `U.notes.running`. `roAt()` is the board’s place in it, or -1. The arrow keys in `bigboard.js` ask it first: covered answers, then the board’s own steps, then `roStep(1)`; a button that says ‘another’ counts as finished.
- **Ask me about it (version 77)**: `#askme[.<set>]`, `src/features/askme.js` (`am-`), content `ASKME`, picture `ART.askme(heard, of)`; the sheet is `PS.askme`. Nothing is stored. It sits under Test soon.
- **The AO check and the marked rewrite (version 78)**: `src/features/aocheck.js` (`aos-`, `dr-cmp`). `aoScan(text)` returns the words found and `marks` (start, end, kind) for `aoMarked`. Short words are matched whole; `ctx` and `method` words may be stems (`AO_OPEN`). `aoNext` picks one next step. `drDiff` is a word-by-word comparison. `esPics` in `plan.js` puts scenes in the plan.
- **Where next? (version 79)**: `NEXTUP` in `src/content/nextup.js`, one entry for each game: an easier page, then a harder one (`plain:1` where a game has no right answers). Drawn by `nextGame` in `shell.js`. A new game needs an entry; without one it falls back to Review today and Write something. A journey opens every link.
- **Saving as the page closes (version 80)**: `saveSoon` waits 0.3 seconds; `saveWaiting` writes at once on `pagehide` or when the tab is hidden, and only if something is waiting, so a second tab is never overwritten. `swReload` sets `svOff`, which stops all saving until the page has reloaded: without it an import or undo could be overwritten by the old copy. Six tests under “Closing” in `check:savedwork`.
- **Portraits that move (version 81)**: a prop that moves must be one group with everything drawn on it, and with the hand that holds it if the hand is separate (`.cprop` in `src/art/10-cast.js`). The Inspector’s hand, card and face turn from the wrist; liquids tilt with `skewY`, so they never leave the glass. Check a change frame by frame: a fault in the middle of a two-second movement does not show at rest.
- **The printed edge on every picture (version 82)**: `src/styles/zz-99ye-edge.css` gives it to scenes with no filter of their own; the filters are in `src/art/45-stamps.js` and the rules in docs/ART.md. `ART.town` now returns two drawings, one on the other: the filtered buildings, and `svg.tn-top` with the windows, smoke and people, cut by hand and unfiltered because they move.
- **The a11y check has a page cap**: `a11y.maxPages` in `site.json`, now 300. The default of 120 left pages out without saying so.
- **A picture beside the question (version 76)**: `gpHTML(k, body, cap)` in `games.js` takes a moment (`"2.2"`) or a context card id; `gpOf(qid)` finds the moment of a line. True or false holds the caption back until the answer.
- **Trace by scene (version 75)**: `VIEWS.trace` groups the steps by `QSC` (`SCENE_LINES`); `zz-99v-trace.css`. **Organiser**: `ORG_PICS` draws sections 1 to 4 on the screen; the printed sheets still come from `organiserSheets()`.
- **The order of the script (version 65)**: `QUOTES` was put into script order and `check:quotes` now fails if `MOMENTS`, a theme's `through` or a `key` list is out of step with it.
- **Whose lines you have looked at (version 58)**: `nbFaces()` in `notebook.js`.
- **Edna’s list (version 57)**: secrets that are a word have a box on the bell’s card (`blTry`), because a phone has no keyboard until there is a box.
- **Checked 25 Dec 2026**: every past question from 2017 to 2025 against AQA’s papers or school lists of them (the 2026 pair is still only reported), and the examiners’ summaries against the 2023 and 2025 reports.
