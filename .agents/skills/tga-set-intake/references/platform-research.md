# Platform research

Use the supplied recording's public description first. Source text can establish artist, event, stated performance date, tracklist, and style; the uploader need not be the performing artist. Upload/publish dates do not establish performance dates.

## Retrieve metadata

- **YouTube:** if a Data API is already configured, request `videos.list` with `part=snippet,contentDetails` for the supplied IDs (batch when useful). Title, description, and publish date are in `snippet`; duration is in `contentDetails.duration` (ISO 8601). Otherwise use the public watch page or `https://www.youtube.com/oembed?url=<encoded_url>&format=json` for title/author. oEmbed does not provide duration or the full description. Embedded `ytInitialPlayerResponse.videoDetails` may supply `lengthSeconds` and `shortDescription`, but is an undocumented fallback that can be absent or blocked; parse JSON rather than relying on a fragile regex.
- **SoundCloud:** use the track page for description, duration, genre/tags, and explicit links. `https://soundcloud.com/oembed?format=json&url=<encoded_url>` supplies embed/title/author information, not guaranteed full track metadata. A player may expose a numeric track ID; use it as additional identity evidence when available, not as a required step. Do not acquire credentials or reverse-engineer API access just to complete intake.
- Fetch only relevant metadata, not audio/video downloads. If a page is inaccessible, try an available alternative once; avoid repeating identical blocked calls or assuming a different HTTP runtime solves a network/access restriction. Use the approved network path when required. Report material missing evidence.

## Find the counterpart

1. Follow explicit cross-platform links in the source description or recording-specific uploader page.
2. Search the distinctive source title on the other platform, then artist + event/episode + stated performance date/year. Preserve useful identifying words when normalizing the query.
3. Inspect promising candidates and compare recording-specific facts, duration, description, and tracklist. Small intro/outro differences may be compatible; excerpts or material differences need explanation.

Stop once a well-supported match is found. If cross-links and both focused searches produce no credible candidate, report **not found in checked sources**. A blocked page or empty search result does not prove absence. Broaden only when a concrete lead justifies it or the user requests deeper research. Do not substitute another mix by the same artist.

Private links: preserve access information for source inspection, but do not expose tokens to search engines, logs, or review output. Ask about publication rather than assuming private material belongs in the public archive.

Official field references, for troubleshooting rather than mandatory reads:

- [YouTube video resource](https://developers.google.com/youtube/v3/docs/videos)
- [SoundCloud oEmbed](https://developers.soundcloud.com/docs/oembed)
- [SoundCloud API guide](https://developers.soundcloud.com/docs/api/guide)
