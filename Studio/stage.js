'use strict';
// Director and Experiment use one Ink flow. Researcher-entered text stays out of
// the Ink source so punctuation, translations and data cannot change control flow.
const roles = ['host', 'participant', 'narrator', 'aide', 'witness', 'clerk', 'none'];
const places = ['left', 'right', 'off'];
const musicKeys = ['off', 'intro', 'trolley', 'heinz', 'convoy', 'ending'];
const stageTerms = {
  EN: [
    'Participant',
    'Scene',
    'Assistant',
    'Witness',
    'Clerk',
    'History',
    'Music',
    'Effects',
    'Text speed',
    'Text size',
    'Full screen',
    'Back',
    'Next',
    'Show choices',
    'Recorded',
    'Review the situation',
    'Close',
    'Investigate',
    'Continue',
    'Decision',
  ],
  ZH: [
    '参与者',
    '情境',
    '助理',
    '目击者',
    '记录员',
    '回顾',
    '音乐',
    '音效',
    '文字速度',
    '字号',
    '全屏',
    '返回',
    '下一句',
    '显示选项',
    '选择已记录',
    '回顾情境',
    '关闭',
    '调查',
    '继续',
    '决定',
  ],
  JP: [
    '参加者',
    '場面',
    '助手',
    '目撃者',
    '書記',
    '履歴',
    '音楽',
    '効果音',
    '文字速度',
    '文字サイズ',
    '全画面',
    '戻る',
    '次へ',
    '選択肢を表示',
    '記録しました',
    '場面を確認',
    '閉じる',
    '調べる',
    '続ける',
    '判断',
  ],
  KR: [
    '참여자',
    '장면',
    '조수',
    '목격자',
    '기록원',
    '기록',
    '음악',
    '효과음',
    '글자 속도',
    '글자 크기',
    '전체 화면',
    '뒤로',
    '다음',
    '선택지 보기',
    '기록됨',
    '상황 검토',
    '닫기',
    '조사',
    '계속',
    '결정',
  ],
  DE: [
    'Teilnehmer',
    'Szene',
    'Assistenz',
    'Zeuge',
    'Protokoll',
    'Verlauf',
    'Musik',
    'Effekte',
    'Lesetempo',
    'Schriftgröße',
    'Vollbild',
    'Zurück',
    'Weiter',
    'Auswahl zeigen',
    'Gespeichert',
    'Situation ansehen',
    'Schließen',
    'Untersuchen',
    'Fortfahren',
    'Entscheidung',
  ],
  PL: [
    'Uczestnik',
    'Scena',
    'Asystent',
    'Świadek',
    'Sekretarz',
    'Historia',
    'Muzyka',
    'Efekty',
    'Tempo tekstu',
    'Rozmiar tekstu',
    'Pełny ekran',
    'Wróć',
    'Dalej',
    'Pokaż wybór',
    'Zapisano',
    'Przejrzyj sytuację',
    'Zamknij',
    'Sprawdź',
    'Kontynuuj',
    'Decyzja',
  ],
};
function direction(c) {
  return {
    music: 'off',
    speed: 20,
    transition: 'dissolve',
    speaker: 'host',
    position: 'right',
    ...c.direction,
  };
}
function parts(s) {
  return (s || '')
    .split(/\r?\n/)
    .map((x) => x.trim())
    .filter(Boolean);
}
function makePlay(c, t, lang) {
  const lines = {},
    dir = direction(c);
  function beats(group, text, role) {
    return parts(text)
      .map((body, i) => {
        const key = group + '_' + i;
        const cue = t.cues?.[key] || {};
        const speaker = cue.speaker || role;
        lines[key] = {
          body,
          motion: cue.motion || 'Still',
          speaker,
          position: cue.position || dir.position,
          expression: cue.expression || 'default',
          sound: cue.sound || 'off',
          speed: cue.speed ?? dir.speed,
          backdrop: cue.backdrop || 'base',
          music: cue.music || 'keep',
        };
        return key;
      })
      .join('\n');
  }
  const intro = beats('opening', t.prompt, dir.speaker);
  const investigations = t.details.map((d, j) => ({
    id: 'inspect_' + j,
    beats: beats('info' + j, d.body, 'participant'),
  }));
  const replay = t.replay
    ? parts(t.prompt)
        .map((_, i) => 'opening_' + i)
        .slice(-t.replay)
        .join('\n')
    : '';
  const hasCoin = c.outcome !== 'none';
  const option = (code, target) => '+ [' + code + ']\n    -> ' + target + '\n';
  let script = '-> opening\n=== opening ===\n' + intro + '\n-> hub\n=== hub ===\n';
  for (const x of investigations) script += option(x.id, 'read_' + x.id);
  script += option('a', 'result_a') + option('b', 'result_b');
  if (hasCoin) script += option('coin', 'flip');
  for (const x of investigations)
    script += '=== read_' + x.id + ' ===\n' + x.beats + '\n' + replay + '\n-> hub\n';
  if (hasCoin) {
    const coin = beats('coin', t.coin, 'host').split('\n');
    coin.splice(coin.length > 1 ? 1 : 0, 0, 'toss');
    script +=
      '=== flip ===\n' +
      coin.join('\n') +
      '\n' +
      option('accept', c.outcome === 'heads' ? 'result_a' : 'result_b') +
      option('reject', c.outcome === 'heads' ? 'result_b' : 'result_a');
  }
  for (const id of ['a', 'b']) {
    script +=
      '=== result_' +
      id +
      ' ===\n' +
      beats('after' + id, t['after' + id] || stageTerms[lang][14], 'host') +
      '\n-> END\n';
  }
  return { script, lines };
}
function checkDirection(c, t) {
  const d = direction(c);
  if (
    !musicKeys.includes(d.music) ||
    !['cut', 'dissolve', 'slide'].includes(d.transition) ||
    !places.includes(d.position) ||
    !roles.includes(d.speaker) ||
    ![0, 20, 50, 100].includes(d.speed)
  )
    throw Error('Check stage settings.');
  if (t.replay != null && (!Number.isInteger(t.replay) || t.replay < 0 || t.replay > 1000))
    throw Error('Invalid return dialogue.');
  if (![t.aftera, t.afterb].every((s) => s == null || typeof s === 'string'))
    throw Error('Invalid outcome text.');
  for (const cue of Object.values(t.cues || {})) {
    if (
      !roles.includes(cue.speaker || 'host') ||
      !places.includes(cue.position || 'off') ||
      !['default', 'close', 'alternate'].includes(cue.expression || 'default') ||
      !['off', 'bell', 'coin', 'click'].includes(cue.sound || 'off') ||
      !['keep', ...musicKeys].includes(cue.music || 'keep') ||
      !['base', 'trolley', 'heinz', 'convoy', 'blank'].includes(cue.backdrop || 'base') ||
      ![0, 20, 50, 100].includes(cue.speed ?? 20)
    )
      throw Error('Invalid line direction.');
  }
}
// Move only the rehearsal engine to the relevant decision. Ink still resolves
// the scripted toss and accept/reject branches exactly as in a participant run.
function previewPath(engine, token) {
  const choose = (name) => {
    while (engine.canContinue) engine.Continue();
    const item = engine.currentChoices.find((x) => x.text === name);
    if (!item) throw Error('Invalid preview choice');
    engine.ChooseChoiceIndex(item.index);
  };
  if (token === 'accept' || token === 'reject') choose('coin');
  choose(token);
}
if (typeof module !== 'undefined')
  module.exports = {
    makePlay,
    checkDirection,
    previewPath,
    guardStage,
    readPreferences,
    applyPreferences,
  };

