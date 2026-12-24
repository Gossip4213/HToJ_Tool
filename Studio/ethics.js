'use strict';
// All authored text travels inside the .htoj snapshot, including the offline player.
const sheetFields = {
  purpose: 'Purpose',
  procedure: 'What happens',
  risk: 'Possible discomfort',
  use: 'Data use and access',
  contact: 'Contact',
  withdrawal: 'Withdrawal and limits',
  consent: 'Agreement',
  debrief: 'After the study',
};
let sheetLocale = 'EN';
const policyLang = (l) => (study.ethics?.sheets[l] ? l : 'EN');
const P = (s) => T(s, ui);
function policyPanel() {
  const e = study.ethics;
  return `<section class="card policy"><div class="spread"><h2>Participant information</h2>
 <label><input type="checkbox" id="usePolicy" ${checked(e)} onchange="togglePolicy(this)">Use study-specific information</label></div>
 <div id="sheetEditor">${e ? editSheet() : ''}</div></section>`;
}
function togglePolicy(el) {
  if (!el.checked && !confirm(T('Participant information') + ' · ' + T('Cannot be undone.'))) {
    el.checked = true;
    return;
  }
  if (el.checked) study.ethics = { version: '1', keep: 30, window: 7, sheets: { EN: {} } };
  else delete study.ethics;
  sheetLocale = 'EN';
  remember();
  redrawSheet();
}
function redrawSheet() {
  const box = $('#sheetEditor');
  box.innerHTML = study.ethics ? editSheet() : '';
  translateUI(box);
}
function editSheet() {
  const e = study.ethics,
    t = e.sheets[sheetLocale] || {};
  return `<div class="policyGrid">
 <label>Version<input maxlength="64" id="sheetVersion" value="${esc(e.version)}" oninput="study.ethics.version=this.value;sheetEdited()"></label>
 <label>Keep responses (days)<input type="number" min="1" max="36500" value="${e.keep}" oninput="study.ethics.keep=Number(this.value);sheetEdited()"></label>
 <label>Withdrawal window (days, 0 disables codes)<input type="number" min="0" max="36500" value="${e.window}" oninput="study.ethics.window=Number(this.value);sheetEdited()"></label>
 </div><label>Translation<select id="sheetLocale" onchange="sheetLocale=this.value;redrawSheet()">${langs(sheetLocale)}</select></label>
 <div class="policyGrid copyFields">${Object.entries(sheetFields)
   .map(
     ([k, l]) =>
       `<label>${l}<textarea rows="2" maxlength="5000" data-sheet="${k}" oninput="updateSheet('${k}',this.value)">${esc(t[k])}</textarea></label>`,
   )
   .join('')}</div>
 <div id="coverage" class="small">${coverage()}</div>
 <details><summary>${T('Preview')} · ${languages[sheetLocale]}</summary><div id="policyPreview" data-literal>${previewSheet()}</div></details>`;
}
function updateSheet(key, value) {
  const books = study.ethics.sheets;
  (books[sheetLocale] ??= {})[key] = value;
  if (sheetLocale !== 'EN' && !Object.values(books[sheetLocale]).some(hasText))
    delete books[sheetLocale];
  sheetEdited();
}
function sheetEdited() {
  remember();
  $('#coverage').innerHTML = coverage();
  $('#policyPreview').innerHTML = previewSheet();
}
function coverage() {
  const e = study.ethics;
  const missing = uiCodes.filter((l) => !e.sheets[l]);
  const incomplete = Object.keys(e.sheets).filter((l) => !completeSheet(e.sheets[l]));
  return (
    [
      incomplete.length ? T('Incomplete') + ' · ' + incomplete.join(', ') : '',
      missing.length ? T('English fallback') + ' · ' + missing.join(', ') : '',
    ]
      .filter(Boolean)
      .join(' / ') || '✓'
  );
}
function previewSheet() {
  const l = policyLang(sheetLocale),
    t = study.ethics.sheets[l];
  return (
    sheetSummary(l, true) +
    `<p>${esc(t.consent)}</p><h3>${T('After the study', l)}</h3><p>${esc(t.debrief)}</p>`
  );
}
function sheetSummary(l, server) {
  const e = study.ethics,
    t = e.sheets[l];
  return `<div class="sheetText" lang="${{ JP: 'ja', KR: 'ko' }[l] || l.toLowerCase()}"><p>${esc(t.purpose)}</p>
 <p>${esc(t.risk)}</p>
 ${server ? `<div class="small">${T('Database retention in days', l)} · ${e.keep} / ${T('Days to withdraw after submission', l)} · ${e.window}</div>` : ''}
 <details><summary>${T('Participant information', l)} · ${languages[l]} · ${esc(e.version)}</summary>
 ${['procedure', 'use', 'withdrawal', 'contact'].map((k) => `<p><b>${T(sheetFields[k], l)}</b><br>${esc(t[k])}</p>`).join('')}</details></div>`;
}
function beforeStudy() {
  if (isDemo()) return `<p>${P('Demo only. No answers are saved or submitted.')}</p>`;
  const e = study.ethics,
    l = policyLang(ui);
  return `${e && l !== ui ? '<b>' + P('English fallback') + ' · EN</b>' : ''}${e ? sheetSummary(l, release?.mode === 'server') : release?.notice ? '<p class="sheetText">' + esc(release.notice) + '</p>' : ''}
 <p class="small">${W(remote() ? 28 : 16)}</p>
 <label><input id="agree" type="checkbox" onchange="document.querySelector('#start').disabled=!this.checked">${W(6)}
 ${e ? `<span class="sheetText">${esc(e.sheets[l].consent)}</span>` : ''}</label>`;
}
function afterStudy() {
  const t = study.ethics?.sheets[policyLang(ui)];
  const coin = session().events.some(
    (e) => e.event_type === 'coin_toss' || e.event_type === 'coin_presented',
  );
  return `${t ? `<p class="sheetText">${esc(t.debrief)}</p>` : ''}
 ${coin ? `<p>${P('The coin result was part of the story. It was set in advance.')}</p>` : ''}
 ${t ? `<details><summary>${P('Contact')}</summary><p class="sheetText">${esc(t.contact)}</p></details>` : ''}`;
}
function decline() {
  activeRun = null;
  packet = null;
  layout(hero(study.title, P('No answers were sent.')), true);
}
function discardAnswers() {
  if (!packet || !confirm(P(activeRun.attempted ? 'Clear local copy' : 'Discard answers') + '?'))
    return;
  if (!save(slot(), null)) {
    toast(W(29));
    return;
  }
  const attempted = activeRun.attempted;
  activeRun = null;
  packet = null;
  layout(
    hero(
      study.title,
      attempted
        ? P('Submission unconfirmed. Retry or check with the study team.')
        : P('No answers were sent.'),
    ),
    true,
  );
}
function withdrawalURL() {
  const url = new URL('./index.html', location.href);
  url.search = new URLSearchParams({ withdraw: releaseId, lang: ui });
  return url.href;
}
function receiptPanel(until) {
  if (!activeRun.code) return '';
  const url = withdrawalURL();
  return `<div class="receipt"><b>${P('Withdrawal code')}</b><p><code>${esc(activeRun.code)}</code></p>
 ${until ? `<p>${P('Withdraw by')} · ${esc(new Date(until).toLocaleString())}</p>` : ''}
 <p>${P('Keep this code and link private.')}</p>
 <div class="row">${btn(P('Download receipt'), 'saveReceipt()')}<a href="${esc(url)}" target="_blank" rel="noopener">${P('Withdraw my answers')}</a></div></div>`;
}
function saveReceipt() {
  download(
    'HToJ.txt',
    study.title + '\n' + withdrawalURL() + '\n' + $('.receipt').innerText,
    'text/plain',
  );
}
function withdrawalPage() {
  const id = launch.get('withdraw');
  if (!hosted || !/^[a-f0-9-]{36}$/.test(id)) return layout('<p>Study unavailable</p>', true);
  ui = uiCodes.includes(launch.get('lang')) ? launch.get('lang') : 'EN';
  document.documentElement.lang = { JP: 'ja', KR: 'ko' }[ui] || ui.toLowerCase();
  layout(
    `<form class="card" id="withdrawForm"><label>${P('Withdrawal code')}<input autocomplete="off" id="receiptCode" required maxlength="32" pattern="[a-f0-9]{32}"></label>
 <p>${P('Cannot be undone.')}</p><button>${P('Withdraw my answers')}</button><p role="status"></p></form>`,
    true,
  );
  $('#withdrawForm').onsubmit = async (e) => {
    e.preventDefault();
    const b = $('form button');
    b.disabled = true;
    try {
      await apiCall(id + '/withdraw', { code: $('#receiptCode').value });
      layout(hero(W(14), P('Removed from the study database.')), true);
    } catch (err) {
      b.disabled = false;
      $('form [role=status]').textContent =
        err.status === 404 ? P('Code invalid or expired.') : P('Study unavailable');
    }
  };
}
