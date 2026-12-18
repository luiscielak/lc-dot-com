/* Monthly Playlists — archive player + explorer
   Routes:  #/            explorer wall
            #/m/YYYY-MM   month
            #/y/YYYY      year
            #/c/slug      collection
   Spotify iFrame API drives real playback; every track row is a queue entry. */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const fmt = (sec) => {
  if (!isFinite(sec) || sec < 0) sec = 0;
  const m = Math.floor(sec / 60);
  return `${m}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
};

const state = {
  data: null,
  cols: { collections: [] },
  byId: {},
  bySlug: {},
  current: null,
  view: 'explorer',
  route: { view: 'explorer' },
  queue: [],
  qi: -1,
  shuffle: false,
  playing: false,
  contextLabel: '',
  lastResults: [],
  blockedHintShown: false,
};

let controller = null;
let IFrameAPI = null;
let pendingUri = null;
let advancing = false;
let durationMs = 0;
let positionMs = 0;

/* ───────────────────────── data + router ───────────────────────── */

async function boot() {
  try {
    const res = await fetch('data/playlists.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
  } catch (e) {
    $('#stageEmpty').textContent = `Could not load the archive (${e.message}). Run build_data.py.`;
    return;
  }
  try {
    const c = await fetch('data/collections.json', { cache: 'no-store' });
    if (c.ok) state.cols = await c.json();
  } catch (_) { /* no collections yet */ }

  for (const m of state.data.months) state.byId[m.id] = m;
  for (const col of state.cols.collections || []) state.bySlug[col.slug] = col;

  const d = state.data;
  $('#railStats').innerHTML =
    `${d.totalMonths} months · ${d.totalTracks.toLocaleString()} tracks<br>${d.firstMonth} → ${d.lastMonth}`;
  $('#btnAll').textContent = `Shuffle all ${(d.totalTracks / 1000).toFixed(1)}k`;

  renderTimeline();
  renderCollectionsRail();
  route();
  window.addEventListener('hashchange', route);
}

function parseRoute() {
  const raw = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  if (!raw) return { view: 'explorer' };
  const parts = raw.split('/');
  const [head, arg] = parts;
  if (head === 'm' && state.byId[arg]) return { view: 'month', id: arg };
  if (head === 'y' && /^\d{4}$/.test(arg || '')) return { view: 'year', year: arg };
  if (head === 'c' && state.bySlug[arg]) return { view: 'collection', slug: arg, sub: parts[2] || 'cards' };
  if (raw === 'viz') return { view: 'viz' };
  if (state.byId[raw]) return { view: 'month', id: raw }; // legacy #2026-04
  return { view: 'explorer' };
}

function route() {
  const r = parseRoute();
  state.route = r;
  if (r.view === 'month') return selectMonth(r.id, { silent: true, fromRoute: true });
  if (r.view === 'year') return showYear(r.year);
  if (r.view === 'collection') return showCollection(r.slug, r.sub);
  if (r.view === 'viz') return showViz();
  return showExplorer();
}

function go(hash) {
  if (location.hash === hash) route();
  else location.hash = hash;
}

function shareUrl() {
  return location.href;
}

async function copyLink() {
  try {
    await navigator.clipboard.writeText(shareUrl());
    toast('Link copied');
  } catch (_) {
    const inp = document.createElement('input');
    inp.value = shareUrl();
    document.body.appendChild(inp);
    inp.select();
    document.execCommand('copy');
    inp.remove();
    toast('Link copied');
  }
}

/* ───────────────────────── rail ───────────────────────── */

function renderTimeline() {
  const months = state.data.months;
  const max = Math.max(...months.map((m) => m.count), 1);
  const byYear = new Map();
  for (const m of months) {
    const y = m.id.slice(0, 4);
    if (!byYear.has(y)) byYear.set(y, new Map());
    byYear.get(y).set(m.id.slice(5, 7), m);
  }
  const firstYear = +state.data.firstMonth.slice(0, 4);
  const lastYear = +state.data.lastMonth.slice(0, 4);
  const nowYear = String(new Date().getFullYear());

  const rows = [];
  for (let y = lastYear; y >= firstYear; y--) {
    const yy = String(y);
    const hit = byYear.get(yy);
    const cells = [];
    for (let i = 1; i <= 12; i++) {
      const mm = String(i).padStart(2, '0');
      const m = hit?.get(mm);
      if (!m) {
        cells.push(`<span class="cell empty" title="${yy}-${mm} · no playlist"><i style="height:3px"></i></span>`);
      } else {
        const h = m.count === 0 ? 4 : Math.round(5 + 19 * (m.count / max));
        cells.push(
          `<button class="cell has" data-month="${m.id}" title="${m.id} · ${m.count} track${m.count === 1 ? '' : 's'}" aria-label="${m.id}, ${m.count} tracks">
             <i style="height:${Math.min(h, 22)}px"></i>
           </button>`
        );
      }
    }
    const anyTracks = hit ? [...hit.values()].some((m) => m.count > 0) : false;
    rows.push(
      `<div class="year${yy === nowYear ? ' has-current' : ''}${anyTracks ? '' : ' blank'}" data-year="${yy}">
         <button class="year-label" data-year-link="${yy}" title="Open ${yy}">${yy}</button>
         <div class="strip">${cells.join('')}</div>
       </div>`
    );
  }
  const nav = $('#timeline');
  nav.innerHTML = rows.join('');
  nav.onclick = (e) => {
    const inViz = state.view === 'viz';
    const b = e.target.closest('button[data-month]');
    if (b) return inViz ? viz.setMonthFilter(b.dataset.month) : go(`#/m/${b.dataset.month}`);
    const y = e.target.closest('[data-year-link]');
    if (y) return inViz ? viz.setYearFilter(y.dataset.yearLink) : go(`#/y/${y.dataset.yearLink}`);
  };
}

function renderCollectionsRail() {
  const host = $('#railCollections');
  if (!host) return;
  const cols = state.cols.collections || [];
  host.innerHTML = cols.length
    ? `<div class="rail-head">Collections</div>` +
      cols
        .map(
          (c) =>
            `<a class="rail-col" href="#/c/${esc(c.slug)}" data-col="${esc(c.slug)}"><span>${esc(c.emoji)} ${esc(c.name)}</span><b>${c.count}</b></a>`
        )
        .join('')
    : '';
}

