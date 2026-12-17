'use strict';
/* NextWave Lead Finder. Plain JavaScript, no outside libraries.
   All business text is put on the page with textContent, never innerHTML. */

const STAGES = ['New', 'Contacted', 'Interested', 'Proposal sent', 'Won', 'Lost'];
const LS_KEY = 'nwlf-state-v1';
const TEMPLATES = [
  ['Just saying hi (no price)', "Hi! I'm Mike with NextWave Web Design here in Sacramento. I build simple websites for local businesses. If you ever need help with a website, I'm happy to help. Call or text me at (916) 813-7550."],
  ['Slow website', "Hi, this is Mike with NextWave Web Design in Sacramento. I took a quick look at {{name}}'s website on a phone and it loads slowly, which can make people leave before they call. I help local businesses with fast, simple sites. Want me to send a quick free look? (916) 813-7550."],
  ['No website', "Hi, this is Mike with NextWave Web Design in Sacramento. I noticed {{name}} doesn't have a website listed on Google yet. I build simple, professional sites for local businesses. Want a quick free quote? (916) 813-7550."],
  ['Follow-up', "Hi, it's Mike from NextWave Web Design following up on my earlier message to {{name}}. No pressure. If a new website would help, I'm happy to answer questions. (916) 813-7550."],
];

const state = { leads: {}, cloud: false };
const ui = { tab: 'find', stage: 'New', results: [], next: '', query: '', city: '', loading: false, error: '', scoring: 0, scoreTotal: 0, saveMsg: '', open: null, filter: '' };
let saveTimer = null;

/* ---------- tiny DOM helper ---------- */
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

async function api(path, method = 'GET', body) {
  const r = await fetch(path, { method, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : undefined, credentials: 'same-origin' });
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const e = new Error(data.error || 'Something went wrong.');
    e.status = r.status;
    throw e;
  }
  return data;
}

/* ---------- saving ---------- */
function scheduleSave() {
  ui.saveMsg = 'Saving...';
  paintSave();
  clearTimeout(saveTimer);
  saveTimer = setTimeout(doSave, 600);
}
async function doSave() {
  try { localStorage.setItem(LS_KEY, JSON.stringify({ leads: state.leads })); } catch {}
  if (state.cloud) {
    try {
      await api('/api/state', 'PUT', { leads: state.leads });
      ui.saveMsg = 'Saved to the cloud';
    } catch {
      ui.saveMsg = 'Cloud save failed. Saved on this device.';
    }
  } else {
    ui.saveMsg = 'Saved on this device only';
  }
  paintSave();
}
function paintSave() {
  const el = document.getElementById('savemsg');
  if (el) el.textContent = ui.saveMsg;
}
function loadLocal() {
  try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}').leads || {}; } catch { return {}; }
}

/* ---------- helpers ---------- */
const scoreClass = (s) => (s === null || s === undefined ? 'none' : s < 50 ? 'bad' : s < 70 ? 'warn' : 'good');
function scoreLabel(l) {
  if (!l.website) return ['No website', 'hot'];
  if (l.scoreError) return ['Test failed', 'none'];
  if (l.score === null || l.score === undefined) return ['Not tested', 'none'];
  return [`Speed ${l.score}/100`, scoreClass(l.score)];
}
const digits = (p) => String(p || '').replace(/\D/g, '');
const today = () => new Date().toISOString().slice(0, 10);
const fmtDate = (iso) => { try { return new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); } catch { return ''; } };
const pill = (text, cls) => h('span', { class: `pill ${cls}` }, text);

