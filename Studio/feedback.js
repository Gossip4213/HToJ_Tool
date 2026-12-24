'use strict';
const effects = ['rail', 'sigh', 'sob', 'cart', 'bell', 'click', 'coin'];
const actions = [
  'lever',
  'travel',
  'take',
  'withdraw',
  'gate',
  'ride',
  'fade',
  'focus',
  'reveal',
  ...effects,
];
const modes = ['none', 'Neutral', 'Visual', 'Audiovisual', 'Emotional', 'Custom'];
const presets = {
  trolley: {
    a: [
      ['lever', 0, 0.9],
      ['travel', 0.5, 2.3],
      ['rail', 0, 3.1],
      ['fade', 2.48, 0.8],
    ],
    b: [
      ['travel', 0.5, 2.3],
      ['rail', 0, 3.1],
      ['fade', 2.48, 0.8],
    ],
  },
  heinz: {
    a: [
      ['take', 0, 1.65],
      ['click', 0.8, 0.2],
      ['sigh', 1.35, 2.6],
      ['fade', 3.6, 0.7],
    ],
    b: [
      ['withdraw', 0, 1.65],
      ['sob', 1.35, 2.8],
      ['fade', 3.6, 0.7],
    ],
  },
  convoy: {
    a: [
      ['ride', 0, 1.9],
      ['gate', 0.45, 1],
      ['cart', 0, 1.8],
      ['coin', 2, 1],
      ['fade', 3.3, 0.8],
    ],
    b: [
      ['ride', 0, 3.5],
      ['cart', 0, 3.4],
      ['fade', 3.3, 0.8],
    ],
  },
  blank: {
    a: [
      ['focus', 0, 2],
      ['fade', 1.6, 0.8],
    ],
    b: [
      ['focus', 0, 2],
      ['fade', 1.6, 0.8],
    ],
  },
};
function defaultFX(c) {
  const scene = Object.hasOwn(presets, c.image) ? c.image : 'blank';
  return { scene, mode: 'Neutral', ...structuredClone(presets[scene]) };
}
function hasPresentation(c) {
  return !!c.feedback && !['none', 'Neutral'].includes(c.feedback.mode);
}
function auditionCase(c) {
  return { ...c, feedback: { ...(c.feedback || defaultFX(c)), mode: 'Custom' } };
}
function branchHint() {
  const el = $('#branchHint');
  if (!el) return;
  el.innerHTML = hasPresentation(current())
    ? '<p class="small">' + T('Choose a response to preview its outcome.') + '</p>'
    : previewNotice();
}
function previewNotice() {
  return (
    '<div class="notice">' +
    T('Effects are off for participants. Branch previews only.') +
    ' ' +
    btn(T('Enable effects'), "setFX('mode','Custom')") +
    '</div>'
  );
}
function checkFeedback(f) {
  if (f.clips !== undefined) {
    if (!f.clips || typeof f.clips !== 'object' || Array.isArray(f.clips)) throw Error('Invalid clip');
    for (const [s, v] of Object.entries(f.clips)) {
      if (!['a', 'b'].includes(s)) throw Error('Invalid clip');
      checkClip(v);
    }
  }

  if (!Object.hasOwn(presets, f.scene) || !modes.includes(f.mode)) throw Error('Invalid presentation');
  for (const rows of [f.a, f.b])
    if (
      !Array.isArray(rows) ||
      rows.length > 24 ||
      !rows.every(
        (r) =>
          Array.isArray(r) &&
          r.length === 3 &&
          actions.includes(r[0]) &&
          Number.isFinite(r[1]) &&
          Number.isFinite(r[2]) &&
          r[1] >= 0 &&
          r[1] <= 30 &&
          r[2] >= 0.1 &&
          r[2] <= 15,
      )
    )
      throw Error('Check feedback timeline.');
}
if (typeof module !== 'undefined')
  module.exports = {
    presets,
    checkFeedback,
    pose,
    clipFor,
    hasPresentation,
    auditionCase,
    applyShotEffects,
    shotDuration,
  };