function paintTimeline() {
  $$('.cell').forEach((c) => {
    const active = state.view === 'month'
      ? c.dataset.month === state.current
      : state.view === 'viz' && !!viz.f.month && c.dataset.month === viz.f.month;
    c.classList.toggle('active', active);
  });
}

/* ───────────────────────── explorer (wall) ───────────────────────── */

function showExplorer() {
  const d = state.data;
  const cols = state.cols.collections || [];
  state.view = 'explorer';
  state.current = null;
  paintTimeline();
  document.title = 'Monthly Playlists — Luis';

  const byYear = new Map();
  for (const m of d.months) {
    const y = m.id.slice(0, 4);
    if (!byYear.has(y)) byYear.set(y, []);
    byYear.get(y).push(m);
  }
  const years = [...byYear.keys()].sort().reverse();

  const colCards = cols
    .map((c) => {
      const covers = c.playlists.slice(0, 4).map((p) => p.cover).filter(Boolean);
      return `<a class="col-card" href="#/c/${esc(c.slug)}">
        <div class="collage">${covers.map((u) => `<img src="${esc(u)}" alt="" loading="lazy">`).join('')}</div>
        <div class="col-card-body">
          <div class="col-name">${esc(c.emoji)} ${esc(c.name)}</div>
          <div class="col-meta">${c.playlists.length} playlists · ${c.count} tracks</div>
        </div>
      </a>`;
    })
    .join('');

  const yearRows = years
    .map((y) => {
      const ms = byYear.get(y);
      const thumbs = ms
        .map(
          (m) =>
            `<a class="thumb" href="#/m/${m.id}" title="${m.id} · ${m.count} track${m.count === 1 ? '' : 's'}">
               ${m.cover ? `<img src="${esc(m.cover)}" alt="${m.id}" loading="lazy">` : `<span class="thumb-fb">${m.id.slice(5)}</span>`}
             </a>`
        )
        .join('');
      return `<div class="shelf-row">
        <a class="shelf-year" href="#/y/${y}">${y}</a>
        <div class="thumbs">${thumbs}</div>
      </div>`;
    })
    .join('');

  $('#stage').innerHTML = `
    <header class="exp-head">
      <div>
        <div class="eyebrow">The archive · ${esc(d.firstMonth)} → ${esc(d.lastMonth)}</div>
        <h2 class="exp-title">${d.totalMonths} months, ${d.totalTracks.toLocaleString()} tracks</h2>
      </div>
      <div class="actions">
        <button class="btn ghost" id="btnShare">Copy link</button>
      </div>
    </header>
    ${cols.length ? `<section class="wall-sec"><div class="sec-head"><h3>Collections</h3></div><div class="col-grid">${colCards}</div></section>` : ''}
    <section class="wall-sec"><div class="sec-head"><h3>Years</h3></div><div class="shelves">${yearRows}</div></section>`;

  $('#btnShare').onclick = copyLink;
  $('#stage').scrollTop = 0;
}

/* ───────────────────────── month view ───────────────────────── */

function selectMonth(id, { silent = false, autoplay = false, fromRoute = false } = {}) {
  const m = state.byId[id];
  if (!m) return;
  state.current = id;
  state.view = 'month';
  state.shuffle = false;
  state.queue = m.items.map((it) => ({ ...it, month: m.id, cover: m.cover }));
  state.qi = m.items.length ? 0 : -1;
  state.contextLabel = `${m.id} · ${m.count} tracks`;
  document.title = `${monthName(m.id)} ${m.id.slice(0, 4)} · Monthly Playlists`;

  paintTimeline();
  renderMonth(m);
  if (!silent) {
    localStorage.setItem('mp.month', id);
    if (location.hash !== `#/m/${id}`) history.replaceState(null, '', `#/m/${id}`);
    $('#stage').scrollTop = 0;
  }
  if (fromRoute && !silent) $('#stage').scrollTop = 0;

  if (controller && m.pid) {
    controller.loadUri(`spotify:playlist:${m.pid}`);
  } else if (!controller) {
    pendingUri = m.pid ? `spotify:playlist:${m.pid}` : null;
  }
  syncNowPlaying(null);
  if (autoplay) playIndex(0);
}

function renderMonth(m) {
  const first = m.first || '—';
  const last = m.last || '—';
  const rows = m.items.length
    ? m.items
        .map(
          (it, i) => `
        <tr data-i="${i}" data-uri="${esc(it.u)}" title="${esc(it.al)}">
          <td class="num">${i + 1}</td>
          <td class="title">${esc(it.t)}</td>
          <td class="artist">${esc(it.a)}</td>
          <td class="dur">${esc(it.d)}</td>
        </tr>`
        )
        .join('')
    : '';

  const body = m.count
    ? `<table class="tracks">
         <thead><tr><th class="num">#</th><th>Track</th><th class="artist">Artist</th><th class="dur">Time</th></tr></thead>
         <tbody>${rows}</tbody>
       </table>`
    : `<div class="empty-note">Empty shell — no tracks in this month yet. The daily sync fills it as you like or Shazam songs.</div>`;

  const y = m.id.slice(0, 4);
  $('.stage').innerHTML = `
    <div class="crumbs"><a href="#/">Explore</a><span>/</span><a href="#/y/${y}">${y}</a><span>/</span><b>${esc(m.id)}</b></div>
    <header class="month-head">
      ${m.cover ? `<img class="cover" src="${esc(m.cover)}" alt="${m.id} cover" loading="lazy">` : `<div class="cover fallback">${m.id.slice(5)}</div>`}
      <div class="mhead-body">
        <div class="eyebrow">${m.autoArt ? 'Auto-generated cover' : 'Custom cover'} · ${m.reported > m.count ? `${m.count} of ${m.reported} playable` : 'complete'}</div>
        <h2 class="month-title">${monthName(m.id)} <span class="yr">${y}</span></h2>
        <div class="meta-row">
          <span><b>${m.count}</b> track${m.count === 1 ? '' : 's'}</span>
          <span>added <b>${fmtDay(first)}</b> → <b>${fmtDay(last)}</b></span>
          <span>${durationOf(m)}</span>
        </div>
        <div class="actions">
          ${m.count ? `
          <button class="btn primary" id="playMonth"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>Play month</button>
          <button class="btn" id="shuffleMonth"><svg viewBox="0 0 24 24"><path d="M3 7h4l10 10h4M3 17h4L17 7h4"/></svg>Shuffle</button>` : ''}
          <button class="btn ghost" id="shareMonth">Copy link</button>
          <a class="btn ghost" href="${esc(m.url)}" target="_blank" rel="noopener">Open in Spotify ↗</a>
        </div>
      </div>
    </header>
    ${body}`;

  $('.stage').onclick = (e) => {
    if (e.target.closest('#shareMonth')) return copyLink();
    const play = e.target.closest('#playMonth');
    const shuf = e.target.closest('#shuffleMonth');
    if (play) {
      state.queue = m.items.map((it) => ({ ...it, month: m.id, cover: m.cover }));
      state.shuffle = false;
      playIndex(0);
      return;
    }
    if (shuf) {
      state.queue = shuffled(m.items.map((it) => ({ ...it, month: m.id, cover: m.cover })));
      state.shuffle = true;
      state.contextLabel = `${m.id} · shuffled`;
      playIndex(0);
      return;
    }
    const tr = e.target.closest('tr[data-i]');
    if (tr) playIndex(+tr.dataset.i);
  };
}

