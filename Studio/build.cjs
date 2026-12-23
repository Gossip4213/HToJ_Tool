// Compile Unity assets and extract the same verified decision paths for the browser.
const fs = require('node:fs'),
  assert = require('node:assert/strict'),
  { Compiler, Story } = require('inkjs/full');
const study = {
  format: 'htoj-2',
  id: 'three-dilemmas',
  version: '2.0',
  title: 'Decisions in context',
  host: true,
  cases: [],
};
const titles = {
  EN: ['The trolley', 'The last dose', 'The convoy'],
  ZH: ['电车', '最后一剂药', '运送税款的车队'],
  JP: ['トロッコ', '最後の一用量', '輸送隊'],
  KR: ['전차', '마지막 약', '수송대'],
  DE: ['Die Weiche', 'Die letzte Dosis', 'Der Konvoi'],
  PL: ['Wagonik', 'Ostatnia dawka', 'Konwój'],
};
const maps = [
  [
    [36, 49],
    [77, 83],
    [86, 23],
    [22, 76],
  ],
  [
    [67, 38],
    [76, 24],
    [17, 42],
    [74, 72],
  ],
  [
    [55, 52],
    [16, 35],
    [25, 78],
    [87, 56],
    [80, 89],
  ],
];
const codes = ['trolley', 'heinz', 'convoy'];
function read(s) {
  let lines = [];
  while (s.canContinue) {
    const x = s.Continue().trim();
    if (x) lines.push(x);
  }
  return lines.join('\n');
}
function extract(json, i, lang) {
  const fresh = () => new Story(json);
  const s = fresh(),
    prompt = read(s),
    details = [];
  const labels = s.currentChoices.filter((x) => !x.tags?.length).map((x) => x.text);
  assert.equal(labels.length, 3);
  for (const x of s.currentChoices.filter((x) => x.tags?.length)) {
    const t = fresh();
    read(t);
    t.ChooseChoiceIndex(x.index);
    const body = read(t)
      .split('\n')
      .filter((line) => !prompt.split('\n').includes(line))
      .join('\n');
    assert(body);
    assert(t.currentChoices.length >= 3);
    details.push({ id: x.tags[0].split(':')[1], label: x.text, body });
  }
  assert.equal(details.length, i === 2 ? 5 : 4);
  for (const path of [[0], [1], [2, 0], [2, 1]]) {
    const t = fresh();
    read(t);
    for (const idx of path) {
      t.ChooseChoiceIndex(t.currentChoices.filter((x) => !x.tags?.length)[idx].index);
      read(t);
    }
    assert.equal(t.currentChoices.length, 0);
    assert(t.currentTags.some((tag) => tag.startsWith('load_scene:')));
  }
  s.ChooseChoiceIndex(s.currentChoices.at(-1).index);
  const coin = read(s),
    follow = s.currentChoices.map((x) => x.text);
  assert.equal(follow.length, 2);
  assert(!/ambrose|安布罗斯|アンブローズ|앰브로즈|sera\b/i.test(prompt));
  return { title: titles[lang][i], prompt, details, labels, coin, follow };
}
for (const dir of ['../Assets/Story', '../Assets/Resources/Story']) {
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.ink'))) {
    const file = dir + '/' + f,
      lang = f.slice(-6, -4);
    const json = new Compiler(fs.readFileSync(file, 'utf8')).Compile().ToJson();
    fs.writeFileSync(file.replace(/ink$/, 'json'), json + '\n');
    if (!f.startsWith('Chapter')) continue;
    const i = Number(f[7]);
    study.cases[i] ??= {
      id: codes[i],
      image: codes[i],
      points: maps[i],
      outcome: i === 2 ? 'heads' : 'tails',
      translations: {},
    };
    study.cases[i].translations[lang] = extract(json, i, lang);
  }
}
for (const c of study.cases) {
  assert.equal(Object.keys(c.translations).length, 6);
  for (const t of Object.values(c.translations))
    assert.deepEqual(
      t.details.map((x) => x.id),
      c.translations.EN.details.map((x) => x.id),
    );
}
fs.writeFileSync('example.js', 'const example = ' + JSON.stringify(study, null, 2) + ';\n');
console.log('Compiled 31 Ink files. Verified all 72 terminal paths and 78 investigation routes.');
