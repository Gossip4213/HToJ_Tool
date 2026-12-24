const { test } = require('node:test'),
  assert = require('node:assert/strict');
const { DatabaseSync } = require('node:sqlite');
const fs = require('node:fs');
const { checkFeedback } = require('../feedback.js');
const study = JSON.parse(fs.readFileSync('example.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
test('Local equivalent of Sites D1: release snapshot, consent, isolation, duplicates and close', async () => {
  const { studyApi } = await import('../host/api.mjs');
  const sql = new DatabaseSync(':memory:');
  sql.exec(fs.readFileSync('host/initial.sql', 'utf8'));
  const db = {
    prepare: (q) => {
      const st = sql.prepare(q);
      return {
        bind(...args) {
          return {
            first: () => st.get(...args),
            run: () => st.run(...args),
            all: () => ({ results: st.all(...args) }),
          };
        },
      };
    },
  };
  async function call(path, who, body, bucket) {
    const request = new Request(
      'https://example.org/api/htoj/' + path,
      body
        ? {
            method: 'POST',
            headers: { Origin: 'https://example.org', 'Content-Type': 'application/json' },
            body: JSON.stringify(body),
          }
        : {},
    );
    return studyApi(request, db, who, bucket);
  }
  const config = { study, mode: 'demo', repeat: true, opens: 0, closes: 0, notice: '' };
  assert.equal((await call('mine', null, config)).status, 401);
  const demo = await (await call('mine', 'owner', config)).json();
  assert.equal((await call(demo.id + '/responses', null, {})).status, 403);
  assert.equal((await call('mine', 'owner', { ...config, mode: 'server' })).status, 422);
  const { id, revision } = await (
    await call('mine', 'owner', { ...config, mode: 'server', notice: 'Test' })
  ).json();
  const original = study.title;
  study.title = 'changed';
  assert.equal((await (await call(id)).json()).study.title, original);
  const path = id + '/responses';
  const body = {
    schema_version: 2,
    profile: { subject_id: 'test' },
    current_session: {
      study_id: study.id,
      study_version: study.version,
      study_hash: revision,
      session_id: '1'.repeat(32),
      collection: 'server',
      release_id: id,
      status: 'complete',
      events: [{ event_type: 'trial_end' }],
    },
  };
  assert.equal((await call(path, null, body)).status, 422);
  body.current_session.consent_version = 'release-' + id;
  for (let i = 0; i < 2; i++) assert.equal((await call(path, null, body)).status, 200);
  assert.equal((await call(path, null, { ...body, other: true })).status, 409);
  assert.equal((await call(path, null)).status, 403);
  assert.equal((await call(path, 'different')).status, 403);
  assert.equal((await (await call(path, 'owner')).json()).length, 1);
  assert.equal((await (await call('mine', 'owner')).json()).find((x) => x.id === id).total, 1);
  assert.equal((await call(id + '/close', 'owner', {})).status, 200);
  assert.equal((await call(id)).status, 410);
  assert.equal((await call(path, null, body)).status, 410);
  const objects = new Map();
  const bucket = {
    put: (k, v) => objects.set(k, v),
    get: (k) => ({ json: () => JSON.parse(objects.get(k)) }),
  };
  const large = { ...config, study: { ...study, media: '0'.repeat(1550000) } };
  assert.equal((await call('mine', 'owner', large)).status, 413);
  const upload = await call('mine', 'owner', large, bucket);
  assert.equal(upload.status, 201);
  const ref = await upload.json();
  assert.equal((await (await call(ref.id, null, null, bucket)).json()).study.media.length, 1550000);
  await call(ref.id + '/close', 'owner', {}, bucket);
  assert.equal((await call(ref.id, null, null, bucket)).status, 410);
  sql.close();
});
test('six interface dictionaries, all six outcome tracks and bounded times', () => {
  const code = fs.readFileSync('i18n.js', 'utf8');
  const rows = code
    .split('`')[1]
    .split('\n')
    .filter((x) => x.split('|').length >= 6);
  assert.ok(rows.length > 175);
  for (const x of rows) assert.equal(x.split('|').length, 6, x);
  for (const c of study.cases) {
    checkFeedback(c.feedback);
    assert.notDeepEqual(c.feedback.a, c.feedback.b);
    assert.throws(() => checkFeedback({ ...c.feedback, b: [['fade', 0, -1]] }));
  }
});
