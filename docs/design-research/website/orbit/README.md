# Orbit homepage study · December 2026

The Next.js app contains the first Record Shop rebuild. This separate design study captures the next iteration. Run `python -m http.server 3031 --bind 127.0.0.1` from the repository root and open [the homepage](http://127.0.0.1:3031/docs/design-research/website/orbit/) or [the phone view](http://127.0.0.1:3031/docs/design-research/website/orbit/phone.html). Use another free port if needed. Other routes link to the app on port 3030. The study uses a snapshot of public set metadata and opens playback externally.

## Decisions to carry forward

- Show, don't tell. Keep the hero free of catalogue labels, the repeated footer and the festival banner. Keep Heatmaps in navigation.
- Use Explore above the artwork. Reveal filters on demand. Keep only Play and Shuffle in the hero.
- Keep visible labels beside the astronomy icons, with a side rail on desktop and a bottom bar on mobile.
- Orbit is the working home label. Vantage is under consideration. The other destinations are List (clay tablet), Artists (alien) and Heatmaps (fire).

## Icon studies

The columns follow navigation order. Compare [silhouettes](silhouettes.png), [engravings](engraved.png) and [outlines](outlines.png). The engravings were too complex. The most recent direction is simple black and white. No set was selected. Check readability at actual navigation size before implementing.