function timelineEditor() {
  return '<details id="timeline"><summary>Feedback timeline</summary><div id="tracks"></div></details>';
}
function setFX(key, v) {
  const c = current();
  c.feedback ??= defaultFX(c);
  if (key === 'scene')
    c.feedback = { mode: c.feedback.mode, scene: v, clips: c.feedback.clips, ...clone(presets[v]) };
  else c.feedback[key] = v;
  remember();
  drawTracks();
}
function editTrack(side, i, col, v) {
  const c = current();
  c.feedback ??= defaultFX(c);
  const seq = c.feedback[side];
  if (i < 0 && seq.length < 24) seq.push(['fade', 1, 0.6]);
  else if (col < 0 && i >= 0) seq.splice(i, 1);
  else if (i >= 0)
    seq[i][col] =
      col === 0
        ? v
        : Math.round(Math.min(col === 1 ? 30 : 15, Math.max(col === 1 ? 0 : 0.1, Number(v) || 0)) * 10) /
          10;
  c.feedback.mode = 'Custom';
  remember();
  drawTracks();
}
function drawTracks() {
  const box = $('#tracks');
  if (!box) return;
  const c = current(),
    f = c.feedback || defaultFX(c);
  const names = { trolley: 'Trolley', heinz: 'Laboratory', convoy: 'Convoy', blank: 'Illustration' };
  branchHint();
  const opened = [...box.querySelectorAll('details')].map((el) => el.open);
  box.innerHTML =
    `<div class="pairs">${menu('Presentation', 'mode', modes, f.mode, 'setFX')}${menu('Backdrop', 'scene', Object.keys(presets), f.scene, 'setFX', names)}</div>` +
    (hasPresentation(c) ? '' : previewNotice()) +
    ['a', 'b']
      .map((side) => {
        const rows = f[side],
          end = Math.max(1, ...rows.map((r) => r[1] + r[2]));
        const allowed = f.clips?.[side]
          ? [...effects, 'focus', 'fade', 'reveal']
          : {
              trolley: ['lever', 'travel'],
              convoy: ['ride', 'gate'],
              heinz: ['take', 'withdraw'],
              blank: [],
            }[f.scene].concat(['focus', 'fade', 'reveal'], effects);
        return `<section class="track"><h3>${T('After ' + side.toUpperCase())}</h3><p data-literal>${esc(tr().labels[side === 'a' ? 0 : 1])}</p>
  ${clipPanel(c, f, side)}<details><summary>Timing & sound</summary><div class="beat"><small>Action</small><small>Start (s)</small><small>Length (s)</small></div>
  ${rows
    .map(([k, t, d], i) => {
      const edit = (col) => `editTrack('${side}',${i},${col},this.value)`;
      return `<div class="beat"><select aria-label="Action" onchange="${edit(0)}">${[...new Set([...allowed, k])].map((x) => `<option value="${x}" ${x === k ? 'selected' : ''}>${x}</option>`).join('')}</select>
   <input aria-label="Start (s)" type="number" min="0" max="30" step=".1" value="${t}" onchange="${edit(1)}">
   <input aria-label="Length (s)" type="number" min=".1" max="15" step=".1" value="${d}" onchange="${edit(2)}">
   <button aria-label="Remove" onclick="${edit(-1)}">×</button></div>
   <div class="ruler"><i style="left:${(100 * t) / end}%;width:${(100 * d) / end}%;background:${effects.includes(k) ? '#bc8144' : '#6153af'}"></i></div>`;
    })
    .join('')}
  </details><div class="row">${btn('Add cue', `editTrack('${side}',-1,0)`)}${btn('▶ Preview result', `playPreview(null,'${side}')`, 'primary')}</div></section>`;
      })
      .join('') +
    btn('Reset timeline', `setFX('scene','${f.scene}')`, 'quiet');
  box.querySelectorAll('details').forEach((el, i) => (el.open = !!opened[i]));
  translateUI(box);
  for (const s of ['a', 'b']) bindCut(c, f, s);
}

