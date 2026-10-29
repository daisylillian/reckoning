# Roadmap

## Next up
1. Daisy tests the case-file set on the test link (Phase 2 below), then it goes live on her yes.
2. Daisy checks the `src:"check"` quotations against her class edition (`quotes-to-check.md` in the project files).
3. Daisy tests the visual identity set (Phase 3 below) on its test link, then it goes live on her yes.

## Phase 0: first pass (this set of work)
- [x] Engine copied from Commonplace and generalised from poems to one play: routing, Settings, Show levels, Recall, Present, search, Look closer (`QUOTES[].ex`), Keep with undo, My work (`rk-` keys), folding sections, Next step, Test soon, planner, Your trail, games, classroom boards, How to use
- [x] Views for the play: title page, play and acts, chain of events (two orders), people, ideas, context, quotations, steps, exam room, past questions, decoder, models, games, notebook, classroom, teachers, help, Edna’s list
- [x] Secrets engine (typed words, doorbell, ring, photograph, telephone, corner, taps, visits, looks, morning and evening)
- [x] Real content integrated: every constant rendered (timeline, debates, mix-ups, levels, examiners, frames, lenses, practice, model essay, glossary, Test soon plans); mechanics hold-eva, props-all and the Morning setting
- [x] Sample content in the schema, a neutral base look, checks and CI
- [x] Real content in `src/content/` (written separately): the bank of 50–70 quotations, eight people, four acts and the chain, five ideas, context, exam files, six steps, glossary, games, secrets
- [x] The real look: “An evening in 1912, seen from 1945” (below), in `src/styles/` and `src/art/`
- [ ] Daisy checks every `src:"check"` quotation against her class edition
- [x] Publish to the test link, then live after Daisy says yes

## The look (brief for `src/styles/` and `src/art/`)
- Two lightings replace light and dark: **Pink and intimate** (port, champagne, blush pink, Art Nouveau sage, gaslight gold) and **Brighter and harder** (stark paper white, ink near-black, one Labour-poster red). Tokens on `:root`; `prefers-color-scheme: dark` maps to a **Black-out** (1945 night) variant or to Brighter and harder; `data-theme` overrides. The first doorbell ring switches lighting with a brief flicker (engine hook: `data-flicker`). The page cools as acts progress (`data-act`).
- Characters as cut-paper Edwardian silhouettes (black on cream oval mounts, each with its prop; Eva only as an empty mount with a question mark; Edna with a tray) in `ART.person`.
- Masthead as a proscenium with a curtain that rises once (`data-curtain`).
- A red thread through the chain of events, stitched between silhouettes.
- Art Nouveau tile borders (inline SVG patterns), 1945 poster headings (heavy slab or grotesque, sentence or title case), typewritten police case-notes cards (monospace), a handwritten notebook margin (script). Google Fonts only.
- Icons: a drawn lens for Look closer, a pin into the Inspector’s notebook for Keep.
- Motion kind and small; all of it off under Calmer motion and `prefers-reduced-motion`. Optional sound (Settings → Sound, off by default): the engine already synthesises the doorbell and the telephone with WebAudio.
- Phone first: 390px, no horizontal scroll, 16px gutters.
- Do not copy Hereafter’s or Commonplace’s look (no woodcut or folio, navy cloth, dot grid, red margin, crayon emblems, ✳ or ☞).

## Phase 1: engine overhaul (done; live 28 Oct 2026, version 2)
- [x] Five-lens Look closer with scaffold levels and zoom (needs `lens`/`ask` on the bank, written by the content helper)
- [x] Trace and thread, arcs, people map, rival readings, Weigh the evidence, Interpretation clinic
- [x] Write hub: thesis, plan, worked examples that fade, upgrade, AO check, Draft/revise/compare, timed
- [x] Games: Review today, Fill the gap, Pink or hard?, Seating plan, Direct it, Guess the grade, Which character are you?, Postcards
- [x] Seals, port level, First reading, content notes, ribbon bookmark, breadcrumbs, Next step, organiser sheets, flashcards, Word hunt, printing
- [x] School crest and imprint, shortcuts, calmer lamp (no flashing)
- [ ] Content: `lens` and `ask` on every Look closer quotation; more `GAPLINES`, `ARCS` checked by Daisy
- [ ] Daisy tests the new games and Write on the test link

## Phase 2: the case-file set (built 28 Oct 2026, on the test link)
From comparing Reckoning with Commonplace and Hereafter.
- [x] The drawing-room stage on phones (a slim strip; it was hidden below 900px) · no box round page titles after a page change (focus still moves there)
- [x] Games hub in three groups (Remember it, Detective work, Make something); the games strip shows All games, Review today and the current game
- [x] Anonymous note (a line in cut-out letters; feeds Review today) · Case board (pin each person to a clue; the red thread draws itself) · Blackout (a character’s lines from the bank) · Make a 1945 poster (print) · Fingerprint hunt (seven prints on seven pages; a printable warrant card)
- [x] Who knows what? (`knows`, four moments of dramatic irony, the audience revealed after a try) · Echoes (`quotes.echoes`, seven pairs) · Old line, new question (`quotes.newq`, tap the words, then compare) · Read my argument under the Essay planner
- [x] Resources shelf (`shelf`, in Settings › About the book), empty until Daisy adds links to `RESOURCES`
- Content in `src/content/casefile.js`; engine in `src/features/casefile.js`; look in `src/styles/80-casefile.css`.

## Phase 3: visual identity (built 29 Oct 2026, on its test link)
Daisy (28 Oct): the ideas behind the SVGs are right, but they are not as stylised as Hereafter’s and Commonplace’s illustrations and look clunky at times; some font choices look off by comparison. Take the visual identity further, more unique and better designed, from the visual references.
- Redraw the SVG illustrations in one stylised language drawn from the references: cut-paper Edwardian silhouettes and cameo mounts (Daisy’s further references), flat mid-century colour as in the New Yorker covers, Art Nouveau line and tile borders, and 1945 poster lettering. Keep the drawing-room banner and its lighting.
- Review the typography against Hereafter and Commonplace: fewer faces, each with one job (a display face for titles, a reading face, a typewriter face for case notes, perhaps a hand); check weights, sizes and spacing at phone width.
- The front book becomes a script: an acting edition or prompt copy with a printed title page, cast list, stage directions in italics, pencilled cues and margin notes (Hereafter’s is a folio, Commonplace’s a notebook).
- [x] Built: the title page as a 1945 theatre programme (poster cover per lighting, running order, Your seat, cast list, ticket); Daisy's pictures as plates on every act, era, person, idea and context card, and an engraving beside every page title; the banner per lighting with a 1912 candlestick phone; silhouettes traced from Daisy's; Playfair Display, Anton, Literata, Courier Prime and Kalam; grouped tabs with group names.
- Still open: evolving portraits through the acts; more motion that teaches (the thread drawing itself).
- Brainstorm, then build: section openers as theatre bills or posters, a consistent icon set (lens, pin, bell, fingerprint, ring, photograph), paper and print textures, the red thread as a recurring graphic, and calm motion that teaches (the curtain, the thread drawing itself, lights changing act by act). Nothing flashes.

## Later
- Self-assessment ticks (`U.self`), plans (`U.plan`) and a Resources shelf, if wanted.
- Printable organisers and teacher printables.
- Voice (reading aloud) if Daisy asks for it.
- A second guide on the same engine, if wanted: the engine already reads one play from `src/content/`.
