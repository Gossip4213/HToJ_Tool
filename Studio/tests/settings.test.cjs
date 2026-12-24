const { test } = require('node:test');
const assert = require('node:assert/strict');
const { guardStage, readPreferences, applyPreferences } = require('../stage.js');
test('stage ignores a drag and accepts the next click, keyboard and dialog controls', () => {
  const listeners = {};
  guardStage({ addEventListener: (k, fn) => (listeners[k] = fn) });
  function gesture(path, dialog = false, detail = 1) {
    let prevented = false,
      stopped = false;
    const e = {
      pointerId: 42,
      detail,
      clientY: 1,
      target: { closest: () => dialog },
      preventDefault: () => (prevented = true),
      stopImmediatePropagation: () => (stopped = true),
    };
    listeners.pointerdown({ ...e, clientX: 0 });
    for (const clientX of path) listeners.pointermove({ ...e, clientX });
    listeners.pointerup({ ...e, clientX: path.at(-1) });
    listeners.click(e);
    assert.equal(stopped, prevented);
    return stopped;
  }
  assert.ok(gesture([20, 90, 0]));
  assert.equal(gesture([2]), false);
  assert.equal(gesture([20], true), false);
  assert.equal(gesture([16], false, 0), false);
  assert.equal(gesture([6, 9]), true);
  assert.equal(gesture([0]), false);
});
test('settings restore for one run and untrusted out-of-range values fall back', () => {
  applyPreferences();
  const defaults = readPreferences();
  const changed = {
    soundOn: false,
    scale: 1.3,
    fxLevel: 0,
    musicLevel: 1,
    speedOverride: 0,
    contrast: true,
    still: true,
  };
  applyPreferences(JSON.parse(JSON.stringify(changed)));
  assert.deepEqual(readPreferences(), changed);
  applyPreferences({
    scale: -1,
    musicLevel: 3,
    fxLevel: NaN,
    still: 'true',
    contrast: 1,
    speedOverride: -50,
  });
  assert.deepEqual(readPreferences(), defaults);
});
