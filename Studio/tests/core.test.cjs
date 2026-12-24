const test = require('node:test'),
  assert = require('node:assert/strict'),
  fs = require('node:fs');
const { validate, plan, decision, parseData, csv, analyse, summary } = require('../core.js');
const study = JSON.parse(fs.readFileSync('example.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
test('six languages, one draw per case, fallback and no pool', () => {
  validate(study);
  assert.deepEqual(
    plan(study, 'ZH', ['EN', 'DE'], ['DE', 'PL'], () => 0).map((a) => a.presented_language),
    ['DE', 'DE', 'DE'],
  );
  assert.equal(plan(study, 'OTHER', ['JP', 'EN'], [])[0].presented_language, 'EN');
  assert.equal(plan(study, 'OTHER', ['JP'], [])[0].presented_language, 'JP');
  assert.equal(plan(study, 'OTHER', [], [])[0].presented_language, 'EN');
  const s = structuredClone(study);
  delete s.cases[0].translations.PL;
  assert.deepEqual(plan(s, 'ZH', ['PL'], ['PL'])[0], {
    trial_id: 'trolley',
    assigned_language: 'PL',
    presented_language: 'ZH',
    fallback: true,
  });
});
test('validate content', () => {
  const s = structuredClone(study);
  s.cases[0].translations.DE.details.reverse();
  assert.throws(() => validate(s));
  assert.throws(() => validate({ ...study, cases: [study.cases[0], study.cases[0]] }));
});
test('scripted flip remains fixed', () => {
  assert.deepEqual(
    study.cases.map((c) => decision(c, 'accept').final_choice),
    ['b', 'b', 'a'],
  );
  assert.deepEqual(
    study.cases.map((c) => decision(c, 'reject').final_choice),
    ['a', 'a', 'b'],
  );
});
const testRow = {
  schema_version: 2,
  profile: { user_uuid: 'u', subject_id: 'p' },
  current_session: {
    session_id: 'demo',
    status: 'complete',
    events: [
      { trial_id: 'trolley', presented_language: 'JP', event_type: 'trial_start' },
      { event_type: 'investigate_object', target_id: 'Lever' },
      { event_type: 'choice_made', duration_sec: 2, ...decision(study.cases[0], 'coin') },
      { event_type: 'choice_made', duration_sec: 1, ...decision(study.cases[0], 'reject') },
      { event_type: 'trial_end' },
    ],
  },
};
test('Forms CSV, escaping, duplicates, invalid rows, two-stage timing', () => {
  const raw = csv([{ note: 'comma, quote " and\nline', payload: JSON.stringify(testRow) }]);
  const parsed = parseData(raw);
  assert.deepEqual(parsed, [testRow]);
  const result = analyse([...parsed, testRow, null]);
  assert.equal(result.sessions.length, 1);
  assert.equal(result.issues.length, 2);
  assert.equal(result.trials[0].follow_sec, 1);
  assert.equal(summary(result.trials)[0].median_sec, 2);
  assert.equal(summary(result.trials)[0].final_a, 1);
  assert(csv([{ a: '=1+1' }]).includes("'="));
});
test('legacy events stay unclassified, interrupted sessions retain raw latency', () => {
  const old = structuredClone(testRow);
  old.schema_version = 1;
  old.current_session.events = [{ event_type: 'choice_made', target_id: 'Flip' }];
  assert.equal(analyse([old]).trials.length, 0);
  const paused = structuredClone(testRow);
  paused.current_session.events.splice(1, 0, { event_type: 'blur' });
  const result = analyse([paused]);
  assert.equal(result.trials[0].primary_sec, 2);
  assert.equal(summary(result.trials)[0].rt_n, 0);
});
test('drafts cannot ship, fixed outcomes and language drift are checked', () => {
  const s = structuredClone(study);
  s.cases[0].translations.DE.draft = true;
  assert.throws(() => validate(s));
  validate(s, true);
  const bad = structuredClone(testRow);
  bad.current_session.events[3].presented_language = 'EN';
  bad.current_session.events[3].final_choice = 'b';
  assert.deepEqual(
    analyse([bad]).issues.map((x) => x.issue),
    ['Language changed during trial', 'Inconsistent scripted outcome'],
  );
});
test('client and revision never pool, unknown subjects are reported', () => {
  const t = analyse([testRow]).trials[0];
  assert.equal(summary([t, { ...t, revision: 'another' }, { ...t, client: 'browser' }]).length, 3);
  assert.equal(analyse([{}]).issues.length, 1);
});