/* ───────────────────────── year view ───────────────────────── */

function yearMonths(y) {
  return state.data.months.filter((m) => m.id.startsWith(y));
}

function showYear(y) {
  const ms = yearMonths(y);
  if (!ms.length) return showExplorer();
  state.view = 'year';
  state.current = null;
  paintTimeline();
  document.title = `${y} · Monthly Playlists`;

  const all = [];
  for (const m of ms) for (const it of m.items) all.push({ ...it, month: m.id, cover: m.cover });
  state.queue = all;
  state.qi = all.length ? 0 : -1;
  state.contextLabel = `${y} · ${all.length} tracks`;

  let secs = 0;
  for (const it of all) {
    const [a, b] = (it.d || '0:0').split(':').map(Number);
    secs += (a || 0) * 60 + (b || 0);
  }
  const hrs = Math.round(secs / 3600);

  const cards = ms
    .map(
      (m) => `<a class="month-card" href="#/m/${m.id}">
        <div class="mc-art">${m.cover ? `<img src="${esc(m.cover)}" alt="${m.id}" loading="lazy">` : `<span class="thumb-fb">${m.id.slice(5)}</span>`}</div>
        <div class="mc-name">${monthName(m.id)}</div>
        <div class="mc-meta">${m.count} track${m.count === 1 ? '' : 's'}</div>
      </a>`
    )
    .join('');

  const idx = [...new Set(state.data.months.map((m) => m.id.slice(0, 4)))].sort();
  const at = idx.indexOf(y);
  const prevY = idx[at - 1];
  const nextY = idx[at + 1];

  $('#stage').innerHTML = `
    <div class="crumbs"><a href="#/">Explore</a><span>/</span><b>${esc(y)}</b></div>
    <header class="year-head">
      <div class="eyebrow">${ms.length} month${ms.length === 1 ? '' : 's'} · ${all.length.toLocaleString()} tracks · ≈ ${hrs}h</div>
      <h2 class="big-year">${esc(y)}</h2>
      <div class="actions">
        <button class="btn primary" id="playYear"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>Play year</button>
        <button class="btn" id="shuffleYear"><svg viewBox="0 0 24 24"><path d="M3 7h4l10 10h4M3 17h4L17 7h4"/></svg>Shuffle</button>
        <button class="btn ghost" id="shareYear">Copy link</button>
      </div>
    </header>
    <div class="year-grid">${cards}</div>
    <nav class="year-nav">
      ${prevY ? `<a class="btn ghost" href="#/y/${prevY}">← ${prevY}</a>` : '<span></span>'}
      ${nextY ? `<a class="btn ghost" href="#/y/${nextY}">${nextY} →</a>` : '<span></span>'}
    </nav>`;

  $('#playYear').onclick = () => {
    state.queue = all.slice();
    state.shuffle = false;
    state.contextLabel = `${y} · ${all.length} tracks`;
    playIndex(0);
  };
  $('#shuffleYear').onclick = () => {
    state.queue = shuffled(all);
    state.shuffle = true;
    state.contextLabel = `${y} · shuffled`;
    playIndex(0);
  };
  $('#shareYear').onclick = copyLink;
  $('#stage').scrollTop = 0;
}

/* ───────────────────────── collection view ───────────────────────── */

