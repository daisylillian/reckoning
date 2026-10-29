# Reckoning: the art guide

An evening in 1912, seen from 1945, and investigated. Five sources, mixed with restraint:

- **The Edwardian drawing room and Art Nouveau**: rose stripes, gaslight, port, the endpaper's tulip tiles, whiplash corners.
- **1940s print**: Labour posters, utility type, ration-book coupons and identity-card forms.
- **Vintage theatre**: the proscenium, the programme, ticket stubs, playbills, footlights, the curtain call, the acting edition with pencil in its margins.
- **Murder mystery and investigation**: case files, evidence bags and tags, typed statements, pinned photographs with red string, fingerprints, a magnifying glass, a line-up, Exhibit A, rubber stamps.
- **Daisy's visual references** (`AIC/aic_visual_references.pdf`): scrapbook collage, photo-collage, Art Nouveau, New Yorker covers, mid-century interiors, 1945 Labour posters, the red thread and the loom of people, linked figures, the silhouette album, the annotated acting edition. Steer by them.
- **Daisy's own pictures** (`src/img/`, made from those references, Oct 2026): character collages, concept plates in flat screen-print colour, theatre engravings, Labour emblems, the three lamplit posters and the three drawing-room banners. Each was checked by eye and those with drawing errors were left out (pointing hands, cigar door, the looped phone, the searchlights, Sybil pointing, the house tray). The banner's 1930s dial telephone was replaced with a 1912 candlestick. Hybrid rule: her pictures carry the illustration; code draws the frames, icons, cast silhouettes (traced from her improved silhouettes into vectors), the evidence board and everything that moves.

Never borrow Hereafter's folio and woodcut or Commonplace's navy cloth, dot grid, red margin, crayon emblems, ✳ or ☞.

## Three rules that outrank everything else
1. **Nothing flashes.** (Daisy, Oct 2026: "when you click the bell and it flashes, that's poor accessibility.") No white flicker, no strobe, nothing above three changes a second. A change of lighting is a slow cross-fade of the colour tokens (about 1.3 s; `01-tokens.css` registers them with `@property`). The lamp secret dims the room gently and brings it back (`html[data-dim]`, 2.4 s, never darker than a 22% veil). The bell rocks on its spring; the clock rocks twice. All of it stops under `html[data-calm]` and `prefers-reduced-motion`, and every resting state is the final state.
2. **Legibility first.** Text sits on plain paper. Folder tabs, stamps, bags, perforations and pins dress the edges only. Every text pair is WCAG AA in every lighting (see Checks).
3. **Sentence case.** No all-caps labels or eyebrows, anywhere, including stamps.