const picData = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i;
const filmData = /^data:video\/(?:mp4|webm);base64,[a-z0-9+/=]+$/i;
const inside = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
function checkClip(v) {
  if (
    !v ||
    v.builtin !== undefined ||
    !inside(v.duration, 0.2, 30) ||
    !Array.isArray(v.files) ||
    !v.files.length ||
    v.files.length > 48 ||
    !['frames', 'video', 'object'].includes(v.type) ||
    (v.type !== 'frames' && v.files.length !== 1) ||
    !v.files.every((x) => typeof x === 'string' && (v.type === 'video' ? filmData : picData).test(x)) ||
    (v.type === 'video' && typeof v.audio !== 'boolean')
  )
    throw Error('Invalid clip');
  if (v.type === 'object') {
    const a = v.keys;
    if (
      !Array.isArray(a) ||
      a.length < 2 ||
      a.length > 60 ||
      a[0].t !== 0 ||
      a.at(-1).t !== 1 ||
      !a.every(
        (p, i) =>
          inside(p.t, 0, 1) &&
          (!i || p.t > a[i - 1].t) &&
          inside(p.x, -50, 150) &&
          inside(p.y, -50, 150) &&
          inside(p.w, 1, 200),
      )
    )
      throw Error('Invalid keyframes');
  }
}
function pose(keys, t) {
  const b = keys.findIndex((k) => k.t >= t);
  if (b <= 0) return { ...(b === 0 ? keys[0] : keys.at(-1)) };
  const l = keys[b - 1],
    r = keys[b],
    a = (t - l.t) / (r.t - l.t),
    p = { t };
  for (const k of ['x', 'y', 'w']) p[k] = l[k] + a * (r[k] - l[k]);
  return p;
}
function clipFor(c, f, s) {
  if (f.clips?.[s]) return f.clips[s];
  const files = [backImage(c)];
  const rows = f[s],
    cue = rows.find(([k]) => ['travel', 'ride', 'take', 'withdraw', 'lever', 'gate'].includes(k));
  if (f.scene !== 'blank' && cue) files.push(media[f.scene + s + 1], media[f.scene + s + 2]);
  const move = rows.find(([k]) => ['travel', 'ride', 'take', 'withdraw'].includes(k)) || cue;
  return {
    type: 'frames',
    files,
    duration: move ? move[1] + move[2] : 2,
    builtin: true,
    first: cue ? cue[1] + cue[2] * 0.32 : 0,
    last: move ? move[1] + move[2] * 0.62 : 0,
  };
}
function mountClip(box, c, v, live = false) {
  box.replaceChildren();
  const layer = document.createElement('div');
  layer.className = 'shotLayer';
  box.append(layer);
  const imageNode = (src, cls) => {
    const img = new Image();
    img.className = cls;
    img.alt = '';
    img.draggable = false;
    if (src) img.src = src;
    layer.append(img);
    return img;
  };
  const base = backImage(c);
  if (base && (!v.builtin || !v.files[0])) imageNode(base, 'shotBase');
  const items =
    v.type === 'video' ? [] : v.files.map((x) => imageNode(x, v.type === 'object' ? 'prop' : 'cel'));
  let video;
  if (v.type === 'video') {
    video = document.createElement('video');
    video.playsInline = true;
    video.muted = !live || !v.audio || !soundOn;
    video.volume = live ? fxLevel : 0;
    video.preload = 'auto';
    video.src = v.files[0];
    layer.append(video);
    if (live) {
      feedbackAudio.push(video);
      video.play().catch(() => {
        if (video.isConnected) log('feedback_video_error', 'play');
      });
    }
  }
  return (time, reduce = false) => {
    const t = Math.min(1, Math.max(0, time / v.duration));
    if (video) {
      if (!live && video.paused && Number.isFinite(video.duration))
        video.currentTime = Math.min(time, Math.max(0, video.duration - 0.04));
      if (live) {
        video.muted = !soundOn || !v.audio;
        video.volume = fxLevel;
        if (t === 1) video.pause();
      }
    } else if (v.type === 'object') {
      const p = pose(v.keys, reduce ? Math.round(t) : t);
      Object.assign(items[0].style, { left: p.x + '%', top: p.y + '%', width: p.w + '%' });
    } else {
      let index = v.builtin
        ? items.length === 1
          ? 0
          : time < v.first
            ? 0
            : time < v.last
              ? 1
              : 2
        : Math.min(items.length - 1, Math.floor(t * items.length));
      items.forEach((el, i) => {
        el.style.opacity = i === index ? '1' : '0';
        el.style.transition = v.builtin && !reduce ? 'opacity .13s linear' : 'none';
      });
    }
  };
}
const filmCursor = { a: 0, b: 0 };
function clipPanel(c, f, s) {
  const v = clipFor(c, f, s),
    id = `'${s}'`;
  const upload = (type, label, accept) =>
    `<label class="importClip">${T(label)}<input type=file accept="${accept}" ${type === 'frames' ? 'multiple' : ''} onchange="loadClip(${id},'${type}',this)"></label>`;
  const pic = 'image/png,image/webp,image/jpeg';
  return `<div class="cutRoom" id="cut${s}">
 <div class="monitor"></div>
 <div class="transport"><button onclick="runCut(${id})" aria-label="Play">▶</button><input type="range" aria-label="Time" min="0" max="1" step=".001" value="${filmCursor[s]}" oninput="seekCut(${id},+this.value)"><output></output></div>
 <div class="row">${upload('frames', 'Frames', pic)}${upload('video', 'Video', 'video/mp4,video/webm')}${upload('object', 'Moving object', pic)}</div>
 <div class="row">${
   v.builtin
     ? '<small>' + T('Original artwork') + '</small>'
     : `<label>${T('Length (s)')}<input type=number min=".2" max="30" step=".1" value="${v.duration}" ${v.type === 'video' ? 'readonly' : ''} onchange="editCut(${id},'duration',+this.value)"></label>
 ${v.type === 'video' ? `<label><input type=checkbox ${v.audio ? 'checked' : ''} onchange="editCut(${id},'audio',this.checked)">Video sound</label>` : ''}
 ${btn('Restore artwork', `editCut(${id},'restore')`, 'quiet')}`
 }</div>
 <div class="strip"></div><div class="keyTools"></div></div>`;
}
const cuts = {};
function shotDuration(v, rows) {
  return Math.max(v.duration, ...rows.map((r) => r[1] + r[2]));
}
function bindCut(c, f, s) {
  const box = $('#cut' + s),
    v = clipFor(c, f, s),
    monitor = box.querySelector('.monitor');
  cancelAnimationFrame(cuts[s]?.raf);
  const drawFrame = mountClip(monitor, c, v),
    strip = box.querySelector('.strip');
  const draw = (time) => {
    drawFrame(time);
    applyShotEffects(monitor.firstElementChild.style, f[s], time, v.builtin, false);
  };
  const cut = (cuts[s] = { draw, v, box, end: shotDuration(v, f[s]) });
  const vid = monitor.querySelector('video');
  if (vid) vid.onloadedmetadata = () => draw(filmCursor[s] * v.duration);
  const list = v.type === 'object' ? v.keys : v.type === 'frames' ? v.files : [];
  strip.replaceChildren();
  list.forEach((item, i) => {
    const a = document.createElement('button');
    if (v.type === 'frames') {
      const img = new Image();
      if (item) img.src = item;
      img.alt = '';
      a.append(img);
    }
    a.append(v.type === 'object' ? (item.t * v.duration).toFixed(2) + ' s' : String(i + 1));
    a.onclick = () =>
      seekCut(
        s,
        v.type === 'object'
          ? item.t
          : v.builtin
            ? [0, v.first / v.duration, v.last / v.duration][i]
            : i / list.length,
      );
    strip.append(a);
  });
  if (v.type === 'object') {
    const drag = (e) => {
      const b = monitor.getBoundingClientRect();
      if (v.keys.length >= 60 && !v.keys.some((p) => Math.abs(p.t - filmCursor[s]) < 0.0001))
        return toast('60 keyframes');
      const k = keyAt(s);
      Object.assign(k, {
        x: Math.round((100 * (e.clientX - b.left)) / b.width),
        y: Math.round((100 * (e.clientY - b.top)) / b.height),
      });
      seekCut(s, filmCursor[s]);
    };
    monitor.classList.add('draggable');
    monitor.onpointerdown = (e) => {
      monitor.setPointerCapture(e.pointerId);
      drag(e);
    };
    monitor.onpointermove = (e) => {
      if (monitor.hasPointerCapture(e.pointerId)) drag(e);
    };
    monitor.onlostpointercapture = () => {
      remember();
      bindCut(c, f, s);
    };
  }
  seekCut(s, filmCursor[s]);
}
function keyAt(s) {
  const { v } = cuts[s],
    t = filmCursor[s];
  let k = v.keys.find((k) => Math.abs(k.t - t) < 0.0001);
  if (!k) {
    if (v.keys.length >= 60) throw Error('60 keyframes');
    k = pose(v.keys, t);
    v.keys.push(k);
    v.keys.sort((a, b) => a.t - b.t);
  }
  return k;
}
function seekCut(s, t, playing = false, elapsed) {
  const cut = cuts[s],
    { box, v, draw } = cut;
  if (!playing) cancelAnimationFrame(cut.raf);
  filmCursor[s] = t;
  box.querySelector('input[type=range]').value = t;
  const seconds = elapsed ?? v.duration * t;
  box.querySelector('output').textContent =
    seconds.toFixed(2) + ' / ' + (elapsed === undefined ? v.duration : cut.end).toFixed(2) + ' s';
  if (!playing) box.querySelector('video')?.pause();
  draw(seconds);
  const i =
    v.type === 'object'
      ? v.keys.findIndex((k) => Math.abs(k.t - t) < 0.0001)
      : v.builtin
        ? t * v.duration < v.first
          ? 0
          : t * v.duration < v.last
            ? 1
            : 2
        : Math.min(v.files.length - 1, Math.floor(t * v.files.length));
  Array.from(box.querySelector('.strip').children).forEach((a, j) =>
    a.classList.toggle('selected', j === i),
  );
  const tools = box.querySelector('.keyTools');
  if (playing) {
    tools.replaceChildren();
    return;
  }
  const action = (label, key) => btn(T(label), `editCut('${s}','${key}',${i})`);
  if (v.type === 'object') {
    const p = pose(v.keys, t);
    tools.innerHTML =
      `<small>${T('Drag to set a keyframe')}</small><div class="row">${['x', 'y', 'w'].map((k) => `<label>${k.toUpperCase()} %<input type=number value="${+p[k].toFixed(2)}" onchange="editCut('${s}','${k}',+this.value)"></label>`).join('')}</div>` +
      (i < 0
        ? action('Add keyframe', 'add')
        : i > 0 && i < v.keys.length - 1
          ? action('Remove', 'delete')
          : '');
  } else if (!v.builtin && v.type === 'frames')
    tools.innerHTML =
      (i ? action('←', 'left') : '') +
      (i < v.files.length - 1 ? action('→', 'right') : '') +
      (v.files.length > 1 ? action('Remove', 'delete') : '');
}
function runCut(s) {
  const cut = cuts[s],
    start = performance.now();
  cancelAnimationFrame(cut.raf);
  function tick(now) {
    if (!cut.box.isConnected) return;
    // Keep playing late cues after the final key, without stretching the path.
    const seconds = Math.min(cut.end, Math.max(0, (now - start) / 1000));
    seekCut(s, Math.min(1, seconds / cut.v.duration), seconds < cut.end, seconds);
    if (seconds < cut.end) cut.raf = requestAnimationFrame(tick);
  }
  const video = cut.box.querySelector('video');
  if (video) {
    video.currentTime = 0;
    video.play().catch(() => {});
  }
  tick(start);
}

