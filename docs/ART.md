# Reckoning: the art guide

An evening in 1912, seen from 1945, and investigated. Every picture on the site is a stamp: a few strong symbols in one ink, the red thread, and gaslight gold only where there is light, printed with a hand-made edge. This is the sister books' standard of abstraction (Hereafter's chalk, Commonplace's crayon) in Reckoning's own object, the evidence stamp and the programme.

## The rule: no pasted pictures
- No raster pictures in the build: no PNG, JPG, WebP or data URI pictures. `src/img/` is gone, and `const PICS` no longer exists.
- The stamps are drawn in code in `src/art/45-stamps.js`. The traced screen-prints (29 Oct 2026) are retired: their pictures read as busy and blotchy beside the sister books. `tools/trace-art.py` and `tools/art-src/` stay only for reference and nothing in the build reads them. Daisy's visual references (`AIC/aic_visual_references.pdf`) are inspiration only.
- Drawings are SVG. Colour comes only from the ink classes and tokens described below.
- Never borrow Hereafter's folio and woodcut, or Commonplace's navy cloth, dot grid, red margin, crayon emblems, ✳ or ☞.

## What the look draws on
- **The Edwardian drawing room and Art Nouveau**: gaslight, port, tulip tiles, whiplash corners.
- **1940s print**: Labour posters, utility type, ration books, identity-card forms.
- **Vintage theatre**: the proscenium, the programme, ticket stubs, footlights, the acting edition with pencil in its margins.
- **Murder mystery and investigation**: case files, pinned photographs with red string, a line-up, Exhibit A, rubber stamps.
- **Daisy's visual references**: New Yorker covers, mid-century interiors, the red thread, the silhouette album, the annotated acting edition. Steer by them.

## Three rules that outrank everything else
1. **Nothing flashes.** No white flicker, no strobe, nothing above three changes a second. A change of lighting is a slow cross-fade of the colour tokens (about half a second, quick but never a flash; `01-tokens.css` registers them with `@property`). The lamp secret dims the room gently and brings it back (`html[data-dim]`, 2.4 s, never darker than a 22% veil). All motion stops under `html[data-calm]` and `prefers-reduced-motion`, and every resting state is the final state.
2. **Legibility first.** Text sits on plain paper. Folder tabs, stamps, bags, perforations and pins dress the edges only. Every text pair should meet WCAG AA in every lighting. No automated check does this yet (see Checks).
3. **Sentence case.** No all-caps labels or eyebrows, anywhere, including stamps.

## The print system (`src/art/30-prints.js`: the banner and the figures)
A print is a paper ground, a printer's keyline, and the drawing on top. Every drawing is built with `print(w, h, body, opts)` and the building blocks in `ART.prints`.

The drawings use two inks plus paper, and a red spot colour that runs through every plate. Each ink is a class, never a colour. `src/styles/66-plates.css` maps each class to a token, and each lighting sets its own tokens, so one drawing serves every lighting.

| Class | Ink | Token |
|---|---|---|
| `xp` | paper | `--lp-paper` |
| `xk` | key (near-black) | `--lp-ink` |
| `xr` | red: the one accent, and the thread | `--lp-red` |
| `xg` | gaslight gold | `--lp-gold` |
| `xb` | dusk blue | `--lp-blue` |
| `xo` | rose | `--lp-rose` |
| `xd` | dusk mid-tone | `--lp-dusk` |
| `gl` | the gaslight glow | `--lp-glow` |
| `sk` | the sky (three stops) | `--lp-sky0` to `--lp-sky2` |

Other fills: `hk`, `hr`, `hg` are halftone dot screens in ink, red and gold; `wp` is a wallpaper stripe; `bm` is a beam of light.

Strokes: `sk1` ink line, `sp` paper line, `sr` red line, `sg` gold line, `th` the red thread (drawn in by `an-th`), `ghost` a dashed outline (Eva only), and `keyl` the printer's keyline.

The lighting tokens are `--lp-paper`, `--lp-ink`, `--lp-red`, `--lp-gold`, `--lp-blue`, `--lp-rose`, `--lp-dusk`, `--lp-sky0` to `--lp-sky2`, `--lp-wp` and `--lp-glow`. A change of lighting cross-fades the inks with the page.