async function showCollection(slug, sub = 'cards') {
  const c = state.bySlug[slug];
  if (!c) return showExplorer();
  state.view = 'collection';
  state.current = null;
  paintTimeline();
  document.title = `${c.emoji ? c.emoji + ' ' : ''}${c.name} · Monthly Playlists`;

  const all = [];
  for (const p of c.playlists)
    for (const it of p.items) all.push({ ...it, month: p.name, cover: p.cover });
  state.queue = all;
  state.qi = all.length ? 0 : -1;
  state.contextLabel = `${c.name} · ${all.length} tracks`;

  const mode = ['cards', 'grid', 'wall'].includes(sub) ? sub : 'cards';
  const flat = (pi) => {
    const p = c.playlists[pi];
    return p.items.map((it) => ({ ...it, month: p.name, cover: p.cover }));
  };

  let body = '';
  if (mode === 'cards') {
    body = `<div class="pl-list">${c.playlists
      .map((p, pi) => {
        const rows = p.items
          .map(
            (it, i) => `<tr data-pl="${pi}" data-i="${i}" title="${esc(it.al)}">
              <td class="num">${i + 1}</td>
              <td class="title">${esc(it.t)}</td>
              <td class="artist">${esc(it.a)}</td>
              <td class="dur">${esc(it.d)}</td>
            </tr>`
          )
          .join('');
        return `<article class="pl-card">
          <div class="pl-art">${p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.name)}" loading="lazy">` : ''}</div>
          <div class="pl-body">
            <h3 class="pl-name">${esc(p.name)}</h3>
            ${p.description ? `<p class="pl-desc">${esc(p.description)}</p>` : ''}
            <div class="pl-meta">${p.count} track${p.count === 1 ? '' : 's'} · ${durStr(p.seconds)}</div>
            <div class="actions">
              <button class="btn primary" data-play-pl="${pi}"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>Play</button>
              <button class="btn" data-shuffle-pl="${pi}">Shuffle</button>
              ${p.url ? `<a class="btn ghost" href="${esc(p.url)}" target="_blank" rel="noopener">Open in Spotify ↗</a>` : ''}
            </div>
            <details class="pl-tracks"><summary>Tracklist · ${p.count}</summary>
              <table class="tracks compact"><tbody>${rows}</tbody></table>
            </details>
          </div>
        </article>`;
      })
      .join('')}</div>`;
  } else if (mode === 'grid') {
    body = `<div class="g-grid">${c.playlists
      .map(
        (p, pi) => `<article class="g-tile">
          <button class="g-art" data-play-pl="${pi}" title="Play ${esc(p.name)}">
            ${p.cover ? `<img src="${esc(p.cover)}" alt="${esc(p.name)}" loading="lazy">` : ''}
            <span class="g-play"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg></span>
          </button>
          <a class="g-name" href="#/c/${esc(slug)}/cards">${esc(p.name)}</a>
          <div class="g-meta">${p.count} track${p.count === 1 ? '' : 's'} · ${durStr(p.seconds)}</div>
          ${p.description ? `<p class="g-desc">${esc(p.description)}</p>` : ''}
        </article>`
      )
      .join('')}</div>`;
  } else {
    const art = await ensureArt();
    body = `<div class="wall-groups">${c.playlists
      .map((p, pi) => {
        const tiles = p.items
          .map((it, i) => {
            const aid = art.tracks[it.u];
            const url = (aid && art.albums[aid]) || p.cover || '';
            return `<button class="w-tile" data-wall-pl="${pi}" data-wall-i="${i}" title="${esc(it.t)} — ${esc(it.a)}">
              ${url ? `<img src="${esc(url)}" alt="" loading="lazy">` : `<span>${i + 1}</span>`}
            </button>`;
          })
          .join('');
        return `<section class="wall-group">
          <div class="wall-label"><b>${esc(p.name)}</b> · ${p.count} track${p.count === 1 ? '' : 's'}</div>
          <div class="wall-grid">${tiles}</div>
        </section>`;
      })
      .join('')}</div>`;
  }

  $('#stage').innerHTML = `
    <div class="crumbs"><a href="#/">Explore</a><span>/</span><b>${esc(c.name)}</b></div>
    <header class="col-head">
      <div class="eyebrow">Collection · ${c.playlists.length} playlists · ${c.count} tracks</div>
      <h2 class="col-title">${esc(c.emoji)} ${esc(c.name)}</h2>
      ${c.blurb ? `<p class="col-blurb">${esc(c.blurb)}</p>` : ''}
      <div class="actions">
        <button class="btn primary" id="playCol"><svg viewBox="0 0 24 24"><path d="M8 5l11 7-11 7z"/></svg>Play collection</button>
        <button class="btn" id="shuffleCol"><svg viewBox="0 0 24 24"><path d="M3 7h4l10 10h4M3 17h4L17 7h4"/></svg>Shuffle</button>
        <button class="btn ghost" id="shareCol">Copy link</button>
        <span class="view-toggle" id="viewToggle">
          <a class="${mode === 'cards' ? 'on' : ''}" href="#/c/${esc(slug)}/cards">Cards</a>
          <a class="${mode === 'grid' ? 'on' : ''}" href="#/c/${esc(slug)}/grid">Grid</a>
          <a class="${mode === 'wall' ? 'on' : ''}" href="#/c/${esc(slug)}/wall">Wall</a>
        </span>
      </div>
    </header>
    ${body}`;

  $('#playCol').onclick = () => {
    state.queue = all.slice();
    state.shuffle = false;
    playIndex(0);
  };
  $('#shuffleCol').onclick = () => {
    state.queue = shuffled(all);
    state.shuffle = true;
    state.contextLabel = `${c.name} · shuffled`;
    playIndex(0);
  };
  $('#shareCol').onclick = copyLink;

  $('#stage').onclick = (e) => {
    const pl = e.target.closest('[data-play-pl]');
    if (pl) {
      state.queue = flat(+pl.dataset.playPl);
      state.shuffle = false;
      state.contextLabel = `${c.playlists[+pl.dataset.playPl].name}`;
      return playIndex(0);
    }
    const sh = e.target.closest('[data-shuffle-pl]');
    if (sh) {
      state.queue = shuffled(flat(+sh.dataset.shufflePl));
      state.shuffle = true;
      state.contextLabel = `${c.playlists[+sh.dataset.shufflePl].name} · shuffled`;
      return playIndex(0);
    }
    const wt = e.target.closest('[data-wall-pl]');
    if (wt) {
      state.queue = flat(+wt.dataset.wallPl);
      state.shuffle = false;
      state.contextLabel = c.playlists[+wt.dataset.wallPl].name;
      return playIndex(+wt.dataset.wallI);
    }
    const tr = e.target.closest('tr[data-pl]');
    if (tr) {
      state.queue = flat(+tr.dataset.pl);
      state.shuffle = false;
      state.contextLabel = c.playlists[+tr.dataset.pl].name;
      return playIndex(+tr.dataset.i);
    }
  };
  $('#stage').scrollTop = 0;
}

function durStr(sec) {
  if (!sec) return '0 min';
  const h = Math.floor(sec / 3600);
  const mm = Math.round((sec % 3600) / 60);
  return h ? `${h}h ${mm}m` : `${mm} min`;
}

