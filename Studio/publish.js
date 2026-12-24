'use strict';
const launch = new URLSearchParams(location.search);
const releaseId = launch.get('study');
const onlineStudio = '__STUDIO_ADDRESS__';
const hosted =
  typeof document !== 'undefined' && !!document.querySelector('meta[name="htoj-host"]');
const api = '/api/htoj/';
let release = null;
const isDemo = () => release?.mode === 'demo';
const modeNames = { demo: 'Demo · no responses', local: 'Local JSON', server: 'Study database' };
function urlFor(id) {
  return new URL('./index.html?study=' + id, location.href).href;
}
async function apiCall(path, payload) {
  const r = await fetch(api + path, {
    cache: 'no-store',
    ...(payload
      ? {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      : {}),
  });
  if (!r.ok)
    throw Object.assign(
      Error(
        r.status === 401
          ? 'Sign in to publish'
          : r.status === 413
            ? 'Study limit 12 MB'
            : r.status === 422
              ? 'Check dates and information sheet'
              : 'Study unavailable',
      ),
      { status: r.status },
    );
  return r.json();
}
async function publication() {
  const online = hosted ? '/studio' : onlineStudio;
  const access = online.startsWith('__')
    ? ''
    : `<a class="button" href="${esc(online)}" target="_blank" rel="noopener">Open online Studio</a>`;
  const modes = Object.entries(modeNames)
    .map(([v, l]) => `<option value="${v}">${l}</option>`)
    .join('');
  layout(`<div class="spread"><h1>Publish & collect</h1>${btn('Export .htoj', 'exportStudy()')}</div>
 ${policyPanel()}<div class="releaseGrid"><section class="card"><div class="eyebrow">${T('Version')} ${esc(study.version)}</div>
 <h2 data-literal>${esc(study.title)}</h2>${
   hosted
     ? `<form id="releaseForm">
 <label>Response destination<select id="destination">${modes}</select></label>
 <div class="pairs"><label>Opens<input type="datetime-local" id="opens"></label><label>Closes<input type="datetime-local" id="closes"></label></div>
 <label><input id="repeat" type="checkbox" checked>Allow repeats on this browser</label>
 <p>Each link freezes this version. Anyone with the link can see the materials. Dates use your local time.</p>
 <button class="primary" id="createLink">Create link</button><div id="published" aria-live="polite"></div></form>`
     : `<p>Export .htoj here, then import it in online Studio to publish.</p>${access}`
 }</section>
 <section class="card"><h2>My releases</h2><div id="releases">${hosted ? '…' : T('No rows in this view.')}</div></section></div>`);
  if (!hosted) return;
  $('#destination').onchange = () => {
    const demo = $('#destination').value === 'demo';
    $('#repeat').disabled = demo;
    if (demo) $('#repeat').checked = true;
    if ($('#destination').value === 'server' && !study.ethics) {
      $('#usePolicy').click();
      $('#sheetVersion').focus();
    }
  };
  $('#destination').onchange();
  $('#releaseForm').onsubmit = async (e) => {
    e.preventDefault();
    if ($('#destination').value === 'server' && !study.ethics) {
      toast(T('Check the study information in Publish.'));
      return;
    }
    if (!valid()) return;
    const b = $('#createLink');
    b.disabled = true;
    try {
      const result = await apiCall('mine', {
        study,
        mode: $('#destination').value,
        notice: '',
        opens: Date.parse($('#opens').value) || 0,
        closes: Date.parse($('#closes').value) || 0,
        repeat: $('#repeat').checked,
      });
      if ($('#published')) $('#published').innerHTML = linkBox(result.id);
      await myReleases();
    } catch (err) {
      toast(T(err.message));
    } finally {
      b.disabled = false;
    }
  };
  await myReleases();
}
function linkBox(id) {
  return `<div class="linkbox"><a target="_blank" rel="noopener" href="${esc(urlFor(id))}">${esc(urlFor(id))}</a>${btn(T('Copy link'), "copyLink('" + id + "')")}</div>`;
}
async function copyLink(id) {
  try {
    await navigator.clipboard.writeText(urlFor(id));
    toast(T('Copied'));
  } catch {
    prompt(T('Copy link'), urlFor(id));
  }
}
async function myReleases() {
  const box = $('#releases');
  if (!box) return;
  try {
    const rows = await apiCall('mine');
    box.innerHTML =
      rows
        .map(
          (
            x,
          ) => `<article class="release"><b data-literal>${esc(x.title)}</b><p>${T(modeNames[x.mode])} · ${new Date(x.created).toLocaleString()} · ${x.revision.slice(0, 8)}</p>
  ${x.active ? linkBox(x.id) : T('Closed')}
  <div class="row">${x.mode === 'server' ? btn(T('View responses') + ' (' + x.total + ')', "loadResponses('" + x.id + "')", 'primary') : ''}${x.active ? btn(T('Close study'), "endRelease('" + x.id + "')", 'quiet') : ''}</div></article>`,
        )
        .join('') || T('No rows in this view.');
  } catch (err) {
    box.innerHTML = `<a href="/studio" target="_top">${esc(T(err.message))}</a>`;
    if ($('#createLink')) $('#createLink').disabled = true;
  }
}
async function endRelease(id) {
  if (!confirm(T('Close study') + '?')) return;
  try {
    await apiCall(id + '/close', {});
    $('#published').replaceChildren();
    await myReleases();
  } catch (e) {
    toast(T(e.message));
  }
}
function loadResponses(id) {
  page = 'Analysis';
  replaceData([]);
  return refreshHosted(id);
}
async function openLink() {
  try {
    if (releaseId) {
      if (!hosted || !/^[a-f0-9-]{36}$/.test(releaseId)) throw Error();
      release = await apiCall(releaseId);
      study = validate(release.study);
      if ((await fingerprint()) !== release.revision) throw Error();
    } else if (launch.has('demo')) release = { mode: 'demo', repeat: true };
    await setup();
  } catch {
    layout(
      '<section class="card"><h2>Study unavailable</h2>This link may have expired or the study has not opened yet.</section>',
      true,
    );
  }
}
// Assemble an offline copy on demand, keeping asset transfer out of the first visit.
async function portableDOM() {
  const doc = document.documentElement.cloneNode(true);
  doc.querySelector('meta[name="htoj-host"]')?.remove();
  doc.querySelector('#root').replaceChildren();
  const read = async (url) => {
    const r = await fetch(url);
    if (!r.ok) throw Error('Asset unavailable');
    return r;
  };
  const assets = {};
  await Promise.all(
    [...new Set([...Object.values(artwork), ...Object.values(media)])].map(async (url) => {
      if (!url.startsWith('../Assets/') && !url.startsWith('fx/')) return;
      const blob = await (await read(url)).blob();
      assets[url] = await new Promise((ok, no) => {
        const reader = new FileReader();
        reader.onload = () => ok(reader.result);
        reader.onerror = no;
        reader.readAsDataURL(blob);
      });
    }),
  );
  for (const l of doc.querySelectorAll('link[rel=stylesheet]')) {
    const tag = document.createElement('style');
    tag.textContent = await (await read(l.href)).text();
    l.replaceWith(tag);
  }
  for (const s of doc.querySelectorAll('script[src]')) {
    const name = s.getAttribute('src').replace('.js', '');
    let js = await (await read(s.src)).text();
    if (['media', 'app'].includes(name))
      for (const [url, data] of Object.entries(assets)) js = js.replaceAll(url, data);
    s.removeAttribute('src');
    s.id = 'portable-' + name;
    s.textContent = js;
  }
  return doc;
}

// Keep hosted views separate from file imports. A withdrawal invalidates all derived tables.
let viewedRelease = null,
  refreshSerial = 0;
async function refreshHosted(id, action) {
  const serial = ++refreshSerial;
  const rows = [];
  try {
    do {
      const batch = await apiCall(id + '/responses?offset=' + rows.length);
      rows.push(...batch);
      if (batch.length < 10) break;
    } while (true);
    if (
      serial !== refreshSerial ||
      page !== 'Analysis' ||
      document.body.classList.contains('entry')
    )
      return;
    const changed = JSON.stringify(rows) !== JSON.stringify(uploads);
    if (changed || viewedRelease !== id) {
      const selected = tab,
        language = filterLanguage,
        trial = filterTrial;
      replaceData(rows, id);
      if (action) {
        filterLanguage = language;
        filterTrial = trial;
        changeTab(selected);
      }
    }
    action?.();
  } catch (err) {
    if (serial !== refreshSerial) return;
    if (viewedRelease === id && page === 'Analysis') replaceData([]);
    toast(T(err.message));
  }
}
function ownerActions() {
  if (!viewedRelease) return '';
  return `<div class="row">${btn('Refresh', 'refreshHosted(viewedRelease)')}${btn('JSON', 'refreshHosted(viewedRelease,downloadRecords)')}
 ${
   uploads.length
     ? `<details><summary>${T('Delete response')}</summary><select aria-label="Session" id="removeSid">${uploads.map((r) => `<option>${esc(r.current_session.session_id)}</option>`).join('')}</select>
 ${btn(T('Delete response'), 'deleteRecord()', 'quiet')}</details>`
     : ''
 }</div>`;
}
function downloadRecords() {
  download(viewedRelease + '.json', JSON.stringify(uploads), 'application/json');
}
async function deleteRecord() {
  const id = viewedRelease,
    sid = $('#removeSid').value;
  if (!confirm(T('Delete response') + ' · ' + sid + '? ' + T('Cannot be undone.'))) return;
  try {
    await apiCall(id + '/delete', { sid });
    if (viewedRelease !== id) return;
    replaceData([]);
    await refreshHosted(id);
  } catch (err) {
    toast(T(err.message));
  }
}
function syncVisible() {
  if (
    viewedRelease &&
    page === 'Analysis' &&
    !document.hidden &&
    !document.body.classList.contains('entry')
  )
    refreshHosted(viewedRelease);
}
document.addEventListener('visibilitychange', syncVisible);
setInterval(syncVisible, 60000);
