# Reckoning: the art guide

An evening in 1912, seen from 1945. Cut paper, a theatre programme, a police case file, a Labour poster. Steer by Daisy's visual references (`AIC/aic_visual_references.pdf`); never copy them. Never borrow Hereafter's folio and woodcut or Commonplace's navy cloth, dot grid, red margin or crayon emblems.

## Where the look lives
| File | What it holds |
|---|---|
| `src/markup/00-head.html` | Title and Google Fonts |
| `src/styles/00-engine.css` | Engine behaviours (keep) |
| `src/styles/01-tokens.css` | Every colour, font and size token; the three lightings; the act cooling; Clear reading |
| `src/styles/10-base.css` | Type, buttons, forms, focus rings |
| `src/styles/20-stage.css` | The proscenium masthead, curtain, bar, tabs, Menu, tools, Settings |
| `src/styles/30-page.css` | Poster heads, programme-page panels, cards, doors, title page, newspaper cutting, colophon |
| `src/styles/40-quotes.css` | Quotation slips, the Look closer case file, search, the secret note |
| `src/styles/50-cast.css` | Mounts and silhouettes, people, the red-thread chain, ticket-stub acts, beats |
| `src/styles/60-rooms.css` | Ideas, context by era, exam, games, Edna's list, notebook, Test soon, planner, classroom, toast, Edna's peek, the telephone |
| `src/styles/70-additions.css` | Morning, folds, labels, paths, timeline, mix-ups, debate, glossary, later classes |
| `src/styles/90-motion.css` | Every animation (all off under Calmer motion and reduced motion) |
| `src/art/00-art.js` | `const ART`: the contract icons (lens, pin, pinned, bell, ring, photo, phone, edna, tile) |
| `src/art/10-cast.js` | `ART.person`: the eight silhouettes and the fallback |
| `src/art/20-scenery.js` | Drawings painted by CSS, injected as `--art-*` and `--sil-*` custom properties (a `<style id="rk-art">`) |

## Lightings (tokens on `:root`)
- **Pink and intimate** (default, `data-theme="pink"`): blush paper `--paper`, cream `--card`, port `--port`, gaslight `--gilt`, sage, a velvet curtain, a rose-striped dining room with the lamp lit.
- **Brighter and harder** (`data-theme="hard"`, also `light`): stark paper, ink, one Labour red `--red`. Radius 0, hard offset shadows (`--lift`), no tilt (`--tilt:0`), no ornaments (`--orn:0`); Art Nouveau borders flatten to red bars. The curtain is red; the Inspector stands in the doorway.
- **Black-out** (`data-theme="black"`, also `dark`, and the system dark setting when no lighting is chosen, guarded by `:root:not([data-theme])`): deep ink, cream type, the same red (lightened for contrast). Through the window: a moon, searchlights and the Titanic, going down by the head. It appears nowhere else.
- **Act cooling**: `data-act` sets `--chill` (paper mixes towards `--cold`) and `--pf`, the port in the decanter on the stage: full in Act 1, half in Act 2, dregs in Act 3, empty at the end.
- **Morning** (`data-morning`): daylight in the window, the lamp out, the decanter empty.
- **Clear reading** swaps every face for Atkinson Hyperlegible and stops tilting.
All text pairs are WCAG AA in all three lightings. Focus rings: 3px `--focus` (blue in the light lightings, gold in Black-out).

## Type
Alfa Slab One for poster heads (title case, never all caps); Archivo (variable width) for subheads and controls; Literata for reading; Special Elite for typed case notes, dates and labels; Kalam for the handwriting (the Inspector's notebook, notes, Edna's list). Fallbacks are listed in the tokens.

## The cast (`ART.person`)
Hand-drawn profiles in a 120 × 150 box, on a cream oval mount with a gilt frame and a nail. One prop each, all from the play: Birling raises a port glass (the only touch of port colour); Sybil wears a broad hat with two ostrich plumes; Sheila holds the ring out on her palm (handing it back); Gerald holds the open ring case; Eric has a tumbler and a loosened tie; the Inspector wears a homburg and holds up the photograph, which shows only an empty oval; Edna has her frilled cap, apron and a tray of glasses. Eva Smith is a dotted cutting line where a silhouette has been cut out, with a pencilled question mark. Sybil, Gerald and the Inspector face right, so the family faces the Inspector. Classes: `.m-fr .m-bg .m-ln .m-nail .cut .neg .acc .gold .glint .ring-in .whisky .sepia .eva-cut .eva-q`, and one class per prop for hover life (`.p-glass .plume .p-ring .p-case .lid .p-tumbler .p-photo .ph-card .ph-front .ph-back .p-tray`). The same figures, without mounts, become masks (`--sil-<id>`, `--sil-sd` for stage directions) for the corner of each quotation slip, the chain cards and the Interrogation.

## Scenery (`--art-*`)
`set` (fireplace, window with drapes, standard lamp, table with candelabra and coupes, sideboard with the hollow decanter, port glasses and a portrait, door, long-case clock), `doorman` (the Inspector in the doorway, after the bell), `phone` and `port` (separate layers so the telephone can shiver and the port can drain), `view-day` (Birling and Co.'s chimneys at dusk) and `view-night` (the black-out sky), `torn`, `deckle`, `stamp` (a "Seen from Brumley 1945" rubber stamp), `clip`, `thread` and `tangle` (the red thread, plain for "as it happened", knotted for "as Priestley reveals it"), `tile`, `border`, `corner` (Art Nouveau), `perf`, and the title-page door emblems `door-play`, `door-people`, `door-ideas`, `door-quotes`, `door-context`, `door-steps`, `door-exam`, `door-games`. All are flat black, used as `mask-image` so their colour comes from tokens. The stage drawings share a 1200 × 170 box, drawn at `mask-size:auto 100%` and centred; what a phone must see sits between x 260 and 940.

## Page furniture
- The masthead is a proscenium arch over the dining room; the curtain rises once a visit and leaves its pelmet and fringe.
- Folding sections are programme pages: closed, they read as a contents list with dotted leaders and roman page numbers; open, they gain Art Nouveau corners.
- Quotations are pinned paper slips (gilt pin, red when kept) with the speaker's silhouette; stage directions are sage, dashed.
- Look closer is the Inspector's case file: a manila folder tab, the line typed on a clipped strip, a 1945 stamp, the evidence as index cards headed Exhibit A, B, C, and the Stretch area as the Inspector's own notebook, inverted, in pencil.
- Acts are ticket stubs (blush, champagne, slate, then black for the end); the act page wears its ticket.
- Context: 1912 is a newspaper cutting, 1945 a red poster panel, Priestley a wireless set, the form a playbill.
- The colophon is the programme's torn-off back page with the date stamp.

## Motion (`90-motion.css`)
Curtain rise; the bell jumping on its spring with a ripple; the white flicker when the lighting changes; each page arriving like a turned leaf; the red thread drawing itself and the chain cards pinned in turn; the photograph turning over (pencil on the back); the ring glinting; the mounts swinging on their nails, with each prop's own move on hover (a toast, the plume, the lid, a drink, the photograph, the tray, Eva's line marching); Edna sliding in and tilting her head; the telephone shivering on the sideboard and on its button while it rings. All of it stops under `html[data-calm]` and `prefers-reduced-motion` (00-engine.css), and every resting state is the final state.

## Adding art
One motif per image, flat shapes, no outlines except Eva's cut line. Put inline icons in `ART`, CSS-painted drawings in `S` in `20-scenery.js` (they become `--art-<name>`, underscores to hyphens), and colour them with tokens only.
