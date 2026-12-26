# Roadmap

## Next up

**Now: the Christmas round (25 Dec 2026).** The working list, ticked as it goes, is in [CHRISTMAS-ROUND.md](CHRISTMAS-ROUND.md).

**More its own, done 24 Dec 2026:** the room lit act by act, stage directions, a running foot, the forward-running thread, Edna in the doorway, and The scales.

- [x] Improving what exists (23 Dec 2026): a picture for each of the seventeen moments, joined by the thread; a new Step by step picture; Write in three groups with a stamp for each tool; past questions as one list; Look closer tidied; faces in Who said it? and on the flashcards; one line of tools on phones.
- [x] Quality pass (22 Dec 2026): title page and act plates redrawn as lit scenes; Menu, Search and Top always in reach; one-line trail on phones.
- [x] Craft pass (22 Dec 2026): portraits on the people map, clearer Arcs, quotations that wrap, gapless section numbers.
- [x] Like Hereafter (12 Dec 2026): Timeline page, numbered folding sections, person dossiers, plainer ledes.
Standing test link for every set: https://claude.ai/artifact/ApBB3yTdDc7hzsjbg8Y1j1 (republish to it; never make a new one).

0. ✓ Advent and secret cards (9 Dec 2026): laid out like Hereafter's, Commonplace's and Tidings' (bottom left, framed, label line, heading, the line, then what to do), in Reckoning's own colours. Live as version 19, 9 Dec 2026.
0. ✓ Evidence set (7 Dec 2026), the first two of Fable’s list: Pick the evidence for every checked past question (`PICKS`) and Link it (`LINKS`, 16 pairs), both under Detective work, with a Pick evidence button on each past question. Live as version 17, 7 Dec 2026 (PR #22).
0. ✓ In line with the others (6 Dec 2026): Step by step laid out like Hereafter's, with a stamp for each step and each moment; extras that read as bolted on cut (clock greeting, port meter, evening pop-up, ticket number, Did you know on every page, doubled taglines); a plainer look (no soft shadows, no coloured stripes, plain tags, no stamp ring). Live as version 15, 7 Dec 2026 (PR #19).
0. ✓ Consistency set (2 Dec 2026): How to use over the page (grouped like Hereafter's), Classroom board controls and Settings order matching the other sites. Live as version 12.
0. ✓ Refinement set: stamps instead of traced prints, family controls and navigation. Live as version 6, 30 Oct 2026 (PR #7).
0. Copy pass (30 Oct 2026): trite and AI-sounding phrasing rewritten across content and UI strings; “Reckoning” now only the site title on pupil pages; no “revised” (the Write tool says “rewritten”). Live as version 7, 1 Nov 2026 (PR #8).
0. Wayfinding set (12 Nov 2026), from a side-by-side walk through Hereafter: pages open on their content (slim stage on inner pages, compact head, chip section views, Your trail), one-tap quotation filters, every game on one screen, Step by step as a calm mode with Full site, person pages with the cameo only, Look closer quotation first. Live as version 8, 12 Nov 2026 (PR #9).
0. Ease set (12 Nov 2026), from a second, deeper walk through Hereafter and Commonplace: the header from about 360px to 183px (the drawing room framed in the masthead beside the wordmark, on every page; tabs and tools strip on one row; Step by step only in the tools strip; Planner a chip under Test soon), the page as wide as Commonplace's, quotation cards in a grid with Show all (Quotations 11,300px tall to 1,950), Glossary three to a row with How you might use it at + Useful, Act by act in three columns, no repeated first quotation on person pages, How to use opening on three numbered first moves. Live as version 9, 12 Nov 2026 (PR #10).
0. Recall and reference set (15 Nov 2026), brainstormed with Fable 5.2 as adviser: Review today back on the title page (a counting bug hid it), Copy with reference on every quotation card and Copy this sentence under Into writing, From the prompt corner (first letters of each word; misses feed Review today), Glossary group chips and “Every line it is named in”, Whose line is it? on the line of the day, a trophy shelf under the games hub, a people map at the top of People, and Clear filters closing Show all. Live as version 10, 15 Nov 2026 (PR #11).
0. ✓ Answer shuffle fix (21 Nov 2026): Weigh the evidence shows its three lines in a shuffled order per claim (the odd one out was always third), and Classroom hinge boards shuffle their options (the answer was always B or C). Same approach as Hereafter PR #62 and Commonplace PR #7.
1. Next, from Fable’s list (a classroom set): printable quotation tickets (first letters on the back) and a two-team class quiz in Present mode. Pick the evidence and Link it are done (version 17). Content for Daisy: Act 2, Gerald, Sybil and Edna are thin in the bank. Every quotation is now checked.
1. Done in the recall and reference set: trophy shelf, people map, Copy with reference, “Whose line is it?”, Glossary chips. Next from the same comparison: a trophy shelf on the games hub; Hereafter's people map at the top of People; Copy with reference on quotation cards; "Whose line is it?" on the title page; chip filters on the Glossary.
1. Second set, its own PR on main: bring over the games and revision features from Hereafter and Commonplace, with the same engine rules and no copied look (house rule 8).
0. Quotation check (15 Nov 2026): 26 of the 31 `src:"check"` lines checked word for word against a full printed text of the play and marked `src:"text"`; six corrected (q12 “And to that I say – fiddlesticks!”, q25 “it’s better…”, q30 “And if I could help her now, I would –”, q36 “You were the wonderful Fairy Prince.”, q42 no comma after “ashamed of”, q51 “each of you…”) with every use updated.
0. Daisy’s own copy of the play (21 Nov 2026): the last five lines (q57, q58, q59, q61, q62) match it word for word and are now `src:"text"`; every one of the 62 bank entries was checked against it. Two more small fixes: q47 starts “you’re” (lower case, after “Because”), q53 has the comma in “their suffering, and chance of happiness”.

## Phase 0: first pass (this set of work)
- [x] Engine copied from Commonplace and generalised from poems to one play: routing, Settings, Show levels, Recall, Present, search, Look closer (`QUOTES[].ex`), Keep with undo, My work (`rk-` keys), folding sections, Next step, Test soon, planner, Your trail, games, classroom boards, How to use
- [x] Views for the play: title page, play and acts, chain of events (two orders), people, ideas, context, quotations, steps, exam room, past questions, decoder, models, games, notebook, classroom, teachers, help, Edna’s list
- [x] Secrets engine (typed words, doorbell, ring, photograph, telephone, corner, taps, visits, looks, morning and evening)
- [x] Real content integrated: every constant rendered (timeline, debates, mix-ups, levels, examiners, frames, lenses, practice, model essay, glossary, Test soon plans); mechanics hold-eva, props-all and the Morning setting
- [x] Sample content in the schema, a neutral base look, checks and CI
- [x] Real content in `src/content/` (written separately): the bank of 50–70 quotations, eight people, four acts and the chain, five ideas, context, exam files, six steps, glossary, games, secrets
- [x] The real look: “An evening in 1912, seen from 1945” (below), in `src/styles/` and `src/art/`
- [x] Every `src:"check"` quotation checked against a full text of the play (21 Nov 2026)
- [x] Publish to the test link, then live after Daisy says yes

## The look (brief for `src/styles/` and `src/art/`)
- Two lightings replace light and dark: **Pink and intimate** (port, champagne, blush pink, Art Nouveau sage, gaslight gold) and **Brighter and harder** (stark paper white, ink near-black, one Labour-poster red). Tokens on `:root`; `prefers-color-scheme: dark` maps to a **Black-out** (1945 night) variant or to Brighter and harder; `data-theme` overrides. The first doorbell ring switches lighting (a slow cross-fade; nothing flashes, see docs/ART.md). The page cools as acts progress (`data-act`).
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

## Phase 3: visual identity (built 29 Oct 2026; live as version 4, 29 Oct 2026)
Daisy (28 Oct): the ideas behind the SVGs are right, but they are not as stylised as Hereafter’s and Commonplace’s illustrations and look clunky at times; some font choices look off by comparison. Take the visual identity further, more unique and better designed, from the visual references.
- Redraw the SVG illustrations in one stylised language drawn from the references: cut-paper Edwardian silhouettes and cameo mounts (Daisy’s further references), flat mid-century colour as in the New Yorker covers, Art Nouveau line and tile borders, and 1945 poster lettering. Keep the drawing-room banner and its lighting.
- Review the typography against Hereafter and Commonplace: fewer faces, each with one job (a display face for titles, a reading face, a typewriter face for case notes, perhaps a hand); check weights, sizes and spacing at phone width.
- The front book becomes a script: an acting edition or prompt copy with a printed title page, cast list, stage directions in italics, pencilled cues and margin notes (Hereafter’s is a folio, Commonplace’s a notebook).
- [x] Built: the title page as a 1945 theatre programme (poster cover per lighting, running order, Your seat, cast list, ticket); Daisy's pictures as plates on every act, era, person, idea and context card, and an engraving beside every page title; the banner per lighting with a 1912 candlestick phone; silhouettes traced from Daisy's; Playfair Display, Anton, Literata, Courier Prime and Kalam (replaced in Phase 4); grouped tabs with group names.
- Still open: evolving portraits through the acts; more motion that teaches (the thread drawing itself).
- Brainstorm, then build: section openers as theatre bills or posters, a consistent icon set (lens, pin, bell, fingerprint, ring, photograph), paper and print textures, the red thread as a recurring graphic, and calm motion that teaches (the curtain, the thread drawing itself, lights changing act by act). Nothing flashes.

## Phase 4: visual overhaul (live as version 5, 29 Oct 2026, PR #6)
Daisy's pictures and the references were the inspiration, not the artwork: the pictures are now drawn in code.
- [x] Screen-prints (29 Oct 2026): the drawn people and objects read as blocky, so the plates, covers, eras, motifs and emblems are now Daisy's own pictures traced into flat vector prints in the site's inks (`tools/trace-art.py`), the engravings as two-ink line prints. The title page is the family's open book, the bottom dock is gone, and the tool bar matches Hereafter and Commonplace.
- [x] No raster pictures. `src/img/` and `const PICS` are gone. Every picture is a two-ink lithograph drawn in `src/art/30-prints.js`: flat cut shapes, faceless Edwardian silhouettes, gaslight glow, halftone dots, and the red thread as the one accent. Its inks come from each lighting's `--lp-*` tokens (`src/styles/66-plates.css`), so one drawing serves every lighting.
- [x] Eva is never drawn: a dashed outline, a photograph seen from the back, or an empty chair.
- [x] Type: Bodoni Moda for heads, the wordmark and italic notes; Literata for reading; Jost for controls, labels and numerals; Atkinson Hyperlegible for Clear reading. Playfair, Anton, Courier and Kalam are dropped.
- [x] Masthead band, plain school crest, menu with emblems, slim tools strip, a fixed phone dock (The play, People, Quotations, Practise, Menu, at 640px and below), and a footer that is only a drawn band, the crest and the school name.
- [x] Panels simplified; game tickets each carry an emblem and their groups start open; Edna's list is a ruled, numbered notepad.
- [x] Secrets: a found secret shows a small card in the bottom left (`#eggcard`) with a ripple on the thing tapped, not a pop-up. The Konami code is a secret. 52 secrets in all.
- [x] Drawing-room banner in code, with tap targets for the cord, Edna's door, the lamp, the fire, the clock, the portrait, the ship and the pendulum. The moon on the title page is one more.
- [x] "Reckoning" only as the site title; "An Inspector Calls" everywhere else.
- [x] The standalone Teachers page is removed. The Classroom page and the teacher notes in Step by step stay.
- [ ] A new test link is published, and Daisy says yes before it goes live.
- [ ] Daisy looks at the drawings on phones and in each lighting, and says what to change.

## Through the year (Daisy, 7 Dec 2026)
- [x] Seasonal charms that reward coming back: advent lights (a line a day to place, 1 to 24 December), Christmas, New Year, Halloween (Goole and ‘ghoul’), Remembrance, Valentine’s Day and the Titanic, each opening one bank quotation. Built 7 Dec 2026. Live as version 16, 7 Dec 2026 (PR #20).

## Later
- Self-assessment ticks (`U.self`), plans (`U.plan`) and a Resources shelf, if wanted.
- Printable organisers and teacher printables.
- Voice (reading aloud) if Daisy asks for it.
- A second guide on the same engine, if wanted: the engine already reads one play from `src/content/`.

## Like Hereafter: Menu and Trace (Daisy, 7 Dec 2026)
- [x] The Menu folds like Hereafter's: Title page, then one heading per group that opens a grid of cards; the group holding the current page opens with it. No full-screen sheet on phones. Built 7 Dec 2026. Live as version 18, 7 Dec 2026 (PR #21).
- [x] Trace works like Hereafter's: the whole play on one line at the top with the traced lines lit and joined, the picker, then the thread step by step (act headings with the person's act summary, each line with what it shows and Look closer), How it changes and an essay question. Your trail names what was traced. Built 7 Dec 2026. Live as version 18, 7 Dec 2026 (PR #21).

## Cross-site alignment (Daisy, 11 Dec 2026)
From the four-site brainstorm (https://claude.ai/artifact/WsQeYqX8iwQQLCMJ2oEXxv): align what a pupil has to learn to use, keep and sharpen each site's look. Sets A to F, one PR per site per set.
- ✓ Set A, names and wayfinding (live 11 Dec 2026): Ideas is Themes and Quotations is Quotes (tabs, Menu, page titles, Trace, organiser, Step by step; route ids unchanged); kept lines go to My notebook and the saving panel is Save or move my work; How to use opens with "Choose your year and how much to show". Version 20.
- ✓ Set E, AQA (live 11 Dec 2026): Before you finish in the exam room (`EXAM.check`).
- ☑ Set B: page shape and proportions (live 11 Dec 2026). ☑ Set C: shared tools (live 12 Dec 2026). ☑ Set D: Classroom and teachers (live 12 Dec 2026). ☑ Set F: small faults (live 11 Dec 2026). ☑ Kit check `check:a11y` (16 Dec 2026, kit 1.1.0): every page at 390px, controls named and at least 24px, nothing moving under reduced motion. ☐ More its own.