let rehearsal = false,
  storyEngine = null,
  cues = {},
  drawFrame,
  waitTimer,
  advanceAction = null,
  resumeText = null,
  stageClock = 0,
  editorView;
let speedOverride = null,
  scale = 1,
  soundOn = true,
  musicLevel = 0.23,
  fxLevel = 0.45,
  fxContext;
const soundtrack = { bg: null, key: '', effect: null };
function music(key) {
  if (key === 'keep') return;
  if (soundtrack.key !== key) {
    soundtrack.bg?.pause();
    soundtrack.key = key;
    soundtrack.bg = key === 'off' ? null : new Audio(media[key]);
  }
  const bg = soundtrack.bg;
  if (!bg) return;
  bg.loop = true;
  bg.volume = musicLevel;
  if (soundOn && !paused) bg.play().catch(() => {});
  else bg.pause();
}
function effect(name) {
  if (!soundOn || paused || name === 'off') return;
  if (name === 'click') {
    if (!fxContext) return;
    const osc = fxContext.createOscillator(),
      amp = fxContext.createGain(),
      time = fxContext.currentTime;
    osc.frequency.value = 622;
    osc.frequency.exponentialRampToValueAtTime(440, time + 0.05);
    amp.gain.value = 0.09 * fxLevel;
    amp.gain.exponentialRampToValueAtTime(0.0001, time + 0.07);
    osc.connect(amp).connect(fxContext.destination);
    osc.start();
    osc.stop(time + 0.08);
  } else {
    soundtrack.effect?.pause();
    const s = (soundtrack.effect = new Audio(media[name]));
    s.volume = fxLevel;
    s.play().catch(() => {});
  }
}
function unlock() {
  if (window.AudioContext) {
    fxContext ??= new AudioContext();
    fxContext.resume().catch(() => {});
  }
}

let contrast = false,
  still = false;
function reducedMotion() {
  return still || matchMedia('(prefers-reduced-motion: reduce)').matches;
}
function readPreferences() {
  return { soundOn, musicLevel, fxLevel, scale, speedOverride, contrast, still };
}
function applyPreferences(p = {}) {
  const bounded = (v, min, max, fallback) => (Number.isFinite(v) && v >= min && v <= max ? v : fallback);
  soundOn = p.soundOn !== false;
  musicLevel = bounded(p.musicLevel, 0, 1, 0.23);
  fxLevel = bounded(p.fxLevel, 0, 1, 0.45);
  scale = bounded(p.scale, 0.85, 1.35, 1);
  speedOverride = [0, 20, 50, 100].includes(p.speedOverride) ? p.speedOverride : null;
  contrast = p.contrast === true;
  still = p.still === true;
}
function updateStage() {
  const stage = $('.stage');
  stage.classList.toggle('highContrast', contrast);
  stage.classList.toggle('lowMotion', still);
  stage.style.setProperty('--scale', scale);
  const audio = $('#audio');
  audio.textContent = soundOn ? '♫' : '× ♫';
  audio.setAttribute('aria-pressed', String(soundOn));
}
function toggleAudio() {
  unlock();
  soundOn = !soundOn;
  updateStage();
  music(soundtrack.key);
  if (!soundOn) soundtrack.effect?.pause();
  for (const clip of feedbackAudio) if (clip.tagName === 'AUDIO') clip.muted = !soundOn;
  activeRun.preferences = readPreferences();
  snapshot();
}