function editCut(s, k, n) {
  const f = current().feedback,
    v = f.clips[s];
  if (k === 'restore') {
    delete f.clips[s];
    f[s] = clone(presets[f.scene][s]);
    filmCursor[s] = 0;
  } else if (k === 'duration') v.duration = Math.max(0.2, Math.min(30, n));
  else if (k === 'audio') v.audio = n;
  else if (k === 'delete') {
    (v.type === 'object' ? v.keys : v.files).splice(n, 1);
    filmCursor[s] = 0;
  } else if (k === 'left' || k === 'right') {
    const j = n + (k === 'left' ? -1 : 1);
    v.files.splice(j, 0, v.files.splice(n, 1)[0]);
    filmCursor[s] = j / v.files.length;
  } else {
    if (v.keys.length >= 60 && !v.keys.some((p) => Math.abs(p.t - filmCursor[s]) < 0.0001))
      return toast('60 keyframes');
    const p = keyAt(s);
    if (k !== 'add') p[k] = k === 'w' ? Math.min(200, Math.max(1, n)) : Math.min(150, Math.max(-50, n));
  }
  remember();
  drawTracks();
}
async function loadClip(s, type, input) {
  const c = current(),
    files = Array.from(input.files).sort((a, b) =>
      a.name.localeCompare(b.name, 'en', { numeric: true }),
    );
  input.value = '';
  if (!files.length) return;
  try {
    if (files.length > 48 || files.reduce((n, file) => n + file.size, 0) > 8000000)
      throw Error('48 frames / 8 MB');
    const v = { type, duration: 3, files: [] };
    for (const file of files) {
      const data = await new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onload = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(file);
      });
      if (type === 'video') {
        if (!filmData.test(data)) throw Error('MP4 / WebM');
        const a = document.createElement('video');
        v.duration = await new Promise((resolve, reject) => {
          a.onloadedmetadata = () => resolve(a.duration);
          a.onerror = () => reject(Error('MP4 / WebM'));
          a.src = data;
        });
        if (!inside(v.duration, 0.2, 30)) throw Error('0.2 – 30 s');
        v.audio = false;
      } else {
        if (!picData.test(data)) throw Error('PNG / JPEG / WebP');
        const a = new Image();
        a.src = data;
        await a.decode();
      }
      v.files.push(data);
    }
    if (type === 'object')
      v.keys = [
        { t: 0, x: 15, y: 50, w: 24 },
        { t: 1, x: 85, y: 50, w: 24 },
      ];
    checkClip(v);
    if (c !== current() || !input.isConnected) return;
    const f = (c.feedback ??= defaultFX(c));
    f.clips ??= {};
    f.clips[s] = v;
    f.mode = 'Custom';
    f[s] = f[s].filter(([k]) => effects.includes(k));
    filmCursor[s] = 0;
    remember();
    drawTracks();
  } catch (e) {
    toast(e.message || 'Invalid clip');
  }
}

