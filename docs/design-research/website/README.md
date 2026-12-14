# Website studies

Start with [the full graphic mockup](graphic-record-shop.html). Open it locally and try the bin, List, Artists, Heatmaps and Suggest. It is the most useful reference for how the parts fit together. Its sleeves are an early graphic experiment. The [space studies](../sleeves/README.md) came later.

## What changed

| Prototype | What to look at |
| --- | --- |
| [Three concepts](groove-archive.html) | Switch between Record Shop, Night Radio and Festival Editions using the buttons above the preview. Record Shop won for the overall site. Festival Editions won for heatmaps. Night Radio remains an alternative study. |
| [Combined site](the-groove-archive.html) | A physical record bin, partially exposed vinyl, editorial type, paper and catalogue details. Explore the player and festival poster flow in the same shell. |
| [Graphic Record Shop](graphic-record-shop.html) | The same site with distinct square graphic covers. Check repeat artists and the relationship between the recording and festival designs. |

The sketches are static HTML with local interaction and sample data. Treat playback, submission, lineups, ratings and timetable content as demonstrations. The original host supplied some optional presentation controls. These copies add page metadata and a concept switcher so the sketches can run in a regular browser.

## Rebuild checklist

| Area | Design aim | Verify against the app |
| --- | --- | --- |
| Record bin | Keep the tactile reveal, large square work and clear identity for the active set. | [Home](<../../../src/app/(site)/page.tsx>) and [bin](../../../src/components/record-bin/RecordBinExperience.tsx). Test pointer, keyboard, touch and small screens. |
| List and artists | Reuse the same sleeve everywhere, with readable artist and event text beside small images. | [List](<../../../src/app/(site)/list/page.tsx>), [artists](<../../../src/app/(site)/artists/page.tsx>) and [classification](../../set-classification.md). Preserve search, artist links, intensity, mood and both genres. |
| Playback | Keep the current recording identifiable across navigation. | [Site layout](<../../../src/app/(site)/layout.tsx>) and [data loading](../../../src/lib/sheets.server.ts). Check both providers, queue behaviour and persistent playback. |
| Festival Editions | Treat each event like a numbered poster. Keep the timetable and rating key legible at a glance. | [Gallery](<../../../src/app/(site)/heatmaps/page.tsx>), [event](<../../../src/app/(site)/heatmaps/[slug]/page.tsx>) and [custom](<../../../src/app/(site)/heatmaps/custom/page.tsx>). Check stage timelines, long and B2B names, mobile, lineup-only events, custom inputs and PNG export. |
| Suggest | Keep the submission path easy to find. | [Suggest](<../../../src/app/(site)/suggest/page.tsx>). Preserve the actual submission flow and validation. |

The three sample festival covers are Dekmantel (F01), AVA (F02) and Overbruggen (F03). They show how an event can belong to the same visual family. Their colours and numbers are research assignments. A festival square and a downloadable timetable have different jobs. Keep rating colours independent of genre paper colours.

For future implementation, review the live routes first. Use the existing [repository checks](../../../AGENTS.md), including `npm run visual:smoke` for homepage and heatmap changes. No website rebuild or database change was carried out as part of this archive.
