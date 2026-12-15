# Record sleeves

The bin, list, artist index and player use the same recording ID from the sets table. SoundCloud and YouTube share a sleeve.

## Use a finished square cover

Save the complete artwork under `public/covers/`. Add the recording ID and URL to `covers` in [sleeves.ts](../src/lib/sleeves.ts). For example, a finished Folamour sleeve would use the following entry.

```ts
'2d92e05a-fc4d-46ba-b095-733882cf0333': '/covers/folamour-fly.webp',
```

This replaces the entire print, including the lettering.

## Change the celestial object only

The [pressings index](../src/lib/pressings.json) uses the artist, caption, year or genre code, number and paper from the Edition 05 research. The object numbers are provisional assignments. The first 41 transparent illustrations from the local TGA-Hubble-100 gallery are served as WebP files at up to 680 pixels. Original PNGs stay in the local archive.

To add a new object, save a transparent WebP such as `public/celestial/H042.webp` and set the recording's `object` to 42. The site adds the paper, grain and type. Each paper and object combination in the index should be unique. Run `npm test` to check.

For a new recording, add a new entry keyed by its ID with a unique number. Until then, the site derives a provisional number and design from its ID and estimates the artist from the title. These estimates can repeat or need manual correction.
