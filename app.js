/* Roman Military Units and Postings: search page. Reads data/postings.json (built by scripts/build_site_data.py) and searches it in the browser. */
(() => {
  const $ = id => document.getElementById(id);
  const PAGE = 100;
  const FIELDS = ['q', 'place', 'person', 'type', 'scope', 'conf', 'from', 'to', 'sort'];
  let C = {}, ROWS = [], HAY = [], found = [], shown = 0;

  // Fold case and accents; I/J and U/V are interchangeable in Latin spellings
  const fold = s => String(s == null ? '' : s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/j/g, 'i').replace(/v/g, 'u');
  const words = s => fold(s).match(/[a-z0-9]+/g) || [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const yearIn = s => {                       // "50 BC" -> -50, "AD 200" or "200" -> 200
    s = (s || '').trim().toUpperCase(); if (!s) return null;
    const n = parseInt(s.replace(/[^0-9-]/g, ''), 10); if (isNaN(n)) return null;
    return /BC/.test(s) ? -Math.abs(n) : n;
  };
  const yearOut = n => n < 0 ? (-n) + ' BC' : 'AD ' + n;
  const spanOut = r => {
    const a = r[C.sy], b = r[C.ey];
    if (a == null && b == null) return 'undated';
    if (a == null) return 'to ' + yearOut(b);
    if (b == null) return 'from ' + yearOut(a);
    return a === b ? yearOut(a) : yearOut(a) + ' – ' + yearOut(b);
  };

  async function init() {
    $('state').textContent = 'Loading data...';
    const res = await fetch(new URL('data/postings.json', location.href));
    if (!res.ok) throw new Error('data file not found');
    const d = await res.json();
    d.cols.forEach((k, i) => C[k] = i);
    ROWS = d.rows;
    HAY = ROWS.map(r => ({
      unit: ' ' + words([r[C.name], r[C.desig], r[C.type]].join(' ')).join(' '),
      place: ' ' + words([r[C.loc], r[C.modern], r[C.prov]].join(' ')).join(' '),
      person: ' ' + words([r[C.cmd], r[C.off], r[C.oth]].join(' ')).join(' ')
    }));
    const fill = (id, key) => {
      const vals = [...new Set(ROWS.map(r => r[C[key]]).filter(Boolean))].sort((a, b) => a.localeCompare(b));
      $(id).insertAdjacentHTML('beforeend', vals.map(v => `<option>${esc(v)}</option>`).join(''));
    };
    fill('type', 'type'); fill('scope', 'scope');
    const p = new URLSearchParams(location.search);
    FIELDS.forEach(f => { if (p.get(f)) $(f).value = p.get(f); });
    $('go').disabled = false;
    $('state').textContent = `Ready: ${ROWS.length.toLocaleString()} postings loaded. Type a unit or place, choose a filter, then press Search (or press Search to list everything).`;
    if (FIELDS.some(f => f !== 'sort' && p.get(f))) search();
  }

  const match = (hay, q) => { const t = words(q); return t.every(w => hay.includes(' ' + w)); };

  function search() {
    const q = $('q').value, place = $('place').value, person = $('person').value;
    const type = $('type').value, scope = $('scope').value, conf = $('conf').value;
    const from = yearIn($('from').value), to = yearIn($('to').value), sort = $('sort').value;
    let hidden = 0;
    found = [];
    ROWS.forEach((r, i) => {
      const h = HAY[i];
      if (q && !match(h.unit, q)) return;
      if (place && !match(h.place, place)) return;
      if (person && !match(h.person, person)) return;
      if (type && r[C.type] !== type) return;
      if (scope && r[C.scope] !== scope) return;
      if (conf && r[C.conf] !== conf) return;
      if (from !== null || to !== null) {
        if (r[C.sy] == null && r[C.ey] == null) { hidden++; return; }
        const s = r[C.sy] != null ? r[C.sy] : r[C.ey], e = r[C.ey] != null ? r[C.ey] : r[C.sy];
        if (from !== null && e < from) return;
        if (to !== null && s > to) return;
      }
      found.push(i);
    });
    const key = {
      name: i => fold(ROWS[i][C.name]), sy: i => ROWS[i][C.sy] == null ? 99999 : ROWS[i][C.sy],
      prov: i => fold(ROWS[i][C.prov]), file: i => i
    }[sort];
    found.sort((a, b) => { const x = key(a), y = key(b); return x < y ? -1 : x > y ? 1 : a - b; });
    $('rows').innerHTML = ''; shown = 0;
    render();
    const note = hidden ? ` (${hidden} undated ${hidden === 1 ? 'posting is' : 'postings are'} not shown while a date is set)` : '';
    $('state').textContent = found.length
      ? `${found.length.toLocaleString()} ${found.length === 1 ? 'posting' : 'postings'} found${note}`
      : 'No matches. Try fewer letters or remove a filter.' + note;
    $('csv').hidden = !found.length;
    const p = new URLSearchParams();
    FIELDS.forEach(f => { if ($(f).value && !(f === 'sort' && $(f).value === 'name')) p.set(f, $(f).value); });
    history.replaceState(null, '', p.toString() ? '?' + p.toString() : location.pathname);
  }

  function render() {
    const part = found.slice(shown, shown + PAGE);
    $('rows').insertAdjacentHTML('beforeend', part.map(i => rowHtml(ROWS[i])).join(''));
    shown += part.length;
    $('more').hidden = shown >= found.length;
    $('more').textContent = `Show more (${(found.length - shown).toLocaleString()} left)`;
  }

  const lines = s => String(s || '').split(';').map(x => x.trim()).filter(Boolean);
  const list = (label, s) => { const a = lines(s); return a.length ? `<p><b>${label}</b></p><ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''; };

  function rowHtml(r) {
    const g = k => r[C[k]];
    const place = [g('loc'), g('modern') && g('modern') !== g('loc') ? '(' + g('modern') + ')' : ''].filter(Boolean).join(' ');
    const size = [Number(g('inf')) ? 'Infantry ' + g('inf') : '', Number(g('cav')) ? 'Cavalry ' + g('cav') : ''].filter(Boolean).join('; ');
    const map = g('lat') != null && g('lon') != null
      ? `<a href="https://www.openstreetmap.org/?mlat=${g('lat')}&mlon=${g('lon')}#map=9/${g('lat')}/${g('lon')}" target="_blank" rel="noopener">Show on a map (${g('lat').toFixed(3)}, ${g('lon').toFixed(3)})</a>` : '';
    return `<tr class="hit" tabindex="0"><td><b>${esc(g('name'))}</b><div class="sub">${esc(g('desig'))}</div></td>
<td>${esc(g('type'))}</td><td>${esc(place)}<div class="sub">${esc(g('prov'))}</div></td>
<td class="yr">${esc(spanOut(r))}<div class="sub">${esc(g('cert'))}</div></td><td class="src">${esc(g('conf'))} confidence<div class="sub">${esc(g('scope'))}</div></td></tr>
<tr class="det" hidden><td colspan="5">${g('notes') ? `<p>${esc(g('notes'))}</p>` : ''}${size ? `<p>Unit size: ${esc(size)}</p>` : ''}${list('Commanders', g('cmd'))}${list('Known officers', g('off'))}${list('Other ranks known', g('oth'))}${g('evid') ? `<p class="sub">Evidence: ${esc(g('evid'))}</p>` : ''}${g('src') ? `<p class="sub">Sources: ${esc(g('src'))}</p>` : ''}<p class="lnk">${map}</p>${g('upd') ? `<p class="sub">Last updated: ${esc(g('upd'))}</p>` : ''}</td></tr>`;
  }

  function csv() {
    const cols = Object.keys(C), q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const text = [cols.map(q).join(',')].concat(found.map(i => ROWS[i].map(q).join(','))).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + text], { type: 'text/csv;charset=utf-8' }));
    a.download = 'Roman_Military_Postings_search.csv';
    document.body.appendChild(a); a.click(); a.remove();
  }

  document.addEventListener('click', e => {
    const r = e.target.closest('tr.hit'); if (!r || e.target.closest('a')) return;
    const d = r.nextElementSibling; d.hidden = !d.hidden; r.classList.toggle('open', !d.hidden);
  });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('tr.hit')) e.target.click(); });
  $('form').addEventListener('submit', e => { e.preventDefault(); search(); });
  $('more').addEventListener('click', render);
  $('csv').addEventListener('click', csv);
  $('clear').addEventListener('click', () => {
    $('form').reset(); $('rows').innerHTML = ''; $('more').hidden = true; $('csv').hidden = true; found = []; shown = 0;
    history.replaceState(null, '', location.pathname); $('state').textContent = 'Ready.';
  });
  init().catch(e => { $('state').textContent = 'Could not load the data: ' + e.message; });
})();
