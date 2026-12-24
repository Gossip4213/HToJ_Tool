const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { pose, checkFeedback, presets } = require('../feedback.js');
const keys = [
  { t: 0, x: 10, y: 50, w: 20 },
  { t: 0.5, x: 70, y: 30, w: 30 },
  { t: 1, x: 95, y: 60, w: 10 },
];
test('motion uses local linear time and exact anchor positions', () => {
  for (const p of keys) assert.deepEqual(pose(keys, p.t), p);
  assert.deepEqual(pose(keys, 0.25), { t: 0.25, x: 40, y: 40, w: 25 });
  assert.deepEqual(pose(keys, 0.75), { t: 0.75, x: 82.5, y: 45, w: 20 });
});
test('both tracks survive export, unsafe URLs and invalid media are rejected', () => {
  const still = 'data:image/png;base64,AAAA';
  const a = { type: 'object', duration: 4, files: [still], keys };
  const b = { type: 'video', duration: 5, files: ['data:video/mp4;base64,AAAA'], audio: false };
  const config = { scene: 'trolley', mode: 'Custom', ...presets.trolley, clips: { a, b } };
  checkFeedback(JSON.parse(JSON.stringify(config)));
  const check = (opts) => checkFeedback({ ...config, clips: { a: { ...a, ...opts }, b } });
  check({ type: 'frames', files: [still, still] });
  for (const bad of [
    { duration: 0 },
    { duration: Infinity },
    { keys: [keys[0], keys[0], keys[2]] },
    { keys: [] },
    { files: ['https://example.org/image'] },
    { files: ['data:image/svg+xml;base64,AAAA'] },
    { files: Array(49).fill(still), type: 'frames' },
  ])
    assert.throws(() => check(bad));
});
test('all twelve alternate frames are packaged and registered', () => {
  const registry = fs.readFileSync('media.js', 'utf8');
  for (const scene of ['trolley', 'heinz', 'convoy'])
    for (const suffix of ['a1', 'a2', 'b1', 'b2']) {
      const path = 'fx/' + scene + suffix + '.webp';
      assert.ok(registry.includes(path));
      assert.equal(fs.readFileSync(path).subarray(8, 12).toString(), 'WEBP');
    }
});

test('disabled and legacy drafts audition without changing participant settings', () => {
  const { auditionCase, hasPresentation } = require('../feedback.js');
  for (const mode of [undefined, 'none', 'Neutral']) {
    const c = { image: 'trolley' };
    if (mode) c.feedback = { mode, scene: 'trolley', ...presets.trolley };
    const src = structuredClone(c);
    assert.equal(hasPresentation(c), false);
    const shown = auditionCase(c);
    assert.equal(hasPresentation(shown), true);
    assert.deepEqual(shown.feedback.b, presets.trolley.b);
    assert.deepEqual(c, src);
  }
});
test('preview and playback render timed focus, reveal and fade at the playhead', () => {
  const { applyShotEffects } = require('../feedback.js');
  const style = {};
  const rows = [
    ['focus', 0, 2],
    ['reveal', 0, 1],
    ['fade', 1, 1],
  ];
  applyShotEffects(style, rows, 0, false, false);
  assert.equal(style.opacity, '0');
  applyShotEffects(style, rows, 1, false, false);
  assert.equal(style.transform, 'scale(1.08)');
  assert.equal(style.opacity, '1');
  applyShotEffects(style, rows, 2, false, false);
  assert.equal(style.opacity, '0');
});
test('late effects extend playback without changing the duration of the motion', () => {
  const { shotDuration } = require('../feedback.js');
  const clip = { duration: 2 };
  assert.equal(shotDuration(clip, [['fade', 3, 1]]), 4);
  assert.equal(shotDuration(clip, []), 2);
  assert.equal(clip.duration, 2);
});
