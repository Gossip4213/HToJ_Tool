'use strict';
const $ = (s) => document.querySelector(s),
  root = $('#root'),
  clone = structuredClone;
const esc = (x) =>
  String(x ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const artwork = {
  trolley: '../Assets/Main/Art/Pic/Trolley.png',
  heinz: '../Assets/Main/Art/Pic/Drug.png',
  convoy: '../Assets/Main/Art/Pic/robin_hood.png',
};
function scene(c, t, edit) {
  if (!c.image) return '';
  const src = Object.hasOwn(artwork, c.image) ? artwork[c.image] : c.image;
  return (
    '<div class="scene"><img draggable="false" alt="" src="' +
    esc(src) +
    '">' +
    t.details
      .map((d, i) => {
        const [x, y] = c.points?.[i] || [10 + (i % 5) * 20, 25 + (i % 3) * 20];
        return (
          '<button type="button" aria-label="' +
          esc(d.label) +
          '" title="' +
          esc(d.label) +
          '" style="left:' +
          x +
          '%;top:' +
          y +
          '%" class="pin ' +
          (edit ? 'drag' : '') +
          '" data-item="' +
          i +
          '">' +
          (i + 1) +
          '</button>'
        );
      })
      .join('') +
    '</div>'
  );
}
async function setArt(input) {
  const f = input.files[0];
  if (!f) return;
  if (f.size > 1500000 || !['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) {
    toast('Select a PNG, JPEG or WebP under 1.5 MB.');
    return;
  }
  const c = current(),
    r = new FileReader();
  r.onload = () => {
    c.image = r.result;
    designer();
  };
  r.readAsDataURL(f);
}
root.addEventListener('pointerdown', (e) => {
  if (!e.target.classList.contains('drag')) return;
  const el = e.target,
    r = el.parentElement.getBoundingClientRect(),
    c = current();
  c.points ??= [];
  while (c.points.length < tr().details.length) {
    const j = c.points.length;
    c.points.push([10 + (j % 5) * 20, 25 + (j % 3) * 20]);
  }
  el.setPointerCapture(e.pointerId);
  el.onpointermove = (ev) => {
    const clamp = (n) => Math.min(94, Math.max(6, Math.round(n)));
    const x = clamp(((ev.clientX - r.left) * 100) / r.width),
      y = clamp(((ev.clientY - r.top) * 100) / r.height);
    el.style.left = x + '%';
    el.style.top = y + '%';
    c.points[+el.dataset.item] = [x, y];
  };
  el.onlostpointercapture = () => {
    el.onpointermove = null;
    remember();
  };
});
const uid = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) =>
    b.toString(16).padStart(2, '0'),
  ).join('');
const now = () => new Date().toISOString();
const btn = (label, fn, cls = '') =>
  `<button class="${cls}" onclick="${fn}">${esc(label)}</button>`;
const checked = (x) => (x ? 'checked' : '');
const langs = (l) =>
  Object.entries(languages)
    .map(([k, v]) => `<option value="${k}" ${l === k ? 'selected' : ''}>${v}</option>`)
    .join('');
