# Sleeve research

> Update after the pilot. The user chose the unchanged vintage airbrush prompt for [Hubble 001–100](09-hubble-100/README.md) and [Webb 001–100](10-webb-100/README.md). The notes below record the earlier research.

The central idea is a recognisable collection in which every recording has its own image. Keep the artist, event, catalogue number and finish consistent. A listener should recognise a particular set by its art, even when the DJ has many sets.

## From provider photos to a commissioned image

The [square sleeve study](square-sleeves.html.txt) tried a house mix, two inks, full colour, framing and pure graphics for DJ sets and festivals. It let the viewer adjust cropping, grain and ink strength on sample photos and try a local image. The user chose **Graphic**. That removed the dependency on usable crops from both streaming providers and festival posters.

| Edition | Experiment and reaction | Files to start with |
| --- | --- | --- |
| 01 · Graphic | Genre selected the shape family. Confetti, Orbit, Contour, Teeth, Echo, Bloom, Tide, Cut and Tile formed the initial system. Tide, Orbit and Bloom stood out. | [Guide source](01-graphic/Style-Guide.html.txt) · [Catalogue](01-graphic/catalogue.json) · [Notes](01-graphic/Original-notes.md.txt) |
| 02 · Formulas | The user wanted repeatable randomness and liked the colours as genre codes. Separate the paper from the geometry. The first three formulas needed stronger art direction. | [Studio](02-formulas/Sleeve-Studio.html) · [Settings](02-formulas/catalogue.json) |
| 03 · Forms | Orbit, Tide, Nocturne and Eclipse were strong on the first try. Drift was also liked. Bloom had good results but varied too much. Silk, Resonance and Nautilus were set aside. | [Studio](03-forms/Sleeve-Studio.html) · [Settings](03-forms/catalogue.json) |
| 04 · Halo | Pulse, Mirage and Halo replaced the three unselected families. Bloom gained tighter variation and a reference version at seed 369. The user wanted more of Halo’s space theme. | [Studio with Compare Bloom](04-halo/Sleeve-Studio.html) · [Settings](04-halo/catalogue.json) |
| 05 · Space | Nine additions to the previous nine families. Gravity, Orrery, Moonrise, Spiral, Comet, Corona, Phases, Pulsar and Gateway. Try Carbon to isolate the effect of the paper. | [Studio](05-space/Sleeve-Studio.html) · [Catalogue](05-space/catalogue.json) · [Index](05-space/Sleeve-Index.csv) |
| 06 · Space in print | Keep the paper and text in code and use a model for a unique foreground. The user liked all three illustrated rows and Carbon. | [Prompts](06-hybrid/Prompts.md) · [Settings](06-hybrid/settings.json) · [Press](06-hybrid/press.js.txt) |
| 07 · Hubble | Three photos × three prompts. The treatment changed but the composition followed the source very closely. The next brief should leave room for invention. | [Prompts](07-hubble/Prompts.md) · [Next chat](../NEXT-CHAT.md) |
| 08 · Vintage airbrush | The user supplied a looser brief. Four trials compared cropped clouds, a ringed planet, diffuse X-ray light and a crowded deep field. | [Prompt and observations](08-airbrush/README.md) |

### How to use the archive

[Sketch rerolls](sketch-rerolls.json) preserves the available session changes separately from the original catalogues. For editions 03–05, use the matching renderer’s `revise(sets[index], family, seed)`. Edition 02 exposed only a count of three changes. A reroll is an experiment, not an approval.

Each of 01–05 has 216 set records and three festival records. The JSON is the most complete snapshot. Editions 02–05 also have a flat CSV for inspection, the early interactive `Sketch.html` and an expanded `Sleeve-Studio.html` with settings export. Run one edition at a time. Keep a saved formula with its matching renderer because the family indices and parameters changed between editions. Do not rely on browser-local rerolls being available elsewhere.

The original renderers are archived as `print.js.txt` for reference. To run one independently, copy it as `print.js` into a separate local folder, load as a classic browser script and call `sleeve(context, record)` on its global object with a 1200 × 1200 canvas and one entry from that edition. The globals are `TGA` for 01–02, then `Print03`, `Print04` and `Print05`. The first experiment used unseeded grain. Later versions save seed and effect information. Text metrics and WebP encoding can differ across browsers. Use the original local proofs for pixel comparisons.

