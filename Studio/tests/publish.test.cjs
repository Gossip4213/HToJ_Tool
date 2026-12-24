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
  let time = Date.now();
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
    return studyApi(request, db, who, bucket, time);
  }
  const config = { study, mode: 'demo', repeat: true, opens: 0, closes: 0, notice: '' };
  assert.equal((await call('mine', null, config)).status, 401);
  const demo = await (await call('mine', 'owner', config)).json();
  assert.equal((await call(demo.id + '/responses', null, {})).status, 403);
  assert.equal((await call('mine', 'owner', { ...config, mode: 'server' })).status, 422);
  const sheet = Object.fromEntries(
    ['purpose', 'procedure', 'risk', 'use', 'contact', 'withdrawal', 'consent', 'debrief'].map(
      (k) => [k, 'Synthetic ' + k],
    ),
  );
  const ethics = { sheets: { EN: sheet }, version: 'A', keep: 10, window: 2 };
  const server = { ...config, study: { ...study, ethics }, mode: 'server' };
  for (const bad of [{ keep: 0 }, { window: 11 }, { sheets: { EN: {} } }]) {
    assert.equal(
      (
        await call('mine', 'owner', {
          ...server,
          study: { ...study, ethics: { ...ethics, ...bad } },
        })
      ).status,
      422,
    );
  }
  const { id, revision } = await (await call('mine', 'owner', server)).json();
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
  const stamp = new Date(time).toISOString();
  const record = structuredClone(body);
  const code = 'a'.repeat(32);
  Object.assign(record.current_session, {
    sheet_version: 'A',
    sheet_language: 'EN',
    consented_at: stamp,
  });
  record.profile.locked_game_language = 'JP';
  const submission = { record, code };
  assert.equal((await call(path, null, submission)).status, 422);
  record.current_session.events.unshift({
    event_type: 'consent',
    timestamp: stamp,
    target_id: 'EN',
  });
  for (let i = 0; i < 2; i++) assert.equal((await call(path, null, submission)).status, 200);
  assert.equal((await call(path, null, { record: { ...record, other: true }, code })).status, 409);
  assert.equal((await call(path, null)).status, 403);
  assert.equal((await call(path, 'different')).status, 403);
  assert.equal((await (await call(path, 'owner')).json()).length, 1);
  assert.equal((await (await call('mine', 'owner')).json()).find((x) => x.id === id).total, 1);
  assert.equal((await call(id + '/withdraw', null, { code: 'b'.repeat(32) })).status, 404);
  assert.equal(
    (await call(id + '/delete', 'different', { sid: record.current_session.session_id })).status,
    403,
  );
  assert.equal((await call(id + '/withdraw', null, { code })).status, 200);
  assert.equal((await call(path, null, submission)).status, 409);
  assert.deepEqual(await (await call(path, 'owner')).json(), []);
  assert.equal(sql.prepare('SELECT payload FROM responses').get().payload, '');
  const sid = '2'.repeat(32);
  record.current_session.session_id = sid;
  assert.equal((await call(path, null, submission)).status, 200);
  time += 2 * 86400000;
  assert.equal((await call(id + '/withdraw', null, { code })).status, 404);
  assert.equal((await call(id + '/delete', 'owner', { sid })).status, 200);
  assert.equal((await call(path, null, submission)).status, 409);
  record.current_session.session_id = '3'.repeat(32);
  assert.equal((await call(path, null, submission)).status, 200);
  time += 10 * 86400000;
  assert.deepEqual(await (await call(path, 'owner')).json(), []);
  assert.equal(sql.prepare('SELECT count(*) AS n FROM responses').get().n, 0);
  assert.equal((await call(path, null, submission)).status, 422);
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

test('scheduled cleanup follows the retention boundary and preserves unconfigured legacy data', async () => {
  const db = new DatabaseSync(':memory:');
  db.exec(fs.readFileSync('host/initial.sql', 'utf8'));
  db.exec("INSERT INTO releases VALUES ('r','owner','Test','hash','server',0,0,0,1,1,'{}')");
  const add = db.prepare(
    "INSERT INTO responses(release,sid,received,payload,expires) VALUES ('r',?,0,'{}',?)",
  );
  add.run('due', 100);
  add.run('future', 101);
  add.run('legacy', null);
  const { default: job } = await import('../host/expiry.mjs');
  const { sweep } = await import('../host/api.mjs');
  const DB = { prepare: (q) => ({ bind: (n) => ({ run: () => db.prepare(q).run(n) }) }) };
  await sweep(DB, 100);
  const left = () =>
    db
      .prepare('SELECT sid FROM responses ORDER BY sid')
      .all()
      .map((x) => x.sid);
  assert.deepEqual(left(), ['future', 'legacy']);
  await job.scheduled({}, { DB });
  assert.deepEqual(left(), ['legacy']);
  db.close();
});

test('a partial translation can be edited, never released or run', () => {
  const { validate } = require('../core.js');
  const books = {
    EN: Object.fromEntries(
      ['purpose', 'procedure', 'risk', 'use', 'contact', 'withdrawal', 'consent', 'debrief'].map(
        (k) => [k, 'Synthetic ' + k],
      ),
    ),
    DE: { purpose: 'Studie' },
  };
  const draft = { ...study, ethics: { sheets: books, keep: 30, window: 0, version: 'R1' } };
  validate(draft, true);
  assert.throws(() => validate(draft), /study information/);
  delete books.DE;
  validate(draft);
});