function monthName(id) {
  const d = new Date(`${id}-15T12:00:00`);
  return d.toLocaleString('en-US', { month: 'long' });
}
function fmtDay(iso) {
  if (!iso) return '—';
  const d = new Date(`${iso}T12:00:00`);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
function durationOf(m) {
  let sec = 0;
  for (const it of m.items) {
    const [a, b] = (it.d || '0:0').split(':').map(Number);
    sec += (a || 0) * 60 + (b || 0);
  }
  const h = Math.floor(sec / 3600);
  const mm = Math.round((sec % 3600) / 60);
  return h ? `≈ ${h}h ${mm}m` : `≈ ${mm} min`;
}

/* ───────────────────────── search ───────────────────────── */

function runSearch(raw) {
  const q = norm(raw.trim());
  if (!q) {
    route();
    return;
  }
  const terms = q.split(/\s+/);
  const hits = [];
  for (const m of state.data.months) {
    for (const it of m.items) {
      const hay = norm(`${it.t} ${it.a} ${it.al} ${m.id}`);
      if (terms.every((t) => hay.includes(t))) hits.push({ ...it, month: m.id, cover: m.cover });
    }
  }
  state.view = 'search';
  state.lastResults = hits;
  state.queue = hits;
  state.qi = hits.length ? 0 : -1;
  state.contextLabel = `search · ${hits.length}`;
  renderSearch(raw.trim(), hits);
}

function renderSearch(q, hits) {
  const shown = hits.slice(0, 400);
  const rows = shown
    .map(
      (h, i) => `
    <tr data-i="${i}">
      <td class="num">${i + 1}</td>
      <td class="title">${esc(h.t)}</td>
      <td class="artist">${esc(h.a)}</td>
      <td class="mo">${h.month}</td>
      <td class="dur">${esc(h.d)}</td>
    </tr>`
    )
    .join('');

  $('.stage').innerHTML = `
    <div class="results-head">
      <h2>“${esc(q)}”</h2>
      <span>${hits.length.toLocaleString()} track${hits.length === 1 ? '' : 's'}${hits.length > shown.length ? ` · showing first ${shown.length}` : ''}</span>
    </div>
    ${hits.length
      ? `<table class="tracks">
          <thead><tr><th class="num">#</th><th>Track</th><th class="artist">Artist</th><th class="mo">Month</th><th class="dur">Time</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>`
      : '<div class="empty-note">Nothing matches. Try an artist, a title, or a month like 2019-04.</div>'}`;

  $('.stage').onclick = (e) => {
    const tr = e.target.closest('tr[data-i]');
    if (tr) playIndex(+tr.dataset.i);
  };
}

/* ───────────────────────── playback ───────────────────────── */

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function playIndex(i) {
  if (!state.queue.length) return;
  state.qi = Math.max(0, Math.min(i, state.queue.length - 1));
  const track = state.queue[state.qi];
  if (!track) return;
  syncNowPlaying(track);
  loadAndPlay(`spotify:track:${track.u}`);
}

function loadAndPlay(uri) {
  if (!controller) {
    pendingUri = uri;
    toast('Player still loading…');
    return;
  }
  durationMs = 0;
  positionMs = 0;
  paintProgress();
  try {
    controller.loadUri(uri);
    try { controller.play(); } catch (_) {}
    setTimeout(() => {
      if (!state.playing) { try { controller.play(); } catch (_) {} }
    }, 700);
    setTimeout(() => {
      if (!state.playing && !state.blockedHintShown) {
        state.blockedHintShown = true;
        toast('Press play — the browser blocked autoplay');
      }
    }, 3000);
  } catch (e) {
    toast('Could not load that track');
  }
}

function togglePlay() {
  if (!controller) return;
  if (state.playing) controller.pause();
  else if (state.qi >= 0) controller.resume();
  else if (state.queue.length) playIndex(0);
}

function next(auto = false) {
  if (!state.queue.length) return;
  if (state.qi + 1 >= state.queue.length) {
    playIndex(0);
    return;
  }
  playIndex(state.qi + 1);
}

function prev() {
  if (!state.queue.length) return;
  playIndex(state.qi - 1 < 0 ? state.queue.length - 1 : state.qi - 1);
}

function syncNowPlaying(track) {
  const t = track || state.queue[state.qi];
  const el = $('#npTitle');
  const sub = $('#npSub');
  if (!t) {
    el.textContent = 'Nothing queued';
    sub.textContent = 'Pick a month to start';
    return;
  }
  el.textContent = t.t;
  sub.textContent = `${t.a}${t.month ? ` · ${t.month}` : ''}`;
  paintPlayingRow();
}

function paintPlayingRow() {
  const cur = state.queue[state.qi];
  $$('.tracks tbody tr').forEach((tr) => {
    const i = +tr.dataset.i;
    const row = state.queue[i];
    const active = state.playing && row && cur && row.u === cur.u;
    tr.classList.toggle('playing', !!active);
    const numCell = tr.querySelector('td.num');
    if (!numCell) return;
    if (active) numCell.innerHTML = '<span class="eq"><b></b><b></b><b></b></span>';
    else numCell.textContent = i + 1;
  });
}

function paintProgress() {
  const pct = durationMs ? Math.min(100, (positionMs / durationMs) * 100) : 0;
  $('#barFill').style.width = `${pct}%`;
  $('#barKnob').style.left = `${pct}%`;
  $('#tCur').textContent = fmt(positionMs / 1000);
  $('#tDur').textContent = fmt(durationMs / 1000);
}

function toast(msg) {
  let el = $('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 3200);
}

/* ───────────────────────── controls ───────────────────────── */

function toggleImmersive() {
  const on = document.body.classList.toggle('immersive');
  try {
    if (on && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen();
    if (!on && document.fullscreenElement) document.exitFullscreen();
  } catch (_) {}
  toast(on ? 'Immersive view · press f or Esc to exit' : 'Immersive view off');
}

function wireControls() {
  $('#btnPlay').onclick = togglePlay;
  $('#btnNext').onclick = () => next(false);
  $('#btnPrev').onclick = prev;

  const q = $('#q');
  let t;
  q.oninput = () => {
    clearTimeout(t);
    t = setTimeout(() => runSearch(q.value), 130);
  };
  q.onkeydown = (e) => {
    if (e.key === 'Escape') {
      q.value = '';
      runSearch('');
      q.blur();
    }
  };

  $('#btnBrowse').onclick = () => $('.rail').classList.toggle('browsing');
  if ($('#btnHome')) $('#btnHome').onclick = () => go('#/');
  if ($('#btnViz')) $('#btnViz').onclick = () => go('#/viz');
  if ($('#btnFull')) $('#btnFull').onclick = toggleImmersive;

  $('#btnRandom').onclick = () => {
    const pool = state.data.months.filter((m) => m.count > 0 && m.id !== state.current);
    const m = pool[Math.floor(Math.random() * pool.length)];
    if (m) go(`#/m/${m.id}`);
  };

  $('#btnAll').onclick = () => {
    const all = [];
    for (const m of state.data.months) for (const it of m.items) all.push({ ...it, month: m.id, cover: m.cover });
    state.queue = shuffled(all);
    state.shuffle = true;
    state.contextLabel = `all ${all.length.toLocaleString()} tracks · shuffled`;
    playIndex(0);
  };

  const bar = $('#bar');
  bar.onclick = (e) => {
    if (!durationMs || !controller) return;
    const r = bar.getBoundingClientRect();
    const frac = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    controller.seek(Math.round((frac * durationMs) / 1000));
  };

  document.addEventListener('keydown', (e) => {
    const typing = /^(INPUT|TEXTAREA)$/.test(document.activeElement?.tagName || '');
    if (e.key === '/' && !typing) {
      e.preventDefault();
      $('#q').focus();
      return;
    }
    if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
      return;
    }
    if (e.key === 'ArrowRight') { e.preventDefault(); return next(false); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); return prev(); }
    if (e.key === 'f' || e.key === 'F') return toggleImmersive();
    if (e.key === 'Escape' && document.body.classList.contains('immersive')) return toggleImmersive();
    if (e.key === 'j' || e.key === 'k') {
      const ids = state.data.months.map((m) => m.id);
      const at = ids.indexOf(state.current);
      if (at < 0) return;
      const move = e.key === 'j' ? 1 : -1;
      const nextId = ids[Math.max(0, Math.min(ids.length - 1, at + move))];
      if (nextId) go(`#/m/${nextId}`);
    }
  });
}

