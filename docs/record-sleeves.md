# Record sleeves

The bin, list, artist index and player use the same recording ID from the sets table. SoundCloud and YouTube share a sleeve.

## Use a finished square cover

Save the complete artwork under `public/covers/`. Add the recording ID and URL to `covers` in [sleeves.ts](../src/lib/sleeves.ts). For example, a finished Folamour sleeve would use the following entry.

```ts
'2d92e05a-fc4d-46ba-b095-733882cf0333': '/covers/folamour-fly.webp',
```

This replaces the entire print, including the lettering.

## Paper and ink

The current mood and intensity select a paper and ink pair in [sleeves.ts](../src/lib/sleeves.ts). Each step right or down decreases background luminance. When classification is incomplete, the catalogue's zero-based `colour` index preserves the last assigned paper.

| Mood | Laid-back | Steady | Driving |
| --- | --- | --- | --- |
| Bright | 0 Lemon | 1 Apricot | 2 Coral |
| Neutral | 3 Cyan | 4 Teal | 5 Leaf |
| Dark | 6 Plum | 7 Indigo | 8 Black |

In OKLCH, start at 95% lightness and 107° hue. Each step right subtracts 12 percentage points and rotates hue by −39°. Each step down subtracts 27 points and rotates hue by +110°. Use 88% of the maximum in-gamut sRGB chroma at each coordinate, reduced to 14% for the near-black corner.

## Set credits

The top corners show mood / drive and the full primary genre. Edit `artist`, `caption` and `date` in the [pressings index](../src/lib/pressings.json). Keep the event or venue in the caption and the date separate. For researched dates, include a `dateSource` URL. Use `"9999"` for missing dates. The sleeve leaves that corner blank. Upload and archive creation dates do not establish when the set was performed.

## Change the celestial object only

The catalogue preserves the Edition 05 numbers internally. The 216 sleeves share 100 Hubble and 100 Webb illustrations. When an illustration repeats, it appears on a different paper.

Set the recording's `object` to the filename without extension, such as `H042` or `W018` from `public/celestial/`. The site adds the paper, grain and type. After reclassifying a set, update its fallback colour and run `npm test` to check for duplicate designs.

For a new recording, add a new entry keyed by its ID with a unique number. Until then, the site derives a provisional number and design from its ID and estimates the artist from the title. These estimates can repeat or need manual correction.
