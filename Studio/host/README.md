# Hosted pilot

The authoring app remains plain HTML and JavaScript. The hosted pilot uses a Sites Vinext project with the platform sign-in helper, a D1 database named DB and same-origin routes. Participant pages require no account on a public site. Signed-in users can publish their own studies. The responses endpoint scopes reads to the release owner. Site administrators still control the underlying storage.

## Reproduce a deployment

1. Start a fresh Sites Vinext checkout, retain its identity and configuration and enable the DB binding. Keep the platform app/chatgpt-auth.ts helper. Use the hosting workflow for the checkout.
2. Install the pinned dependencies in Studio. From Studio run `python host/prepare.py /absolute/path/to/new/checkout`. This replaces the starter home page, Studio page, study routes and schema and copies runtime assets. Use a dedicated checkout. Do not overwrite a project with unrelated content or existing tables.
3. Generate a migration in the new checkout with `npm run db:generate`. Compare the initial migration to initial.sql here. Apply it once through the standard local migration process. The SQL in this directory is a test fixture. Keep migration history in the deployed source checkout.
4. Build, preview and deploy with the Sites workflow. Set public access only for an approved release. Use a separate staging deployment for synthetic submissions.
5. The root opens the demo. Use /Studio/index.html to design and /studio to enter via the sign-in gate. The editor publishes to /api/htoj/mine, then offers a direct version link. The same endpoint lists the signed-in author's latest 100 releases. A new link creates an immutable study snapshot. Closing a link permanently stops further launches and submissions for it. Existing responses remain available.

## Operational limits

- Keep materials suitable for public access. Anyone with a participant URL can inspect the entire published package. A link is not a recruitment credential. Any signed-in account can create releases in this pilot.
- The database stores an author identifier with each release. The submission service accepts anonymous responses and checks version, release, consent marker and session identity. It does not prove who answered or enforce study eligibility. One-per-browser uses local storage and does not prevent re-entry in another browser.
- Responses require explicit submission. Identical session retries are idempotent. An inconsistent retry returns 409. Save JSON on failure. Set the r2 binding to BUCKET for snapshots above 1.5 MB. The limit with BUCKET is 12 MB for a published configuration including custom images and 500 kB per server response. Built-in art and music are served separately.
- The public demo does not persist responses or submit them. The hosting platform may process ordinary request logs. Signed-in author access does not grant access to other authors' response rows. The service has no automated retention or deletion job.
- Before real recruitment, complete an institution-specific review of storage, access, consent, debrief, backups, retention and deletion. Arrange anti-abuse measures, study-specific checks and operational quotas. Rehearse a real authenticated publish, public submission, authorized retrieval and closure with synthetic records. Do not put real responses in this repository.