/* ───────────────────────── Spotify iFrame API ───────────────────────── */

window.onSpotifyIframeApiReady = (api) => {
  IFrameAPI = api;
  const el = $('#embed');
  const opts = { width: '100%', height: 80, uri: pendingUri || 'spotify:playlist:37i9dQZF1DXcBWIGoYBM5M' };
  api.createController(el, opts, (ctrl) => {
    controller = ctrl;
    ctrl.addListener('ready', () => {
      if (pendingUri) {
        ctrl.loadUri(pendingUri);
        pendingUri = null;
      }
    });
    ctrl.addListener('playback_started', (e) => {
      state.playing = true;
      $('#player').classList.add('playing');
      const uri = e?.data?.playingURI || '';
      const id = uri.split(':').pop();
      const idx = state.queue.findIndex((x) => x.u === id);
      if (idx >= 0 && idx !== state.qi) {
        state.qi = idx;
        syncNowPlaying(state.queue[idx]);
      }
      paintPlayingRow();
    });
    ctrl.addListener('playback_update', (e) => {
      const d = e?.data || {};
      state.playing = !d.isPaused;
      $('#player').classList.toggle('playing', state.playing);
      if (typeof d.duration === 'number') durationMs = d.duration;
      if (typeof d.position === 'number') positionMs = d.position;
      paintProgress();
      paintPlayingRow();
      if (!advancing && !d.isPaused && d.duration > 0 && d.position > 0 && d.duration - d.position < 1200) {
        advancing = true;
        next(true);
        setTimeout(() => { advancing = false; }, 1500);
      }
    });
    ctrl.addListener('playback_paused', () => {
      state.playing = false;
      $('#player').classList.remove('playing');
      paintPlayingRow();
    });
  });
};

/* ───────────────────────── go ───────────────────────── */

wireControls();
boot();

setTimeout(() => {
  if (controller) return;
  const m = state.byId[state.current];
  if (!m || !m.pid) return;
  $('#embed').innerHTML = `<iframe src="https://open.spotify.com/embed/playlist/${m.pid}?utm_source=generator&theme=0"
      title="Spotify player" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
      loading="lazy"></iframe>`;
  toast('Custom controls unavailable — using the Spotify embed');
}, 8000);

/* ───────────────────────── particles (data viz) ───────────────────────── */

const viz = {
  mode: 'bars',
  canvas: null,
  ctx: null,
  dpr: 1,
  W: 0,
  H: 0,
  parts: [],
  view: [],
  f: { year: '', month: '', minDur: '', maxDur: '', decade: '' },
  imgs: new Map(),
  queue: [],
  inflight: 0,
  built: false,
  art: null,
  tip: null,
  hue: new Map(),
};

async function ensureArt() {
  if (viz.art) return viz.art;
  try {
    const r = await fetch('data/art.json', { cache: 'no-store' });
    viz.art = r.ok ? await r.json() : { albums: {}, tracks: {} };
  } catch (_) {
    viz.art = { albums: {}, tracks: {} };
  }
  return viz.art;
}

function buildParts() {
  const art = viz.art || { albums: {}, tracks: {} };
  const parts = [];
  state.data.months.forEach((m, mi) => {
    for (const it of m.items) {
      const aid = art.tracks[it.u];
      const url = (aid && art.albums[aid]) || m.cover || '';
      let sec = 0;
      const [a, b] = (it.d || '').split(':').map(Number);
      if (isFinite(a) && isFinite(b)) sec = a * 60 + b;
      parts.push({ mi, month: m.id, year: m.id.slice(0, 4), u: it.u, t: it.t, a: it.a, dur: sec, ry: it.ry || '', url });
    }
  });
  viz.parts = parts;
  viz.built = true;
}

function vizFiltered() {
  const f = viz.f;
  const min = f.minDur === '' ? 0 : Number(f.minDur) * 60;
  const max = f.maxDur === '' ? Infinity : Number(f.maxDur) * 60;
  return viz.parts.filter((p) => {
    if (f.month && p.month !== f.month) return false;
    if (f.year && p.year !== f.year) return false;
    if (p.dur < min || p.dur > max) return false;
    if (f.decade === '198') { if (!(p.ry && p.ry < '1990')) return false; }
    else if (f.decade && p.ry.slice(0, 3) !== f.decade) return false;
    return true;
  });
}

function queueForView() {
  const seen = new Set();
  const q = [];
  for (const p of viz.view) {
    if (p.url && !seen.has(p.url) && !viz.imgs.has(p.url)) { seen.add(p.url); q.push(p.url); }
  }
  viz.queue = q;
  pumpImages();
}

function pumpImages() {
  while (viz.inflight < 40 && viz.queue.length) loadImage(viz.queue.shift());
}

function loadImage(url) {
  if (viz.imgs.has(url)) return viz.imgs.get(url);
  const rec = { img: new Image(), ok: false, bad: false, hue: null };
  viz.imgs.set(url, rec);
  viz.inflight++;
  rec.img.crossOrigin = 'anonymous';
  rec.img.onload = () => {
    rec.ok = true;
    viz.inflight--;
    computeHue(url, rec);
    pumpImages();
    if (state.view === 'viz') scheduleDraw();
  };
  rec.img.onerror = () => {
    rec.bad = true;
    viz.inflight--;
    pumpImages();
  };
  rec.img.src = url;
  return rec;
}

