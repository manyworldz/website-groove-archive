# Current Known TGA Supabase Schema For Set Intake

Historical snapshot recorded as of 2026-05-04 from `website-tga` repo docs, app queries, and reported read-only Supabase REST probes. It was not live-reverified during the 2026-10-11 skill review. Confirm current columns, nullability, defaults, foreign keys, and relevant constraints through scoped schema reads; app queries and successful REST selections do not prove these properties.

Historical project-ref hint: `wwsiitqsrtawewlsurha`. Confirm against current repo configuration/user context before using it; this reference does not select or authorize a target database.

## Tables Used By This Skill

### `public.genres`

Stores genre definitions.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `label` | `text` | Unique, not null |
| `explanation` | `text` | Optional description |

App query: `select label, explanation from genres`.

### `public.sets`

Main set list table.

| Column | Type | Notes |
| --- | --- | --- |
| `id` | `uuid` | Primary key, default `gen_random_uuid()` |
| `title` | `text` | Not null |
| `genre_id` | `uuid` | Foreign key to `genres.id` |
| `rating` | `text` | Optional set tier/rating; live rows use literal flame strings such as `🔥`, `🔥🔥`, `🔥🔥🔥` |
| `soundcloud_url` | `text` | Optional SoundCloud URL |
| `youtube_url` | `text` | Optional YouTube URL |
| `created_at` | `timestamptz` | Default `now()` |

App query:

```sql
select
  title,
  rating,
  soundcloud_url,
  youtube_url,
  genres ( label )
from sets;
```

The app maps `sets.title` to `Row.set`, `genres.label` to `Row.classification`, `soundcloud_url` to `Row.soundcloud`, `youtube_url` to `Row.youtube`, and `rating` to `Row.tier`.

## Historically Reported Public REST Surface

Read-only anon-key probes confirmed these selectable columns on 2026-05-04:

- `genres`: `id`, `label`, `explanation`
- `sets`: `id`, `title`, `genre_id`, `rating`, `soundcloud_url`, `youtube_url`, `created_at`

The Supabase OpenAPI schema endpoint required a secret key, so use authenticated Supabase MCP for a truly complete schema, constraints, indexes, and policies.

## Rating Convention

Read-only probes confirmed `sets.rating` values are stored as literal flame strings. For intake proposals, default new rows to:

```sql
'🔥🔥'
```

Use another rating only when the user supplies it explicitly, asks for calibration, or asks to leave it blank.

## Current Genre Rows

Cached genre rows from the historical snapshot; refresh IDs, labels, and explanations before generating executable SQL. These values are not current verification:

| Label | ID |
| --- | --- |
| `Breaks & Experimental` | `90461f6d-136c-4bc4-9781-8f58666e3e22` |
| `Chill & Organic Electronica` | `66552b98-457c-4ecd-a62f-4e7478148cc5` |
| `Classic House & Garage` | `e1a57594-3584-4946-8ab7-50981fe47655` |
| `Disco & Funky House` | `51cfcfc3-416d-43d4-a55f-1c1983ee7994` |
| `Festival Anthems & Big Room` | `cc556fd6-a52b-464b-8ab9-244c3e0a066d` |
| `Hard & Driving Techno` | `a8633ed2-86aa-4890-92af-66ed07c8ffc7` |
| `Melodic House & Techno` | `be08ede1-4f75-495a-9cd7-798c8944166f` |
| `Minimal & Deep House` | `6d08003b-c495-4c98-8f12-170ece61a087` |
| `Pop Edits & Party Remixes` | `3c736e07-7acc-482c-aa22-ecab439400e9` |
| `Trance & High Energy Rave` | `cef7c094-2ee1-4d27-97a8-561446387e17` |

## Expected Read Checks

Before proposing SQL for a link intake:

```sql
select id, label, explanation from public.genres order by label;

select id, title, genre_id, rating, soundcloud_url, youtube_url
from public.sets
where soundcloud_url = '<canonical_soundcloud_url>'
   or youtube_url = '<canonical_youtube_url>'
   or lower(title) = lower('<normalized_title>');
```

Use broader title and artist matching when exact matching fails. Also query candidates by platform identity and normalize returned URLs: this exact-match example misses stored short URLs, tracking/playlist parameters, and other legacy variants. Paginate candidate results as needed. An unavailable or RLS-limited read is not proof that a row does not exist; never convert an access failure into a duplicate-free result.
