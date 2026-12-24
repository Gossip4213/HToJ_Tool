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
