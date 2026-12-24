# Reckoning: working instructions

Read this first in any new session. It is loaded automatically when this repository is the working folder.

## What this is
Reckoning is Daisy's pupil-facing revision guide to J. B. Priestley’s *An Inspector Calls* for AQA GCSE English Literature (8702) Paper 2, Section A: one essay from a choice of two, no extract, 30 marks plus 4 for AO4. The whole site is **one self-contained HTML page**, `dist/reckoning.html`, built from the pieces in `src/`. **Edit `src/`, never `dist/`.** It is published as a claude.ai artifact.

- Live link: https://claude.ai/artifact/5ky4LTWR2nFiCPY899vfcN (was the first test link; made live by Daisy, 23 Oct 2026; carries version 11, the quotation fixes and answer shuffle, since 2 Dec 2026). Small, low-risk sets may go straight here; risky sets need Daisy's yes first (workflow, step 4).
- Test link: https://claude.ai/artifact/ApBB3yTdDc7hzsjbg8Y1j1. **The standing test link for every set that needs one (Daisy, 29 Oct 2026): never make a new one.** A new thread republishes to it by passing it as `url` (the Artifact tool reads it first); redeploys leave `capabilities` out. (Made for the refinement set, PR #7; earlier test links were LwnytKSw3vKZiuR2fFVQ1M, XmiWhSxUFMqwnSGfwbAoie, HYaHeFKZQrWQoJbvhwYigZ and BLtx4ebmo9NXF4UHSNfPLw). Risky sets are published here first.
- Engine generalised from Commonplace (github.com/daisylillian/commonplace, the poetry guide), itself from Hereafter (*Macbeth*). The three now diverge.
- Shared tools, CI and `.gitattributes` come from the kit, `daisylillian/revision-kit`: files listed in `kit.lock.json` are changed there, then `npm run sync-kit` here (`npm run kit-check` fails on a local edit). Links, prefix and quotation source are also in `site.json`.
- Read next: `docs/HANDOFF.md` (the code map, routes, class names), `docs/CONTENT-SCHEMA.md` (how content is written), `docs/ROADMAP.md` (what next).

## Three layers, kept apart
1. **Engine**: `src/core/`, `src/features/`, `src/views/`, `src/markup/`, `src/init.js`, `tools/`, `.github/`. Routing, storage, saved work, settings, Look closer, games, secrets. The views are content-driven: they read the constants below and never hold play text of their own.
2. **Content**: `src/content/*.js` only. One file per constant (`quotes.js` is the bank). Plain `const` declarations, no import/export, one scope with the engine. Shape in `docs/CONTENT-SCHEMA.md`. Files in `src/content/` and `src/art/` and `src/styles/` are picked up by name (`*.js`, `*.css`, sorted), so adding or replacing one needs no manifest change.
3. **Look**: `src/styles/` (CSS) and `src/art/` (SVG drawings in `const ART`, see docs/ART.md). Every plate, cover, era, context tile, poster motif and emblem is a stamp in `45-stamps.js`: a few symbols in one ink, the red thread and gaslight gold, with a hand-printed edge (house style since 29 Oct 2026, docs/ART.md). The banner and small pieces are drawn in `30-prints.js`, the cameos in `10-cast.js`. The traced screen-prints are retired (`tools/trace-art.py` and `tools/art-src/` are kept only for reference). Nothing raster reaches the page: there is no `src/img/` and no data URI picture. The look must keep the engine rules in `src/styles/00-engine.css` and the class names listed in `docs/HANDOFF.md`.

## Rules
1. **Standard British English**, on the site and in messages to Daisy (colour, organise, practise as a verb).
2. **Quotations must match the text.** The play is in copyright, so no full text is embedded: `QUOTES` (`src/content/quotes.js`) is the bank, each entry marked `src:"notes"` (verbatim in Daisy’s AIC files) or `src:"check"` (written from memory; Daisy checks it against her class edition). Every quotation anywhere on the site, in « » or “ ” inside a content string or in a `q`/`quote`/`qid` field, must be an exact substring of a bank entry. `npm run check:quotes` enforces it. Prefer fewer, certain quotes. Use typographic apostrophes ’ throughout.
3. **Readings are labelled as readings** (“One reading:”, “Some critics argue”). Never invent AQA rules: AOs and marks are facts from Daisy’s AIC/Exam and Teaching files; paragraph shapes and timings are labelled **advice**.
4. **Pupil pages never say “for SEND/EAL pupils” or “lower attainers.”** The teacher notes in Step by step (`steps.teachers`, behind the Teachers switch) and the Classroom page may give practical adaptations, and only those.
5. **No AI-isms**: no all-caps eyebrows or kicker labels (the header toolbar is the one exception: its buttons and small labels use Hereafter’s spaced capitals, as on all three sites, Daisy, 2 Dec 2026), no “delve”, “tapestry”, “unlock”, “dive into”, “elevate”, no em-dash-heavy prose, no “It’s not X, it’s Y”. Write like a sharp, warm English teacher. Fast must not mean thin: flair, wit, illustration, animation and secrets are the point.
6. **Collapsible sections** so pupils scroll little: long pages are built from `panel(...)`, which `foldPanels` turns into `<details>`.
7. **Never `confirm()`, `alert()` or `prompt()`**: the artifact frame blocks them. Use toasts (`toast`, `toastUndo`) and press-again patterns.
8. **Do not copy Hereafter’s or Commonplace’s look**: no woodcut or folio, no navy cloth, dot grid, red margin, crayon emblems, ✳ or ☞ icons. The look is “an evening in 1912, seen from 1945” (see the brief in docs/ROADMAP.md).
9. **One change at a time.** Don’t mix a refactor with a redesign.
10. Calmer motion and `prefers-reduced-motion` must keep working: everything animated is off under both.
11. **Naming**: “Reckoning” is the site title only (the masthead wordmark and the page title). Everywhere else, say “An Inspector Calls”.