function addLead(p, stage = 'New') {
  if (state.leads[p.id]) return;
  state.leads[p.id] = { ...p, stage, notes: [], followUp: '', query: ui.query, city: ui.city, addedAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
}
function touch(l) { l.updatedAt = new Date().toISOString(); scheduleSave(); }

/* ---------- speed testing ---------- */
async function testSpeed(p, after) {
  if (!p.website) return;
  p.testing = true;
  after && after();
  try {
    const r = await api('/api/score', 'POST', { url: p.website, strategy: 'mobile' });
    p.score = r.score; p.lcp = r.lcp; p.testedAt = r.testedAt; p.scoreError = '';
  } catch (e) {
    p.scoreError = e.message;
  }
  p.testing = false;
  const saved = state.leads[p.id];
  if (saved) { if (saved !== p) Object.assign(saved, { score: p.score, lcp: p.lcp, testedAt: p.testedAt, scoreError: p.scoreError }); touch(saved); }
  after && after();
}
async function testAll(list) {
  const todo = list.filter((p) => p.website && (p.score === null || p.score === undefined) && !p.testing);
  ui.scoreTotal = todo.length; ui.scoring = 0; render();
  let i = 0;
  const worker = async () => {
    while (i < todo.length) {
      const p = todo[i++];
      await testSpeed(p, paintResults);
      ui.scoring++; paintResults();
    }
  };
  await Promise.all([worker(), worker(), worker()]);
  ui.scoreTotal = 0; render();
}

/* ---------- search ---------- */
async function runSearch(more) {
  if (ui.loading) return;
  const q = document.getElementById('q'), c = document.getElementById('city');
  if (!more) { ui.query = q.value.trim(); ui.city = c.value.trim(); ui.results = []; ui.next = ''; }
  if (!ui.query || !ui.city) { ui.error = 'Type a business type and a city.'; render(); return; }
  ui.loading = true; ui.error = ''; render();
  try {
    const r = await api('/api/search', 'POST', { query: ui.query, city: ui.city, pageToken: more ? ui.next : '' });
    const have = new Set(ui.results.map((x) => x.id));
    for (const p of r.places) if (!have.has(p.id)) ui.results.push({ ...p, score: state.leads[p.id]?.score ?? null });
    ui.next = r.nextPageToken || '';
    if (!ui.results.length) ui.error = 'No businesses found. Try a different word or city.';
  } catch (e) {
    ui.error = e.message;
    if (e.status === 401) { location.reload(); return; }
  }
  ui.loading = false; render();
}

/* ---------- views ---------- */
function leadCard(p) {
  const inPipe = Boolean(state.leads[p.id]);
  const [label, cls] = scoreLabel(p);
  return h('div', { class: 'card lead', 'data-id': p.id },
    h('div', { class: 'head' }, h('h3', {}, p.name), pill(p.testing ? 'Testing...' : label, p.testing ? 'none' : cls)),
    h('div', { class: 'meta' }, [p.rating ? `${p.rating} stars (${p.reviews} reviews)` : 'No reviews', p.address].filter(Boolean).join(' · ')),
    h('div', { class: 'meta' },
      p.phone ? h('a', { href: `tel:+1${digits(p.phone).slice(-10)}` }, p.phone) : 'No phone listed', ' · ',
      p.website ? h('a', { href: p.website, target: '_blank', rel: 'noopener noreferrer' }, 'Website') : 'No website',
      p.mapsUrl ? [' · ', h('a', { href: p.mapsUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Google Maps')] : null,
      p.lcp ? ` · Loads in ${p.lcp}` : ''),
    p.scoreError ? h('div', { class: 'meta err' }, p.scoreError) : null,
    h('div', { class: 'actions' },
      p.website ? h('button', { class: 'btn alt sm', disabled: p.testing, onclick: () => testSpeed(p, paintResults) }, p.score != null ? 'Test again' : 'Test speed') : null,
      inPipe ? h('span', { class: 'pill good' }, 'In pipeline') : h('button', { class: 'btn sm', onclick: () => { addLead(p); scheduleSave(); paintResults(); } }, 'Add to pipeline')));
}
function paintResults() {
  const box = document.getElementById('results');
  if (!box) return;
  box.replaceChildren(...ui.results.map(leadCard));
  const prog = document.getElementById('prog');
  if (prog) prog.textContent = ui.scoreTotal ? `Testing speed: ${ui.scoring} of ${ui.scoreTotal} done` : '';
}
function viewFind() {
  const v = h('div', { class: 'wrap' });
  v.append(h('div', { class: 'card' },
    h('div', { class: 'row' },
      h('label', {}, 'Business type', h('input', { id: 'q', value: ui.query, placeholder: 'roofers, plumbers, HVAC...', onkeydown: (e) => e.key === 'Enter' && runSearch(false) })),
      h('label', {}, 'City', h('input', { id: 'city', value: ui.city, placeholder: 'Sacramento, CA', onkeydown: (e) => e.key === 'Enter' && runSearch(false) })),
      h('button', { class: 'btn', disabled: ui.loading, onclick: () => runSearch(false) }, ui.loading ? 'Searching...' : 'Find businesses')),
    ui.error ? h('div', { class: 'err' }, ui.error) : null,
    h('p', { class: 'muted', style: 'margin:.6rem 0 0;font-size:.88rem' }, 'Each search of 20 businesses uses a small amount of your Google credit.')));
  if (ui.results.length) {
    const open = ui.results.filter((p) => !state.leads[p.id]);
    const warm = open.filter((p) => !p.website || (p.score != null && p.score < 70));
    v.append(h('div', { class: 'toolbar' },
      h('b', {}, `${ui.results.length} businesses`),
      h('span', { class: 'grow muted', id: 'prog' }),
      h('button', { class: 'btn alt sm', disabled: ui.scoreTotal > 0, onclick: () => testAll(ui.results) }, 'Test speed for all'),
      h('button', { class: 'btn alt sm', onclick: () => { warm.forEach((p) => addLead(p)); scheduleSave(); render(); } }, `Add no-website and slow (${warm.length})`),
      h('button', { class: 'btn alt sm', onclick: () => { open.forEach((p) => addLead(p)); scheduleSave(); render(); } }, `Add all (${open.length})`)));
    v.append(h('div', { class: 'results', id: 'results' }, ui.results.map(leadCard)));
    if (ui.next) v.append(h('div', { style: 'text-align:center;margin:1rem' }, h('button', { class: 'btn alt', disabled: ui.loading, onclick: () => runSearch(true) }, 'Load more')));
  } else if (!ui.loading) {
    v.append(h('div', { class: 'empty' }, 'Search a business type and city to build a lead list. Businesses with no website, or a slow one, are your best prospects.'));
  }
  return v;
}

function pipeCard(l) {
  const [label, cls] = scoreLabel(l);
  const due = l.followUp && l.followUp <= today();
  const c = h('div', { class: 'pc', draggable: 'true', onclick: () => { ui.open = l.id; render(); } },
    h('b', {}, l.name),
    h('div', { class: 'meta' }, [l.city, l.phone].filter(Boolean).join(' · ')),
    h('div', { style: 'margin-top:.3rem;display:flex;gap:.3rem;flex-wrap:wrap' }, pill(label, cls), due ? h('span', { class: 'due' }, 'Follow up!') : l.followUp ? h('span', { class: 'meta' }, `Follow up ${fmtDate(l.followUp)}`) : null));
  c.addEventListener('dragstart', (e) => e.dataTransfer.setData('text/plain', l.id));
  return c;
}
function viewPipeline() {
  const v = h('div', { class: 'wrap' });
  const all = Object.values(state.leads);
  const f = ui.filter.toLowerCase();
  const list = all.filter((l) => !f || `${l.name} ${l.city} ${l.phone}`.toLowerCase().includes(f));
  v.append(h('div', { class: 'toolbar', style: 'margin-top:0' },
    h('input', { placeholder: 'Search your leads', value: ui.filter, style: 'flex:1;min-width:160px;border:1px solid var(--line);border-radius:8px;padding:.5rem', oninput: (e) => { ui.filter = e.target.value; const pos = e.target.selectionStart; render(); const i = document.querySelector('.toolbar input'); i && (i.focus(), i.setSelectionRange(pos, pos)); } }),
    h('span', { class: 'muted' }, `${all.length} leads`),
    h('button', { class: 'btn alt sm', disabled: !all.length, onclick: exportCsv }, 'Download spreadsheet (CSV)')));
  if (!all.length) { v.append(h('div', { class: 'empty' }, 'No leads yet. Use Find leads and tap Add to pipeline.')); return v; }
  v.append(h('div', { class: 'chips' }, STAGES.map((s) => h('button', { class: `chip${ui.stage === s ? ' on' : ''}`, onclick: () => { ui.stage = s; render(); } }, `${s} (${list.filter((l) => l.stage === s).length})`))));
  const board = h('div', { class: 'board' });
  for (const s of STAGES) {
    const items = list.filter((l) => l.stage === s).sort((a, b) => (a.followUp || '9') < (b.followUp || '9') ? -1 : 1);
    const col = h('div', { class: `col${ui.stage === s ? ' show' : ''}` }, h('h4', {}, s, h('span', { class: 'muted' }, items.length)), items.map(pipeCard), items.length ? null : h('div', { class: 'meta empty', style: 'padding:.6rem' }, 'Empty'));
    col.addEventListener('dragover', (e) => { e.preventDefault(); col.classList.add('over'); });
    col.addEventListener('dragleave', () => col.classList.remove('over'));
    col.addEventListener('drop', (e) => { e.preventDefault(); const l = state.leads[e.dataTransfer.getData('text/plain')]; if (l) { l.stage = s; touch(l); render(); } });
    board.append(col);
  }
  v.append(board);
  return v;
}

function fillTemplate(t, l) { return t.replaceAll('{{name}}', l.name); }
function drawer(l) {
  const [label, cls] = scoreLabel(l);
  const close = () => { ui.open = null; render(); };
  const noteInput = h('input', { placeholder: 'Add a note (who you talked to, what they said)', onkeydown: (e) => e.key === 'Enter' && addNote() });
  const addNote = () => { const t = noteInput.value.trim(); if (!t) return; l.notes.unshift({ t: new Date().toISOString(), text: t.slice(0, 1000) }); touch(l); render(); };
  const msg = l.website && l.score != null && l.score < 70 ? TEMPLATES[1] : !l.website ? TEMPLATES[2] : TEMPLATES[0];
  const text = fillTemplate(msg[1], l);
  return h('div', { class: 'overlay', onclick: (e) => e.target.classList.contains('overlay') && close() },
    h('div', { class: 'drawer' },
      h('div', { class: 'head', style: 'display:flex;justify-content:space-between;gap:.5rem' }, h('h2', {}, l.name), h('button', { class: 'btn alt sm', onclick: close }, 'Close')),
      h('div', { class: 'meta muted' }, [l.address, l.rating ? `${l.rating} stars (${l.reviews} reviews)` : ''].filter(Boolean).join(' · ')),
      h('div', { class: 'actions' },
        l.phone ? h('a', { class: 'btn green', href: `tel:+1${digits(l.phone).slice(-10)}`, style: 'text-decoration:none' }, `Call ${l.phone}`) : null,
        l.phone ? h('a', { class: 'btn alt', href: `sms:+1${digits(l.phone).slice(-10)}?&body=${encodeURIComponent(text)}`, style: 'text-decoration:none' }, 'Text') : null,
        l.website ? h('a', { class: 'btn alt', href: l.website, target: '_blank', rel: 'noopener noreferrer', style: 'text-decoration:none' }, 'Website') : null,
        l.mapsUrl ? h('a', { class: 'btn alt', href: l.mapsUrl, target: '_blank', rel: 'noopener noreferrer', style: 'text-decoration:none' }, 'Maps') : null),
      h('div', {}, pill(label, cls), l.lcp ? h('span', { class: 'muted' }, `  Loads in ${l.lcp}`) : null, l.testedAt ? h('span', { class: 'muted' }, `  tested ${fmtDate(l.testedAt)}`) : null),
      l.website ? h('div', {}, h('button', { class: 'btn alt sm', disabled: l.testing, onclick: () => testSpeed(l, render) }, l.testing ? 'Testing...' : l.score != null ? 'Test speed again' : 'Test speed')) : null,
      h('div', { class: 'field' }, 'Stage', h('select', { onchange: (e) => { l.stage = e.target.value; touch(l); } }, STAGES.map((s) => h('option', { value: s, selected: s === l.stage }, s)))),
      h('div', { class: 'field' }, 'Follow-up date', h('input', { type: 'date', value: l.followUp || '', onchange: (e) => { l.followUp = e.target.value; touch(l); } })),
      h('div', {}, h('b', {}, 'Notes'), h('div', { class: 'note-box', style: 'margin-top:.3rem' }, noteInput, h('button', { class: 'btn sm', onclick: addNote }, 'Add')),
        l.notes.length ? l.notes.map((n) => h('div', { class: 'note' }, h('small', {}, new Date(n.t).toLocaleString()), n.text)) : h('div', { class: 'meta muted', style: 'margin-top:.4rem' }, 'No notes yet.')),
      h('div', {}, h('b', {}, 'Suggested message'), h('div', { class: 'tpl' }, text), h('button', { class: 'btn alt sm', onclick: (e) => { navigator.clipboard?.writeText(text); e.target.textContent = 'Copied'; } }, 'Copy message')),
      h('div', { style: 'margin-top:auto' }, h('button', { class: 'btn danger sm', onclick: () => { if (confirm('Delete this lead?')) { delete state.leads[l.id]; ui.open = null; scheduleSave(); render(); } } }, 'Delete lead'))));
}

function viewTemplates() {
  return h('div', { class: 'wrap' }, h('div', { class: 'card' }, h('h2', { style: 'margin-top:0' }, 'Message templates'),
    h('p', { class: 'muted' }, 'Short and honest. No prices and no promises about rankings or calls. {{name}} is replaced with the business name when you open a lead.'),
    TEMPLATES.map(([title, body]) => h('div', {}, h('b', {}, title), h('div', { class: 'tpl' }, body), h('button', { class: 'btn alt sm', onclick: (e) => { navigator.clipboard?.writeText(body); e.target.textContent = 'Copied'; } }, 'Copy')))));
}

/* ---------- CSV ---------- */
function csvCell(v) {
  let s = String(v ?? '');
  if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
  return `"${s.replaceAll('"', '""')}"`;
}
function exportCsv() {
  const head = ['Name', 'Phone', 'Website', 'Speed score', 'Stage', 'Follow-up', 'Rating', 'Reviews', 'Address', 'Notes', 'Google Maps', 'Added'];
  const rows = Object.values(state.leads).map((l) => [l.name, l.phone, l.website, l.score ?? '', l.stage, l.followUp, l.rating ?? '', l.reviews ?? '', l.address, l.notes.map((n) => n.text).join(' | '), l.mapsUrl, (l.addedAt || '').slice(0, 10)]);
  const csv = [head, ...rows].map((r) => r.map(csvCell).join(',')).join('\r\n');
  const a = h('a', { href: URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })), download: `leads-${today()}.csv` });
  document.body.append(a); a.click(); a.remove();
}

/* ---------- shell ---------- */
function render() {
  const app = document.getElementById('app');
  const keepQ = document.getElementById('q')?.value, keepC = document.getElementById('city')?.value;
  if (keepQ !== undefined && ui.tab === 'find' && !ui.loading) { ui.query = keepQ; ui.city = keepC; }
  const open = ui.open && state.leads[ui.open];
  app.replaceChildren(...[
    h('header', { class: 'top' },
      h('h1', {}, 'NextWave ', h('span', {}, 'Lead Finder')),
      h('div', { class: 'tabs' }, [['find', 'Find leads'], ['pipe', `Pipeline (${Object.keys(state.leads).length})`], ['tpl', 'Messages']].map(([k, t]) => h('button', { class: `tab${ui.tab === k ? ' on' : ''}`, onclick: () => { ui.tab = k; render(); } }, t))),
      h('span', { class: 'badge-save', id: 'savemsg' }, ui.saveMsg),
      h('button', { class: 'tab', onclick: async () => { await api('/api/logout', 'POST').catch(() => {}); location.reload(); } }, 'Log out')),
    ui.tab === 'find' ? viewFind() : ui.tab === 'pipe' ? viewPipeline() : viewTemplates(),
    open ? drawer(open) : null].filter(Boolean));
}

function loginView(setup) {
  const pw = h('input', { type: 'password', placeholder: 'Password', autocomplete: 'current-password', onkeydown: (e) => e.key === 'Enter' && go() });
  const msg = h('div', { class: 'err' });
  const go = async () => {
    msg.textContent = '';
    try { await api('/api/login', 'POST', { password: pw.value }); boot(); } catch (e) { msg.textContent = e.message; }
  };
  document.getElementById('app').replaceChildren(h('div', { class: 'login' }, h('div', { class: 'card' },
    h('h1', {}, 'NextWave ', h('span', {}, 'Lead Finder')),
    setup ? h('div', { class: 'err' }, 'Setup is not finished yet. Add APP_PASSWORD and GOOGLE_API_KEY in Cloudflare, then reload this page.') : null,
    pw, h('button', { class: 'btn', onclick: go }, 'Log in'), msg)));
}

async function boot() {
  let s;
  try { s = await api('/api/session'); } catch { s = { loggedIn: false }; }
  if (!s.loggedIn) { loginView(s.setup); return; }
  state.cloud = Boolean(s.cloud);
  let remote = {};
  if (state.cloud) { try { remote = (await api('/api/state')).leads || {}; } catch { state.cloud = false; } }
  const local = loadLocal();
  state.leads = Object.keys(remote).length ? remote : local;
  for (const l of Object.values(state.leads)) { l.notes = l.notes || []; l.testing = false; }
  ui.saveMsg = state.cloud ? 'Cloud saving is on' : 'Saved on this device only';
  if (state.cloud && !Object.keys(remote).length && Object.keys(local).length) scheduleSave();
  render();
}
boot();
