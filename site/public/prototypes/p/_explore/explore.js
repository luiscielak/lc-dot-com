/* Explore mode for visitors. Loads after each prototype's app.js and reads window.XP (per-prototype config).
   Presenter keys (←/→, 1–9, N, B, D, I) keep working; ?notes=on starts with the design notes open. */
(function(){
  const C = window.XP || {steps:[]};
  const q = new URLSearchParams(location.search);
  if (q.get('notes') !== 'on') document.body.classList.add('notes-off');
  if (q.get('capture') === '1') return; // clean screenshots for the index page
  document.body.classList.add('xp');
  if (C.accent) document.documentElement.style.setProperty('--xp', C.accent);
  const P = () => window.__proto;
  const home = C.home || '../../';
  const bar = document.createElement('nav');
  bar.className = 'xpbar'; bar.setAttribute('aria-label','Prototype steps');
  bar.innerHTML = `
    <a class="xp-home" href="${home}" aria-label="All projects"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M8.5 3 4.5 7l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span>All projects</span></a>
    <div class="xp-mid">
      <button class="xp-btn back" type="button" aria-label="Previous step"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M8.5 3 4.5 7l4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="lbl">Back</span></button>
      <div class="xp-info" aria-live="polite"><div class="xp-count"></div><div class="xp-hint"></div><div class="xp-dots"></div></div>
      <button class="xp-btn next" type="button"><span class="lbl">Next</span><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5.5 3 9.5 7l-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>
    <div class="xp-right"><span class="xp-keys">← → keys work too</span><button class="xp-about" type="button" aria-pressed="true"><span class="sw"></span><span class="lbl">About this screen</span></button><button class="xp-notes" type="button" aria-pressed="false"><span class="sw"></span><span class="lbl">Design notes</span></button></div>`;
  document.body.appendChild(bar);
  const xpx = document.createElement('aside');
  xpx.className = 'xpx'; xpx.setAttribute('aria-label','About this screen');
  xpx.innerHTML = `<div class="xpx-head"><span class="xpx-eyebrow">About this screen</span><button class="xpx-x" type="button" aria-label="Hide explainer"><svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3.5 3.5l7 7M10.5 3.5l-7 7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></button></div>
    <h3 class="xpx-t"></h3><p class="xpx-w"><b>On screen</b><span></span></p><p class="xpx-y"><b>Design decision</b><span></span></p>` +
    (C.caseStudy ? `<a class="xpx-case" href="${C.caseStudy}">Read the case study <span aria-hidden="true">→</span></a>` : '');
  document.body.appendChild(xpx);
  let xOpen = sessionStorage.getItem('xpx') !== 'off';
  const setX = (on) => { xOpen = on; sessionStorage.setItem('xpx', on ? 'on' : 'off'); document.body.classList.toggle('xpx-on', on); bar.querySelector('.xp-about').setAttribute('aria-pressed', on); measureX(); setTimeout(() => dispatchEvent(new Event('resize')), 380); };
  const measureX = () => document.documentElement.style.setProperty('--xpx-h', (xOpen && innerWidth < 900 ? xpx.offsetHeight : 0) + 'px');
  document.body.classList.toggle('xpx-on', xOpen);
  xpx.querySelector('.xpx-x').addEventListener('click', () => setX(false));
  bar.querySelector('.xp-about').addEventListener('click', () => setX(!xOpen));
  bar.querySelector('.xp-info').addEventListener('click', () => { if (innerWidth <= 640) setX(!xOpen); });
  addEventListener('resize', measureX);
  let xStep = -1;
  function explain(n, title){
    if (n === xStep) return; xStep = n;
    const x = (C.steps[n-1] || {}).x || ['',''];
    xpx.classList.add('swap');
    setTimeout(() => { xpx.querySelector('.xpx-t').textContent = title; xpx.querySelector('.xpx-w span').textContent = x[0]; xpx.querySelector('.xpx-y span').textContent = x[1]; xpx.classList.remove('swap'); measureX(); }, xStep === n && xpx.dataset.ready ? 160 : 0);
    xpx.dataset.ready = 1;
  }
  const $b = s => bar.querySelector(s);
  const total = () => (P() && P().STEPS ? P().STEPS.length : C.steps.length);
  const cur = () => (P() && P().S ? P().S.step : 1);
  const go = n => { const p = P(); if (p) p.goStep(Math.max(1, Math.min(total(), n))); tick(true); };
  $b('.back').addEventListener('click', () => go(cur()-1));
  $b('.next').addEventListener('click', () => { if (cur() >= total()) { location.href = home; return; } go(cur()+1); });
  $b('.xp-notes').addEventListener('click', () => { document.body.classList.toggle('notes-off'); sync(); setTimeout(() => dispatchEvent(new Event('resize')), 420); });
  // keep the bar's own clicks out of the prototype's handlers
  bar.addEventListener('keydown', e => e.stopPropagation());

  let step = -1, idx = 0, hotEl = null, hotJ = -1, scrolled = new WeakMap();
  const list = n => ((C.steps[n-1] || {}).hot || []).map(h => typeof h === 'string' ? {sel:h} : h);
  /* Bring a hotspot to the middle by scrolling only containers the user can scroll
     (overflow auto/scroll), vertically and horizontally. scrollIntoView() would also scroll
     overflow:hidden frames, which parked off-screen views make wider than they look, shifting
     the whole screen sideways. */
  function bringIntoView(el, behavior){
    for (let p = el.parentElement; p; p = p.parentElement) {
      const cs = getComputedStyle(p);
      const canY = (cs.overflowY === 'auto' || cs.overflowY === 'scroll') && p.scrollHeight > p.clientHeight + 1;
      const canX = (cs.overflowX === 'auto' || cs.overflowX === 'scroll') && p.scrollWidth > p.clientWidth + 1;
      if (!canY && !canX) continue;
      const er = el.getBoundingClientRect(), pr = p.getBoundingClientRect();
      const k = p.offsetWidth ? pr.width / p.offsetWidth : 1; // ancestors may be transform-scaled
      const o = {behavior};
      if (canY) o.top = p.scrollTop + ((er.top + er.height/2) - (pr.top + (p.clientTop + p.clientHeight/2) * k)) / k;
      if (canX) o.left = p.scrollLeft + ((er.left + er.width/2) - (pr.left + (p.clientLeft + p.clientWidth/2) * k)) / k;
      p.scrollTo(o);
    }
  }
  function rendered(el){
    const r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4 || el.disabled || el.closest('[inert],[aria-hidden="true"]')) return false;
    if (el.checkVisibility && !el.checkVisibility({checkOpacity:true, checkVisibilityCSS:true})) return false;
    return !bar.contains(el) && !el.closest('.panel');
  }
  function inView(el){
    const r = el.getBoundingClientRect();
    const vh = innerHeight - bar.offsetHeight - (document.body.classList.contains('xpx-on') && innerWidth < 900 ? xpx.offsetHeight : 0);
    const cx = r.left + r.width/2, cy = r.top + r.height/2;
    if (cx > 0 && cx < innerWidth && cy > 0 && cy < vh) {
      const hit = document.elementFromPoint(Math.min(Math.max(cx, 1), innerWidth-1), Math.min(Math.max(cy, 1), vh-1));
      if (hit && (hit === el || el.contains(hit))) return true;
    }
    return false;
  }
  /* Auto-scroll only when the hotspot is a single rendered target that is off-screen.
     When a selector matches several targets (e.g. the footnotes), never scroll: highlight
     whichever one is already in view and leave the step at its own starting position. */
  function find(sel){
    const all = [...document.querySelectorAll(sel)].filter(rendered);
    for (const el of all) if (inView(el)) return el;
    if (all.length === 1) {
      const el = all[0];
      // rendered but scrolled out of view or tucked under a sticky bar: bring it to the middle (a few tries)
      const t = scrolled.get(el) || [0, 0], now = Date.now();
      if (t[1] < 4 && now - t[0] > 1200) { scrolled.set(el, [now, t[1] + 1]); bringIntoView(el, t[1] ? 'auto' : 'smooth'); }
    }
    return null;
  }
  function setHot(el, j){
    if (hotEl === el) { hotJ = j; return; }
    if (hotEl) hotEl.classList.remove('xp-hot');
    hotEl = el; hotJ = j; if (el) el.classList.add('xp-hot');
  }
  function sync(){ $b('.xp-notes').setAttribute('aria-pressed', !document.body.classList.contains('notes-off')); }
  function render(){
    const n = cur(), N = total(), s = C.steps[n-1] || {};
    const title = (P() && P().STEPS && P().STEPS[n-1] && P().STEPS[n-1].t) || s.t || '';
    $b('.xp-count').innerHTML = `Step <b>${n}</b> of ${N}${title ? ` · ${title}` : ''}<i class="xp-i" aria-hidden="true">i</i>`;
    explain(n, title);
    $b('.back').disabled = n <= 1;
    $b('.next .lbl').textContent = n >= N ? 'All projects' : 'Next';
    $b('.xp-dots').innerHTML = Array.from({length:N}, (_,i) => `<span class="${i+1===n?'on':i+1<n?'done':''}"></span>`).join('');
  }
  function hint(text){ $b('.xp-hint').innerHTML = text ? `<i></i>${text}` : ''; }
  function tick(force){
    if (!P() || !P().S) return;
    const n = cur();
    if (n !== step || force) { if (n !== step) { idx = 0; scrolled = new WeakMap(); } step = n; render(); }
    const items = list(n), s = C.steps[n-1] || {};
    let found = null, j = -1, pend = null;
    for (let k = idx; k < items.length; k++) { const el = find(items[k].sel); if (el) { found = el; j = k; break; } if (!items[k].opt) { pend = items[k]; break; } }
    setHot(found, j);
    const done = !found && !pend;
    hint(found ? (items[j].hint || s.hint || '') : pend ? (pend.hint || s.hint || '') : (idx > 0 && items.length ? (s.doneHint || (n >= total() ? 'That’s the whole flow.' : 'Nice. Click Next to continue.')) : (s.hint || 'Click Next to continue.')));
    $b('.next').classList.toggle('nudge', done);
  }
  document.addEventListener('click', e => {
    if (!hotEl || bar.contains(e.target)) return;
    if (hotEl === e.target || hotEl.contains(e.target)) {
      const it = list(step)[hotJ];
      if (it && it.fill != null && 'value' in hotEl && !hotEl.value) {
        hotEl.value = it.fill;
        ['input','keyup','change'].forEach(t => hotEl.dispatchEvent(new Event(t, {bubbles:true})));
      }
      idx = hotJ + 1; hotEl.classList.remove('xp-hot'); hotEl = null;
      setTimeout(() => tick(), 60);
    }
  }, true);
  sync();
  setInterval(tick, 300);
  document.fonts && document.fonts.ready.then(() => setTimeout(() => tick(true), 50));
})();
