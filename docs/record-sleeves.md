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

## Assign an illustration

Each recording owns one illustration across all paper colours and providers. The first 200 recordings use Hubble and Webb. The next 16 draw from [Chandra](design-research/sleeves/11-chandra-100/README.md). To see the current reserve, run `node scripts/sleeve-intake.mjs`. It subtracts assigned IDs from the WebP files in `public/celestial/`.

Use the [set intake skill](../.agents/skills/tga-set-intake/SKILL.md) for new sets. For a local preview, save a temporary JSON array of sleeves. Replace the illustrative `object` below with a currently available ID.

```json
[{
  "artist": "Example artist",
  "caption": "Example festival",
  "date": "9999",
  "mood": "Bright",
  "intensity": "Steady",
  "object": "C042"
}]
```

1. Run `node scripts/sleeve-intake.mjs batch.json` to validate the batch and preview catalogue entries. No artwork is reserved yet.
2. After an approved database insert and read-back, add each confirmed set UUID as `id` to the matching sleeve. Run `node scripts/sleeve-intake.mjs batch.json --apply` to update only the local JSON catalogue. The script rejects missing artwork, repeats and existing set IDs.
3. Run `npm test -- src/lib/sleeves.test.ts` and review the diff before deployment. An unregistered database ID displays a temporary groove pattern until the sleeve is published.

For a manual reassignment, set `object` to an unused filename without its extension. After a mood or drive change, update the fallback `colour` while keeping the same illustration.