## Workflow for every change
1. If the live artifact may have changed since the last commit, read it with the Artifact tool and run `npm run live-check -- <saved file>`; if live matches no build, run it again with `--save` and commit `live-copy.html` first. Then edit the right piece in `src/` (`grep -rn "text" src/`), with exact, unique replacements. LF line endings.
2. `npm run check:quotes` (instant), then `npm run check:views` (build, every view at 1280 and 390 at Must know and Stretch, Look closer on every quotation, Recall). `npm run check:journeys` (real clicks; `JOURNEY=name` runs some). `npm run check:savedwork` when touching storage or saved work. `npm run check:a11y` after any change to buttons, layout or motion (every page at 390px: controls named and at least 24px, nothing moving under reduced motion; deliberate exceptions with reasons in `site.json` `a11y.small`). Run the quick checks locally and let CI run the rest.
3. Commit `src/` and the rebuilt `dist/reckoning.html` together (`npm run verify` fails in CI otherwise). One PR per set of work.
4. Small, low-risk sets go straight to the live link; risky sets (saving, import, security, big redesigns) go to the test link first and wait for Daisy's yes (Daisy, 2 Dec 2026). The artifacts declare the `downloads` capability, so redeploys must leave `capabilities` out.
5. Update `docs/HANDOFF.md` and tick `docs/ROADMAP.md`.

## Checking, scope and other agents
- **Check once, then stop.** The quick checks for what you changed are listed in the workflow above, and CI runs the rest. Run them once, when the change is finished. Don't re-run a check that has passed unless you have changed something since, and don't add benchmarks or old-against-new comparisons that nobody asked for.
- **Check as much as you need** for saving, import or security code, a data migration, or a bug that is hard to reproduce.
- **Anything pupils will see gets a second look.** Treat the first working version as a draft: look at the changed pages at 1280px and 390px, fix what you find, and look again. Two rounds at most, then say what is still weak or what you couldn't check.
- **Improve as you go, but ask before anything bigger.** Make small fixes to what you are working on and tell Daisy what you changed. Suggest bigger ideas too, but ask before starting anything that would take a lot longer, change other files or sites, or be hard to undo. Tell her about any real error straight away.
- **Updates.** Give the plan at the start of a long job, then one line only if the plan changes, something slow starts, or she might want to redirect it. No updates on short jobs.
- **Think for yourself.** What another agent, thread or reviewer says is advice: test it against the code, the text and these rules, and don't stop or ask permission just because one objects. Only Daisy can give Daisy's yes.

## Code gotchas
- One IIFE split across `src/` pieces (order in `src/manifest.txt`): `src/core/00-open.js` opens it, `src/init.js` closes it with `boot();`. No `import`/`export` in `src/`. `const`s are not hoisted: a piece can only use earlier pieces’ `const`s at its top level (inside functions, anything is fine). Content constants (`QUOTES`, `PEOPLE`, …) load before the engine; the engine reads them through guarded aliases in `src/core/02-data.js` (`QB`, `PPL`, `ACTL`, …) so a missing file is treated as empty.
- Do not declare an engine name that a content file declares (`ORDER`, `STEPS`, `TERMS`, `EXAM`, `HELP`, `SOON`, `EDNA`, `LEDGER` …). Engine aliases have other names.
- Views: `VIEWS.name=(a,b)=>html` for `#name.a.b`; add new names to `SECTION` (and `SUB`) and `PAGE_TITLES` in `01-app-core.js`. Clicks are `data-act` → `ACT`, navigation `data-go`, inputs `data-in` (IN) / `data-ch` (CH). `ta(path,…)` saves a textarea into `U` by dotted path.
- Storage keys are `rk-` (and `rk3-` … `rk9-` for later families): `rk-set` holds settings, `rk-u-<field>` one key per pupil-work field (`U_FIELDS`). `rk-ver` and `rk-sw-…` are reserved. **Every new key must be added to the saved-work rules** in `src/features/savedwork.js` (`SW_EXACT` or `SW_PAT`); prefer storing under `U.notes` (`nb(path)`, `nbSet(path,v)`), which is already covered. Changing a saved shape means raising `SW_VER` with a migration step. There is no migration from Commonplace keys, and no `cp-` or `lf-` key may appear.
- Levels: `data-d="2"` shows from Useful, `data-d="3"` only at Stretch. `cover()` hides an answer while Recall is on; `kw()` hides a key word.
- Quotations are drawn by `qcard(id)` (with Look closer and Keep); inline quotations in content strings go through `rich()`, which turns bank quotations into Look closer buttons. Do not use `rich()` inside a `<button>` or `<summary>` (pass `{plain:true}`).
- Secrets: the content decides which exist (`EDNA`); the engine implements mechanics by the `how` field (`src/features/secrets.js`, list at its top).
- Secret mechanic ids the engine implements: `type` (with `arg`), `bell3`, `ring-return`, `photo-each`, `phone-last`, `edna-corner`, `dim`, `morning`, `hold-eva`, `props-all`, `tap`, `visit`, `look`, `evening`, `ledger-equal`, `perfect-who`, `direct-all`, `quiz-ins`, `konami`. A new id needs engine code in `secrets.js` and the list in `tools/check.mjs` (`HOWS`).
- Practice questions (`PRACTICE`) become `PRL` (ids `pr-01` …) and resolve through `PQ()`, but are always shown and labelled apart from past questions.
- `tools/fixtures/content/` is a fuller test set (all eight people, a secret for every mechanic). The secrets journey builds the page from it with `build({contentDir})`.
