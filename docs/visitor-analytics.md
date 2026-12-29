# Visitor analytics deployment

The app uses `DATABASE_URL` for its visitor counter and
`NEON_REALTIME_URL` and `NEON_REALTIME_SECRET` for live counter updates.
Configure these as server-side environment variables on the application host;
do not expose the Realtime secret to the browser. The public counter remains
available if Realtime is unavailable. The Realtime service must allow the
application's browser origin.

The public `/api/analytics` endpoint returns aggregate visitor counts only.
The latest visitor's city, region, country, coordinates and visit time are
available through `/api/admin/analytics`, which uses the existing analytics
admin credentials. Location values come from Vercel request headers and may be
missing; deployments that accept untrusted forwarded headers must not treat
them as verified location data.

## Schema update

Before deploying code that writes location metadata, review and run the
project's existing initialization script against the intended database:

```sh
pnpm db:visitor-counter
```

The script adds five nullable columns with `ADD COLUMN IF NOT EXISTS`; it does
not backfill earlier visits. This operation takes a table lock, so plan the
deployment accordingly and test it on a copy first. Do not run it against a
database until its owner has approved the change. Deploy the application only
after the schema update succeeds; otherwise location event writes fail and the
public counter continues without analytics history for those visits.

To roll back application code, redeploy the previous version and retain the new
columns. Removing them later requires a separately reviewed migration and would
permanently discard stored location data.
