# Reckoning

An interactive revision guide to J. B. Priestley’s *An Inspector Calls* for AQA GCSE English Literature Paper 2, Section A. The whole site is one self-contained page, `dist/reckoning.html`, built from the pieces in `src/`.

Start with `CLAUDE.md`, then `docs/HANDOFF.md` (the code map), `docs/CONTENT-SCHEMA.md` (how content is written) and `docs/ROADMAP.md`.

```
npm ci
npm run build          # writes dist/reckoning.html
npm run verify         # fails unless dist/ is the current build
npm run check:quotes   # the quotation bank check alone (no browser)
npm run check          # build, then views, journeys and saved work
```

## Links
- Live: https://claude.ai/artifact/5ky4LTWR2nFiCPY899vfcN (only versions Daisy has approved)
- Test: https://claude.ai/artifact/HYaHeFKZQrWQoJbvhwYigZ (made with the case-file set, 28 Oct 2026)

## Versions
| Version | Date | Live artifact version | What |
|---|---|---|---|
| 1 | 23 Oct 2026 | 1792756531-8593 | First pass: engine, content and the 1912/1945 look (PR #1). Made live by Daisy's choice of the first test link. |
| 2 | 28 Oct 2026 | 1793189503-93ef | Overhaul: sisters' title page and badge, five-lens Look closer, Step by step as the calmer route, investigation look, new games and secrets (PR #1). |
| 3 | 29 Oct 2026 | 1793278164-0b3b | Case-file set: Who knows what?, Echoes, Old line new question, grouped games hub with Ransom note, Case board, Blackout and the 1945 poster, plan check, fingerprint hunt, Resources shelf, printable pages (PR #2). |
| 4 | 29 Oct 2026 | 1793283707-48aa | Visual identity set: theatre programme title page and new type (PR #5). |
| 5 | 29 Oct 2026 | 1793304440-7710 | Illustrated overhaul: Daisy's pictures as vector screen-prints, the open-book title page, family tool bar, silhouettes first on person pages, pinboard cameos, flat buttons, stamped page emblems and ticket kickers, black-out fixes, alignment (PR #6). |
| 6 | 30 Oct 2026 | 1793318853-5b4a | Refinement: every picture a one-ink stamp with a hand-printed edge, tabs always in view, On this page with Open all and Close all, compact typewriter controls, Did you know? slips with their own stamps, a calmer title page and quicker lighting (PR #7). |
| 7 | 1 Nov 2026 | 1793493309-1092 | Copy pass: trite and AI-sounding phrasing rewritten; "Reckoning" only as the site title (PR #8). |
| 8 | 12 Nov 2026 | 1794481300-7a89 | Wayfinding set: pages open on their content (slim stage on inner pages, Your trail, chip section views, compact head), one-tap quotation filters, every game on one screen, Step by step as a calm mode with Full site, person pages with the cameo only, Look closer quotation first (PR #9). |
| 9, 10 | 12 and 15 Nov 2026 | (see docs/ROADMAP.md) | Ease set (PR #10) and Recall and reference set (PR #11), recorded in the roadmap's Next up block. |
| 11 | 2 Dec 2026 | 1796239740-cfd5 | Eight quotation corrections after checking every line against the play (PR #12), and Weigh the evidence and Classroom hinge options shuffled so the answer moves (PR #13). Published straight to the live link on Daisy's go-ahead. |
| 12 | 2 Dec 2026 | 1796251536-68f1 | Consistency set: How to use opens over the page you are on, its topics grouped in Hereafter's order; Classroom gains Board mode, Full screen, Copy text and Print; Settings order matches the other sites (Lighting after the overlay, Present and Bigger buttons under How it looks, Your work before About the book). Published straight to the live link. |
| 13 | 2 Dec 2026 | 1796252879-31f3 | Header and toolbar set: the toolbar buttons, the Show and Class labels and the Menu word in Hereafter's spaced capitals, as on all three sites; the Step by step stairs drawn as on the sister sites; the hint after Show appears whenever the toolbar fits on one row; Show and Class labels stay on tablets (PR #17). Published straight to the live link. |
| 14 | 6 Dec 2026 | 1796599768-3e65 | Proportions matched with the sister books: on phones every button is a full tap target, as in Hereafter (44px; small buttons, chips, the toolbar and quotation actions 40px), and the toolbar lettering is Hereafter's size (in PR #17). Tested on the test link first, then published live with Daisy's yes. |
| 15 | 7 Dec 2026 | 1796603553-8aaf | In line with the other sites: Step by step laid out like Hereafter's, with a stamp for each step and each of the ten moments; the clock greeting, port meter, arrival pop-up, ticket number, Did you know on every page and doubled taglines cut; a plainer look (no soft shadows or coloured stripes, plain tags, no stamp ring) (PR #19). Tested on the test link first, then published live with Daisy's yes. |
| 16 | 7 Dec 2026 | 1796639081-b1c6 | Through the year: on set days a small trim hangs below the masthead. Gaslight advent bulbs on the red thread, hung from a picture rail with paper chains, baubles and mistletoe, 1 to 24 Dec (one more lit each day; today's bulb opens a bank quotation, with Who said it? and Look closer), then a cracker for Christmas and New Year; Halloween, Remembrance, Valentine's and the Titanic each hang a charm with a bank quotation; holly on the programme card and slow snow on the cover at Christmas. Hidden while the menu or a panel is open; still under Calmer motion and reduced motion (PR #20). Tested on the test link first, then published live with Daisy's yes. |
| 17 | 7 Dec 2026 | 1796649370-eea4 | Evidence set: Pick the evidence (a past question and eight lines from the bank; choose three, compare with the guide’s three and why, see why one tempting line does less, then write a linking sentence; all 20 checked past questions, with a Pick evidence button on each) and Link it (find the line a quotation looks back to or sets up, then read how they connect; 16 pairs, none from Echoes). Both under Detective work (PR #22). Published straight to the live link. |
| 18 | 7 Dec 2026 | 1796657032-ce16 | Menu and Trace like Hereafter's: a Title page button and folding groups in the Menu; Trace as one line through the play (PR #21). Row added 9 Dec 2026. |
| 19 | 9 Dec 2026 | 1796820270-8044 | Advent and secret cards laid out like Hereafter's, Commonplace's and Tidings': bottom left, framed in gilt on the wine band, a small label line, a heading, the line, then what to do (Name the speaker, then check; one word; Close). Secrets are headed by their riddle. |
| 20 | 11 Dec 2026 | 1796995293-04cd | Names and wayfinding like the sister sites (cross-site set A): Ideas is now Themes and Quotations is now Quotes in the tabs and Menu; kept lines go into My notebook and the saving panel is Save or move my work everywhere; How to use opens with "Choose your year and how much to show". |
| 21 | 11 Dec 2026 | 1796995602-b08d | AQA set (cross-site set E): the Exam room gains Before you finish (`EXAM.check`), six questions for the last minutes, including AO4 and leaving time for the poetry. |
| 22 | 11 Dec 2026 | 1797006296-1d0d | Page shape (cross-site set B): phrase headings (`PHRASES`), Start here buttons in spaced capitals, chips and headings clear the Christmas trim, a slimmer banner on phones, 40px quote chips on phones. |
| 23 | 11 Dec 2026 | 1797006931-3369 | Plainer page phrases: each heading now says what the page is for (Daisy found the first set read like AI); quotation pages say Quotes, as the tab does. |
| 24 | 11 Dec 2026 | 1797008245-73da | Small fixes (cross-site set F): How to use shows Shortcuts once (a group with one item of the same name has no second heading); a viewport tag in the page head. |
| 25 | 12 Dec 2026 | 1797096165-dafd | Comfort settings (cross-site set C, part 1): Settings gains line and letter spacing and High contrast; Trace opens on the Inspector’s thread (opening it earns no seal); leftover “Idea” labels now say Theme. |
| 26 | 12 Dec 2026 | 1797097399-480d | Changing a setting on a phone keeps your place in Settings (it used to jump to the top). |
| 27 | 12 Dec 2026 | 1797104059-095f | Lighting changes at once from Settings, as on the sister sites; ringing the bell (the secret way in) still fades it (Daisy, 12 Dec 2026). |
| 28 | 12 Dec 2026 | 1797108460-c0b4 | Shared pages like Hereafter's (Daisy, 12 Dec 2026): Settings laid out as Hereafter's; pages fade in quietly; Trace on Hereafter's layout with arcs that draw in order; Context as a card viewer; the Organiser opens on a big question with numbered folds. |
| 29 | 12 Dec 2026 | 1797108950-709a | Context cards laid out like Hereafter's, with their Did you know facts; the page shows at once (no arrival curtain or slow colour fade; the bell still fades); the advent lights fit on phones. |
| 30 | 12 Dec 2026 | 1797109894-8be5 | Set C part 2: ◆ core lines and a Core lines only filter; Look closer lenses placed as on Hereafter with AO tags and the same help levels; each game says what it trains. |
| 31 | 12 Dec 2026 | 1797110669-7458 | Set D: We have read up to on Classroom, so boards never use a line from beyond the act reached. |
| 32 | 12 Dec 2026 | 1797111716-7ae7 | Advent lights on phones: a few glow at a time (no wave), and the end pieces and the page no longer overlap the bulbs. |
| 33 | 12 Dec 2026 | 1797118872-299a | Pages more like Hereafter: Timeline of moments, numbered folding sections, person pages open with what Priestley uses them for, People map ties. |
| 34 | 12 Dec 2026 | 1797119135-525f | Chain of events: a plain ruled case board beside a numbered list, like the Timeline (no cork, tilted cards or coloured stripes). |
| 35 | 16 Dec 2026 | 1797423308-25d7 | How to use laid out like Hereafter's (three first steps in a row, Find a feature, folding groups with numbered lines) with new entries for Step by step, Search, Your trail, Settings and teaching; bigger tap areas on phones for the Timeline dots and today's advent light. |
| 36 | 17 Dec 2026 | 1797499851-05d0 | Visual polish: on a laptop the page sits 38px in from the edge, as on Hereafter and Commonplace; headings drawn with sturdier hairlines so figures like 1945 read clearly; in dark lighting the title page’s Begin the play button is deep red so its words stand out. |
| 37 | 22 Dec 2026 | 1797903441-edee | People map with portraits and Eva's empty frame in the middle; clearer Arcs chart beside its reasons; quotations wrap inside sentences; section numbers have no gaps. |
| 38 | 22 Dec 2026 | 1797908250-28b6 | Title page and act pictures redrawn as lit scenes; Menu, Search and Top always in reach; one-line trail on phones. |
| 39 | 23 Dec 2026 | 1798011576-b736 | A picture for each of the seventeen moments, joined by the red thread; a new Step by step picture; Write in three groups with a stamp for each tool; past questions as one list; Look closer tidied, with the quotation kept in view; faces in Who said it? and on the flashcards; title letters, theme labels and secret cards fixed; one line of tools on phones. |
| 40 | 24 Dec 2026 | 1798132673-7ff8 | The red thread runs forward through the act, picture by picture; Edna comes in through the drawing-room door in the banner; the banner’s light follows the act; stage directions beside page names and a programme’s running foot; a new game, The scales, for “how far” questions. |
| 41 | 24 Dec 2026 | 1798155909-335b | Settings opens fully on the page when the toolbar wraps onto two rows, and fits the height of the window. |
| 42 | 25 Dec 2026 | 1798158419-1441 | The Christmas round, first set: shorter pages (model answers, the decoder and the full essay one part at a time, with notes beside the text; the Glossary as words that open; Trace, Arcs, theme threads, Step by step quotations and Edna’s list in far less room); one voice for labels; a lit scene with a question for each person and theme; Brumley at night on the title page, a window for every line looked at; Menu beside the name on phones. |
| 43 | 25 Dec 2026 | 1798159550-4dde | The Christmas round, third set: the Brumley Evening Post (a daily paper to correct), Pack your case, Eva’s week, Heard twice; Three for today on the title page; games in four groups; the title-page chimneys joined to the roof and the Inspector redrawn. |
| 44 | 25 Dec 2026 | 1798160069-0633 | The laptop scale: smaller lettering and a shorter header on a page as wide as before, with closed sections two to a row; a pressed Present or Recall can be read again. |
| 45 | 25 Dec 2026 | 1798160774-b240 | The Christmas round, fourth set: Direct it on a model stage, the Responsibility ledger as an account book with three questions, the Seating plan as a laid table, Class word, notes for each act, five more days through the year. |
| 46 | 25 Dec 2026 | 1798161447-e163 | 23 slips of fact corrected: which act or moment some lines belong to, who is in the room, and small counts and dates. |
| 47 | 25 Dec 2026 | 1798177050-173f | The existing games rebuilt on one shared round: pictures, beads for the score, the missed ones again, a Harder switch, keyboard play. |
| 48 | 25 Dec 2026 | 1798177923-ab4b | Look closer in three parts, with a stage showing who hears each line, plain words and a box to write in. The notes on all 62 quotations, the grade 9 models and the Interrogation answers reworded. |
| 49 | 25 Dec 2026 | 1798178935-4e40 | Five exam tools: choose your question, put it in order, openings and endings, proofread it, mark a paragraph. The Write page in three columns and the older writing tools side by side, with a 45-minute clock face. Hard light: no more boxes drawn tight round games and tools. |
| 50 | 25 Dec 2026 | 1798194976-d0ed | Test soon is a guided run: four routes, one step at a time, with a ring clock. The planner is a calendar. The Exam room in pictures (marks as tickets), What has come up on Past questions, Context cards as tiles. Look closer’s tabs no longer run off a phone with a wide font. |
| 51 | 25 Dec 2026 | 1798195563-d6f1 | My notebook is an evidence board that pins up everything written anywhere on the site. Title page, Trace and the Step by step start are shorter. How to use, the six essay steps and the glossary reworded. The quotation bank is in the order of the play. |
| 52 | 25 Dec 2026 | 1798196816-9253 | Learn your lines (five goes at one line, then it comes back days later), Things to print (eight sheets, three amounts of help, answers), A whole lesson (six lessons that read the play), Word help (press a hard word for its meaning). |
