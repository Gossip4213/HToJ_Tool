'use strict';
const languages = {
  EN: 'English',
  ZH: '中文',
  JP: '日本語',
  KR: '한국어',
  DE: 'Deutsch',
  PL: 'Polski',
};
const validId = (s) => typeof s === 'string' && /^[a-z0-9][a-z0-9_-]{0,63}$/i.test(s);
const hasText = (s) => typeof s === 'string' && s.trim().length > 0;
const sheetKeys = [
  'purpose',
  'procedure',
  'risk',
  'use',
  'contact',
  'withdrawal',
  'consent',
  'debrief',
];
const completeSheet = (t) => sheetKeys.every((k) => hasText(t?.[k]));
function validate(p, draft = false) {
  const must = (ok, msg) => {
    if (!ok) throw Error(msg);
  };
  must(
    p?.format === 'htoj-2' && validId(p.id) && hasText(p.version) && hasText(p.title),
    'Check study ID, title and version.',
  );
  must(
    Array.isArray(p.cases) && p.cases.length > 0 && p.cases.length <= 100,
    '1–100 cases required.',
  );
  for (const pair of Object.values(p.portraits || {}))
    for (const img of Object.values(pair)) {
      must(
        typeof img === 'string' && /^data:image\/(png|webp);base64,[a-z0-9+/=]+$/i.test(img),
        'Invalid portrait.',
      );
    }
  for (const [l, book] of Object.entries(p.interludes || {})) {
    must(
      Object.hasOwn(languages, l) && Object.values(book).every((x) => typeof x === 'string'),
      'Invalid opening or closing.',
    );
  }
  const e = p.ethics;
  if (e !== undefined) {
    const message = 'Check the study information in Publish.';
    must(
      typeof e?.version === 'string' &&
        e.version.length <= 64 &&
        Number.isInteger(e.keep) &&
        Number.isInteger(e.window) &&
        e.sheets?.EN,
      message,
    );
    for (const [l, t] of Object.entries(e.sheets)) {
      must(
        Object.hasOwn(languages, l) &&
          t &&
          typeof t === 'object' &&
          !Array.isArray(t) &&
          Object.entries(t).every(
            ([k, v]) => sheetKeys.includes(k) && typeof v === 'string' && v.length <= 5000,
          ),
        message,
      );
      must(draft || completeSheet(t), message);
    }
    must(
      draft ||
        (hasText(e.version) &&
          e.keep >= 1 &&
          e.keep <= 36500 &&
          e.window >= 0 &&
          e.window <= e.keep),
      message,
    );
  }
  const ids = new Set();
  for (const c of p.cases) {
    must(validId(c.id) && !ids.has(c.id), 'Use distinct case IDs, letters, digits, _ or -.');
    ids.add(c.id);
    if (c.feedback)
      (typeof module !== 'undefined' ? require('./feedback.js').checkFeedback : checkFeedback)(
        c.feedback,
      );
    for (const t of Object.values(c.translations || {}))
      for (const cue of Object.values(t.cues || {}))
        must(
          !cue.motion || ['Still', 'Slide', 'Step in', 'Nod'].includes(cue.motion),
          'Invalid motion.',
        );
    must(
      !c.image ||
        ['trolley', 'heinz', 'convoy'].includes(c.image) ||
        /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(c.image),
      'Use PNG, JPEG or WebP.',
    );
    must(
      !c.points ||
        (Array.isArray(c.points) &&
          c.points.every(
            (pt) =>
              Array.isArray(pt) &&
              pt.length === 2 &&
              pt.every((n) => Number.isFinite(n) && n >= 0 && n <= 100),
          )),
      'Invalid marker position.',
    );
    must(
      ['heads', 'tails', 'none'].includes(c.outcome) && c.translations?.EN,
      'Each case needs English and a defined outcome.',
    );
    for (const [l, t] of Object.entries(c.translations)) {
      if (typeof module !== 'undefined') require('./stage.js').checkDirection(c, t);
      else checkDirection(c, t);
      const msg = c.id + ' / ' + l + ': ';
      must(draft || !t.draft, msg + 'translation is still a draft.');
      must(
        Object.hasOwn(languages, l) && hasText(t.title) && hasText(t.prompt),
        msg + 'missing title or prompt.',
      );
      must(
        Array.isArray(t.labels) &&
          t.labels.length === (c.outcome === 'none' ? 2 : 3) &&
          t.labels.every(hasText) &&
          new Set(t.labels).size === t.labels.length,
        msg + 'check response labels.',
      );
      if (c.outcome !== 'none')
        must(
          hasText(t.coin) &&
            Array.isArray(t.follow) &&
            t.follow.length === 2 &&
            t.follow.every(hasText) &&
            t.follow[0] !== t.follow[1],
          msg + 'check outcome and both follow-ups.',
        );
      const keys = new Set();
      must(Array.isArray(t.details), msg + 'details required.');
      for (const d of t.details) {
        must(
          validId(d.id) && !keys.has(d.id) && hasText(d.label) && hasText(d.body),
          msg + 'check investigation IDs and text.',
        );
        keys.add(d.id);
      }
      must(
        [...keys].join('|') === c.translations.EN.details.map((x) => x.id).join('|'),
        msg + 'match investigation IDs and order to English.',
      );
    }
  }
  for (const [i, c] of p.cases.entries()) {
    for (const dest of Object.values(c.next || {})) {
      must(
        !dest || dest === '@end' || p.cases.slice(i + 1).some((x) => x.id === dest),
        'Update the forward route in ' + c.id,
      );
    }
  }
  return p;
}
function plan(p, native, others, pool, random = Math.random) {
  const known = [native, ...others],
    base = Object.hasOwn(languages, native)
      ? native
      : known.includes('EN')
        ? 'EN'
        : others.find((x) => Object.hasOwn(languages, x)) || 'EN';
  const eligible = [
    ...new Set(pool.filter((l) => known.includes(l) && Object.hasOwn(languages, l))),
  ];
  return p.cases.map((c) => {
    const assigned = eligible.length ? eligible[Math.floor(random() * eligible.length)] : base;
    const actual = [assigned, base, 'EN', ...known].find((l) => Object.hasOwn(c.translations, l));
    return {
      trial_id: c.id,
      assigned_language: assigned,
      presented_language: actual,
      fallback: assigned !== actual,
    };
  });
}
function decision(c, id) {
  const delegated = ['accept', 'reject'].includes(id);
  return {
    choice_id: id,
    coin_outcome: delegated ? c.outcome : '',
    final_choice: delegated
      ? (id === 'accept') === (c.outcome === 'heads')
        ? 'a'
        : 'b'
      : id === 'coin'
        ? ''
        : id,
  };
}
function parseCSV(raw) {
  const rows = [],
    row = [];
  let quoted = false,
    cell = '';
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '"') {
      if (quoted && raw[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && [',', '\r', '\n'].includes(ch)) {
      row.push(cell);
      cell = '';
      if (ch !== ',') {
        if (ch === '\r' && raw[i + 1] === '\n') i++;
        rows.push(row.splice(0));
      }
    } else cell += ch;
  }
  if (quoted) throw Error('Unclosed CSV field.');
  if (row.length || cell) rows.push([...row, cell]);
  return rows;
}
function parseData(raw) {
  raw = raw.trim();
  if (/^[\[{]/.test(raw)) {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [v];
  }
  return parseCSV(raw)
    .filter((row) => row.some(Boolean))
    .map((row) => {
      for (const cell of row) {
        try {
          const v = JSON.parse(cell);
          if (v?.current_session) return v;
        } catch {}
      }
      return null;
    })
    .filter((x, i) => x || i !== 0);
}
function csv(rows) {
  const cols = [...new Set(rows.flatMap(Object.keys))];
  const quote = (x) => {
    let s = String(x ?? '');
    if (typeof x === 'string' && /^[\s\u0000]*[=+@-]/.test(s)) s = "'" + s;
    return '"' + s.replaceAll('"', '""') + '"';
  };
  return [cols, ...rows.map((r) => cols.map((k) => r[k]))]
    .map((row) => row.map(quote).join(','))
    .join('\r\n');
}
function analyse(payloads) {
  const sessions = [],
    events = [],
    trials = [],
    issues = [],
    participants = new Map(),
    seen = new Set();
  for (const [idx, p] of payloads.entries()) {
    const s = p?.current_session,
      profile = p?.profile,
      sid = s?.session_id;
    const flag = (issue) =>
      issues.push({ row: idx + 1, session_id: typeof sid === 'string' ? sid : '', issue });
    if (
      !hasText(sid) ||
      (typeof s.study_hash !== 'undefined' && typeof s.study_hash !== 'string') ||
      !hasText(profile?.subject_id) ||
      !Array.isArray(s.events) ||
      s.events.some((e) => !hasText(e?.event_type))
    ) {
      flag('Malformed or missing session');
      continue;
    }
    if (seen.has(sid)) {
      flag('Duplicate session ID · first record retained');
      continue;
    }
    seen.add(sid);
    const person = JSON.stringify([profile.user_uuid || '', profile.subject_id]);
    if (!profile.user_uuid) flag('Missing installation ID');
    if (!s.simulated && ['browser', 'browser-stage'].includes(s.client) && !s.consent_version)
      flag('Missing consent version');
    if (participants.has(person)) flag('Repeated profile · check for repeat participation');
    const key = {
      participant: person,
      session_id: sid,
      study: s.study_id || 'legacy',
      version: s.study_version || s.game_version,
      revision: s.study_hash || '',
      client: s.client || (p.schema_version === 2 ? 'desktop' : 'legacy'),
      source: s.simulated ? 'simulation' : 'import',
    };
    participants.set(person, {
      participant: person,
      native_language: profile.native_language,
      other_languages: JSON.stringify(profile.secondary_languages || []),
    });
    sessions.push({
      ...key,
      start: s.session_start,
      end: s.session_end,
      status: s.status || 'unknown',
      schema: p.schema_version,
      native_language: profile.native_language,
      other_languages: JSON.stringify(profile.secondary_languages || []),
      ui_language: profile.locked_game_language,
      is_multilingual: profile.is_multilingual,
      dynamic_requested: s.dynamic_requested,
      pool: JSON.stringify(s.pool || []),
      consent: s.consent_version,
      release_id: s.release_id,
      sheet_version: s.sheet_version,
      sheet_language: s.sheet_language,
      consented_at: s.consented_at,
    });
    if (s.status !== 'complete') flag('Incomplete or unverified completion');
    if (p.schema_version !== 2) flag('Legacy schema · no inferred choice IDs');
    let t = null;
    const finish = () => {
      if (!t) return;
      if (!['a', 'b'].includes(t.final_choice)) flag('Missing final decision · ' + t.trial_id);
      trials.push(t);
      t = null;
    };
    let n = 0;
    for (const [j, e] of s.events.entries()) {
      events.push({
        ...key,
        sequence: j + 1,
        ...Object.fromEntries(
          [
            'timestamp',
            'trial_id',
            'presented_language',
            'event_type',
            'assigned_language',
            'target_id',
            'choice_id',
            'coin_outcome',
            'final_choice',
            'duration_sec',
            'extra_data',
            'text_delay_ms',
            'stage_scale',
            'audio_enabled',
            'track',
          ].map((k) => [k, e[k]]),
        ),
      });
      if (e.event_type === 'trial_start') {
        finish();
        t = {
          ...key,
          order: ++n,
          trial_id: e.trial_id,
          language: e.presented_language,
          assigned: e.assigned_language || e.presented_language,
          inspections: 0,
          sequence: '',
          hover_sec: 0,
          interrupted: false,
          info_visible_sec: 0,
          primary: '',
          primary_sec: null,
          coin_outcome: '',
          follow_up: '',
          follow_sec: null,
          final_choice: '',
        };
        if (
          e.trial_id &&
          (s.route || s.assignment)?.[n - 1] &&
          (s.route || s.assignment)[n - 1].trial_id !== e.trial_id
        )
          flag('Case differs from assignment');
        if (!t.language || !t.trial_id) flag('Missing case or language');
        if (t.assigned !== t.language) flag('Language fallback · ' + t.trial_id);
      }
      if (['load_game', 'resume_session'].includes(e.event_type))
        flag('Reload or resume · review timing');
      if (!t) {
        if (e.event_type === 'choice_made' && p.schema_version === 2)
          flag('Choice outside a trial');
        continue;
      }
      if (e.trial_id && e.trial_id !== t.trial_id) flag('Case changed during trial');
      if (e.presented_language && e.presented_language !== t.language)
        flag('Language changed during trial');
      if (['pause', 'blur', 'resume_session', 'load_game'].includes(e.event_type))
        t.interrupted = true;
      if (e.event_type === 'investigate_object') {
        t.inspections++;
        t.sequence += (t.sequence ? ' > ' : '') + e.target_id;
      }
      if (e.event_type === 'info_visible' && Number.isFinite(e.duration_sec))
        t.info_visible_sec += e.duration_sec;
      if (e.event_type === 'hover' && Number.isFinite(e.duration_sec))
        t.hover_sec += e.duration_sec;
      if (e.event_type === 'choice_made') {
        const id = e.choice_id,
          secondary = ['accept', 'reject'].includes(id);
        if (
          !['a', 'b', 'coin', 'accept', 'reject'].includes(id) ||
          t.final_choice ||
          (secondary ? t.primary !== 'coin' : !!t.primary)
        )
          flag('Unexpected decision sequence');
        const rt = Number.isFinite(e.duration_sec) && e.duration_sec >= 0 ? e.duration_sec : null;
        if (rt === null) flag('Invalid response time');
        if (secondary) {
          if (
            !['heads', 'tails'].includes(e.coin_outcome) ||
            decision({ outcome: e.coin_outcome }, id).final_choice !== e.final_choice
          )
            flag('Inconsistent scripted outcome');
        } else if (['a', 'b'].includes(id) && id !== e.final_choice)
          flag('Inconsistent direct response');
        if (secondary) {
          t.follow_up = id;
          t.follow_sec = rt;
          t.coin_outcome = e.coin_outcome;
        } else {
          t.primary = id;
          t.primary_sec = rt;
        }
        t.final_choice = e.final_choice;
      }
      if (e.event_type === 'trial_end') finish();
    }
    finish();
    if (
      s.status === 'complete' &&
      (!n ||
        (s.assignment?.length && (s.route?.length ?? s.assignment.length) !== n) ||
        (!s.assignment && s.study_id === 'three-dilemmas' && n !== 3))
    )
      flag('Unexpected trial count');
  }
  return { participants: [...participants.values()], sessions, trials, events, issues };
}
function summary(rows) {
  const groups = new Map();
  for (const t of rows) {
    const key = JSON.stringify([
      t.study,
      t.version,
      t.revision,
      t.client,
      t.source,
      t.trial_id,
      t.language,
    ]);
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(t);
  }
  return [...groups.values()].map((group) => {
    const { study, version, revision, client, source, trial_id, language } = group[0];
    const complete = group.filter((t) => ['a', 'b'].includes(t.final_choice));
    const rt = complete
      .filter((t) => !t.interrupted && Number.isFinite(t.primary_sec))
      .map((t) => t.primary_sec)
      .sort((a, b) => a - b);
    const mid = Math.floor(rt.length / 2);
    return {
      study,
      version,
      source,
      trial_id,
      language,
      n: complete.length,
      final_a: complete.filter((t) => t.final_choice === 'a').length,
      delegated: complete.filter((t) => t.primary === 'coin').length,
      rt_n: rt.length,
      median_sec: rt.length ? (rt[mid] + rt[Math.floor((rt.length - 1) / 2)]) / 2 : null,
      client,
      revision,
    };
  });
}
if (typeof module !== 'undefined')
  module.exports = { validate, plan, decision, parseCSV, parseData, csv, analyse, summary };
