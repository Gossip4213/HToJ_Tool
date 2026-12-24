# Hosted pilot

The authoring app remains plain HTML and JavaScript. The hosted pilot uses a Sites Vinext project with the platform sign-in helper, a D1 database named DB and same-origin routes. Participant pages require no account on a public site. Signed-in users can publish their own studies. The responses endpoint scopes reads to the release owner. Site administrators still control the underlying storage.

## Reproduce a deployment

1. Start a fresh Sites Vinext checkout, retain its identity and configuration and enable the DB binding. Keep the platform app/chatgpt-auth.ts helper. Use the hosting workflow for the checkout.
2. Install the pinned dependencies in Studio. From Studio run `python host/prepare.py /absolute/path/to/new/checkout`. This replaces the starter home page, Studio page, study routes and schema and copies runtime assets. Use a dedicated checkout. Do not overwrite a project with unrelated content or existing tables.
3. Generate a migration in the new checkout with `npm run db:generate`. Compare the initial migration to initial.sql here. Apply it once through the standard local migration process. The initial SQL here is a test fixture for a fresh database. Keep migration history in the deployed source checkout.
4. Build, preview and deploy with the Sites workflow. Set public access only for an approved release. Use a separate staging deployment for synthetic submissions.
5. The root opens the demo. Use /Studio/index.html to design and /studio to enter via the sign-in gate. The editor publishes to /api/htoj/mine, then offers a direct version link. The same endpoint lists the signed-in author's latest 100 releases. A new link creates an immutable study snapshot. Closing a link permanently stops further launches and submissions for it. Existing responses remain available.

## Operational limits

- Keep materials suitable for public access. Anyone with a participant URL can inspect the entire published package. A link is not a recruitment credential. Any signed-in account can create releases in this pilot.
- The database stores an author identifier with each release. The submission service accepts anonymous responses and checks version, release, consent marker and session identity. It does not prove who answered or enforce study eligibility. One-per-browser uses local storage and does not prevent re-entry in another browser.
- Responses require explicit submission. Identical session retries are idempotent. An inconsistent retry returns 409. Save JSON on failure. Set the r2 binding to BUCKET for snapshots above 1.5 MB. The limit with BUCKET is 12 MB for a published configuration including custom images and 500 kB per server response. Built-in art and music are served separately.
- The public demo does not persist responses or submit them. The hosting platform may process ordinary request logs. Signed-in author access does not grant access to other authors' response rows. See the migration and expiry instructions below for 2.4.
- Before real recruitment, complete an institution-specific review of storage, access, consent, debrief, backups, retention and deletion. Arrange anti-abuse measures, study-specific checks and operational quotas. Rehearse a real authenticated publish, public submission, authorized retrieval and closure with synthetic records. Do not put real responses in this repository.

## Upgrading a pilot to 2.4

Generate and review an additive migration against the previous schema. Compare with `upgrade-2.4.sql`. Apply once before switching the API, never in addition to the generated migration. Existing records have null expiry and no receipt. Review those separately with their owner. Existing releases retain their old submission contract. Publish a new link to use the new controls.

**Storage.** Each new database release includes the sheet and day counts in its immutable study hash. The browser submits `{record,code}`. Only a release-scoped digest of the random code is stored separately. The withdrawal page sends the code in a POST body, never a query string. Avoid request body logging. Researcher deletion requires the owner identity and session ID. Neither operation requires an active recruitment link. Deletion clears answers, receipt digest and receipt time. A session digest and expiry remain until the original deadline to prevent retries. Old releases use their original session keys. The service creates no separate person-level audit trail.

**Expiry.** API requests sweep expired records before serving data. For unattended cleanup, configure a separate scheduled Worker with `host/expiry.mjs` as its entry point, bind the same D1 database as `DB` and set a Cron Trigger at the approved interval. Verify the schedule and monitor failures. Preparing the pilot alone does not install that job. Without a scheduler, idle databases keep expired rows until the next request. The last loaded Studio snapshot refreshes while visible, on return and before hosted JSON or CSV export. Refresh before printing.

**External copies.** Inventory log, backup and restore windows with the operator. Document actual backup expiry and any limits after anonymisation in the information sheet. Quarantine restored data until withdrawals and expiry have been reapplied. A live deletion cannot erase backup history, earlier downloads, browser copies or reports already shared. Apply the study's process to each copy and rerun derived analyses.

## Synthetic rehearsal · issue #5

From Studio, install the normal dependencies, Python Playwright and Chromium. Set CHROME if needed. Install the test-only dependency separately.

```sh
npm install --prefix ../.staging --no-save miniflare@4.20260515.0
NODE_PATH="$(pwd)/../.staging/node_modules" python tests/hosted.py
```

The test creates a disposable loopback deployment with the hosted build, real route logic, Miniflare D1 and R2, and two synthetic owner identities. Test cookies replace the external sign-in gateway only in this harness. Do not deploy the harness. Closing the browser and server removes the temporary fixture.

Baseline 2.3.3 yielded one session, three trials and 120 events. The same path in 2.4 added one consent event. Exact event counts can vary with interaction. The test compares every count to its own raw record. It checks owner isolation, duplicate and conflicting retries, closed links, demo and local isolation, deletion and withdrawal. Recheck the actual identity gateway, live bindings, scheduler and backup policy on an approved staging host before recruitment.