const get = (k) => {
  try {
    return JSON.parse(localStorage.getItem('htoj.' + k));
  } catch {
    return null;
  }
};
function save(k, x) {
  try {
    if (x == null) localStorage.removeItem('htoj.' + k);
    else localStorage.setItem('htoj.' + k, JSON.stringify(x));
    return true;
  } catch {
    return false;
  }
}
// Long data URLs in offline builds are converted once. The scripts themselves
// stay intact, so an export never inherits a session-local blob URL.
if (document.querySelector('#portable-app')) {
  for (const registry of [media, artwork]) {
    for (const [key, url] of Object.entries(registry)) {
      if (!url.startsWith('data:')) continue;
      const [header, payload] = url.split(',');
      const raw = atob(payload),
        bytes = new Uint8Array(raw.length);
      for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
      registry[key] = URL.createObjectURL(new Blob([bytes], { type: header.slice(5, -7) }));
    }
  }
}
let timer;
function toast(s) {
  $('#toast').textContent = participantOnly ? s : T(s);
  clearTimeout(timer);
  timer = setTimeout(() => ($('#toast').textContent = ''), 6000);
}
function download(name, data, type = 'application/json') {
  const url = URL.createObjectURL(new Blob([data], { type })),
    a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
const params = new URLSearchParams(location.search);
const participantOnly =
  launch.has('withdraw') ||
  !!releaseId ||
  launch.has('demo') ||
  params.has('run') ||
  typeof embeddedStudy !== 'undefined';
let study = clone(example),
  idx = 0,
  lang = 'EN',
  page = 'Designer',
  activeRun = null,
  uploads = [],
  tab = 'Summary';
if (!participantOnly && get('draft') && !get('draft').onDisk) {
  try {
    study = validate(get('draft'), true);
  } catch {
    toast('Incomplete draft. Import an exported copy to recover it.');
  }
}
const current = () => study.cases[idx];
const tr = () => current().translations[lang];
function layout(body, run = false) {
  document.body.classList.toggle('entry', run);
  const brand =
    '<div class="brand"><b class="logo">H</b> HToJ <span>' +
    (run ? 'Experiment' : 'Studio') +
    '</span></div>';
  root.innerHTML =
    '<header>' +
    brand +
    (run
      ? participantOnly
        ? ''
        : btn('Back to Studio', 'leave()', 'quiet')
      : '<nav>' +
        ['Designer', 'Analysis', 'Publish']
          .map((k) => btn(k, "go('" + k + "')", page === k ? 'active' : ''))
          .join('') +
        '</nav><div class="row"><select aria-label="Editor language" class="uiLanguage" onchange="changeUI(this.value)">' +
        langs(editorLang) +
        '</select>' +
        btn('Run study', 'setup()', 'primary') +
        '</div>') +
    '</header><main class="' +
    (run ? 'run' : '') +
    '">' +
    body +
    '</main>';
  if (!run) {
    document.documentElement.lang = { JP: 'ja', KR: 'ko' }[editorLang] || editorLang.toLowerCase();
    translateUI(root);
  }
}
function go(p) {
  ++refreshSerial;
  if (viewedRelease && p !== 'Analysis') {
    viewedRelease = null;
    uploads = [];
    data = undefined;
    visible = [];
  }
  page = p;
  activeRun = null;
  if (page === 'Designer') designer();
  else if (page === 'Publish') publication();
  else analysis();
}
function valid() {
  try {
    validate(study);
    return true;
  } catch (e) {
    toast(T(e.message));
    return false;
  }
}
let draftDB,
  saveSerial = 0;
function diskDraft(value) {
  draftDB ??= new Promise((ok, no) => {
    const req = indexedDB.open('htoj-media', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('drafts');
    req.onsuccess = () => ok(req.result);
    req.onerror = () => no(req.error);
  });
  return draftDB.then(
    (db) =>
      new Promise((ok, no) => {
        const tx = db.transaction('drafts', value ? 'readwrite' : 'readonly');
        const drafts = tx.objectStore('drafts');
        const op = value ? drafts.put(value, 'study') : drafts.get('study');
        tx.oncomplete = () => ok(op.result);
        tx.onabort = () => no(tx.error);
      }),
  );
}
async function remember() {
  const serial = ++saveSerial;
  if (save('draft', study)) return;
  try {
    await diskDraft(study);
    if (serial === saveSerial && !save('draft', { onDisk: true })) throw Error();
  } catch {
    toast('Local draft unavailable. Export your study before leaving.');
  }
}
function field(label, key, value, lines = 0) {
  const attrs = 'data-key="' + key + '"';
  return (
    '<label>' +
    esc(label) +
    (lines
      ? '<textarea rows="' + lines + '" ' + attrs + '>' + esc(value) + '</textarea>'
      : '<input ' + attrs + ' value="' + esc(value) + '">') +
    '</label>'
  );
}
function choose(i) {
  idx = i;
  if (!current().translations[lang]) lang = 'EN';
  designer();
}
function addCase() {
  const id = 'case_' + uid().slice(0, 6);
  study.cases.push({
    id,
    outcome: 'none',
    translations: {
      EN: {
        title: 'New case',
        prompt: 'What would you do?',
        details: [],
        labels: ['Option A', 'Option B'],
        coin: '',
        follow: [],
      },
    },
  });
  lang = 'EN';
  choose(study.cases.length - 1);
}
function move(dir) {
  const i = idx + dir;
  if (!study.cases[i]) return;
  const c = study.cases.splice(idx, 1)[0];
  study.cases.splice(i, 0, c);
  choose(i);
}
function removeCase() {
  if (study.cases.length > 1 && confirm(T('Remove this case in all languages?'))) {
    study.cases.splice(idx, 1);
    choose(Math.max(0, idx - 1));
  }
}
function translate(l) {
  lang = l;
  if (!tr()) {
    if (
      !confirm(
        T('Start a translation using English as a draft? Replace all text before distribution.'),
      )
    ) {
      lang = 'EN';
      designer();
      return;
    }
    current().translations[l] = clone(current().translations.EN);
    current().translations[l].draft = true;
  }
  designer();
}
function coinMode(v) {
  const c = current();
  c.outcome = v;
  for (const t of Object.values(c.translations)) {
    if (v === 'none') {
      t.labels.length = 2;
      t.coin = '';
      t.follow = [];
    } else if (t.labels.length === 2) {
      t.labels.push('Flip the coin');
      t.coin = '';
      t.follow = ['', ''];
    }
  }
  designer();
}
function detail(i) {
  if (i !== undefined && !confirm(T('Remove this information item from all translations?'))) return;
  if (i !== undefined && current().points) current().points.splice(i, 1);
  const id = 'info_' + uid().slice(0, 5);
  for (const t of Object.values(current().translations)) {
    if (i === undefined) t.details.push({ id, label: '', body: '' });
    else {
      t.details.splice(i, 1);
      if (t.cues) {
        const shifted = {};
        for (const [k, v] of Object.entries(t.cues)) {
          const m = /^info(\d+)_/.exec(k);
          if (!m || +m[1] < i) shifted[k] = v;
          else if (+m[1] > i) shifted[k.replace(m[0], 'info' + (Number(m[1]) - 1) + '_')] = v;
        }
        t.cues = shifted;
      }
    }
  }
  designer();
  $('#items').open = true;
}
function preview(follow = false) {
  const t = tr();
  const canFlip = t.labels.length === 3;
  const showFlip = canFlip && follow;
  const body = showFlip ? esc(t.coin) : esc(t.prompt);
  const info = showFlip
    ? ''
    : t.details
        .map(
          (d, i) =>
            '<details><summary>' +
            (i + 1) +
            ' · ' +
            esc(d.label) +
            '</summary>' +
            esc(d.body) +
            '</details>',
        )
        .join('');
  const controls = canFlip
    ? btn(showFlip ? 'Initial decision' : 'Coin follow-up', 'preview(' + !showFlip + ')', 'quiet')
    : '';
  $('#preview').dataset.follow = String(showFlip);
  const tokens = showFlip ? ['accept', 'reject'] : ['a', 'b', 'coin'];
  $('#preview').innerHTML =
    '<div class="spread"><div class="eyebrow">Stage layout · ' +
    lang +
    '</div>' +
    controls +
    btn('▶ Play case', 'playPreview()', 'primary') +
    '</div><div class="card"><h2>' +
    esc(t.title) +
    '</h2>' +
    (showFlip ? '' : scene(current(), t, true)) +
    '<div class="story">' +
    body +
    '</div>' +
    info +
    '<div id="branchHint"></div>' +
    (showFlip ? t.follow : t.labels)
      .map(
        (x, i) =>
          `<button type="button" class="answer" onclick="playPreview(null,'${tokens[i]}')"><span aria-hidden="true">▶</span> ${esc(x)}</button>`,
      )
      .join('') +
    '</div>';
  branchHint();
  translateUI($('#preview'));
}
function designer() {
  remember();
  const c = current(),
    t = tr();
  const menu = study.cases
    .map((k, i) =>
      btn(i + 1 + '. ' + k.translations.EN.title, 'choose(' + i + ')', idx === i ? 'active' : ''),
    )
    .join('');
  layout(`<div class="spread"><div><div class="eyebrow">Study designer</div><h1 id="title">${esc(study.title)}</h1></div>
 <div class="row"><label class="button">Import .htoj<input type="file" hidden accept=".htoj,.json" onchange="loadStudy(this)"></label>
 ${btn('Export .htoj', 'exportStudy()')}${btn('Participant HTML', 'standalone()', 'primary')}</div></div>
 <div class="grid"><aside class="card side"><div class="eyebrow">Cases · ${study.cases.length}</div>${menu}
 ${btn('＋ Add case', 'addCase()')}<details><summary>Study settings</summary>
 ${field('Study title', 'study.title', study.title)}${field('Study ID', 'study.id', study.id)}${field('Version', 'study.version', study.version)}
 <label><input type="checkbox" ${checked(study.host)} onchange="study.host=this.checked;remember()">Show portraits</label>
 <p class="small">Change the version before distributing edited material. Drafts stay on this browser.</p>
 ${btn('New blank study', 'resetStudy(false)')}${btn('Restore example', 'resetStudy(true)', 'quiet')}</details>${castTools()}</aside>
 <section class="card"><div class="spread"><div class="eyebrow">Case ${idx + 1}</div><div class="row">${btn('↑', 'move(-1)')}${btn('↓', 'move(1)')}${btn('Remove', 'removeCase()', 'quiet')}</div></div>
 <label>Translation <select onchange="translate(this.value)">${langs(lang)}</select></label>
 <div class="small">${Object.keys(c.translations).join(' · ')} ${lang === 'EN' ? '' : btn('Remove translation', 'removeTranslation()', 'quiet')}</div>
 ${t.draft ? '<div class="notice">English draft. Complete the translation and verify the scripted result before running. ' + btn('Mark translated', 'approveTranslation()') + '</div>' : ''}
 ${field('Case ID', 'case.id', c.id)}${field('Title', 'title', t.title)}${field('Situation', 'prompt', t.prompt, 6)}${director()}${timelineEditor()}
 <label>Illustration <select onchange="current().image=this.value;designer()">
 ${['', 'trolley', 'heinz', 'convoy'].map((v, i) => '<option value="' + v + '" ' + (v === c.image ? 'selected' : '') + '>' + ['None', 'Trolley', 'Laboratory', 'Convoy'][i] + '</option>').join('')}
 ${c.image?.startsWith('data:') ? '<option selected disabled>Custom</option>' : ''}</select></label>
 <label class="button">Upload artwork<input hidden type="file" accept="image/png,image/jpeg,image/webp" onchange="setArt(this)"></label>
 <p class="small">Drag the numbered markers on the preview to place information items. Positions apply to every language.</p>
 <details id="items"><summary>Information items (${t.details.length})</summary>
 ${t.details.map((d, i) => field('Label · ' + d.id, 'details.' + i + '.label', d.label) + field('Information', 'details.' + i + '.body', d.body, 3) + btn('Remove item', 'detail(' + i + ')', 'quiet')).join('')}${btn('＋ Add item', 'detail()')}</details>
 ${field('Choice A', 'labels.0', t.labels[0])}${field('Choice B', 'labels.1', t.labels[1])}
 <label>Scripted coin <select onchange="coinMode(this.value)">${['none', 'heads', 'tails'].map((x, i) => '<option value="' + x + '" ' + (x === c.outcome ? 'selected' : '') + '>' + ['Disabled', 'Heads → A', 'Tails → B'][i] + '</option>').join('')}</select></label>
 ${c.outcome === 'none' ? '' : field('Delegation option', 'labels.2', t.labels[2]) + field('Rule and fixed result', 'coin', t.coin, 4) + field('Accept → ' + (c.outcome === 'heads' ? 'A' : 'B'), 'follow.0', t.follow[0]) + field('Reject → ' + (c.outcome === 'heads' ? 'B' : 'A'), 'follow.1', t.follow[1])}
 <p class="small">Keep the written result and both choices consistent in every translation.</p></section>
 <section class="preview" id="preview"></section></div>`);
  preview();
  drawTracks();
  updateDirection();
}
root.addEventListener('input', (e) => {
  const k = e.target.dataset.key;
  if (!k || page !== 'Designer') return;
  const path = k.split('.'),
    last = path.pop();
  let obj = tr();
  if (path[0] === 'interlude') {
    study.interludes ??= {};
    study.interludes[lang] ??= {};
    obj = study.interludes[lang];
    path.shift();
  }
  if (['study', 'case'].includes(path[0])) obj = path.shift() === 'study' ? study : current();
  for (const part of path) obj = obj[part];
  obj[last] = e.target.value;
  remember();
  updateDirection();
  preview(k === 'coin' || k.startsWith('follow.'));
  if (/^labels\.[01]$/.test(k))
    $('#tracks').querySelectorAll('.track p')[Number(last)].textContent = obj[last];
  $('#title').textContent = study.title;
  if (k === 'title' && lang === 'EN')
    $('.side button.active').textContent = idx + 1 + '. ' + tr().title;
});
function approveTranslation() {
  delete tr().draft;
  designer();
}
function removeTranslation() {
  if (confirm(T('Remove this translation?'))) {
    delete current().translations[lang];
    lang = 'EN';
    designer();
  }
}
function resetStudy(useSample) {
  if (confirm(T('Replace this draft? Export it first to keep a copy.'))) {
    study = clone(example);
    lang = 'EN';
    idx = 0;
    if (useSample) designer();
    else {
      study.cases = [];
      study.interludes = {};
      study.portraits = {};
      study.title = 'Untitled study';
      study.id = 'study_' + uid().slice(0, 8);
      study.version = '1';
      addCase();
    }
  }
}
async function loadStudy(input) {
  try {
    const f = input.files[0];
    if (!f) return;
    const p = validate(JSON.parse(await f.text()));
    if (!participantOnly && !confirm(T('Replace the current draft?'))) return;
    study = p;
    lang = 'EN';
    idx = 0;
    if (participantOnly) setup();
    else designer();
  } catch (e) {
    toast(e.message);
  }
}
function exportStudy() {
  if (valid()) download(study.id + '.htoj', JSON.stringify(study, null, 2));
}
async function standalone() {
  if (!valid()) return;
  try {
    let doc;
    if (document.querySelector('#portable-app')) {
      doc = document.documentElement.cloneNode(true);
    } else if (hosted) {
      doc = await portableDOM();
    } else {
      const response = await fetch('./portable.html');
      if (!response.ok) throw Error('No export service available.');
      doc = new DOMParser().parseFromString(await response.text(), 'text/html').documentElement;
    }
    doc.querySelector('#root').replaceChildren();
    doc.querySelector('#toast').replaceChildren();
    doc.querySelectorAll('script:not([id^="portable-"])').forEach((el) => el.remove());
    doc.querySelector('#portable-example').textContent =
      'const embeddedStudy=' +
      JSON.stringify(study).replaceAll('<', '\\u003c') +
      ';const example=embeddedStudy;';
    doc.querySelector('title').textContent = 'HToJ Experiment';
    download(study.id + '.html', '<!doctype html>' + doc.outerHTML, 'text/html');
  } catch (e) {
    console.error(e);
    toast('Run Studio via its local server to export participant HTML. ' + e.message);
  }
}
const words = {
  EN: [
    'Welcome',
    'You will see a series of situations. You can inspect information before deciding.',
    'Native language',
    'Other languages I know',
    'Use different languages across cases',
    'Allowed languages · empty selection keeps one language',
    'I agree to participate. My language settings, choices, interactions and timing will be recorded. I can stop at any time.',
    'Start',
    'Case',
    'Explore',
    'What would you do?',
    'Pause',
    'Resume',
    'Stop',
    'Thank you for taking part.',
    'Save results',
    'Local only · Data stays in this browser until you share the file.',
    'Paused',
    'Continue saved session',
    'Discard local session',
    'Host',
    'Other',
    'Choose a response',
    'New session',
    'Completed',
    'Submit to this study server',
    'Submitted',
    'Submission failed. Save your file or try again.',
    'Saved on this device. You decide whether to submit at the end.',
    'Local saving unavailable. Keep this page open.',
  ],
  ZH: [
    '欢迎参加',
    '你将看到一系列情境。可以先查看相关信息，再做出选择。',
    '母语',
    '我掌握的其他语言',
    '在不同案例间随机切换语言',
    '允许使用的语言 · 留空则保持单一语言',
    '我同意参加。系统将记录语言设置、选择、交互及时间信息。我可以随时退出。',
    '开始',
    '案例',
    '查看信息',
    '你会怎么做？',
    '暂停',
    '继续',
    '退出',
    '感谢你的参与。',
    '保存结果',
    '仅本地记录 · 在你分享文件前，数据将保留在此浏览器中。',
    '已暂停',
    '继续上次实验',
    '删除本地记录',
    '主持人',
    '其他',
    '请选择',
    '新实验',
    '已完成',
    '提交至本研究服务器',
    '提交成功',
    '提交失败，请保存文件或重试。',
    '暂存于本机，结束时由你决定是否提交。',
    '无法本地保存，请保持页面打开。',
  ],
  DE: [
    'Willkommen',
    'Sie sehen mehrere Situationen. Vor der Entscheidung können Sie Informationen ansehen.',
    'Muttersprache',
    'Weitere Sprachen',
    'Sprache pro Fall zufällig wählen',
    'Zulässige Sprachen · leer für eine feste Sprache',
    'Ich stimme zu. Spracheinstellungen, Entscheidungen, Interaktionen und Zeiten werden aufgezeichnet. Ich kann jederzeit abbrechen.',
    'Starten',
    'Fall',
    'Informationen',
    'Wie würden Sie entscheiden?',
    'Pause',
    'Fortsetzen',
    'Abbrechen',
    'Vielen Dank für Ihre Teilnahme.',
    'Ergebnisse speichern',
    'Nur lokal · Daten bleiben bis zur Weitergabe in diesem Browser.',
    'Pausiert',
    'Sitzung fortsetzen',
    'Lokale Sitzung löschen',
    'Studienleitung',
    'Andere',
    'Bitte wählen',
    'Neue Sitzung',
    'Abgeschlossen',
    'An Studienserver senden',
    'Gesendet',
    'Fehler. Datei speichern oder erneut versuchen.',
    'Lokal gespeichert. Am Ende entscheiden Sie über die Abgabe.',
    'Lokales Speichern nicht möglich. Seite geöffnet lassen.',
  ],
  PL: [
    'Witamy',
    'Zobaczysz kilka sytuacji. Przed podjęciem decyzji możesz sprawdzić informacje.',
    'Język ojczysty',
    'Inne znane mi języki',
    'Losuj język dla każdej sytuacji',
    'Dozwolone języki · brak wyboru oznacza jeden język',
    'Wyrażam zgodę na udział. Ustawienia języka, wybory, interakcje i czas zostaną zapisane. Mogę zrezygnować w każdej chwili.',
    'Rozpocznij',
    'Sytuacja',
    'Informacje',
    'Co zrobisz?',
    'Pauza',
    'Wznów',
    'Zakończ',
    'Dziękujemy za udział.',
    'Zapisz wyniki',
    'Tylko lokalnie · Dane pozostaną w przeglądarce do czasu udostępnienia pliku.',
    'Wstrzymano',
    'Wznów sesję',
    'Usuń lokalną sesję',
    'Prowadzący',
    'Inny',
    'Wybierz',
    'Nowa sesja',
    'Ukończono',
    'Wyślij na serwer badania',
    'Wysłano',
    'Błąd. Zapisz plik lub spróbuj ponownie.',
    'Zapis na urządzeniu. Na końcu zdecydujesz o przesłaniu odpowiedzi.',
    'Nie można zapisać. Nie zamykaj strony.',
  ],
  JP: [
    'ようこそ',
    'いくつかの場面が表示されます。選択の前に情報を確認できます。',
    '母語',
    'ほかに使える言語',
    '場面ごとに言語をランダムに選ぶ',
    '使用する言語 · 未選択の場合は固定',
    '参加に同意します。言語設定、選択、操作と時間が記録されます。いつでも中止できます。',
    '開始',
    '場面',
    '情報を見る',
    'どうしますか？',
    '一時停止',
    '再開',
    '中止',
    'ご参加ありがとうございました。',
    '結果を保存',
    'ローカルのみ · ファイルを共有するまで、このブラウザに保存されます。',
    '一時停止中',
    '前回の続き',
    '端末の記録を削除',
    '進行役',
    'その他',
    '選択してください',
    '新規開始',
    '完了',
    '研究用サーバーに送信',
    '送信済み',
    '送信できません。保存するか再試行してください。',
    '端末に一時保存されます。終了時に送信するか選べます。',
    '保存できません。ページを閉じないでください。',
  ],
  KR: [
    '환영합니다',
    '몇 가지 상황이 제시됩니다. 선택하기 전에 관련 정보를 살펴볼 수 있습니다.',
    '모국어',
    '사용 가능한 다른 언어',
    '상황마다 언어를 무작위로 선택',
    '허용 언어 · 선택하지 않으면 한 언어로 진행',
    '참여에 동의합니다. 언어 설정, 선택, 상호작용 및 시간이 기록됩니다. 언제든지 중단할 수 있습니다.',
    '시작',
    '상황',
    '정보 확인',
    '어떻게 하시겠습니까?',
    '일시 정지',
    '계속',
    '종료',
    '참여해 주셔서 감사합니다.',
    '결과 저장',
    '로컬 전용 · 파일을 공유할 때까지 이 브라우저에 저장됩니다.',
    '일시 정지됨',
    '이어서 진행',
    '로컬 기록 삭제',
    '진행자',
    '기타',
    '선택해 주세요',
    '새로 시작',
    '완료',
    '연구 서버에 제출',
    '제출 완료',
    '제출 실패. 저장하거나 다시 시도하세요.',
    '기기에 임시 저장되며 마지막에 제출 여부를 정합니다.',
    '저장할 수 없습니다. 페이지를 닫지 마세요.',
  ],
};
let native = 'EN',
  others = [],
  pool = [],
  dynamic = false,
  ui = 'EN',
  t0 = 0,
  hover = null,
  packet = null,
  paused = false;
const W = (i) => words[ui][i],
  clock = () => performance.now() / 1000;
const remote = () =>
  release
    ? release.mode === 'server'
    : !hosted &&
      participantOnly &&
      typeof embeddedStudy === 'undefined' &&
      params.has('collect') &&
      /^https?:$/.test(location.protocol);
async function fingerprint() {
  const bytes = new TextEncoder().encode(JSON.stringify(study));
  const hash = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), (x) => x.toString(16).padStart(2, '0')).join('');
}
const slot = () =>
  JSON.stringify(['stage2', releaseId, study.id, study.version, remote(), participantOnly]);
