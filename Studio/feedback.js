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
function checkFeedback(f) {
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
if (typeof module !== 'undefined') module.exports = { presets, checkFeedback };
function timelineEditor() {
  return '<details id="timeline"><summary>Feedback timeline</summary><div id="tracks"></div></details>';
}
function setFX(key, v) {
  const c = current();
  c.feedback ??= defaultFX(c);
  if (key === 'scene') c.feedback = { mode: c.feedback.mode, scene: v, ...clone(presets[v]) };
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
  box.innerHTML =
    `<div class="pairs">${menu('Presentation', 'mode', modes, f.mode, 'setFX')}${menu('Backdrop', 'scene', Object.keys(presets), f.scene, 'setFX', names)}</div>` +
    ['a', 'b']
      .map((side) => {
        const rows = f[side],
          end = Math.max(1, ...rows.map((r) => r[1] + r[2]));
        const allowed = {
          trolley: ['lever', 'travel'],
          convoy: ['ride', 'gate'],
          heinz: ['take', 'withdraw'],
          blank: [],
        }[f.scene].concat(['focus', 'fade', 'reveal'], effects);
        return `<section class="track"><h3>${T('After ' + side.toUpperCase())}</h3><p data-literal>${esc(tr().labels[side === 'a' ? 0 : 1])}</p>
  <div class="beat"><small>Action</small><small>Start (s)</small><small>Length (s)</small></div>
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
  <div class="row">${btn('Add cue', `editTrack('${side}',-1,0)`)}${btn('▶ Preview result', `playPreview('after${side}_0')`, 'primary')}</div></section>`;
      })
      .join('') +
    btn('Reset timeline', `setFX('scene','${f.scene}')`, 'quiet');
  translateUI(box);
}
// Original vector tableaux. All movement uses the same elapsed scene clock.
const line = (d, fill = 'none', w = 3) => `<path d="${d}" fill="${fill}" stroke-width="${w}"/>`;
const circ = (x, y, r, f = '#fff8e9') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const ink = '#202b42',
  gold = '#c39148',
  paper = '#fbf2dd',
  ivory = '#fffaf0';
const repeatSVG = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const group = (transform, inner) => `<g transform="${transform}">${inner}</g>`;
function wheel(x, y, r, a) {
  return group(
    `translate(${x} ${y}) rotate(${a})`,
    circ(0, 0, r, ink) +
      circ(0, 0, r - 4, paper) +
      repeatSVG(6, (i) => group('rotate(' + i * 30 + ')', line(`M0 -${r - 4}V${r - 4}`, 'none', 2))) +
      circ(0, 0, r / 5, gold),
  );
}
function figure(x, y, s, coat = ink) {
  return group(
    `translate(${x} ${y}) scale(${s})`,
    line('M-8 -32L-12 0M8 -32L12 0', 'none', 8) +
      line('M-14 -28L-12 -68Q0 -80 12 -68L15 -28Z', coat) +
      circ(0, -84, 11, paper) +
      line('M-14 -85Q-13 -101 3 -98Q12 -98 13 -84Z', gold) +
      line('M-12 -63L-21 -36M13 -63L23 -36', 'none', 5),
  );
}
function hills() {
  return (
    line('M-20 180Q120 56 252 114T493 96T735 90Q850 10 1030 130V390H-20Z', '#e5dcc7', 0) +
    repeatSVG(28, (i) =>
      group(
        `translate(${i * 39} ${132 + 16 * Math.cos(i * 0.69)}) scale(${0.35 + 0.12 * Math.cos(i * 1.7)})`,
        line('M-30 0L0 -105L30 0ZM0 0V20', '#a0a698', 2),
      ),
    ) +
    line('M0 156Q320 97 545 150T1040 146V415H0Z', '#efe6d2', 2) +
    repeatSVG(44, (i) =>
      line(`M${(i * 219) % 1000} ${184 + ((i * 51) % 211)}l16 -2m3 0l7 -1`, 'none', 1),
    )
  );
}
function trolleyArt(p) {
  const a = p('lever'),
    u = p('travel'),
    x = 112 + u * 707,
    y = 238 + Math.max(0, (x - 388) / 431) * (a > 0 ? -100 : 87);
  const angle = (x < 388 ? 0 : a ? -12 : 10) * Math.min(1, Math.max(0, (x - 388) / 65));
  let s = hills();
  for (const end of [138, 325]) {
    const dy = end - 238;
    s += repeatSVG(24, (i) => {
      const q = i / 23;
      return line(`M${375 + 635 * q} ${212 + q * dy * 1.48}l-12 52`, 'none', 5);
    });
    for (const n of [-15, 15]) s += line(`M370 ${238 + n}L1020 ${238 + n + dy * 1.48}`, 'none', 5);
  }
  s +=
    repeatSVG(15, (i) => line(`M${i * 27} 212l-13 52`, 'none', 5)) +
    line('M0 223H390M0 253H390', 'none', 5);
  s += line(`M358 236l101 ${17 - 36 * a}`, 'none', 9);
  s += figure(890, 122, 0.83) + repeatSVG(5, (i) => figure(836 + i * 32, 312 + (i % 2) * 8, 0.82));
  s += group(
    `translate(${x} ${y}) rotate(${angle}) scale(${1 - 0.24 * u * a})`,
    wheel(-57, -5, 16, 900 * u) +
      wheel(46, -5, 16, 900 * u) +
      line('M-85 -19V-114L-65 -128H76L90 -115V-19Z', '#304756') +
      line('M-90 -110H94V-121H-90ZM-89 -53H92V-41H-89Z', gold) +
      repeatSVG(5, (i) => line(`M${-77 + 33 * i} -99h25v36h-25Z`, ivory)) +
      line('M-37 -129L-2 -153L36 -129M-32 -153H27', 'none', 4) +
      circ(84, -38, 10, ivory) +
      line('M-92 -19H98V-11H-92Z', ink),
  );
  // Foreground operator with a two-segment arm tracking the end of the lever.
  const theta = ((-34 + 70 * a) * Math.PI) / 180,
    hx = 366 + 101 * Math.sin(theta),
    hy = 361 - 101 * Math.cos(theta);
  s +=
    line('M315 381L330 353H401L416 381Z', gold) +
    line(`M366 360L${hx} ${hy}`, 'none', 10) +
    circ(366, 360, 10) +
    circ(hx, hy, 14, gold);
  s +=
    line('M151 408L161 302Q178 254 223 267Q253 280 251 343L256 410Z', '#586477') +
    circ(207, 230, 32, paper) +
    line('M171 230Q171 190 207 188Q240 187 245 218L252 222L181 233Z', gold);
  const ex = 260 + 54 * a,
    ey = 341 - 28 * a;
  s +=
    line(`M219 293L${ex} ${ey}L${hx - 6} ${hy + 6}`, 'none', 29) +
    line(`M219 293L${ex} ${ey}L${hx - 6} ${hy + 6}`, 'none', 21).replace(
      '<path',
      '<path stroke="#8797a4"',
    ) +
    circ(hx - 5, hy + 7, 11, paper);
  return s;
}
function labArt(p) {
  const take = p('take'),
    leave = p('withdraw'),
    v = take + leave;
  const face = (x, y, flip, head, coat) =>
    group(
      `translate(${x} ${y}) scale(${flip} 1)`,
      line('M-114 253L-103 134Q-91 83 -25 77H23Q105 99 106 239Z', coat) +
        line('M-25 75L9 153L32 80L11 62Z', paper) +
        line('M-18 82L-41 111L3 172M37 80L52 105L7 177') +
        group(
          `rotate(${head} 0 72)`,
          line('M-38 -21Q23 -62 43 2L48 20L60 31L44 35L39 69Q29 87 -19 66L-36 33Z', paper) +
            line('M-39 23Q-68 -15 -31 -42Q-8 -64 12 -50Q58 -49 49 -10L28 -18L6 3L-10 -9L-23 34Z', ink) +
            line('M20 7l13 4M21 18l12 1M25 53q7 -4 13 1') +
            circ(-23, 23, 10, paper),
        ),
    );
  let s =
    line('M0 0H1000V399H0Z', '#f5eddd', 0) + line('M349 0V281H646V0M492 0V283M349 119H646', 'none', 8);
  s +=
    repeatSVG(8, (i) => line(`M${27 + i * 122} 0v278`, 'none', 1)) +
    line('M0 83H280M713 83H1000', 'none', 6);
  s += repeatSVG(7, (i) =>
    group(
      `translate(${i < 4 ? 45 + i * 58 : 765 + (i - 4) * 75} 81)`,
      line('M-18 0V-39L-10 -49V-62H10V-49L18 -39V0Z', i % 2 ? paper : '#9faeae') +
        line('M-18 -31H18V-12H-18Z', ivory),
    ),
  );
  s += face(230, 113, 1, 5 + 26 * leave, '#58677c') + face(777, 100, -1, 4 + 15 * take, ivory);
  s += line('M0 307H1000V402H0Z', '#d4ba8e') + line('M0 353H1000M0 365H1000', 'none', 4);
  const x = 493 - 168 * take,
    y = 318 - 79 * Math.sin(take * Math.PI) - 31 * take;
  s += group(
    `translate(${x} ${y}) rotate(${-11 * take})`,
    line('M-25 -2V-62L-12 -75V-91H12V-75L25 -62V-2Q0 5 -25 -2Z', gold) +
      line('M-16 -95H16V-82H-16Z', ink) +
      line('M-25 -61H25V-19H-25Z', ivory) +
      line('M0 -52V-29M-11 -41H11', 'none', 6),
  );
  const hx = 410 + 28 * Math.min(1, v * 8) - 120 * leave - 168 * take;
  s +=
    line(`M230 254L282 311L${hx} ${y - 34}`, 'none', 48) +
    line(`M230 254L282 311L${hx} ${y - 34}`, 'none', 41).replace('<path', '<path stroke="#627590"') +
    group(
      `translate(${hx} ${y - 34})`,
      line('M-8 -18L21 -24Q48 -34 54 -17L57 10L43 19L-8 16Z', paper) +
        line('M35 -9h24M37 1h21M36 10h19'),
    );
  return s;
}
function convoyArt(p, stopped) {
  const gate = p('gate'),
    u = p('ride'),
    x = -85 + (stopped ? 530 : 1270) * u;
  let s = hills() + line('M0 220L1000 162V366L0 310Z', '#e3ceb0', 2);
  s += group(
    'translate(788 266)',
    line('M-14 9V-113H13V9Z', ink) +
      group(`rotate(${85 * (1 - gate)} 0 -79)`, line('M20 -85H-180V-70H20Z', gold) + circ(0, -78, 9)),
  );
  const horse =
    repeatSVG(4, (i) => {
      const j = i % 2,
        phase = u * (stopped ? 11 : 31) + Math.PI * (j + (i > 1 ? 1 : 0));
      const a = Math.cos(phase) * 24,
        b = Math.sin(phase) * 16;
      return group(
        `translate(${i > 1 ? 177 : 96} -74)`,
        line(`M0 0L${a} 39L${a * 1.6 - 5} ${71 - Math.max(0, b)}l11 0`, 'none', 10),
      );
    }) +
    line(
      'M48 -98Q94 -114 125 -99L166 -101L193 -156L203 -174L205 -155L248 -121L238 -106L199 -116Q196 -56 152 -53L89 -60L68 -80L49 -40Z',
      '#79573f',
    ) +
    circ(207, -138, 3, ink) +
    line('M197 -145L229 -109L10 -47');
  const wagon =
    line('M-192 -119H19L2 -47H-172Z', '#ab7540') +
    line('M-176 -120Q-155 -180 -113 -120Q-72 -178 -34 -120Z', '#87664b') +
    line('M-184 -95H12M-179 -70H7M-38 -65L94 -70') +
    wheel(-146, -32, 32, u * 990) +
    wheel(-13, -32, 32, u * 990) +
    line('M-118 -104H-65V-73H-118Z', paper) +
    circ(-91, -88, 10, gold);
  s += group(`translate(${x} 301)`, horse + wagon);
  s += figure(885, 345, 1.52) + figure(944, 353, 1.18, '#758297');
  if (gate > 0.9)
    s += group(
      `translate(${481 + 264 * p('coin')} ${292 - 98 * Math.sin(p('coin') * Math.PI)})`,
      line('M-24 0V-29Q0 -54 24 -29V0Z', gold) + line('M-23 -21H24M0 -20V-6'),
    );
  return s;
}
let feedbackFrame,
  feedbackAudio = [];
function stopFeedback() {
  cancelAnimationFrame(feedbackFrame);
  for (const s of feedbackAudio) s.pause();
  feedbackAudio = [];
  document.querySelector('.stage')?.classList.remove('consequence');
}
function showFeedback(c, side, restoring) {
  const f = c.feedback;
  if (!f || f.mode === 'Neutral') return false;
  const rows = f[side],
    played = new Map(),
    end = Math.max(0.7, ...rows.map((r) => r[1] + r[2]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const audio = f.mode !== 'Visual';
  const stage = $('.stage'),
    screen = $('.performance');
  stage.classList.add('consequence');
  cast(null);
  backdrop();
  $('.viewport').onclick = null;
  const choice = chapter().t.labels[side === 'a' ? 0 : 1];
  $('.lower').innerHTML =
    `<div class="outcome"><span>${esc(choice)}</span><progress value="0" max="${end}"></progress></div>`;
  screen.innerHTML = `<div class="film">${f.scene === 'blank' ? '<img alt="" src="' + esc(backImage(c) || media.guide) + '">' : '<svg viewBox="0 0 1000 400" xmlns="http://www.w3.org/2000/svg" stroke="#202b42" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none"></svg>'}</div>`;
  const art = screen.firstElementChild.firstElementChild;
  const timer = $('.outcome progress');
  const start = clock();
  log(restoring ? 'feedback_restart' : 'feedback_start', side, 0, {
    extra_data: {
      mode: f.mode,
      scene: f.scene,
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
      const p = (k) => {
        const r = rows.findLast((x) => x[0] === k && time >= x[1]);
        if (!r) return 0;
        const q = Math.min(1, (time - r[1]) / r[2]);
        return reduce ? (q > 0.5 ? 1 : 0) : q * q * (3 - 2 * q);
      };
      if (f.scene !== 'blank')
        art.innerHTML = { trolley: trolleyArt, heinz: labArt, convoy: convoyArt }[f.scene](
          p,
          rows.some((r) => r[0] === 'gate'),
        );
      art.style.transform = `scale(${1 + 0.16 * p('focus')})`;
      screen.firstElementChild.style.opacity = String(
        (1 - p('fade')) * (rows.some((r) => r[0] === 'reveal') ? p('reveal') : 1),
      );
    }
    feedbackFrame = requestAnimationFrame(frameFX);
  }
  frameFX();
  return true;
}