The shared defs (the halftone patterns, the glow, the beam and the sky gradients) are injected once at load. Do not add a second copy.

### Building blocks
- **Figures**: `gent` (evening dress; `w` for girth, `bald`, `hat: "top"` or `"bowler"`, `arm: "glass"`), `lady` (`young`, `train`, `hat: "big"`, `gown`, `arm: "ring"` or `"fan"`), `inspector` (an overcoat; `hat: false`, `photo: true`), `youth` (Eric, hands in pockets), `maid` (Edna, with a tray unless `tray: false`), `crowd(n)`, and `absent()` (Eva, as a dashed outline).
- **Props** (`PR`): about seventy small drawings, such as the table lamp, the bell, the clock, the ring, the ticket, the house, the proscenium, the flag, the sun, the roof and the trowel. Each is drawn at the origin and placed with `at(x, y, scale, body, flip)`.
- **Faces**: there are none. Figures are silhouettes, with paper or gilt detail.

### Motion hooks (`src/styles/90-motion.css`)
`an-glow` breathes the gaslight. `an-win` lights a window (its `--i` staggers it). `an-th` draws the red thread. `an-smoke` and `an-flick` move a plume and a flame. `an-sway` rocks a hanging thing, and `an-ring` rings the bell. Every one stops under Calmer motion and reduced motion.

### Cameos
`ART.person` (`src/art/10-cast.js`) is the cast silhouette on its mount. Its second path has the class `cprop`, the one prop that moves. It moves once when its mount is hovered, focused or tapped, and also when the card holding it is hovered. Each prop has its own small movement in `90-motion.css`.

