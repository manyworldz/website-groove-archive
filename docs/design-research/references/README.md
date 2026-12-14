# Finding the artwork and source photos

## Original local workspace

On the computer used for the studies, run the following in PowerShell. Use the same path relative to the Codex home directory if it has been relocated.

```powershell
$studies = Join-Path $HOME '.codex/visualizations/2026/12/13/01a270bf-6755-75b3-8642-ad3fd644cdc0'
Get-ChildItem -LiteralPath $studies
```

Open the following files from that directory. The experiment files and their local media still live together. Leave the photos, generated artwork, comparison images and ZIPs outside Git.

| Relative location | Contents |
| --- | --- |
| `square-sleeves.html` | Photo treatment controls and the original embedded sample sheet |
| `TGA-Graphic-Edition`, `TGA-Formula-Edition`, `TGA-Edition-03`, `TGA-Edition-04`, `TGA-Space-Edition` | Editions 01–05. Open `Style-Guide.html` with its sibling `sets/` and `festivals/`. Edition 05 also has `Space.jpg` and `Carbon.jpg`. |
| `TGA-Space-Lab` | 06. Open `Comparison.jpg`, `Carbon.jpg`, `First-press.jpg` and `Sleeve-Lab.html`. The transparent originals are in `art/`, prints in `sleeves/`. |
| `TGA-Hubble-Studies` | 07. Open `Compare.html` or `Comparison.jpg`. The three source files are in `originals/`, nine PNGs in `art/`. |
| `TGA-Airbrush-Study` | 08. Open `Compare.html` or `Comparison.jpg`. The four new transparent PNGs are in `art/`. Keep the sibling Space-References directory for source previews. |
| `Space-References/Space-Library.html` | Search, source links, 12 suggested sleeve picks and browser-local favourites. Use the export control to keep a personal selection. |

[Local files](../sleeves/local-files.csv) records the relative paths, byte counts and SHA-256 digests of the sleeve assets. A separate [source index](Sources.csv) covers the astronomy photos. A checksum identifies a file. It cannot restore missing artwork. Back up the local folder separately to preserve exact generated pixels and unexported work should be saved within each studio.

## Library snapshot

| Source | Unique entries | Reference file bytes |
| --- | ---: | ---: |
| [ESA/Webb Top 100](https://esawebb.org/images/archive/top100/) | 100 | 30,155,763 |
| [ESA/Hubble Top 100](https://esahubble.org/images/archive/top100/) | 100 | 25,939,627 |
| [Chandra Photo Album categories](https://chandra.harvard.edu/photo/category.html) | 808 | 300,690,586 |
| Total | 1,008 | 356,785,976 |

One reference image was downloaded per entry. Chandra categories overlap, so 1,198 appearances were grouped by release URL. The two ESA collections use screen copies. Some older Chandra files are small. All 1,008 files decoded and had distinct SHA-256 digests. The total excludes indexes and artwork. Larger versions and other images in each release were left with the publishers.

Use `source` and `id` to identify a row. `rank` describes the snapshot and can change on the source site. `file` is relative to `Space-References/`. On a different machine find the desired row in the CSV, use the direct `image` URL for the same reference or the `page` URL to find the current release and credits. Compare `sha256` using `Get-FileHash`. Check the image-specific credits and reuse terms before publishing source material. The index is a research aid.

## Hubble test set

| Trial | Archive ID and credits | File inside Space-References |
| --- | --- | --- |
| H04 · Pillars of Creation | [heic1501a](https://esahubble.org/images/heic1501a/) | `hubble/004-heic1501a.jpg` |
| H05 · Rings of Relativity | [potw2050a](https://esahubble.org/images/potw2050a/) | `hubble/005-potw2050a.jpg` |
| H06 · Galaxy NGC 2525 | [heic2018b](https://esahubble.org/images/heic2018b/) | `hubble/006-heic2018b.jpg` |

## Archived source formats

The offline studios and website prototypes can be opened from the checkout. The remaining media-dependent templates have a final `.txt` suffix. Copy them outside Git and remove this suffix if reconstructing a local folder. Each style guide and the two comparison pages expect the original relative paths. `square-sleeves.html.txt` uses `{{SAMPLE_SHEET}}` for the omitted WebP data URL. `Sleeve-Lab.html.txt` uses `{{ART_PNG}}` for each corresponding PNG data URL in asset order. Use the original local HTML when available.

[Space-Library.html.txt](Space-Library.html.txt) is the original gallery template. Its `DATASET` placeholder takes the CSV rows as an array of JSON objects with numeric dimensions, byte counts and non-empty ranks. Keep file paths relative to the library. Browser favourites and exports are local to the person using the gallery.