## Paper and ink

These are the nine **historical** presets from [settings.json](06-hybrid/settings.json). Use the palette name or the saved colour index. The order of rows in the array does not always match the index.

| Index | Paper | Original genre | Background | Ink | Accent | Spot |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | Vermilion | Disco & Funky House | `#ff6039` | `#411917` | `#ffb8a6` | `#ffed97` |
| 1 | Iris | Trance & High Energy Rave | `#ad91f7` | `#241151` | `#f2e8ff` | `#ff6838` |
| 2 | Marigold | Classic House & Garage | `#f8ca45` | `#113c32` | `#f56b36` | `#fffaaf` |
| 3 | Glacier | Chill & Organic Electronica | `#9dd2e8` | `#192354` | `#f5ffd7` | `#ff5231` |
| 4 | Peony | Pop Edits & Party Remixes | `#f394ba` | `#5c142f` | `#ffe0ac` | `#fb4339` |
| 5 | Chartreuse | Breaks & Experimental | `#d6e861` | `#143e33` | `#fd8648` | `#fffaab` |
| 6 | Pine | Minimal & Deep House | `#154937` | `#ddf080` | `#fe9b69` | `#fff2c2` |
| 7 | Ultramarine | Melodic House & Techno | `#3534a2` | `#f6e8c2` | `#f8969d` | `#ff5737` |
| 8 | Carbon | Hard & Driving Techno | `#272429` | `#ffd4ad` | `#ff6b45` | `#fff5dc` |

All 216 Edition 05 set IDs match `set_id` in the [14 December classifications](../../set-classifications.csv). The labels have changed. The 21 recordings on Carbon, for example, now have 16 Techno, four House and one Trance & Hard House primary classifications. Decide how to handle these changes before production. A direct genre string lookup in the historical renderer will miss many new labels. The fact that Carbon was liked also leaves open whether it becomes a shared stock or remains genre-specific.

## How the hybrid print works

The [Space Lab](06-hybrid/Original-notes.md.txt) assigned Singularity to KI/KI, Supernova to ANNĒ and Wayfarer to Bonobo. These were test pairings. In the comparison each row kept the recordings fixed.

| Row | Treatment | What changed |
| --- | --- | --- |
| 1 | Full colour | Use the foreground colours as generated. |
| 2 | Genre ink | Blend the original RGB with 52% of a palette-specific tonal ramp. Preserve alpha. |
| 3 | Duotone | Map luminance through the paper and ink ramp at full strength. Preserve alpha. |
| 4 | Formula | Replace the foreground with Gravity, Corona or Halo as procedural controls. |

The [press code](06-hybrid/press.js.txt) uses a 1000-unit square scaled to a 1200 px master. It measures visible bounds at alpha 58/255 and adjusts the centre using alpha-weighted mass. The regular art box is `[78,94,844,612]` in x, y, width, height order. Names of 18 or more characters get two lines and `[112,106,776,551]`. The printed layer adds the circular mark, genre or edition, number, artist, divider, caption and code. Two scales of screenprint grain cover the entire print, including the lettering. The amplitude is 31 when enabled, 0 when disabled. Its seed is `(hashId(item.id) ^ 71234) >>> 0`. The saved proof settings also include scale, placement and source dimensions.

The Hubble study tested **foreground generation** separately. A was a stippled astronomy lithograph, B used curved vermilion and ivory grooves and C used overlapping colour planes. These letters do not correspond to the three print treatments above. All nine outputs were 1254 × 1254 transparent PNGs.

## Before producing a collection

- Confirm recording IDs across provider links, choose the genre policy and retain the editorial number through metadata updates. Keep the separate festival series. Check for new or retired sets since the snapshot.
- Track the reference ID and credits, actual prompt and version, generation tool, approved transparent file and checksum. A prompt alone cannot recover the approved image.
- Save the paper, inks, treatment, placement, type, grain and renderer version alongside the master. Preserve the editable foreground separately. Export display sizes ahead of time. A procedural fallback is an option for missing art.
- Check silhouettes at 48 and 96 px and inspect full prints for alpha fringes on light and dark stock, similar-looking covers, long names, diacritics, B2Bs and text collisions. Review several sets from the same artist side by side.

These are proposed production checks. The research files are independent of the database and do not assign final covers.