function computeHue(url, rec) {
  try {
    const c = document.createElement('canvas');
    c.width = 4; c.height = 4;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(rec.img, 0, 0, 4, 4);
    const d = x.getImageData(0, 0, 4, 4).data;
    let r = 0, g = 0, b = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
    r /= n; g /= n; b /= n;
    const mx = Math.max(r, g, b) / 255, mn = Math.min(r, g, b) / 255;
    let h = 0;
    if (mx !== mn) {
      const dd = mx - mn;
      h = mx === r / 255 ? ((g - b) / 255 / dd + (g < b ? 6 : 0))
        : mx === g / 255 ? ((b - r) / 255 / dd + 2)
        : ((r - g) / 255 / dd + 4);
      h = (h * 60 + 360) % 360;
    }
    rec.hue = h;
    viz.hue.set(url, h);
  } catch (_) { rec.hue = 0; viz.hue.set(url, 0); }
}

function hueFor(p) {
  if (viz.hue.has(p.url)) return viz.hue.get(p.url);
  let h = 0;
  for (let i = 0; i < p.month.length; i++) h = (h * 31 + p.month.charCodeAt(i)) % 360;
  return h;
}

let drawScheduled = false;
function scheduleDraw() {
  if (drawScheduled) return;
  drawScheduled = true;
  requestAnimationFrame(() => { drawScheduled = false; drawViz(); });
}

function showViz() {
  state.view = 'viz';
  state.current = null;
  paintTimeline();
  document.title = 'Particles · Monthly Playlists';
  const years = [...new Set(state.data.months.map((m) => m.id.slice(0, 4)))].sort().reverse();

  $('#stage').innerHTML = `
    <div class="crumbs"><a href="#/">Explore</a><span>/</span><b>Particles</b></div>
    <header class="viz-head">
      <div>
        <div class="eyebrow" id="vfCount"></div>
        <h2 class="exp-title">Particles</h2>
      </div>
      <div class="actions" id="vizModes">
        <button class="btn" data-mode="bars">Bars</button>
        <button class="btn" data-mode="scatter">Scatter</button>
        <button class="btn" data-mode="spectrum">Spectrum</button>
        <button class="btn" data-mode="spiral">Spiral</button>
        <button class="btn" data-mode="mosaic">Mosaic</button>
      </div>
    </header>
    <div class="viz-filters">
      <label>Year
        <select id="vfYear"><option value="">All</option>${years.map((y) => `<option value="${y}">${y}</option>`).join('')}</select>
      </label>
      <label>Length
        <input id="vfMin" type="number" min="0" max="120" step="0.5" placeholder="0"> –
        <input id="vfMax" type="number" min="0" max="120" step="0.5" placeholder="∞"> min
      </label>
      <label>Released
        <select id="vfDecade">
          <option value="">Any</option>
          <option value="198">pre-1990</option>
          <option value="199">1990s</option>
          <option value="200">2000s</option>
          <option value="201">2010s</option>
          <option value="202">2020s</option>
        </select>
      </label>
      <span class="chip" id="vfMonth" hidden></span>
      <button class="btn ghost" id="vfReset">Reset</button>
    </div>
    <div class="viz-wrap"><canvas id="vizCanvas"></canvas><div class="viz-tip" id="vizTip" hidden></div></div>`;

  viz.canvas = $('#vizCanvas');
  viz.tip = $('#vizTip');
  viz.ctx = viz.canvas.getContext('2d');

  $('#vizModes').onclick = (e) => {
    const b = e.target.closest('[data-mode]');
    if (!b) return;
    viz.mode = b.dataset.mode;
    layoutViz();
  };

  $('#vfYear').onchange = (e) => { viz.f.year = e.target.value; viz.f.month = ''; applyVizFilter(); };
  $('#vfMin').oninput = (e) => { viz.f.minDur = e.target.value; applyVizFilter(); };
  $('#vfMax').oninput = (e) => { viz.f.maxDur = e.target.value; applyVizFilter(); };
  $('#vfDecade').onchange = (e) => { viz.f.decade = e.target.value; applyVizFilter(); };
  $('#vfReset').onclick = () => {
    viz.f = { year: '', month: '', minDur: '', maxDur: '', decade: '' };
    $('#vfYear').value = ''; $('#vfMin').value = ''; $('#vfMax').value = ''; $('#vfDecade').value = '';
    applyVizFilter();
  };

  const cv = viz.canvas;
  cv.onmousemove = (e) => {
    const r = cv.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    let hit = null;
    for (const p of viz.view) {
      const w = p.w || p.s, h = p.h || p.s;
      if (x >= p.x && x <= p.x + w && y >= p.y && y <= p.y + h) { hit = p; break; }
    }
    if (!hit) { viz.tip.hidden = true; return; }
    viz.tip.hidden = false;
    viz.tip.innerHTML = `<b>${esc(hit.t)}</b><br>${esc(hit.a)} · ${esc(hit.month)}${hit.ry ? ` · ${esc(hit.ry)}` : ''}`;
    viz.tip.style.left = `${Math.min(x + 16, r.width - 220)}px`;
    viz.tip.style.top = `${Math.max(0, y - 44)}px`;
  };
  cv.onmouseleave = () => { viz.tip.hidden = true; };
  cv.onclick = (e) => {
    const r = cv.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    for (const p of viz.view) {
      const w = p.w || p.s, h = p.h || p.s;
      if (x >= p.x && x <= p.x + w && y >= p.y && y <= p.y + h) return go(`#/m/${p.month}`);
    }
  };

  $('#stage').scrollTop = 0;

  ensureArt().then(() => {
    if (!viz.built) buildParts();
    applyVizFilter();
  });
}

viz.setMonthFilter = (id) => {
  viz.f.month = viz.f.month === id ? '' : id;
  viz.f.year = '';
  const ys = $('#vfYear'); if (ys) ys.value = '';
  applyVizFilter();
  toast(viz.f.month ? `Filtered to ${viz.f.month}` : 'Month filter cleared');
};

viz.setYearFilter = (y) => {
  viz.f.year = viz.f.year === y ? '' : y;
  viz.f.month = '';
  const ys = $('#vfYear'); if (ys) ys.value = viz.f.year;
  applyVizFilter();
  toast(viz.f.year ? `Filtered to ${viz.f.year}` : 'Year filter cleared');
};