## The contract (`const ART`)
| Key | What it draws | Engine reads it with |
|---|---|---|
| `ART.cover` | `home` (the title page's poster cover), and `1`, `2`, `3`, `end` (the act plates) | `artOf("cover", k)` |
| `ART.plate` | `idea.<R\|C\|W\|Y\|H>`, `ctx.<id>` (such as `c-titanic`), `trace`, `chain`, `steps` | `artOf("plate", key)` |
| `ART.scene` | `<person>` and `<theme letter>`: the lit scenes, 420 by 250 (`46-scenes.js`). They use `ART.lit`, the tools of `46-plates.js`, and stand the figures of `30-prints.js` in them through `fig()` | `sceneArt(id)` |
| `ART.town(lit, phone)` | Brumley at night on the title page, a window for each line (`52-town.js`) | `townHTML()` |
| `ART.page` | route to emblem: the engraving beside a page title (`.head.has-art`) | `artOf("page", route)` |
| `ART.emblem` | the round emblems for pages, the menu, the doors and the phone dock (`[data-emb]`) | `artOf("emblem", k)` |
| `ART.game` | game key to the emblem on its ticket (`.gc-e`) | `artOf("game", k)` |
| `ART.glass` | the port glass for Where you are; it rises with `--lv` (0 to 1) | |
| `ART.lamp`, `ART.ednaCard` | the table lamp, and Edna's card | |
| `ART.motif` | the 1945 Labour and union motifs for Make a 1945 poster: `sun`, `door`, `roof`, `sticks`, `shuttle`, `homes`, `flag`, `ballot`, `crowd` | the poster game |
| `ART.prints` | the building blocks: figures, props, `print()` | |
| `ART.stage` | the drawing-room banner, 1200 by 170, put into `.proscenium` at load | |
| `ART.person` | the cast cameos (`src/art/10-cast.js`), put in `.mount` | `personArt(id, cls)` in `02-data.js` |
| `ART.moment` | the seventeen moments of The play, `1.1` to `3.5` (`47-moments.js`) | `artOf("moment", "act.moment")` |
| `ART.sbhero` | the Step by step picture: five evidence tags on the red thread (`48-stepline.js`) | `artOf("sbhero")`, with `k-<step id>` on the figure for a sealed tag |
| `ART.write` | a stamp for each writing tool, keyed as in `#write.<tool>`, with `pastq` and `models` (`49-write.js`) | `artOf("write", k)` |
| `ART.kit` | the drawing tools of `45-stamps.js` (`P C E R L G TH S at`), for later art files | |

The engine also asks for `ART.poster` on one 1945 panel. Nothing defines it, so that figure is not drawn. Missing keys draw nothing.

Two drawings are not in this table: `ART.lens5`, `ART.lens` and `ART.idea` (icons in `src/art/00-art.js`), and `ART.loom` (the evidence board in `src/art/50-loom.js`).

## Eva is never drawn
Wherever she would be, there is one of three things: a dashed outline (`absent()`), a photograph seen from the back, or an empty chair (`PR.chair`).

## The drawing-room banner
`ART.stage` is one drawing, 1200 by 170, bottom-aligned and centred. It is put into `.proscenium` at load. Its parts carry `st-*` classes, such as `st-window`, `st-lamp`, `st-fire`, `st-clock`, `st-pend` and `st-ship`, so the CSS can light and move them.

It has tap targets (`data-egg`): `cord` (pulls the curtain cord, and Edna looks round the door: `data-cord`), `edna-door`, `lamp`, `fire`, `clock`, `portrait`, `ship`, and `pendulum` (`data-pend`). The moon on the title page is one more. Those are drawn by 30-prints.js. The masthead and footer also have tap targets (`bell`, `brand`, `crest`, `footer`). Elsewhere: the title on the title page (`title`), the lamp on the title page (`lamp`), the port level (`glass`) and the hat peg on the Inspector's page (`hat`). The `tap` secret mechanic works on any of them.

## Lightings (tokens on `:root`)
- **Pink and intimate** (default, `pink`): blush paper, cream cards, port, gaslight gilt, sage; a velvet curtain; the dining room with the lamp lit.
- **Brighter and harder** (`hard`, also `light`): a 1945 poster. Stark paper, ink, one Labour red. Radius 0, hard offset shadows, no tilt, no ornaments.
- **Black-out** (`black`, also `dark`, and system dark when no lighting is chosen): deep ink, cream type, a lighter red.
- **Curtain call** (`curtain`, the reward for Edna's whole list): champagne and gold, with the cast bowing in the footlights.
- **Act cooling** (`data-act`): `--chill` mixes the paper towards `--cold`, and `--pf` drains the port on the stage.
- **Morning** (`data-morning`): daylight, and the lamp out.
- **Clear reading** (`data-read="clear"`): Atkinson Hyperlegible everywhere, no tilt, no grain, no ink wear.

Each lighting defines the same token set, including the print inks, `--cork`, `--cork-2`, `--photo`, `--string` (the evidence board and postcards), `--ticket-1` to `--ticket-3`, `--album*` (the line-up), `--l-m` to `--l-l` (the five lenses) and `--w-<person>` (each person's thread colour).

## Type
Three faces, each with one job:
- **Bodoni Moda** (`--f-head`, `--f-poster`): titles, heads, the wordmark and the italic pencil notes. A Didone, as on a 1912 bill.
- **Literata** (`--f-body`): reading text.
- **Jost** (`--f-ui`, `--f-type`, `--f-bill`): controls, labels, numerals, typed case notes and 1945 headlines. Sentence case only.

Clear reading swaps all of them for Atkinson Hyperlegible. Fallbacks are in the tokens. Google Fonts is the only font source.

## The pieces, and the reference each draws on
| Piece | Where | Reference |
|---|---|---|
| Masthead: velvet band, plain crest, bell, wordmark, italic subtitle, serif tabs, tools strip | `20-stage.css`, `#mast` in `markup/01-body.html` | Vintage theatre |
| The phone dock: five buttons at 640 px and below (The play, People, Quotations, Practise, Menu) | `20-stage.css` (`.dock`), `[data-emb]` | Theatre bills |
| The banner: the drawing room | `ART.stage`, `st-*` | Mid-century interiors |
| Title page as a 1945 programme: poster cover, price roundel, running order, Your seat, cast, the line of the day as a ticket | `32-programme.css`, `ART.cover.home` | Vintage programmes; New Yorker covers |
| Plates for each act, idea and context card | `ART.cover`, `ART.plate`, `66-plates.css` | Scrapbook and photo-collage; 1945 Labour posters |
| An engraving beside every page title | `ART.page`, `.head.has-art` | Theatre engravings |
| Game tickets, each with its emblem | `ART.game`, `.gc-e` | Ticket stubs |
| The evidence board (chain of events) | `ART.loom`, `65-art.css` | Red thread; a corkboard with pinned photographs |
| The cast as a line-up, silhouette album | `50-cast.css`, `75-case.css` | Silhouette album; the line-up |
| Rubber stamps, case folders with staggered tabs | `75-case.css` | Case files |
| Look closer as a case file, with Exhibit labels and five lenses | `40-quotes.css` | Case files; the acting edition |
| Kept lines as evidence bags; planner days as ration coupons | `75-case.css` | Evidence bags; ration books |
| Edna's list as a ruled, numbered notepad | `60-rooms.css`, `secrets.js` | Pencilled notes |
| Secrets: a small card in the bottom left (`#eggcard`), with a ripple on the thing tapped | `60-rooms.css`, `secrets.js` | Calling cards |
| Postcards with a perforated stamp; the organiser as a 1940s form | `75-case.css`, `80-print.css` | Picture postcards; identity forms |
| Footer: a drawn band, the crest and the school name | `ART.colophon`, `30-page.css` | The house |

## The five lenses (Look closer)
`ART.lens5` = `m` Meaning (question mark), `i` Imagery (eye), `f` Feeling (heart), `a` Writer's aims (dartboard), `l` Link (chain link), each in its own colour (`--l-*`). The explosion sets the lenses round the quotation (grid areas `m q i / l q f / l a f`), one column on phones. Four fading levels by `data-lvl`: 1 guided, 2 icons and labels, 3 icons only, 4 on your own.

## The evidence board (`ART.loom`)
640 by 440. Cork with a wooden frame; a photograph of each person, tilted, with a typed label; Eva's in the middle, holding only a dashed outline; red string from the five who had a part to Eva's pin, with numbered tags in the order it happened; the Inspector joined by a loose dotted thread. Hooks: `.lm-p`, `.lm-t`, `.lm-n`, `.lm-tag`, `.lm-pin`, each with `data-who`. `figure.loom-art[data-hl="<id>"]` fades the rest.

## Layout
Phone first at 390 px, with a 16 px gutter and no sideways scroll. Tabs show from 1240 px; below that the Menu button names the page. At 640 px and below the fixed dock sits along the bottom and the body is padded to clear it. The tools strip sticks from 641 px; on phones the whole masthead scrolls away. An act's cover floats beside its first panel (`display:flow-root` on panels next to it).

## Print (`80-print.css`)
The engine marks what prints (`html[data-printing]`, `data-print`). The organiser prints as two A4 forms in two columns with numbered boxes; postcards as A6 with a dashed cut line; anything else as plain black on white with the shell hidden.

## Checks
- `npm run check:quotes`, then `npm run check:views` (every view at 1280 and 390 px, Must know and Stretch, Look closer on each quotation, Recall).
- `npm run check:journeys` (real clicks; `JOURNEY=name` runs one).
- Contrast: there is no automated contrast script in `tools/` yet. Check the text pairs by hand in each lighting before a set goes live.

## Adding art
- Small pictures are stamps: draw them in `src/art/45-stamps.js`, or in a file of their own named after the page (`57-lab.js`, `61-press.js`). One motif per picture, flat shapes, no faces. `30-prints.js` holds only the banner and the figures.
- A thing for the dinner table in the banner goes in `TB` in `30-prints.js` (about 40 wide, standing on y 0), with its name in `ROOM_WHO` or `ROOM_VIEW` and a sentence in `ROOM_SAY` (`src/features/room.js`), and its selector in `zz-99a-room.css`.
- Colour by class only (`xk`, `xr`, `xg` and so on). No hex colours in a drawing. A new ink or token goes in `66-plates.css` for every lighting.
- A new cover, plate, emblem or game drawing goes into the contract, so the engine finds it with `artOf()`.
- Eva is never drawn.
- Anything that moves gets an `an-*` class and a rule in `90-motion.css`. It must stop under Calmer motion and reduced motion. Nothing flashes.
- Look at it in all four lightings, at 390 and 1280 px.

## Stamps (`src/art/45-stamps.js`, `src/styles/67-stamps.css`)

The house art since the refinement of 29 Oct 2026. Rules:
- **Symbols, not scenes**, except the title page and the four act plates, which are lit scenes since 22 Dec 2026 (`src/art/46-plates.js`), in the same ink, red thread and gold light. `S` holds about fifty symbols drawn in a 64 by 64 box (bell, door, photograph, ring, lens, port glass, decanter, telephone, notebook, ticket, scales, masks, empty chair, lamp, house, chain, spool, nib, envelope, calendar, case file, stairs, fingerprint, coins, Labour sun, top hat, trilby, cameo, hourglass, mask on a stick, clock, stage, key, rosette, book, blackboard, tray, cut-out letters, blackout page, case board, ship, factory, ballot box, roof, poppy, charter, spanner, flame, helmet, signpost, microphone, house on stilts, bust). Every emblem, plate and motif is built from them, so the site is one family. `ART.symbol[k]` gives any one as an emblem.
- **One ink and the red.** Classes: `qk` ink, `qr` red, `qg` gold (light only), `qp` paper knock-out, `qgl` a soft gold disc of light; strokes `qs`, `qsr`, `qsp`; `qt` the red thread, drawn in once (`an-th`). Inks are the lighting's `--lp-*` tokens. Emblems take the page's ink and card; plates stay paper under the black-out.
- **A hand-printed edge.** Two displacement filters, injected once: `#st-e` for emblems and the cameo silhouettes, `#st-p` for plates and the banner. No speckle, no gradient, no halftone.
- **The edge on scenes (26 Dec 2026).** Three more filters: `#st-s` for a whole scene (its outer border stays straight), `#st-ss` the same but gentler, `#st-t` for a figure with nothing behind it; `zz-99ye-edge.css` says which picture takes which. A new scene goes inside `<g class="pe">` if it is shown at many sizes, has a CSS border, or its `<svg>` has another filter or a filter animation. Anything that moves without stopping stays outside the filter and is cut by hand with slightly uneven points (the windows in `52-town.js`, the candle in `63-minute.js`). Charts, maps, clocks, coins and threads stay clean.
- **Plates** (`plate(w, h, body)`): paper, a printer's double rule (outside the filter, so it stays crisp), then the symbols. Squares (200) for ideas, people and context tiles (drawn for the round crop, no rule); programme leaves (200 by 280) for the acts; 300 by 190 for the eras; 300 by 420 for the title-page cover.
- **Mapping.** Emblems per route in `EM`, per game in `GM`, context tiles in `CX`. To add one: draw a symbol in `S` (64 box, centred on 32, 32), then map it.
- **One line through a set.** The moments (23 Dec 2026) share a frame of 240 by 132 and the thread enters and leaves every one at the same height (`Y`), so they join up in a row. A new moment must do the same.
- **Small stamps.** The printed edge is a displacement, so a picture under about 100 units wide comes out ragged: draw it, then double it inside the filter (`scale(2)`, as `49-write.js` does). On the page in the dark, set `--st-ink` to the page’s ink (`.wc-pic`).
- **Motion.** The thread draws once; the gold light breathes slowly (`an-gl`). Both stop under Calmer motion and reduced motion. Nothing flashes.

## Identity touches (`src/styles/95-identity.css`)

Reckoning is a theatre programme and an investigation (Hereafter is a folio and playscript, Commonplace a commonplace book). Every page head's emblem is pressed in like a rubber stamp (`STAMP_RING` in `src/core/02-data.js`), the kicker over the title is a ticket stub, and each folded section's numeral sits on a manila file tab. Buttons and badges are flat: no glossy radial gradients. The person pages lead with the cameo silhouette alone; the pinboard (`src/art/50-loom.js`) uses the same cameos.

## Movement
- **Threads move forward** (24 Dec 2026). Where several pictures share a thread, it is drawn by one pen: a picture starts when the one before it ends. Never start them together.
- **Edna** appears in the banner only, at the banner’s scale, as a figure in the lit doorway.
