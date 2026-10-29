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
- Test: https://claude.ai/artifact/BLtx4ebmo9NXF4UHSNfPLw (made with the overhaul, 28 Oct 2026)

## Versions
| Version | Date | Live artifact version | What |
|---|---|---|---|
| 1 | 23 Oct 2026 | 1792756531-8593 | First pass: engine, content and the 1912/1945 look (PR #1). Made live by Daisy's choice of the first test link. |
| 2 | 28 Oct 2026 | 1793189503-93ef | Overhaul: sisters' title page and badge, five-lens Look closer, Step by step as the calmer route, investigation look, new games and secrets (PR #1). |