function applyVizFilter() {
  viz.view = vizFiltered();
  const total = viz.parts.length;
  const n = viz.view.length;
  const el = $('#vfCount');
  if (el) el.textContent = `${n.toLocaleString()} of ${total.toLocaleString()} tracks · each particle one album cover`;
  const chip = $('#vfMonth');
  if (chip) {
    if (viz.f.month) { chip.hidden = false; chip.innerHTML = `${esc(viz.f.month)} <b>×</b>`; chip.onclick = () => viz.setMonthFilter(viz.f.month); }
    else chip.hidden = true;
  }
  queueForView();
  layoutViz();
}

let vizResize = null;
window.addEventListener('resize', () => {
  if (state.view !== 'viz') return;
  clearTimeout(vizResize);
  vizResize = setTimeout(layoutViz, 140);
});

function layoutViz() {
  const cv = viz.canvas;
  if (!cv) return;
  const wrap = cv.parentElement;
  const W = wrap.clientWidth || 1000;
  const H = Math.max(360, Math.min(620, window.innerHeight - 420));
  viz.dpr = Math.min(2, window.devicePixelRatio || 1);
  viz.W = W;
  viz.H = H;
  cv.width = Math.round(W * viz.dpr);
  cv.height = Math.round(H * viz.dpr);
  cv.style.width = `${W}px`;
  cv.style.height = `${H}px`;
  viz.ctx.setTransform(viz.dpr, 0, 0, viz.dpr, 0, 0);

  const P = viz.view;
  const n = P.length;
  const mode = viz.mode;
  $$('#vizModes [data-mode]').forEach((b) => b.classList.toggle('primary', b.dataset.mode === mode));
  if (!n) { drawViz(); return; }

  const grid = (cols, s) => {
    P.forEach((p, i) => {
      p.x = 4 + (i % cols) * s;
      p.y = 4 + Math.floor(i / cols) * s;
      p.s = s; p.w = s; p.h = s;
    });
  };

  const monthsPresent = [...new Set(P.map((p) => p.mi))].sort((a, b) => a - b);

  if (mode === 'bars' && (n <= 420 || monthsPresent.length <= 3)) {
    // a small slice reads best as a full grid of covers
    const cols = Math.max(1, Math.round(Math.sqrt((n * W) / H)));
    const s = Math.min((W - 8) / cols, (H - 8) / Math.ceil(n / cols));
    grid(cols, s);
  } else if (mode === 'bars') {
    const colW = (W - 16) / monthsPresent.length;
    const counts = new Map();
    for (const p of P) counts.set(p.mi, (counts.get(p.mi) || 0) + 1);
    const maxC = Math.max(...counts.values(), 1);
    const h = Math.max(2, (H - 10) / maxC);
    const w = Math.max(2, Math.min(colW - 3, 140));
    const seen = new Map();
    const colIndex = new Map(monthsPresent.map((mi, i) => [mi, i]));
    for (const p of P) {
      const k = seen.get(p.mi) || 0;
      seen.set(p.mi, k + 1);
      p.x = 8 + colIndex.get(p.mi) * colW + (colW - w) / 2;
      p.y = H - 6 - (k + 1) * h;
      p.w = w; p.h = h; p.s = Math.min(w, h);
    }
  } else if (mode === 'scatter') {
    const minD = Math.min(...P.map((p) => p.dur));
    const maxD = Math.max(...P.map((p) => p.dur));
    const s = Math.max(2.2, Math.min(8, Math.sqrt((W * H) / (n * 4))));
    P.forEach((p, i) => {
      p.x = 8 + (n > 1 ? (i / (n - 1)) * (W - 20) : (W - 20) / 2);
      p.y = H - 8 - ((p.dur - minD) / (maxD - minD || 1)) * (H - 24);
      p.s = s; p.w = s; p.h = s;
    });
  } else if (mode === 'spectrum') {
    const cols = Math.ceil(Math.sqrt((n * W) / H));
    const rows = Math.ceil(n / cols);
    const s = Math.min((W - 8) / cols, (H - 8) / rows);
    const order = P.map((p, i) => ({ i, h: hueFor(p) })).sort((a, b) => a.h - b.h);
    order.forEach((o, k) => {
      const p = P[o.i];
      p.x = 4 + (k % cols) * s;
      p.y = 4 + Math.floor(k / cols) * s;
      p.s = s; p.w = s; p.h = s;
    });
  } else if (mode === 'spiral') {
    const step = Math.sqrt((W * H * 0.2) / (n * Math.PI)) * 1.7;
    P.forEach((p, i) => {
      const r = step * Math.sqrt(i);
      const th = i * 2.39996323;
      const s = Math.max(2, Math.min(9, 9 - i * 0.0008));
      p.x = W / 2 + r * Math.cos(th) - s / 2;
      p.y = H / 2 + r * Math.sin(th) - s / 2;
      p.s = s; p.w = s; p.h = s;
    });
  } else {
    const cols = Math.max(10, Math.round(Math.sqrt((n * W) / H)));
    const s = Math.min((W - 8) / cols, (H - 8) / Math.ceil(n / cols));
    grid(cols, s);
  }
  drawViz();
}

function drawViz() {
  const ctx = viz.ctx;
  if (!ctx) return;
  const W = viz.W, H = viz.H;
  ctx.clearRect(0, 0, W, H);
  if (!viz.view.length) {
    ctx.fillStyle = '#8c8c85';
    ctx.font = '13px Inter, sans-serif';
    ctx.fillText('No tracks match that filter.', 12, 30);
    return;
  }
  const imgs = viz.imgs;
  let missing = 0;
  for (const p of viz.view) {
    const rec = imgs.get(p.url);
    const w = p.w || p.s, h = p.h || p.s;
    if (rec && rec.ok) {
      const iw = rec.img.naturalWidth || 64, ih = rec.img.naturalHeight || 64;
      const side = Math.min(iw, ih);
      ctx.drawImage(rec.img, (iw - side) / 2, (ih - side) / 2, side, side, p.x, p.y, w, h);
    } else if (rec && rec.bad) {
      ctx.fillStyle = '#1d1d20';
      ctx.fillRect(p.x, p.y, w, h);
    } else {
      missing++;
      ctx.fillStyle = '#17171a';
      ctx.fillRect(p.x, p.y, w, h);
    }
  }
  if (missing && viz.inflight) {
    ctx.fillStyle = 'rgba(140,140,133,.75)';
    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText(`loading art… ${missing.toLocaleString()} left`, 10, H - 8);
  }
}