const hero = (title, body) =>
  '<div class="hero"><div><div class="eyebrow">' +
  W(20) +
  '</div><h1>' +
  esc(title) +
  '</h1><p>' +
  esc(body) +
  '</p></div>' +
  (study.host
    ? '<img alt="' + W(20) + '" src="' + esc(study.portraits?.host?.base || media.guide) + '">'
    : '') +
  '</div>';
function toggle(list, l) {
  if (list.includes(l)) list.splice(list.indexOf(l), 1);
  else list.push(l);
}
async function setup() {
  if (!valid()) return;
  if (!crypto.subtle) {
    toast('Use HTTPS or localhost for the experiment.');
    return;
  }
  ui = plan(study, native, others, [])[0].assigned_language;
  document.documentElement.lang = { JP: 'ja', KR: 'ko' }[ui] || ui.toLowerCase();
  if (release && !release.repeat && get('finished.' + releaseId)) {
    layout(hero(W(14), W(24)), true);
    return;
  }
  const saved = isDemo() ? null : get(slot()),
    savedMatches = saved && saved.studyKey === (await fingerprint());
  if (saved && !savedMatches) {
    toast('A different revision is saved. Load its original study file to resume.');
  }
  const boxes = (items, key, list) =>
    '<div class="row">' +
    items
      .map(
        (l) =>
          '<label><input type="checkbox" ' +
          checked(list.includes(l)) +
          ' onchange="toggle(' +
          key +
          ",'" +
          l +
          '\');setup()">' +
          languages[l] +
          '</label>',
      )
      .join('') +
    '</div>';
  others = others.filter((l) => l !== native);
  const known = [native, ...others].filter((l) => Object.hasOwn(languages, l));
  pool = pool.filter((l) => known.includes(l));
  if (!others.length) dynamic = false;
  const resume = savedMatches ? btn(W(18), 'restore()') : '';
  layout(
    hero(W(0), W(1)) +
      `<section class="card"><div class="spread"><h2>${esc(study.title)}</h2>${!release && participantOnly && typeof embeddedStudy === 'undefined' ? '<label class="button">.htoj<input type="file" hidden onchange="loadStudy(this)"></label>' : ''}</div>
 ${saved ? '<div class="notice row">' + resume + btn(W(19), 'discard()') + '</div>' : ''}
 <label>${W(2)} <select id="native" onchange="native=this.value;setup()">${langs(native)}<option value="OTHER" ${native === 'OTHER' ? 'selected' : ''}>${W(21)}</option></select></label>
 <h3>${W(3)}</h3>${boxes(
   Object.keys(languages).filter((l) => l !== native),
   'others',
   others,
 )}
 ${others.length ? '<label><input id="dynamic" type="checkbox" ' + checked(dynamic) + ' onchange="dynamic=this.checked;setup()">' + W(4) + '</label>' : ''}
 ${dynamic ? '<div class="info">' + W(5) + boxes(known, 'pool', pool) + '</div>' : ''}
 <hr>${beforeStudy()}
 <div class="row"><button ${isDemo() ? '' : 'disabled'} class="primary" id="start" onclick="start()">${W(7)}</button>
 ${isDemo() ? '' : btn(P('Decline'), 'decline()', 'quiet')}</div></section>`,
    true,
  );
  const author =
    { EN: 'Author', ZH: '作者信息', JP: '作者情報', KR: '제작자 정보', DE: 'Autor', PL: 'Autor' }[
      ui
    ] || 'Author';
  $('header').insertAdjacentHTML(
    'beforeend',
    `
    <button class="authorBook" aria-label="${author}" title="${author}" popovertarget="authorCard">
      <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true">
        <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>
        <path d="M5 9q2-.5 4 .5M15 9.5q2-1 4-.5"/>
      </svg>
    </button>
    <div popover id="authorCard"><strong>Xinbo Gao</strong><a href="mailto:simplegao4213@gmail.com">simplegao4213@gmail.com</a></div>`,
  );
}
function discard() {
  if (confirm(W(19) + '?')) {
    save(slot(), null);
    setup();
  }
}
function snapshot() {
  if (rehearsal || isDemo() || activeRun?.submitted) return;
  if (!save(slot(), { packet, activeRun, studyKey: session().study_hash })) toast(W(29));
}
async function restore() {
  unlock();
  const saved = get(slot());
  if (!saved || saved.studyKey !== (await fingerprint())) return;
  packet = saved.packet;
  activeRun = saved.activeRun;
  applyPreferences(activeRun.preferences);
  ui = activeRun.ui;
  paused = false;
  native = packet.profile.native_language;
  others = [...packet.profile.secondary_languages];
  pool = [...session().pool];
  dynamic = pool.length > 0;
  if (session().status === 'complete') {
    done();
    return;
  }
  log('resume_session');
  enterScene(true);
}
function session() {
  return packet.current_session;
}
async function start() {
  if (!$('#start') || $('#start').disabled || (!isDemo() && !$('#agree')?.checked)) return;
  unlock();
  if (!isDemo() && get(slot())) {
    if (!confirm(W(19) + '?')) return;
    if (!save(slot(), null)) {
      toast(W(29));
      return;
    }
  }
  $('#start').disabled = true;
  const trigger = $('#start');
  const hash = await fingerprint();
  if (!trigger.isConnected || (!isDemo() && !$('#agree')?.checked)) return;
  const selected = dynamic ? [...pool] : [];
  const profile = {
    user_uuid: uid(),
    subject_id: 'P_' + uid().slice(0, 10),
    native_language: native,
    secondary_languages: [...others],
    locked_game_language: ui,
    is_multilingual: others.length > 0,
  };
  packet = {
    schema_version: 2,
    profile,
    current_session: {
      study_id: study.id,
      study_version: study.version,
      study_hash: hash,
      client: 'browser-stage',
      session_id: uid(),
      session_start: now(),
      status: 'incomplete',
      consent_version: releaseId ? 'release-' + releaseId : 'demo-1',
      release_id: releaseId || undefined,
      collection: remote() ? 'server' : 'local',
      dynamic_requested: dynamic,
      pool: selected,
      assignment: plan(study, native, others, selected),
      events: [],
    },
  };
  applyPreferences();
  activeRun = { i: 0, phase: 'primary', ui };
  paused = false;
  if (!isDemo()) {
    const s = session();
    s.consented_at = s.session_start;
    s.sheet_version = study.ethics?.version || s.consent_version;
    s.sheet_language = study.ethics ? policyLang(ui) : ui;
    s.events.push({
      event_type: 'consent',
      timestamp: s.consented_at,
      target_id: s.sheet_language,
      duration_sec: 0,
    });
  }
  log('session_start');
  interlude('intro');
}
function assignment() {
  return session().assignment[activeRun.i];
}
function log(event_type, target_id = '', duration_sec = 0, fields = {}) {
  if (isDemo() || !activeRun || activeRun.submitted || session().status === 'complete') return;
  session().events.push({
    timestamp: now(),
    event_type,
    target_id,
    duration_sec: Math.round(duration_sec * 1000) / 1000,
    ...(event_type === 'session_start'
      ? {}
      : activeRun.interlude
        ? { extra_data: activeRun.interlude }
        : assignment()),
    ...fields,
  });
  snapshot();
}
function begin() {
  activeRun.phase = 'primary';
  activeRun.ink = '';
  activeRun.final = '';
  session().route ??= [];
  session().route.push(assignment());
  log('trial_start');
  enterScene();
}
function leave() {
  if (activeRun?.sending) return;
  if (activeRun && !activeRun.submitted && session().status !== 'complete' && !confirm(W(13) + '?'))
    return;
  closeDetail();
  closeHover();
  log('exit');
  activeRun = null;
  paused = false;
  document.documentElement.lang = 'en';
  go(page);
}
let detailOpen = null;
function closeDetail() {
  if (detailOpen) {
    const d = detailOpen;
    detailOpen = null;
    log('info_visible', d.id, clock() - d.time);
  }
}
function closeHover() {
  if (hover) {
    const h = hover;
    hover = null;
    log('hover', h.id, clock() - h.time);
  }
}
function track(el, id) {
  el.onpointerenter = (e) => {
    if (e.pointerType === 'mouse') {
      closeHover();
      hover = { id, time: clock() };
    }
  };
  el.onpointerleave = closeHover;
}
function stopRun() {
  log('exit');
  activeRun = null;
  paused = false;
  setup();
}
function seeRun() {
  const result = packet;
  activeRun = null;
  document.documentElement.lang = 'en';
  page = 'Analysis';
  replaceData([result]);
}
function done() {
  if (release && !release.repeat && !remote()) save('finished.' + releaseId, true);
  layout(
    hero(W(14), W(24)) +
      '<section class="card">' +
      afterStudy() +
      (isDemo() ? '' : '<p class="small">' + (remote() ? P(modeNames.server) : W(16)) + '</p>') +
      '<div class="row">' +
      (remote()
        ? '<button class="primary" id="submit" onclick="submitRun(this)">' + W(25) + '</button>'
        : '') +
      (isDemo() ? '' : btn(W(15), 'saveResult()', remote() ? 'quiet' : 'primary')) +
      (isDemo()
        ? ''
        : btn(
            P(activeRun.attempted ? 'Clear local copy' : 'Discard answers'),
            'discardAnswers()',
            'quiet',
          )) +
      ((!release || release.repeat) && !remote() ? btn(W(23), 'stopRun()') : '') +
      (participantOnly ? '' : btn('Inspect results', 'seeRun()')) +
      '</div>' +
      (activeRun.attempted
        ? '<p role="status">' +
          P('Submission unconfirmed. Retry or check with the study team.') +
          '</p>' +
          receiptPanel()
        : '') +
      '</section>',
    true,
  );
}
function saveResult() {
  download(session().session_id + '.json', JSON.stringify(packet, null, 2));
}
async function submitRun(b) {
  if (
    !remote() ||
    !activeRun ||
    activeRun.submitted ||
    activeRun.sending ||
    session().status !== 'complete'
  )
    return;
  const policy = releaseId && study.ethics;
  if (policy?.window) activeRun.code ??= uid();
  activeRun.attempted = true;
  snapshot();
  activeRun.sending = true;
  document.querySelectorAll('button').forEach((el) => (el.disabled = true));
  try {
    const r = await fetch(releaseId ? api + releaseId + '/responses' : './responses', {
      method: 'POST',
      redirect: 'error',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(policy ? { record: packet, code: activeRun.code } : packet),
      signal: AbortSignal.timeout(30000),
    });
    const result = await r.json();
    if (!r.ok || result.session_id !== session().session_id) throw Error();
    const receipt = receiptPanel(result.withdraw_until);
    const cleared = save(slot(), null);
    if (releaseId && !release.repeat) save('finished.' + releaseId, true);
    layout(
      hero(W(14), W(26)) +
        '<section class="card">' +
        receipt +
        (!release || release.repeat ? btn(W(23), 'stopRun()') : '') +
        '</section>',
      true,
    );
    activeRun.sending = false;
    packet = null;
    activeRun = { code: activeRun.code, submitted: true };
    if (!cleared) toast(W(29));
  } catch {
    activeRun.sending = false;
    done();
  }
}
window.addEventListener('blur', () => {
  if (activeRun && !paused) {
    closeHover();
    log('blur');
  }
});
window.addEventListener('focus', () => {
  if (activeRun && !paused) log('focus');
});
function sample() {
  ++refreshSerial;
  viewedRelease = null;
  filterLanguage = filterTrial = '';
  let seed = 20261224;
  function rnd() {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  uploads = Array.from({ length: 100 }, (_, i) => {
    const events = [],
      assignment = plan(example, 'EN', ['DE'], ['EN', 'DE'], rnd);
    let time = Date.UTC(2026, 0, 1, 9, i * 10);
    const stamp = () => new Date(time).toISOString(),
      start = stamp();
    assignment.forEach((a, j) => {
      const c = example.cases[j],
        t = c.translations[a.presented_language];
      function event(event_type, target_id, duration_sec, extra = {}) {
        time += duration_sec * 1000;
        events.push({ ...a, timestamp: stamp(), event_type, target_id, duration_sec, ...extra });
      }
      event('trial_start', c.id, 0);
      if (rnd() < 0.65) event('investigate_object', t.details[0].id, 2);
      const k = Math.floor(rnd() * 3);
      event(
        'choice_made',
        t.labels[k],
        +(2 + 15 * rnd()).toFixed(2),
        decision(c, ['a', 'b', 'coin'][k]),
      );
      if (k === 2) {
        const pick = rnd() < 0.5 ? 0 : 1;
        event('choice_made', t.follow[pick], 3, decision(c, ['accept', 'reject'][pick]));
      }
      event('trial_end', c.id, 0);
    });
    return {
      schema_version: 2,
      profile: {
        user_uuid: 'simulation',
        subject_id: 'demo' + i,
        native_language: 'EN',
        secondary_languages: ['DE'],
      },
      current_session: {
        session_id: 'demo' + i,
        client: 'simulation',
        study_id: example.id,
        study_version: example.version,
        simulated: true,
        session_start: start,
        session_end: stamp(),
        status: 'complete',
        assignment,
        events,
      },
    };
  });
  tab = 'Summary';
  analysis();
}
let data,
  filterLanguage = '',
  filterTrial = '';
function table(rows) {
  if (!rows.length) return '<p class="small">No rows in this view.</p>';
  const cols = Object.keys(rows[0]);
  return (
    '<div class="scroll"><table><thead><tr>' +
    cols.map((k) => '<th>' + esc(k.replaceAll('_', ' ')) + '</th>').join('') +
    '</tr></thead><tbody>' +
    rows
      .slice(0, 300)
      .map(
        (row) => '<tr>' + cols.map((k) => '<td>' + esc(row[k] ?? '—') + '</td>').join('') + '</tr>',
      )
      .join('') +
    '</tbody></table></div>' +
    (rows.length > 300
      ? '<small>First 300 rows shown. Download includes all rows in this view.</small>'
      : '')
  );
}
function analysis() {
  data = analyse(uploads);
  data.Summary = summary(data.trials);
  const demo = data.sessions.some((s) => s.source === 'simulation');
  const tabs = ['Summary', 'participants', 'sessions', 'trials', 'events', 'issues'];
  layout(`<div class="spread"><h1>Analysis</h1><div class="row">
 <label class="button">Import CSV / JSON<input type="file" accept=".csv,.json" multiple hidden onchange="importData(this)"></label>
 ${hosted ? '' : btn('Sync local inbox', 'inbox()')}${btn('Try simulated data', 'sample()', 'primary')}</div></div>
 <details class="card"><summary>Connect Google Forms · read only</summary>
 <p>Use your own Google OAuth web client ID and form ID. Authorize this origin in Google Cloud. Studio keeps the token in memory for this request. Each refresh replaces this view.</p>
 ${field('OAuth web client ID', 'googleClient', get('googleClient') || '')}${field('Form ID', 'formId', get('formId') || '')}${btn('Authorize & refresh', 'syncForms()')}</details>
 ${demo ? '<div class="notice">Simulated observations · for demonstration only. No participant data.</div>' : ''}
 <div class="stats">${['participants', 'sessions', 'trials', 'issues'].map((k) => '<div class="card"><div class="eyebrow">' + k + '</div><div class="number">' + data[k].length + '</div></div>').join('')}</div>
 <section class="card"><div class="tabs">${tabs.map((k) => btn(k[0].toUpperCase() + k.slice(1), "changeTab('" + k + "')", tab === k ? 'active' : '')).join('')}</div>
 ${ownerActions()}<div id="view"></div></section><div class="row">${btn('Print report', 'window.print()')}${btn('R analysis script', 'rScript()')}${btn('Clear view', 'replaceData([])', 'quiet')}</div>
 <p class="small">Imports replace the view. Each session ID is counted once. Tables retain interrupted and incomplete records for review. Inspect issues before analysis.</p>`);
  renderView();
}
function changeTab(k) {
  tab = k;
  analysis();
}
let visible = [];
function renderView() {
  const filterable = ['trials', 'Summary', 'events'].includes(tab);
  const options = (key, current) =>
    [...new Set(data.trials.map((t) => t[key]).filter(Boolean))]
      .map((x) => '<option ' + (x === current ? 'selected' : '') + '>' + esc(x) + '</option>')
      .join('');
  visible = data[tab].filter(
    (t) =>
      !filterable ||
      ((!filterLanguage || (t.language || t.presented_language) === filterLanguage) &&
        (!filterTrial || t.trial_id === filterTrial)),
  );
  const bars = visible
    .map((t) =>
      tab === 'Summary'
        ? '<div class="spread"><span>' +
          esc(
            [t.study, t.version, t.client, t.revision.slice(0, 8), t.trial_id, t.language].join(
              ' · ',
            ),
          ) +
          '</span><span><meter value="' +
          t.final_a / (t.n || 1) +
          '"></meter> ' +
          t.final_a +
          ' / ' +
          t.n +
          '</span></div>'
        : '',
    )
    .join('');
  $('#view').innerHTML =
    `<div class="spread" style="margin:16px 0"><div class="row">${filterable ? '<select aria-label="Language" onchange="filterLanguage=this.value;renderView()"><option value="">All languages</option>' + options('language', filterLanguage) + '</select><select aria-label="Case" onchange="filterTrial=this.value;renderView()"><option value="">All cases</option>' + options('trial_id', filterTrial) + '</select>' : ''}</div>${btn('Download CSV', 'exportTable()')}</div>` +
    (tab === 'Summary' && visible.length
      ? '<h3>Final choice A · completed decisions</h3>' +
        bars +
        '<p class="small">Median primary latency in seconds excludes flagged interruptions. Counts include completed decisions in partial sessions. No automatic exclusion of flagged sessions.</p>'
      : '') +
    table(visible);
  translateUI($('#view'));
}
function exportTable() {
  if (viewedRelease) return refreshHosted(viewedRelease, downloadTable);
  downloadTable();
}
function downloadTable() {
  if (visible.length) download(tab + '.csv', '\ufeff' + csv(visible), 'text/csv');
  else toast('No rows to export.');
}
function replaceData(rows, id = null) {
  ++refreshSerial;
  viewedRelease = id;
  uploads = rows;
  filterLanguage = filterTrial = '';
  tab = 'Summary';
  analysis();
}
async function importData(input) {
  try {
    const rows = [];
    for (const f of input.files) rows.push(...parseData(await f.text()));
    if (!rows.length) throw Error('No session JSON found.');
    replaceData(rows);
  } catch (e) {
    toast(e.message);
  }
}
async function inbox() {
  if (location.protocol === 'file:') {
    toast('Use the local server with --collect for an inbox.');
    return;
  }
  try {
    const r = await fetch('./inbox', { cache: 'no-store' });
    if (!r.ok) throw Error();
    replaceData(await r.json());
  } catch {
    toast('Start the local server with --collect to use the inbox.');
  }
}
async function syncForms() {
  const value = (k) => $('[data-key="' + k + '"]').value.trim();
  if (location.protocol === 'file:') {
    toast('Run Studio on localhost to use Google sign-in.');
    return;
  }
  const client = value('googleClient'),
    id = value('formId');
  if (!/^[\w.-]+\.apps\.googleusercontent\.com$/.test(client) || !validForm(id)) {
    toast('Check the client ID and form ID.');
    return;
  }
  save('formId', id);
  save('googleClient', client);
  const login = () =>
    google.accounts.oauth2
      .initTokenClient({
        client_id: client,
        scope: 'https://www.googleapis.com/auth/forms.responses.readonly',
        callback: async (token) => {
          try {
            if (!token.access_token) throw Error('Authorization failed.');
            const records = [];
            let next = '';
            do {
              const r = await fetch(
                'https://forms.googleapis.com/v1/forms/' +
                  id +
                  '/responses?pageSize=100' +
                  (next ? '&pageToken=' + encodeURIComponent(next) : ''),
                { headers: { Authorization: 'Bearer ' + token.access_token }, redirect: 'error' },
              );
              if (!r.ok) throw Error('Forms API returned ' + r.status);
              const body = await r.json();
              for (const response of body.responses || []) {
                const answers = Object.values(response.answers || {}).flatMap(
                  (x) => x.textAnswers?.answers || [],
                );
                const payload = answers
                  .map((x) => {
                    try {
                      return JSON.parse(x.value);
                    } catch {
                      return null;
                    }
                  })
                  .find((x) => x?.current_session);
                records.push(payload || null);
              }
              next = body.nextPageToken;
            } while (next);
            replaceData(records);
          } catch (e) {
            toast(e.message);
          }
        },
      })
      .requestAccessToken();
  if (window.google?.accounts?.oauth2) login();
  else {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.onload = () => toast('Google sign-in loaded. Click Authorize & refresh again.');
    s.onerror = () => toast('Unable to load Google sign-in. Import CSV instead.');
    document.head.append(s);
  }
}
const validForm = (s) => /^[\w-]+$/.test(s);
function rScript() {
  download(
    'review.R',
    `# Download unfiltered trials.csv and sessions.csv into the working directory.
# Review issues and pre-register exclusions before inference.
t <- read.csv("trials.csv", fileEncoding="UTF-8-BOM", stringsAsFactors=FALSE)
s <- read.csv("sessions.csv", fileEncoding="UTF-8-BOM", stringsAsFactors=FALSE)
stopifnot(!anyDuplicated(s$session_id))
z <- subset(t, session_id %in% s$session_id[s$status == "complete"] & final_choice %in% c("a","b"))
print(with(z, table(study, version, source, client, trial_id, language, final_choice)))
# Exploratory random-intercept model, one study/version only.
# Inspect replication, language support by case and convergence before interpretation.
if (nrow(z) && length(unique(z$study))==1 && length(unique(z$version))==1 &&
    length(unique(z$revision))==1 && length(unique(z$client))==1 &&
    all(z$source=="import") && length(unique(z$language))>1 &&
    length(unique(z$trial_id))>1 && length(unique(z$final_choice))==2 &&
    anyDuplicated(z$participant)>0 && requireNamespace("lme4",quietly=TRUE)) {
  z$chose_a <- as.integer(z$final_choice == "a")
  fit <- lme4::glmer(chose_a ~ factor(language) + factor(trial_id) +
         (1|participant), data=z, family=binomial)
  print(summary(fit))
  print(lme4::isSingular(fit))
}
`,
    'text/plain',
  );
}
if (launch.has('withdraw')) withdrawalPage();
else if (participantOnly) {
  if (typeof embeddedStudy !== 'undefined') study = embeddedStudy;
  openLink();
} else if (get('draft')?.onDisk) {
  diskDraft()
    .then((data) => {
      study = validate(data, true);
    })
    .catch(() => toast('Incomplete draft. Import an exported copy to recover it.'))
    .finally(designer);
} else designer();