let feedbackFrame,
  feedbackAudio = [];
function holdOutcome(c, side) {
  const f = c.feedback;
  if (!f || ['Neutral', 'none'].includes(f.mode)) return;
  const v = clipFor(c, f, side),
    host = document.createElement('div');
  host.className = 'shotHost';
  $('.landscape').append(host);
  const draw = mountClip(host, c, v);
  draw(v.duration);
  const video = host.querySelector('video');
  if (video) video.onloadedmetadata = () => draw(v.duration);
}
function stopFeedback() {
  cancelAnimationFrame(feedbackFrame);
  document.querySelector('.landscape .shotHost')?.remove();
  for (const s of feedbackAudio) s.pause();
  feedbackAudio = [];
  document.querySelector('.stage')?.classList.remove('consequence');
}
function applyShotEffects(style, rows, time, builtin, reduce) {
  const p = (k) => {
    const r = rows.findLast((x) => x[0] === k && time >= x[1]);
    if (!r) return 0;
    const q = Math.min(1, (time - r[1]) / r[2]);
    return reduce ? (q > 0.5 ? 1 : 0) : q * q * (3 - 2 * q);
  };

  style.transform = `scale(${1 + 0.16 * p('focus')})`;
  style.opacity = String(
    (1 - p('fade') * (builtin ? 0.18 : 1)) * (rows.some((r) => r[0] === 'reveal') ? p('reveal') : 1),
  );
}
function showFeedback(c, side, restoring) {
  const f = c.feedback;
  if (!f || f.mode === 'Neutral') return false;
  const v = clipFor(c, f, side),
    rows = f[side],
    played = new Map(),
    end = shotDuration(v, rows);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const audio = f.mode !== 'Visual';
  const stage = $('.stage'),
    screen = $('.landscape');
  stage.classList.add('consequence');
  cast(null);
  backdrop();
  $('.viewport').onclick = null;
  const choice = chapter().t.labels[side === 'a' ? 0 : 1];
  $('.lower').innerHTML =
    `<div class="outcome"><span>${esc(choice)}</span><progress value="0" max="${end}"></progress></div>`;
  const host = document.createElement('div');
  host.className = 'shotHost';
  screen.querySelector('.shotHost')?.remove();
  screen.append(host);
  const draw = mountClip(host, c, audio ? v : { ...v, audio: false }, true);
  const art = host.firstElementChild;
  const timer = $('.outcome progress');
  const start = clock();
  log(restoring ? 'feedback_restart' : 'feedback_start', side, 0, {
    extra_data: {
      mode: f.mode,
      scene: f.scene,
      clip: v.builtin ? 'artwork' : v.type,
      reduced_motion: reduce,
      sound: soundOn && audio,
      seconds: end,
    },
  });
  let last = -1;
  function frameFX() {
    const time = clock() - start;
    if (time >= end) {
      activeRun.feedbackDone = true;
      log('feedback_end', side, time);
      paint(false);
      return;
    }
    timer.value = time;
    for (const [i, [k, t, d]] of rows.entries()) {
      if (
        !effects.includes(k) ||
        !audio ||
        !soundOn ||
        time < t ||
        (!['Custom', 'Emotional'].includes(f.mode) && ['sigh', 'sob'].includes(k))
      )
        continue;
      if (time >= t + d) {
        played.get(i)?.pause();
        continue;
      }
      if (played.has(i)) continue;
      if (k === 'click') {
        played.set(i, null);
        effect(k);
        continue;
      }
      const a = new Audio(media[k]);
      played.set(i, a);
      feedbackAudio.push(a);
      a.volume = fxLevel;
      a.play().catch(() => {
        if (played.get(i) === a && a.error && activeRun) log('feedback_audio_error', k);
      });
    }
    if (time - last >= 0.032) {
      last = time;
      draw(time, reduce);
      applyShotEffects(art.style, rows, time, v.builtin, reduce);
    }
    feedbackFrame = requestAnimationFrame(frameFX);
  }
  frameFX();
  return true;
}
