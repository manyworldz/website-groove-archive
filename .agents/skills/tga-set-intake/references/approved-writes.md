# Execute an approved proposal

Use only after explicit approval of the reviewed target project and exact rows or SQL. A general request to research/add links is insufficient before the proposal has been shown. If any proposed value, target row, or operation changes, show the revision and request approval again.

## Preflight

1. Confirm project identity and live schema/genre IDs for the approved values. Keep work within approved `sets` changes.
2. Recheck both platform identities, stored URL variants, and batch duplicates immediately before writing. Exact canonical URL comparisons alone are insufficient.
3. Skip approved inserts already present with matching values and report them as already present. If an existing row conflicts or would require converting an insert to an update, stop that item for renewed review. Recheck an update's old value; a failed guard is a conflict, not permission to overwrite.

Read-before-write checks cannot guarantee uniqueness under concurrent writers without a relevant database constraint. Do not assume URL uniqueness, add constraints, or use `ON CONFLICT` with an unverified target. Avoid blind retries and upserts. If a concurrent conflict cannot be resolved safely, stop and report it.

## Write route

Prefer the available approved execution tool. For local/server REST tooling:

- Use `SUPABASE_SECRET_KEY`; never print it or use a `NEXT_PUBLIC_` variable. Public/anon keys are not the local admin write route.
- Send a non-browser user agent such as `CodexLocalAdmin/1.0` for `sb_secret_...` keys.
- Request `Prefer: return=representation`. For SQL use `RETURNING` for the affected fields. Inspect errors and affected-row counts; HTTP success or a zero-row update is not proof of the intended change.
- Use parameterized values where supported. For reviewable literal SQL, escape single quotes and use SQL `NULL`, not the string `'null'`.

Example shape only; replace placeholders with the reviewed, verified values before execution:

```sql
update public.sets
set youtube_url = '<approved_canonical_url>'
where id = '<verified_set_uuid>'
  and youtube_url is null
returning id, title, genre_id, rating, soundcloud_url, youtube_url;
```

## Verify and handle ambiguous results

Read every affected row afterward by returned ID and platform identity, including the joined genre label. Compare all approved fields and confirm unrelated fields on updates were preserved. Report inserted, updated, already present, conflicted, and unverified items accurately.

If a request times out or returns an ambiguous result, perform read-only reconciliation **before another write**. Rows with the approved values count as applied; duplicates or differing values require review. Retry only approved rows proven absent after a fresh duplicate check. If read-back cannot establish the outcome, stop and report it as unknown; never resend the whole batch or attempt an unapproved rollback.
