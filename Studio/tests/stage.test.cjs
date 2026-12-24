const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { Compiler } = require('inkjs/full');
const { makePlay } = require('../stage.js');
const { validate, decision } = require('../core.js');
const sample = JSON.parse(readFileSync('example.js', 'utf8').split(' = ')[1].trim().slice(0, -1));
function read(story) {
  const keys = [];
  while (story.canContinue) {
    const line = story.Continue().trim();
    if (line) keys.push(line);
  }
  return keys;
}
function select(story, code) {
  const choice = story.currentChoices.find((c) => c.text === code);
  assert.ok(choice, code);
  story.ChooseChoiceIndex(choice.index);
  return read(story);
}
test('Stage replays 78 investigations and all 72 endings from serialized choice points', () => {
  let endings = 0,
    investigations = 0;
  for (const c of sample.cases)
    for (const [l, t] of Object.entries(c.translations)) {
      const { script, lines } = makePlay(c, t, l);
      const story = new Compiler(script).Compile();
      const intro = read(story);
      assert.equal(intro.map((k) => lines[k].body).join('\n'), t.prompt);
      for (const [i, d] of t.details.entries()) {
        const branch = select(story, 'inspect_' + i);
        assert.equal(
          branch
            .filter((k) => k.startsWith('info'))
            .map((k) => lines[k].body)
            .join('\n'),
          d.body,
        );
        assert.deepEqual(
          branch.filter((k) => k.startsWith('opening')),
          t.replay ? intro.slice(-t.replay) : [],
        );
        investigations++;
      }
      const saved = story.state.ToJson();
      for (const action of ['a', 'b', 'accept', 'reject']) {
        story.state.LoadJson(saved);
        if (action.length > 1) {
          const flip = select(story, 'coin');
          assert.equal(flip.filter((k) => k === 'toss').length, 1);
          assert.equal(
            flip
              .filter((k) => k !== 'toss')
              .map((k) => lines[k].body)
              .join('\n'),
            t.coin,
          );
          assert.deepEqual(
            story.currentChoices.map((x) => x.text),
            ['accept', 'reject'],
          );
        }
        const outcome = decision(c, action).final_choice;
        const end = select(story, action);
        assert.ok(end[0].startsWith('after' + outcome + '_'));
        assert.equal(end.map((k) => lines[k].body).join('\n'), t['after' + outcome]);
        assert.equal(story.currentChoices.length, 0);
        endings++;
      }
    }
  assert.equal(endings, 72);
  assert.equal(investigations, 78);
});
test('Researchers can write literal Ink punctuation, use a two-way case and set forward routes', () => {
  const s = structuredClone(sample),
    c = s.cases[0],
    t = c.translations.EN;
  c.outcome = 'none';
  c.translations = { EN: t };
  t.details = [];
  t.labels.length = 2;
  t.prompt = '-> END\n#speaker: Example\n* [A] <tag> {x} ~';
  c.next = { a: 'convoy', b: '@end' };
  t.cues = { opening_1: { speaker: 'witness', position: 'left', sound: 'bell', speed: 0 } };
  validate(s);
  const { script, lines } = makePlay(c, t, 'EN');
  const story = new Compiler(script).Compile();
  assert.deepEqual(read(story), ['opening_0', 'opening_1', 'opening_2']);
  assert.equal(lines.opening_1.speed, 0);
  assert.equal(lines.opening_1.body, '#speaker: Example');
  assert.deepEqual(
    story.currentChoices.map((x) => x.text),
    ['a', 'b'],
  );
  c.next.a = 'trolley';
  assert.throws(() => validate(s), /forward/);
  delete c.next;
  t.cues.opening_1.speaker = 'bad';
  assert.throws(() => validate(s), /direction/);
});

test('Studio preview uses the same Ink choices, including both scripted coin branches', () => {
  const { previewPath } = require('../stage.js');
  for (const c of sample.cases)
    for (const [lang, t] of Object.entries(c.translations)) {
      const script = makePlay(c, t, lang).script;
      const compiled = new Compiler(script).Compile();
      for (const choice of ['a', 'b', 'coin', 'accept', 'reject']) {
        compiled.ResetState();
        previewPath(compiled, choice);
        const lines = read(compiled);
        if (choice === 'coin') {
          assert.ok(lines.includes('toss'));
          assert.deepEqual(
            compiled.currentChoices.map((x) => x.text),
            ['accept', 'reject'],
          );
        } else assert.equal(lines[0], 'after' + decision(c, choice).final_choice + '_0');
      }
    }
});