## Where the look lives
| File | What it holds |
|---|---|
| `src/markup/00-head.html` | Title and Google Fonts |
| `src/styles/00-engine.css` | Engine behaviours and working defaults (not the look's; leave it) |
| `src/styles/01-tokens.css` | Every colour, font and size token; the four lightings; act cooling; Clear reading; the registered colours for the cross-fade; aliases the engine's defaults read (`--line`, `--ok`, `--p-<id>`) |
| `src/styles/10-base.css` | Type, buttons, forms, focus rings, the paper grain |
| `src/styles/20-stage.css` | The masthead: velvet band, crest, divider, bell, wordmark, the toy-theatre stage, serif tabs, Menu, tools strip, Settings |
| `src/styles/30-page.css` | Crumbs, heads, programme panels, cards, the three arched doors, Did you know?, Next step tickets, colophon |
| `src/styles/32-programme.css` | The title page as a 1945 theatre programme: poster cover with its price roundel, the inside leaf (running order, Your seat, ribbon), the cast in order of appearance, the line of the day as a ticket |
| `src/styles/40-quotes.css` | Acting-edition quotation slips, the Look closer case file, the five lenses, search, Edna's note |
| `src/styles/50-cast.css` | Mounts and silhouettes, the album, the chain, the evidence board, beats |
| `src/styles/60-rooms.css` | Ideas, context, exam, games, notebook, Test soon, planner, classroom, toast |
| `src/styles/65-art.css` | The `.k-*` fill classes for the evidence board, cover framing |
| `src/styles/66-plates.css` | Picture plates on poster stock (`figure.plate`: `.side`, `.collage`, `.ctx-plate`, `.eng-plate`), act and era plates, idea-card headers, the engraving beside each page title (`.head.has-art`) |
| `src/styles/70-additions.css` | Morning, folds, labels, paths, timeline, debate, glossary, later classes |
| `src/styles/75-case.css` | The investigation layer: folder tabs, rubber stamps, line-up, evidence bags, ticket games, ration coupons, typed statements, fingerprints, the seating plan, postcards, the form organiser, Trace's red thread |
| `src/styles/78-steps.css` | Step by step, the calmer route: running-order dots, a big numeral head, roomy cards, the five lens buttons round one quotation, big tick boxes, the four essay stages |
| `src/styles/80-print.css` | Print: the organiser as two A4 forms, postcards as A6, any other page as plain paper |
| `src/styles/90-motion.css` | Every animation (all off under Calmer motion and reduced motion) |
| `src/art/00-art.js` | `const ART`: contract icons (lens, pin, pinned, bell, ring, photo, phone, edna, tile), `ART.lens5` and `ART.lensIcon`, `ART.idea`, `ART.stairs` |
| `src/art/10-cast.js` | `ART.person`: the eight silhouettes and the fallback |
| `src/art/20-scenery.js` | Drawings painted by CSS as masks, injected as `--art-*` and `--sil-*` |
| `src/img/*` | Daisy's pictures as WebP (engravings as single-colour alpha masks). The manifest line `= PICS src/img` makes the build write them into `const PICS` as data URIs |
| `src/art/30-pictures.js` | `ART.cover`, `ART.era`, `ART.plate`, `ART.page` from `PICS`, and `--pic-banner-<lighting>`, `--eng-<name>` on `:root`. Each picture becomes a blob URL on first use |
| `src/art/50-loom.js` | `ART.loom`: the evidence board |

## Lightings (tokens on `:root`)
- **Pink and intimate** (default, `pink`): blush paper, cream cards, port, gaslight gilt, sage; velvet curtain; the dining room with the lamp lit.
- **Brighter and harder** (`hard`, also `light`): a 1945 poster. Stark paper, ink, one Labour red; radius 0, hard offset shadows, no tilt, no ornaments, no ink wear on stamps. The Inspector stands in the doorway.
- **Black-out** (`black`, also `dark`, and system dark when no lighting is chosen): deep ink, cream type, a lighter red. Through the window, searchlights and the Titanic going down by the head.
- **Curtain call** (`curtain`, the reward for Edna's whole list): champagne and gold, the cast bowing in the footlights.
- **Act cooling** (`data-act`): `--chill` mixes the paper towards `--cold`; `--pf` drains the port on the stage.
- **Morning** (`data-morning`): daylight in the window, the lamp out.
- **Clear reading** (`data-read="clear"`): Atkinson Hyperlegible everywhere, no tilt, no grain, no ink wear.

Each lighting defines the same token set, including `--cork`, `--cork-2`, `--photo`, `--photo-in`, `--string` (the evidence board and postcards), `--ticket-1..3` (tickets), `--album*` (the line-up), `--l-m/i/f/a/l` (the five lenses), `--w-<person>` (each person's thread colour, set as `--who-c` wherever `data-who` is).

## Type
Playfair Display for titles and heads (`--f-poster`, `--f-head`; a high-contrast Didone at weight `--w-poster`, as on a 1912 bill), Anton for numerals, prices and 1945 headlines (`--f-bill`, sentence case only), Literata for reading and controls, Courier Prime for typed case notes, dates, stamps and form labels (`--f-type`), Kalam for handwriting. Clear reading swaps them all for Atkinson Hyperlegible. Fallbacks are in the tokens.

## The pieces, and the reference each draws on
| Piece | Where | Reference |
|---|---|---|
| Masthead: velvet band, crest, bell, wordmark, italic subtitle, serif tabs, patterned rule | `20-stage.css` | Family pattern (sisters), vintage theatre |
| The toy-theatre stage (dining room under the proscenium) | `--art-set`, `20-stage.css` | Mid-century interiors; Daisy likes it: refine only |
| Title page as a 1945 programme: poster cover, price roundel, inside leaf with the running order, Your seat, the cast in order of appearance, the line of the day as a ticket; the leaf unfolds once on a first visit | `32-programme.css`, `ART.cover.home` | Vintage theatre programmes; New Yorker covers |
| Plates for each act, era, person (collage and concept plate), idea and context card | `ART.cover`, `ART.era`, `ART.plate`, `66-plates.css` | Scrapbook and photo-collage; screen prints; 1945 Labour posters |
| An engraving beside every page title | `ART.page`, `.head.has-art` | Theatre engravings |
| The drawing-room banner, one picture per lighting, cross-faded | `.scene-*`, `--pic-banner-*`, `20-stage.css` | Daisy's banner; mid-century interiors |
| The evidence board (chain of events) | `ART.loom` | Red thread and linked figures; a corkboard with pinned photographs |
| The cast as a line-up (height chart, booking board), silhouette album | `50-cast.css`, `75-case.css` | Silhouette album; the line-up |
| Rubber stamps (labels such as "Advice, not an AQA rule"; Changes / Does not change) | `75-case.css` | Rubber stamps, case files |
| Panels as case folders with staggered tabs | `75-case.css` | Case files; a drawer of files |
| Look closer as a case file with Exhibit labels and five lenses | `40-quotes.css` | Case files, Exhibit A, the acting edition |
| Kept lines as evidence bags | `75-case.css` | Evidence bags |
| Games and Write tools as theatre tickets | `75-case.css` | Ticket stubs |
| Planner days as ration coupons; empty pages with a fingerprint | `75-case.css` | Ration books; fingerprints |
| The organiser as a 1940s form | `75-case.css`, `80-print.css` | Identity-card and utility forms |
| Postcards with a perforated stamp | `75-case.css`, `80-print.css` | Picture postcards of 1912 |
| Trace: a red thread with a bead for every line | `75-case.css` | The red thread |
| Seating plan round the dining table | `75-case.css` | The stage plan |
| Interrogation answers typed | `75-case.css` | Typed police statements |
| Quotation slips with the speaker's sticky tab | `40-quotes.css` | Annotated acting edition |
| Idea icons, five-lens icons | `ART.idea`, `ART.lens5` | Utility pictograms |

## The five lenses (Look closer)
`ART.lens5` = `m` Meaning (question mark), `i` Imagery (eye), `f` Feeling (heart), `a` Writer's aims (dartboard), `l` Link (chain link), each in its own colour (`--l-*`). The explosion sets the lenses around the quotation (`.xp`, grid areas `m q i / l q f / l a f`), one column on phones. Four fading levels by `data-lvl`: 1 guided (prompts and note boxes), 2 icons and labels, 3 icons only, 4 on your own.

## The evidence board (`ART.loom`)
640 × 440. Cork with a speckle and a wooden frame; a photograph of each person, tilted, with a typed label; Eva's in the middle holds only a dashed outline; red string from the five who had a part to Eva's pin, with numbered tags in the order it happened (Birling, Sheila, Gerald, Eric, Sybil); the Inspector joined by a loose dotted thread; Edna pinned with none; a magnifying glass, a fingerprint, an Exhibit A tag. Hooks: `.lm-p`, `.lm-t`, `.lm-n`, `.lm-tag`, `.lm-pin`, each with `data-who`; `figure.loom-art[data-hl="<id>"]` fades the rest.

## The cast (`ART.person`)
Daisy's improved silhouettes, traced to vector paths (evenodd fill, gilt and accent layers as their own paths), in a 120 × 150 box on a cream oval mount with a gilt frame. One prop each, from the play (Birling's port glass, Sheila's ring on her palm, and so on); Eva is an empty mount, only the outline where she should be. Without mounts they become masks (`--sil-<id>`, `--sil-sd`) for quotation slips, chain cards and the Interrogation.

## Scenery (`--art-*`)
The stage itself is now Daisy's banner (`.proscenium .scene`); these masks remain for everything else. All flat black, used as `mask-image` so tokens colour them: `set`, `doorman`, `phone`, `port`, `view-day`, `view-night`, `torn`, `deckle`, `stamp`, `clip`, `thread`, `tangle`, `tile`, `border`, `corner`, `perf`, `door-*`, `endpaper-a`, `endpaper-b`, `bow` (the curtain call), `print` (a fingerprint), `wear` (worn ink for stamps), `icon-phone`, `icon-bell`. Stage drawings share a 1200 × 170 box; what a phone must see sits between x 260 and 940.

## Family patterns carried over, and what stays Reckoning's own
Carried over from Hereafter and Commonplace: the band masthead with crest, divider, icon, wordmark and italic subtitle; serif tab row with group separators and a patterned rule; the light tools strip (Show, hint, Step by step, Class, Present, Recall, How to use, Search, Settings) that stays in view; the full-width Menu button on smaller screens; a home page that is an object (here a theatre programme, not a book) with a ribbon; red first letter on page heads; folding panels; a colophon with the crest. Reckoning's own: velvet and gaslight instead of cloth or folio; the toy-theatre stage and the doorbell; poster slab type; tulip tiles instead of ogee or crowns; the 1945 programme and ticket; Daisy's collages, plates and engravings; the investigation (case folders, stamps, evidence board, line-up, bags); 1945 poster lighting; the curtain call.

## Layout
Phone first at 390 with a 16 px gutter and no sideways scroll. Tabs show from 1240 px; below that the Menu button names the page. The tools strip sticks from 641 px; on phones the whole masthead scrolls away. An act's cover floats beside its first panel (`display:flow-root` on panels next to it).

## Print (`80-print.css`)
The engine marks what prints (`html[data-printing]`, `data-print`). The organiser prints as two A4 forms in two columns with numbered boxes; postcards as A6 with a dashed cut line; anything else as plain black on white with the shell hidden.

## Checks
- `npm run check:views` (every view at 1280 and 390).
- Contrast: every token pair used for text is tested in every lighting with a small Playwright script (ink, muted, red, port, lens and person colours on card, paper, tickets, photo and album; band, note and pri pairs). The ochre folder tab is decorative and exempt.

## Adding art
One motif per image, flat shapes. Inline icons go in `ART`; CSS-painted drawings go in `S` in `20-scenery.js` (they become `--art-<name>`, underscores to hyphens); colour art uses `.k-*` classes. Colour only with tokens. Anything animated must stop under Calmer motion and reduced motion, and nothing may flash.
