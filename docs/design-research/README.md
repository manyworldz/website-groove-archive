# The Groove Archive design research

December 2026 · Design studies and artwork library

**Production update** — [Hubble 001–100](sleeves/09-hubble-100/README.md) and [Webb 001–100](sleeves/10-webb-100/README.md) provide 200 transparent web exports. Both use the [vintage airbrush prompt](sleeves/08-airbrush/README.md). The [earlier creative brief](NEXT-CHAT.md) documents how the idea developed. Recording assignments and final print treatments remain separate decisions.

## Where to go

| Goal | Start here |
| --- | --- |
| See the proposed website | [Record Shop with graphic sleeves](website/graphic-record-shop.html) and [website notes](website/README.md) |
| Understand how the covers evolved | [Eight studies, feedback, colours and rendering](sleeves/README.md) |
| Read the exact image model instructions | [Three original commissions](sleeves/06-hybrid/Prompts.md) and [nine Hubble trials](sleeves/07-hubble/Prompts.md) |
| Inspect the last compositing experiment | [Nine papers and twelve proof settings](sleeves/06-hybrid/settings.json) and [renderer](sleeves/06-hybrid/press.js.txt) |
| Find the photos and finished comparisons | [Local archive and source guide](references/README.md), [1,008 indexed photos](references/Sources.csv) and [local proof inventory](sleeves/local-files.csv) |
| Compare seeded designs without any images | [Edition 04 with Bloom comparison](sleeves/04-halo/Sleeve-Studio.html) and [Edition 05 with Carbon proofs](sleeves/05-space/Sleeve-Studio.html) |

Open the linked HTML files from a local checkout in a browser. GitHub displays source. The experiments contain snapshot data and run separately from Next.js. The files ending in `.txt` preserve historical source or templates for local assets. They are outside the application build. No setup, Supabase access or image generation is needed to explore the standalone studies.

## Decisions so far

- Use **Record Shop** for browsing and **Festival Editions** for heatmaps. Bring the square sleeves into the bin, lists, artists and player. Give festivals a related visual identity.
- One recording gets one distinct design. YouTube and SoundCloud links for the same recording share that design. A second set by the same DJ gets another.
- Let code handle typography, paper colour, grain and final layout. Commission a transparent foreground separately. Keep approved artwork and settings together so a metadata correction does not require another commission.
- Keep the nine genre papers available. The dark **Carbon** paper was particularly well received. Decide later how often to use it and how to map genres to colours.
- Use astronomy as inspiration. The three hybrid print treatments all remain in contention. The Hubble and airbrush exercises tested a separate choice, how to draw the foreground.

## Original plan before the Hubble batch

1. **Art direction in a new chat.** Explore the creative leap between reference and artwork. Compare a small number of variations before locking a prompt.
2. **Website rebuild.** Revisit the live routes and behaviours against the prototypes. Decide how to store, serve and replace covers, including a fallback for new recordings. See the [rebuild checklist](website/README.md#rebuild-checklist).
3. **Artwork production.** Reconcile the current catalogue and genre assignments, decide the festival brief and review a pilot at actual display sizes. Only then make the full collection. The 216 recordings and three sample festivals in the studies are a historical snapshot.

This archive preserves the available model prompts and the design conversation as decisions, experiments and open questions. Source photos, master PNGs, browser state, screenshots and ZIPs remain local. The Hubble and Webb web exports are tracked separately in `public/celestial/`. The catalogues contain historical file paths, not a list of files the live app should request.
