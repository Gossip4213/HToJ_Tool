// Use only behind the Sites identity gateway. No client-supplied owner or destination.
const json = (x, status = 200) =>
  Response.json(x, {
    status,
    headers: { 'cache-control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
  });
const error = (status, msg) => json({ error: msg }, status);
const utf = new TextEncoder();
async function digest(value) {
  const bytes = await crypto.subtle.digest('SHA-256', utf.encode(JSON.stringify(value)));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, '0')).join('');
}
const day = 86400000;
const token = (x) => typeof x === 'string' && /^[a-f0-9]{32}$/.test(x);
function validPolicy(p) {
  if (
    !p ||
    typeof p.version !== 'string' ||
    !p.version.trim() ||
    p.version.length > 64 ||
    !Number.isInteger(p.keep) ||
    p.keep < 1 ||
    p.keep > 36500 ||
    !Number.isInteger(p.window) ||
    p.window < 0 ||
    p.window > p.keep ||
    !p.sheets?.EN
  )
    return false;
  return Object.entries(p.sheets).every(
    ([l, t]) =>
      ['EN', 'ZH', 'JP', 'KR', 'DE', 'PL'].includes(l) &&
      ['purpose', 'procedure', 'risk', 'use', 'contact', 'withdrawal', 'consent', 'debrief'].every(
        (k) => typeof t?.[k] === 'string' && t[k].trim() && t[k].length <= 5000,
      ),
  );
}
export async function sweep(db, now = Date.now()) {
  return db.prepare('DELETE FROM responses WHERE expires <= ?').bind(now).run();
}
export async function studyApi(req, db, owner, bucket, now = Date.now()) {
  const url = new URL(req.url),
    path = url.pathname.slice('/api/htoj/'.length);
  const post = req.method === 'POST';
  if (!post && req.method !== 'GET') return error(405, 'Method');
  if (
    post &&
    (req.headers.get('Origin') !== url.origin ||
      req.headers.get('Content-Type') !== 'application/json')
  )
    return error(403, 'Origin');
  const query = (sql, ...args) => (args.length ? db.prepare(sql).bind(...args) : db.prepare(sql));
  const read = async (limit) => {
    if (Number(req.headers.get('content-length')) > limit) return;
    let bytes = 0,
      txt = '',
      decoder = new TextDecoder();
    for await (const chunk of req.body || []) {
      bytes += chunk.length;
      if (bytes > limit) return;
      txt += decoder.decode(chunk, { stream: true });
    }
    try {
      return JSON.parse(txt + decoder.decode());
    } catch {
      return null;
    }
  };
  await sweep(db, now);
  if (path === 'mine') {
    if (!owner) return error(401, 'Sign in');
    if (!post)
      return json(
        (
          await query(
            "SELECT id,title,mode,created,opens,closes,active,revision,(SELECT count(*) FROM responses WHERE release=id AND payload<>'') AS total FROM releases WHERE owner=? ORDER BY created DESC LIMIT 100",
            owner,
          ).all()
        ).results,
      );
    const body = await read(bucket ? 12000000 : 1500000);
    if (!body) return error(413, bucket ? 'Study limit 12 MB' : 'Study limit 1.5 MB');
    const { study, mode, opens, closes, repeat, notice } = body;
    if (
      !['demo', 'local', 'server'].includes(mode) ||
      typeof repeat !== 'boolean' ||
      ![opens, closes].every((x) => Number.isSafeInteger(x) && x >= 0) ||
      (closes && closes <= Math.max(opens, now)) ||
      typeof notice !== 'string' ||
      notice.length > 5000 ||
      ((mode === 'server' || study?.ethics) && !validPolicy(study?.ethics))
    )
      return error(422, 'Check dates and information sheet');
    if (
      study?.format !== 'htoj-2' ||
      typeof study.title !== 'string' ||
      !study.title.trim() ||
      study.title.length > 180 ||
      !Array.isArray(study.cases) ||
      !study.cases.length ||
      study.cases.length > 100
    )
      return error(422, 'Invalid study');
    const id = crypto.randomUUID(),
      revision = await digest(study);
    let snapshot = JSON.stringify({ study, notice });
    const big = utf.encode(snapshot).length > 1500000;
    if (big) {
      if (!bucket) return error(413, 'Study limit 1.5 MB');
      await bucket.put('studies/' + id, snapshot);
      snapshot = JSON.stringify({
        external: true,
        study: { id: study.id, version: study.version, ethics: study.ethics },
      });
    }
    try {
      await query(
        'INSERT INTO releases (id,owner,title,revision,mode,created,opens,closes,repeat,active,payload) VALUES(?,?,?,?,?,?,?,?,?,1,?)',
        id,
        owner,
        study.title,
        revision,
        mode,
        now,
        opens,
        closes,
        +repeat,
        snapshot,
      ).run();
    } catch (e) {
      if (big) await bucket.delete('studies/' + id);
      throw e;
    }
    return json({ id, revision }, 201);
  }
  const m = /^([a-f0-9-]{36})(?:\/(responses|close|withdraw|delete))?$/.exec(path);
  if (!m) return error(404, 'Unknown link');
  const [, id, action] = m;
  const release = await query('SELECT * FROM releases WHERE id=?', id).first();
  if (!release) return error(404, 'Unknown link');
  if (action === 'delete' || action === 'withdraw') {
    if (!post || release.mode !== 'server') return error(405, 'Method');
    const admin = action === 'delete';
    if (admin && (!owner || owner !== release.owner)) return error(403, 'Private');
    const input = await read(512);
    const code = admin ? input?.sid : input?.code;
    if (!token(code)) return error(422, 'Invalid code');
    // A one-way session marker blocks a retry until the original retention deadline.
    const key = await digest([id, code]);
    const result = admin
      ? await query(
          "UPDATE responses SET payload='',receipt=NULL,until_ms=NULL,received=0 WHERE release=? AND (sid=? OR sid=?) AND payload<>''",
          id,
          key,
          code,
        ).run()
      : await query(
          "UPDATE responses SET payload='',receipt=NULL,until_ms=NULL,received=0 WHERE release=? AND receipt=? AND until_ms>?",
          id,
          key,
          now,
        ).run();
    if (!(result.meta?.changes ?? result.changes)) return error(404, 'Unknown or expired');
    return json({ deleted: true });
  }
  if (action === 'close' || (action === 'responses' && !post)) {
    if (!owner || owner !== release.owner) return error(403, 'Private');
    if (action === 'close') {
      if (!post) return error(405, 'Method');
      await query('UPDATE releases SET active=0 WHERE id=? AND owner=?', id, owner).run();
      return json({ closed: true });
    }
    const offset = Number(url.searchParams.get('offset') || 0);
    if (!Number.isSafeInteger(offset) || offset < 0) return error(400, 'Offset');
    const rows = (
      await query(
        "SELECT payload FROM responses WHERE release=? AND payload<>'' ORDER BY rowid LIMIT 10 OFFSET ?",
        id,
        offset,
      ).all()
    ).results;
    return json(rows.map((x) => JSON.parse(x.payload)));
  }
  const { opens, closes, mode, repeat, revision } = release;
  if (!release.active || opens > now || (closes && now >= closes))
    return error(410, 'Study unavailable');
  let content = JSON.parse(release.payload);
  if (!action && !post && content.external) {
    const file = await bucket?.get('studies/' + id);
    if (!file) return error(503, 'Study unavailable');
    content = await file.json();
  }
  const { study, notice } = content;
  if (!action && !post) return json({ study, mode, repeat: !!repeat, revision, notice });
  if (!post || action !== 'responses' || mode !== 'server')
    return error(403, 'Collection disabled');
  const policy = study.ethics;
  const input = await read(500000);
  const data = policy ? input?.record : input,
    s = data?.current_session;
  if (
    data?.schema_version !== 2 ||
    !data.profile?.subject_id ||
    !s ||
    s.status !== 'complete' ||
    s.collection !== 'server' ||
    s.simulated ||
    s.study_id !== study.id ||
    s.study_version !== study.version ||
    s.study_hash !== revision ||
    s.release_id !== id ||
    s.consent_version !== 'release-' + id ||
    (policy &&
      (!validPolicy(policy) ||
        s.sheet_version !== policy.version ||
        !Object.hasOwn(policy.sheets, s.sheet_language) ||
        s.sheet_language !==
          (Object.hasOwn(policy.sheets, data.profile.locked_game_language)
            ? data.profile.locked_game_language
            : 'EN') ||
        typeof s.consented_at !== 'string' ||
        !Number.isFinite(Date.parse(s.consented_at)) ||
        Date.parse(s.consented_at) <= now - policy.keep * day ||
        Date.parse(s.consented_at) > now + 300000 ||
        s.events?.[0]?.event_type !== 'consent' ||
        s.events[0].timestamp !== s.consented_at ||
        s.events[0].target_id !== s.sheet_language ||
        (policy.window > 0 && !token(input.code)))) ||
    !token(s.session_id) ||
    !Array.isArray(s.events) ||
    !s.events.some((e) => e?.event_type === 'trial_end')
  )
    return error(422, 'Check submission');
  const payload = JSON.stringify(data);
  const key = policy ? await digest([id, s.session_id]) : s.session_id;
  const receipt = policy?.window ? await digest([id, input.code]) : null;
  await query(
    'INSERT OR IGNORE INTO responses (release,sid,received,payload,expires,until_ms,receipt) SELECT ?,?,?,?,?,?,? WHERE EXISTS (SELECT 1 FROM releases WHERE id=? AND active=1)',
    id,
    key,
    now,
    payload,
    policy ? now + day * policy.keep : null,
    receipt ? now + day * policy.window : null,
    receipt,
    id,
  ).run();
  const check = await query(
    'SELECT payload,receipt,until_ms FROM responses WHERE release=? AND sid=?',
    id,
    key,
  ).first();
  if (check?.payload !== payload || check.receipt !== receipt)
    return error(409, 'Already submitted');
  return json({ session_id: s.session_id, withdraw_until: check.until_ms });
}