// A release over the same element still generates a click after a drag.
// Ignore only that pointer click. Keyboard activation and dialog sliders stay native.
function guardStage(stage) {
  let start = null,
    dragged = false;
  function move(e) {
    if (start && start.id === e.pointerId && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8)
      dragged = true;
  }
  stage.addEventListener(
    'pointerdown',
    (e) => {
      if (e.isPrimary === false) return;
      dragged = false;
      start = e.target.closest('dialog') ? null : { id: e.pointerId, x: e.clientX, y: e.clientY };
    },
    true,
  );
  stage.addEventListener('pointermove', move, true);
  stage.addEventListener('pointerup', move, true);
  stage.addEventListener(
    'pointercancel',
    () => {
      start = null;
      dragged = false;
    },
    true,
  );
  stage.addEventListener(
    'click',
    (e) => {
      if (dragged && e.detail > 0 && !e.target.closest('dialog')) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      start = null;
      dragged = false;
    },
    true,
  );
  stage.addEventListener('dragstart', (e) => {
    if (!e.target.closest('dialog')) e.preventDefault();
  });
}
const settingsIcon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
<path d="M10 2h4l.6 2.6 1.9.8 2.3-1.3 2.8 2.9-1.3 2.2.8 1.9 2.1.5v3.9l-2.4.6-.8 1.8 1.2 2.2-2.8 2.8-2.2-1.3-1.9.8-.6 2.4H10l-.6-2.4-1.9-.8-2.2 1.3-2.8-2.8 1.3-2.2-.8-1.9-2.4-.6v-4l2.4-.6.8-1.9-1.3-2.2 2.8-2.8 2.2 1.3 1.9-.8z" transform="translate(1.3 .3) scale(.89)"/>
<circle cx="12" cy="12" r="3.8"/></svg>`;
function settingsPanel(d) {
  const { l, v, w } = chapter(),
    label = (k) => T(k, l);
  const range = (key, title, min, max, step, value) =>
    `<label class="level"><span>${title}</span><input aria-label="${title}" type="range" name="${key}" min="${min}" max="${max}" step="${step}" value="${value}"><output></output></label>`;
  const toggle = (key, title, value) =>
    `<label class="prefSwitch">${title}<input type="checkbox" name="${key}" ${value ? 'checked' : ''}></label>`;
  const system = matchMedia('(prefers-reduced-motion: reduce)').matches;
  d.classList.add('preferences');
  d.setAttribute('aria-labelledby', 'preferencesTitle');
  d.innerHTML = `<div class="prefHead"><h2 id="preferencesTitle">${label('Settings')}</h2><span>${w[17]}</span></div>
 <section>${toggle('mute', label('Mute all'), !soundOn)}
 ${range('music', v[6], 0, 100, 1, Math.round(musicLevel * 100))}
 ${range('fx', v[7], 0, 100, 1, Math.round(fxLevel * 100))}</section>
 <section>${range('size', v[9], 85, 135, 5, Math.round(scale * 100))}
 <label>${v[8]}<select name="speed">${['default', 0, 20, 50, 100].map((n, i) => `<option value="${n}" ${(speedOverride ?? 'default') === n ? 'selected' : ''}>${label(['Study default', 'Instant', 'Fast', 'Medium', 'Slow'][i])}</option>`).join('')}</select></label>
 ${toggle('contrast', label('High contrast'), contrast)}
 ${toggle('still', label('Reduce motion'), still || system)}
 <div class="typeSample">${label('Text preview')}</div></section>
 <div class="prefActions"><button class="defaults">${label('Reset settings')}</button><button class="primary" autofocus>${w[12]}</button></div>
 <button class="endRun">${rehearsal ? T('Exit preview') : w[13]}</button>`;
  const field = (k) => d.querySelector('[name="' + k + '"]');
  field('still').disabled = system;
  if (system) field('still').parentElement.title = label('System preference');
  const sync = () => {
    soundOn = !field('mute').checked;
    musicLevel = field('music').value / 100;
    fxLevel = field('fx').value / 100;
    scale = field('size').value / 100;
    speedOverride = field('speed').value === 'default' ? null : +field('speed').value;
    contrast = field('contrast').checked;
    if (!system) still = field('still').checked;
    for (const k of ['music', 'fx', 'size']) {
      const input = field(k);
      input.disabled = k !== 'size' && !soundOn;
      input.nextElementSibling.textContent = input.value + '%';
    }
    updateStage();
  };
  d.oninput = sync;
  d.onchange = sync;
  d.querySelector('.primary').onclick = () => d.close();
  d.querySelector('.endRun').onclick = () => d.close('stop');
  d.querySelector('.defaults').onclick = () => {
    applyPreferences();
    settingsPanel(d);
    d.querySelector('.defaults').focus();
  };
  sync();
}

function stopFrame() {
  stopFeedback();
  cancelAnimationFrame(drawFrame);
  clearTimeout(waitTimer);
  advanceAction = null;
  resumeText = null;
  closeHover();
  closeDetail();
}
let sceneSize;
function stopStage() {
  sceneSize?.disconnect();
  stopFrame();
  soundtrack.effect?.pause();
  music('off');
  document.body.classList.remove('inStage');
  storyEngine = null;
  paused = false;
}
function chapter() {
  if (activeRun.interlude) {
    const l = activeRun.ui,
      k = activeRun.interlude;
    return {
      c: {},
      l,
      t: { title: words[l][k === 'intro' ? 0 : 24] },
      w: words[l],
      v: stageTerms[l],
      dir: direction({}),
    };
  }
  const c = (rehearsal && editorView.audition) || study.cases[activeRun.i],
    l = assignment().presented_language;
  return { c, l, t: c.translations[l], w: words[l], v: stageTerms[l], dir: direction(c) };
}
function frame() {
  sceneSize?.disconnect();
  const { c, t, w, v, dir, l } = chapter();
  document.body.classList.remove('entry');
  document.body.classList.add('inStage');
  root.innerHTML = `<main class="stage ${activeRun.interlude ? 'interlude' : ''} ${dir.transition}" style="--scale:${scale}" lang="${{ JP: 'ja', KR: 'ko' }[l] || l.toLowerCase()}">
 <div class="hud">
 <div class="chapterTitle"><b>${activeRun.interlude ? 'HToJ' : w[8] + ' · ' + String(activeRun.i + 1).padStart(2, '0')}</b><h1>${esc(t.title)}</h1></div>
 <div class="stageControls">${rehearsal && editorView.audition ? '<small>' + esc(T('Preview only')) + '</small>' : ''}${rehearsal ? btn(T('Exit preview'), 'finishPreview()') : ''}
 <button onclick="toggleAudio()" id="audio" aria-label="${T('Sound enabled', l)}" title="${T('Sound enabled', l)}" aria-pressed="${soundOn}">${soundOn ? '♫' : '× ♫'}</button>
 <button title="${v[10]}" onclick="toggleScreen()">⛶</button>
 <button onclick="stageMenu(true)">${v[5]}</button>
 <button class="gear" onclick="stageMenu(false)" aria-haspopup="dialog" aria-label="${T('Settings', l)}" title="${T('Settings', l)} (Esc)">${settingsIcon}</button></div>
 </div><section class="viewport"><div class="landscape"></div><div class="cast"></div><div class="performance"></div></section>
 <section class="lower"></section></main>`;
  updateStage();
  guardStage($('.stage'));
  window.scrollTo(0, 0);
}
function toggleScreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(() => {});
}
function interlude(kind, restore = false) {
  const rows = parts(study.interludes?.[activeRun.ui]?.[kind]);
  if (!rows.length) {
    if (kind === 'intro') begin();
    else completeRun();
    return;
  }
  activeRun.interlude = kind;
  activeRun.track = kind;
  cues = Object.fromEntries(
    rows.map((body, i) => [
      kind + '_' + i,
      { speaker: 'host', position: 'right', speed: 20, body, music: 'keep', sound: 'off' },
    ]),
  );
  storyEngine = new inkjs.Compiler(Object.keys(cues).join('\n') + '\n-> END').Compile();
  frame();
  music(kind);
  if (restore) {
    storyEngine.state.LoadJson(activeRun.ink);
    paint(true);
  } else {
    activeRun.history = [];
    step();
  }
}
function completeRun() {
  stopStage();
  session().status = 'complete';
  session().session_end = now();
  snapshot();
  done();
}
function enterScene(restore = false) {
  if (restore && activeRun.interlude) {
    interlude(activeRun.interlude, true);
    return;
  }
  const { c, l, t, dir } = chapter();
  const play = makePlay(c, t, l);
  cues = play.lines;
  storyEngine = new inkjs.Compiler(play.script).Compile();
  if (restore && activeRun.ink) {
    storyEngine.state.LoadJson(activeRun.ink);
  } else {
    activeRun.history = [];
    activeRun.visited = [];
    activeRun.feedbackDone = false;
    activeRun.track = dir.music;
  }
  frame();
  music(activeRun.track);
  if (restore && activeRun.ink) paint(true);
  else step();
}
function recordState() {
  activeRun.ink = storyEngine.state.ToJson();
  snapshot();
}
function step() {
  stopFrame();
  if (!storyEngine.canContinue && !storyEngine.currentChoices.length) {
    finishCase();
    return;
  }
  let key = '';
  while (storyEngine.canContinue && !key) key = storyEngine.Continue().trim();
  if (!key && !storyEngine.currentChoices.length) {
    finishCase();
    return;
  }
  activeRun.key = key;

  if (key && key !== 'toss') {
    activeRun.history.push(key);
    if (cues[key].music !== 'keep') activeRun.track = cues[key].music;
  }
  if (!key)
    activeRun.phase = storyEngine.currentChoices.some((x) => x.text === 'accept') ? 'follow' : 'primary';
  recordState();
  paint(false);
}
function finishCase() {
  if (activeRun.interlude) {
    const k = activeRun.interlude;
    activeRun.interlude = null;
    if (k === 'intro') begin();
    else completeRun();
    return;
  }
  const { c } = chapter();
  const dest = c.next?.[activeRun.final] || '';
  log('trial_end', c.id);
  if (rehearsal) {
    finishPreview();
    return;
  }
  const i =
    dest === '@end'
      ? study.cases.length
      : dest
        ? study.cases.findIndex((x) => x.id === dest)
        : activeRun.i + 1;
  if (i > activeRun.i && i < study.cases.length) {
    activeRun.i = i;
    begin();
    return;
  }
  interlude('ending');
}
function backImage(c, code) {
  const img = code && code !== 'base' ? code : c.image;
  if (img === 'blank' || !img) return '';
  return Object.hasOwn(artwork, img) ? artwork[img] : img;
}
function backdrop(code = 'base', investigation = false) {
  const { c, t } = chapter();
  const image = activeRun.interlude ? '' : backImage(c, code);
  const target = $('.landscape');
  target.classList.toggle('empty', !image);
  if (target.dataset.code !== code) {
    target.dataset.code = code;
    target.replaceChildren();
    sceneSize?.disconnect();
    target.style.removeProperty('aspect-ratio');
    target.style.removeProperty('width');
    target.style.removeProperty('height');
    if (image) {
      const img = new Image();
      img.alt = '';
      img.draggable = false;
      img.onload = () => {
        if (!img.isConnected) return;
        const ratio = img.naturalWidth / img.naturalHeight;
        const fit = () => {
          const h = target.parentElement.clientHeight;
          target.style.width = 'min(var(--art-width), ' + Math.floor(h * ratio) + 'px)';
        };
        sceneSize = new ResizeObserver(fit);
        sceneSize.observe(target.parentElement);
        fit();
        target.style.height = 'auto';
        target.style.aspectRatio = String(ratio);
      };
      img.src = image;
      target.append(img);
    }
  }
  target.querySelectorAll('.spot').forEach((el) => el.remove());
  if (investigation && image)
    t.details.forEach((d, j) => {
      const [x, y] = c.points?.[j] || [10 + (j % 5) * 20, 25 + (j % 3) * 20];
      const el = document.createElement('button');
      el.className = 'spot inspect' + (activeRun.visited.includes(d.id) ? ' visited' : '');
      el.style.left = x + '%';
      el.style.top = y + '%';
      el.setAttribute('aria-label', d.label);
      el.innerHTML = `<span>${esc(d.label)}</span>`;
      el.classList.toggle('nearTop', y < 24);
      el.classList.toggle('nearRight', x > 65);
      el.classList.toggle('nearLeft', x < 35);
      target.append(el);
      track(el, d.id);
      el.onclick = (e) => {
        e.stopPropagation();
        selectToken('inspect_' + j);
      };
    });
}
function speakerName(role) {
  const { w, v } = chapter();
  return {
    host: w[20],
    participant: v[0],
    narrator: v[1],
    aide: v[2],
    witness: v[3],
    clerk: v[4],
    none: '',
  }[role];
}
function cast(cue) {
  const el = $('.cast'),
    role = cue?.speaker;
  const src =
    role && study.host && cue.position !== 'off' && !['narrator', 'none'].includes(role)
      ? study.portraits?.[role]?.[cue.expression === 'alternate' ? 'alternate' : 'base'] ||
        (role === 'host' ? media.guide : role === 'participant' ? media.reader : media[role])
      : '';
  // Removing the side class before opacity reaches zero centers an absolute
  // flex child. Keep its anchor throughout the exit, even on repeated hides.
  if (!src) {
    el.dataset.actor = '';
    el.classList.remove('present');
    return;
  }
  const tag = role + cue.expression + cue.position + (cue.motion || '');
  if (el.dataset.actor === tag && (!cue.motion || cue.motion === 'Still')) return;
  el.dataset.actor = tag;
  el.className = 'cast ' + cue.position + ' present';
  el.innerHTML = `<img draggable="false" data-motion="${esc(cue.motion || 'Still')}" class="${src === media.guide ? 'guide' : src === media[role] || src === media.reader ? 'print bust' : 'bust'} ${cue.expression === 'close' ? 'close' : ''}" src="${esc(src)}" alt="">`;
}
function paint(restoring) {
  stopFrame();
  const key = activeRun.key,
    { t, w, v, c, dir } = chapter();
  const stage = $('.stage');
  stage.classList.toggle('deciding', !key);
  $('.performance').replaceChildren();
  stageClock = clock();
  if (/^after[ab]_0$/.test(key) && !activeRun.interlude && !activeRun.feedbackDone) {
    const side = key[5];
    if (c.feedback?.mode === 'none') {
      activeRun.feedbackDone = true;
      finishCase();
      return;
    }
    if (showFeedback(c, side, restoring)) return;
  }
  if (!key) {
    $('.viewport').onclick = null;
    cast(null);
    const primary = activeRun.phase === 'primary';
    backdrop('base', primary);
    const options = storyEngine.currentChoices.filter((x) => !x.text.startsWith('inspect_'));
    const labels = primary ? t.labels : t.follow;
    const extra =
      primary && t.details.length
        ? `<button class="inventory" onclick="itemsMenu()">◇ ${w[9]} · ${activeRun.visited.length}/${t.details.length}</button>`
        : '';
    $('.lower').innerHTML =
      `<div class="choiceIntro"><small>${v[19]}</small><h2>${w[primary ? 10 : 22]}</h2>${extra}</div>
  <div class="responses">${options.map((o, j) => `<button class="answer" data-id="${o.text}"><i>${['A', 'B', '◉'][j]}</i>${esc(labels[j])}</button>`).join('')}</div>`;
    root.querySelectorAll('.answer').forEach((el) => {
      track(el, el.dataset.id);
      el.onclick = () => selectToken(el.dataset.id);
    });
    t0 = clock();
    log('choice_display', activeRun.phase);
    return;
  }
  if (key === 'toss') {
    $('.viewport').onclick = null;
    backdrop();
    cast(null);
    const heads = c.outcome === 'heads';
    $('.performance').innerHTML =
      `<div class="toss"><div class="coinRise"><div class="disc ${heads ? '' : 'tails'}"><div class="face">✦</div><div class="face reverse">☾</div></div></div></div>`;
    $('.lower').innerHTML = `<div class="tossText">${esc(t.labels[2])}</div>`;
    if (!restoring) {
      log('coin_toss', c.outcome);
      effect('coin');
    }
    waitTimer = setTimeout(() => {
      log('coin_presented', c.outcome);
      step();
    }, 1850);
    return;
  }
  const cue = cues[key];
  music(activeRun.track);
  if (!restoring) effect(cue.sound);
  cast(cue);
  backdrop(cue.backdrop);
  if (activeRun.feedbackDone && /^after[ab]_/.test(key) && (!cue.backdrop || cue.backdrop === 'base'))
    holdOutcome(c, key[5]);
  const who = speakerName(cue.speaker);
  const source = key.startsWith('info') ? t.details[Number(key.split('_')[0].slice(4))] : null;
  if (source) detailOpen = { id: source.id, time: clock() };
  $('.lower').innerHTML = `<button class="dialogue" aria-label="${v[12]}">
 <div class="lineHead"><b>${esc(who)}</b><span>${source ? esc(source.label) : ''}</span></div>
 <div class="lineBody" id="info"><span></span><span aria-hidden="true" class="ghost"></span></div>
 <div class="advance">${v[18]} <i>◆</i></div></button>`;
  const visible = $('.lineBody span'),
    hidden = $('.ghost');
  const chars =
    typeof Intl.Segmenter === 'function'
      ? Array.from(
          new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(cue.body),
          (x) => x.segment,
        )
      : [...cue.body];
  let n = 0,
    typing = true;
  let delay = speedOverride ?? cue.speed;
  let typedBefore = 0,
    started = stageClock;
  if (!rehearsal)
    log('text_display', key, 0, {
      text_delay_ms: delay,
      stage_scale: scale,
      audio_enabled: soundOn && musicLevel > 0,
      track: activeRun.track,
    });
  const tick = () => {
    const j = delay
      ? Math.min(chars.length, typedBefore + Math.floor(((clock() - started) * 1000) / delay) + 1)
      : chars.length;
    if (n !== j) {
      n = j;
      visible.textContent = chars.slice(0, n).join('');
      hidden.textContent = chars.slice(n).join('');
    }
    if (n < chars.length) drawFrame = requestAnimationFrame(tick);
    else finishTyping();
  };
  function finishTyping() {
    typing = false;
    cancelAnimationFrame(drawFrame);
    visible.textContent = cue.body;
    hidden.textContent = '';
    $('.advance').classList.add('ready');
  }
  resumeText = (pausedAt) => {
    stageClock += clock() - pausedAt;
    if (source) detailOpen = { id: source.id, time: clock() };
    if (!typing) return;
    delay = speedOverride ?? cue.speed;
    typedBefore = n;
    started = clock();
    tick();
  };
  tick();
  advanceAction = () => {
    if (typing) {
      finishTyping();
      log('text_revealed_early', key, clock() - stageClock);
      return;
    }
    log('text_visible', key, clock() - stageClock);
    effect('click');
    step();
  };
  $('.dialogue').onclick = advanceAction;
  $('.viewport').onclick = () => {
    if (advanceAction) advanceAction();
  };
}
function selectToken(id) {
  if (paused || activeRun.key) return;
  const item = storyEngine.currentChoices.find((x) => x.text === id);
  if (!item) return;
  const seconds = clock() - t0;
  const { t, c } = chapter();
  closeHover();
  effect('click');
  if (id.startsWith('inspect_')) {
    const d = t.details[Number(id.slice(8))];
    log('investigate_object', d.id, seconds);
    if (!activeRun.visited.includes(d.id)) activeRun.visited.push(d.id);
  } else {
    const result = decision(c, id);
    const label = {
      a: t.labels[0],
      b: t.labels[1],
      coin: t.labels[2],
      accept: t.follow?.[0],
      reject: t.follow?.[1],
    }[id];
    activeRun.final = result.final_choice;
    log('choice_made', label, seconds, result);
  }
  storyEngine.ChooseChoiceIndex(item.index);
  step();
}
function itemsMenu() {
  const { t, w } = chapter();
  closeHover();
  log('information_menu');
  const d = document.createElement('dialog');
  d.className = 'stageSheet';
  d.innerHTML =
    '<h2>' +
    w[9] +
    '</h2>' +
    t.details
      .map(
        (item, i) =>
          `<button data-index="${i}">${activeRun.visited.includes(item.id) ? '✓ ' : ''}${esc(item.label)}</button>`,
      )
      .join('') +
    btn(W(12), 'this.parentElement.close()');
  d.querySelectorAll('[data-index]').forEach((el) => {
    track(el, t.details[Number(el.dataset.index)].id);
    el.onclick = () => {
      d.close();
      selectToken('inspect_' + el.dataset.index);
    };
  });
  d.onclose = () => d.remove();
  $('.stage').append(d);
  d.showModal();
}
function stageMenu(history) {
  if (paused) return;
  const { v, w } = chapter();
  const pausedAt = clock(),
    resume = resumeText,
    advance = advanceAction;
  stopFrame();
  paused = true;
  log('pause', history ? 'history' : 'settings');
  soundtrack.bg?.pause();
  soundtrack.effect?.pause();
  const d = document.createElement('dialog');
  d.className = 'stageSheet';
  if (history) {
    d.innerHTML =
      '<h2>' +
      v[5] +
      '</h2>' +
      activeRun.history
        .map((x) => `<p><b>${esc(speakerName(cues[x].speaker))}</b><br>${esc(cues[x].body)}</p>`)
        .join('') +
      btn(w[12], 'this.parentElement.close()', 'primary') +
      btn(rehearsal ? T('Exit preview') : w[13], "this.parentElement.close('stop')");
  } else settingsPanel(d);
  $('.stage').append(d);
  d.onclose = () => {
    const stop = d.returnValue === 'stop';
    d.remove();
    paused = false;
    activeRun.preferences = readPreferences();
    if (stop) {
      if (rehearsal) finishPreview();
      else {
        stopStage();
        stopRun();
      }
      return;
    }
    log('resume');
    music(activeRun.track);
    updateStage();
    if (resume) {
      advanceAction = advance;
      resumeText = resume;
      resume(pausedAt);
    } else paint(true);
  };
  d.showModal();
}
if (typeof document !== 'undefined')
  document.addEventListener('keydown', (e) => {
    if (!storyEngine || document.querySelector('dialog[open]') || e.repeat) return;
    if (e.key === 'Escape') stageMenu(false);
    if ((e.key === ' ' || e.key === 'Enter') && advanceAction && !e.target.closest('.hud')) {
      e.preventDefault();
      advanceAction();
    }
  });

function playPreview(key, choice) {
  try {
    validate(study, true);
  } catch (e) {
    toast(e.message);
    return;
  }
  editorView = {
    preferences: readPreferences(),
    follow: $('#preview').dataset.follow === 'true',
    audition: choice && !hasPresentation(current()) ? auditionCase(current()) : null,
    scroll: window.scrollY,
    open: [...root.querySelectorAll('details')].map((d) => d.open),
    preview: $('#preview').scrollTop,
  };

  unlock();
  rehearsal = true;
  applyPreferences();
  paused = false;
  packet = {
    current_session: {
      assignment: study.cases.map((c) => ({
        trial_id: c.id,
        presented_language: c.translations[lang] ? lang : 'EN',
      })),
      events: [],
    },
  };
  activeRun = { i: idx, ui: lang };
  if (!key && !choice) {
    begin();
    return;
  }
  const { c, t, dir } = chapter();
  const play = makePlay(c, t, lang);
  cues = play.lines;
  storyEngine = new inkjs.Compiler(choice ? play.script : key + '\n-> END').Compile();
  activeRun.history = [];
  activeRun.visited = [];
  activeRun.track = dir.music;
  if (choice) {
    previewPath(storyEngine, choice);
    activeRun.final = decision(c, choice).final_choice;
  }
  frame();
  music(dir.music);
  step();
}
function finishPreview() {
  stopStage();
  activeRun = null;
  packet = null;
  rehearsal = false;
  applyPreferences(editorView.preferences);
  designer();
  if (editorView.follow) preview(true);
  root.querySelectorAll('details').forEach((d, i) => {
    d.open = editorView.open[i];
  });
  $('#preview').scrollTop = editorView.preview;
  window.scrollTo(0, editorView.scroll);
  editorView = null;
}
function menu(label, key, values, selected, fn, names = {}) {
  return `<label>${label}<select aria-label="${label}" onchange="${fn}('${key}',this.value)">${values.map((x) => `<option value="${esc(x)}" ${x === selected ? 'selected' : ''}>${esc(Object.hasOwn(names, x) ? names[x] : x)}</option>`).join('')}</select></label>`;
}
function setDirection(key, value) {
  current().direction = direction(current());
  current().direction[key] = key === 'speed' ? Number(value) : value;
  remember();
  updateDirection();
}
function setRoute(key, value) {
  const c = current();
  c.next ??= {};
  c.next[key] = value;
  remember();
}
function updateDirection() {
  if (!$('#cues')) return;
  const t = tr(),
    c = current();
  const { lines } = makePlay(c, t, lang);
  $('#cues').innerHTML = Object.entries(lines)
    .map(([key, x], j) => {
      const fn = "(function(k,v){changeCue('" + key + "',k,v)})";
      const field = (label, k, values, names) => menu(label, k, values, x[k], fn, names);
      const group = key.split('_')[0];
      const title = group.startsWith('info')
        ? 'Explore · ' + t.details[Number(group.slice(4))].label
        : { opening: 'Situation', coin: 'Coin', aftera: 'After A', afterb: 'After B' }[group];
      return `<details class="cue"><summary>${esc(T(title))} · ${Number(key.split('_')[1]) + 1} · ${esc(T(x.speaker))} · ${esc(x.body.slice(0, 48))}</summary>
 <p>${esc(x.body)}</p>
 <div class="pairs">${field('Speaker', 'speaker', roles)}${field('Position', 'position', places)}
 ${field('Motion', 'motion', ['Still', 'Slide', 'Nod', 'Step in'])}${field('Portrait', 'expression', ['default', 'close', 'alternate'])}${field('Speed (ms)', 'speed', [0, 20, 50, 100])}
 ${field('Backdrop', 'backdrop', ['base', 'trolley', 'heinz', 'convoy', 'blank'])}${field('Music cue', 'music', ['keep', ...musicKeys], musicNames)}
 ${field('Sound', 'sound', ['off', 'click', 'coin', 'bell'])}</div>
 ${btn('▶ Preview line', "playPreview('" + key + "')")} ${btn('Use scene defaults', "changeCue('" + key + "')", 'quiet')}</details>`;
    })
    .join('');
  translateUI($('#cues'));
}
function changeCue(key, k, value) {
  const t = tr();
  t.cues ??= {};
  if (k) {
    t.cues[key] ??= {};
    t.cues[key][k] = k === 'speed' ? Number(value) : value;
  } else delete t.cues[key];
  remember();
  const index = [...Object.keys(makePlay(current(), t, lang).lines)].indexOf(key);
  updateDirection();
  $('#cues').children[index].open = true;
}
const musicNames = {
  intro: 'Break',
  trolley: 'Dilemma',
  heinz: 'Key points',
  convoy: 'Meeting',
  ending: 'Mortal',
  keep: 'Continue',
  off: 'Silence',
};
function director() {
  const c = current(),
    dir = direction(c),
    t = tr();
  const later = study.cases.slice(idx + 1).map((x) => x.id);
  return `<details class="direction"><summary>Scene direction & sound</summary>
 <div class="pairs">${menu('Scene music', 'music', musicKeys, dir.music, 'setDirection', musicNames)}
 ${menu('Transition', 'transition', ['cut', 'slide', 'dissolve'], dir.transition, 'setDirection')}
 ${menu('Opening speaker', 'speaker', roles, dir.speaker, 'setDirection')}
 ${menu('Stage side', 'position', places, dir.position, 'setDirection')}
 ${menu('Text delay (ms)', 'speed', [0, 20, 50, 100], dir.speed, 'setDirection')}</div>
 <p class="small">One line of text per beat. Below, direct each line of the selected translation. Cues follow line positions. Review them after inserting or moving lines.</p>
 <label>Repeat the last lines after investigation<input type="number" min="0" max="1000" step="1" value="${t.replay || 0}" onchange="tr().replay=Number(this.value);remember()"></label>
 <div id="cues"></div></details>
 <details><summary>Study opening & ending · ${lang}</summary><p class="small">Shown once in the interface language during Run study. Leave blank to skip. Review the number of cases when changing routes.</p>
 ${['intro', 'ending'].map((k) => field(k === 'intro' ? 'Welcome' : 'Closing', 'interlude.' + k, study.interludes?.[lang]?.[k] || '', 3)).join('')}</details>
 <details><summary>Outcome dialogue & routing</summary><p class="small">After a final decision, show localized lines, then follow a route shared by all languages. Leave text blank for the standard acknowledgement.</p>
 ${['a', 'b'].map((x) => field('After ' + x.toUpperCase(), 'after' + x, t['after' + x] || '', 2) + menu('Route ' + x.toUpperCase(), x, ['', ...later, '@end'], c.next?.[x] || '', 'setRoute', { '': 'Next case', '@end': 'End study' })).join('')}</details>`;
}
function castTools() {
  return `<details><summary>Portrait library</summary>
 <p class="small">Upload transparent PNG or WebP portraits. Alternate expressions use the alternate slot when available. Max 1.5 MB each. Export your project regularly.</p>
 ${['host', 'participant', 'aide', 'witness', 'clerk'].map((r) => `<details><summary>${r}</summary>${['base', 'alternate'].map((k) => `<label class="button">${k}<input hidden type="file" accept="image/png,image/webp" onchange="setPortrait(this,'${r}','${k}')"></label>${study.portraits?.[r]?.[k] ? `<button onclick="delete study.portraits.${r}.${k};designer()">Clear ${k}</button>` : ''}`).join('')}</details>`).join('')}</details>`;
}
function setPortrait(input, role, key) {
  const f = input.files[0];
  if (!f) return;
  if (!['image/png', 'image/webp'].includes(f.type) || f.size > 1500000) {
    toast('Use a transparent PNG or WebP under 1.5 MB.');
    return;
  }
  const r = new FileReader();
  r.onload = () => {
    study.portraits ??= {};
    study.portraits[role] ??= {};
    study.portraits[role][key] = r.result;
    remember();
    toast('Portrait saved. Play the case to check it.');
  };
  r.readAsDataURL(f);
}
