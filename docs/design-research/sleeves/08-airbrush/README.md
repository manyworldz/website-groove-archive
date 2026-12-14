# 08 · Vintage airbrush pilot

The user supplied the following candidate after trying several approaches. On 14 December 2026 the built-in Imagegen tool received exactly this text and one original photo per call, with transparent background enabled. There were no per-image directions. Keep this as the baseline for the next round.

## Prompt v1

```text
Transform the supplied space photograph into an original, standalone celestial illustration. Reinterpret its defining shapes, colours and structures as a striking, sculptural object rather than reproducing the photograph.

Use a stylised vintage airbrush illustration aesthetic, reminiscent of mid-century science fiction art. Emphasise soft, flowing forms, rich colours, deep velvety shadows, luminous highlights, smooth tonal gradients and subtle printed grain.

Simplify intricate details into broader painterly shapes. Maintain a sense of depth, grandeur and cosmic wonder, but deliberately favour artistic stylisation over photorealism. Avoid microscopic detail, excessive sharpness and photographic textures.

Centre the fully visible object on a transparent background, with a distinctive organic silhouette and softly feathered edges. No text, scenery, background stars or borders.
```

## Four different kinds of input

Open `TGA-Airbrush-Study/Compare.html` in the [local archive](../../references/README.md) to switch paper or select an original. `Comparison.jpg` shows the sources, prints on Carbon and smaller proofs in 96 and 48 px boxes on ivory. The source previews are cropped for layout. Generation used the uncropped files in [Sources.csv](../../references/Sources.csv).

| Source | Local output in `TGA-Airbrush-Study/art/` | Observation |
| --- | --- | --- |
| [Hubble 04 · Pillars of Creation](https://esahubble.org/images/heic1501a/) · tall cropped clouds | `H04-Pillars.png` · 1024 × 1536 | The bottom edge became a complete floating mass. The simplified ridges and teal gaps read well. The three peaks still follow the photograph closely. Compare with H04 A–C in [07](../07-hubble/Prompts.md). |
| [Hubble 15 · Saturn](https://esahubble.org/images/heic1917a/) · iconic object | `H15-Saturn.png` · 1573 × 1000 | The gold and violet bands and new tilt are clear at 48 px. The planet and rings are predictable. This is a useful test of whether an idea goes beyond recolouring. |
| [Chandra · Crab Nebula](https://chandra.harvard.edu/photo/2023/crabx/) · diffuse X-ray light | `C23-Crab.png` · 1453 × 1083 | A faint jet and central loop became a flowing violet object. This is the strongest balance of invention, recognisable source and a clear silhouette in this trial. |
| [Webb 42 · Deep field](https://esawebb.org/images/potm2507a/) · many competing subjects | `W42-Deep-field.png` · 1385 × 1136 | The scattered galaxies fuse into one twisting form. The composition is new, though multiple starbursts and small light centres compete with the main spiral at 48 px. |

## What to test next

This is one unselected generation per source. All four PNGs have transparency and none had a perimeter pixel above 7/255 alpha. Their aspect ratios differ. Fit the visible subject into the square sleeve and leave the source PNG intact.

The same language produced a related finish across very different inputs. The extent of invention varied with the source. Try the same photos again to measure variation. Then test one change at a time. For a familiar object, consider allowing a new silhouette driven by its motion. For a crowded field, try asking for one dominant gesture visible at thumbnail size. Keep the results alongside the baseline. These suggestions are untested and no final wording has been chosen.
