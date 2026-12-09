(() => {
const {TIERS, FEATURES, DISCLOSURES} = window.VG;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const STEP = 342; // card 330 + gap 12

/* ---------- icons ---------- */
const sw = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
const I = {
  check:`<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="none" stroke="#040505" stroke-width="1.5"/><path d="M6.6 11.4l3 3 5.9-6.4" fill="none" stroke="#040505" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  no:`<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="10" fill="none" stroke="#B9BFBF" stroke-width="1.5"/><path d="M7.5 11h7" stroke="#8E9595" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  checkSm:`<svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9.5" fill="none" stroke="#040505" stroke-width="1.4"/><path d="M6.8 11.3l2.9 2.9 5.6-6" fill="none" stroke="#040505" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  back:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" ${sw} stroke-width="2.2"/></svg>`,
  search:`<svg width="26" height="26" viewBox="0 0 26 26"><circle cx="11.5" cy="11.5" r="8" ${sw} stroke-width="2"/><path d="M17.5 17.5l5.5 5.5" ${sw} stroke-width="2"/></svg>`,
  x:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" ${sw} stroke-width="2"/></svg>`,
  xs:`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" ${sw} stroke-width="2.2"/></svg>`,
  chev:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M7 4l6 6-6 6" ${sw} stroke-width="2"/></svg>`,
  chevL:`<svg width="16" height="16" viewBox="0 0 20 20"><path d="M13 4l-6 6 6 6" ${sw} stroke-width="2"/></svg>`,
  down:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M4 7.5l6 6 6-6" ${sw} stroke-width="2"/></svg>`,
  arrowsWV:`<svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 3L3 10l7 7" ${sw} stroke-width="2"/></svg><svg width="12" height="20" viewBox="0 0 12 20"><path d="M2 3l7 7-7 7" ${sw} stroke-width="2"/></svg>`,
  dash:`<svg width="28" height="26" viewBox="0 0 28 26"><path d="M4 3v19h21" ${sw}/><path d="M8 17l5-6 4 3 6-8" ${sw}/></svg>`,
  tx:`<svg width="28" height="26" viewBox="0 0 28 26"><path d="M4 6c7 0 13 14 20 14M4 20c7 0 13-14 20-14" ${sw}/><path d="M20 3l4 3-4 3M20 17l4 3-4 3" ${sw}/></svg>`,
  ex:`<svg width="28" height="26" viewBox="0 0 28 26"><path d="M4 6l6-3 8 3 6-3v17l-6 3-8-3-6 3Z M10 3v17 M18 6v17" ${sw}/></svg>`,
  pr:`<svg width="28" height="26" viewBox="0 0 28 26"><circle cx="14" cy="9" r="5" ${sw}/><path d="M5 23c1.5-5 5-7 9-7s7.5 2 9 7" ${sw}/></svg>`,
  mf:`<svg width="30" height="30" viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="none" stroke="#9A6B00" stroke-width="2"/><circle cx="15" cy="15" r="5" fill="none" stroke="#9A6B00" stroke-width="2"/><path d="M15 4v6M20 15h6" stroke="#9A6B00" stroke-width="2"/></svg>`,
  etf:`<svg width="32" height="30" viewBox="0 0 32 30"><path d="M7 5v20M15 3v22" stroke="#00635F" stroke-width="2" stroke-linecap="round"/><rect x="4" y="10" width="6" height="9" rx="1.5" fill="none" stroke="#00635F" stroke-width="2"/><rect x="12" y="7" width="6" height="10" rx="1.5" fill="none" stroke="#00635F" stroke-width="2"/><text x="21" y="15" font-size="13" font-weight="700" fill="#00635F" font-family="Albert Sans">$</text></svg>`,
};
const fn = (n, extra='') => n==null ? '' : `<button class="fn" data-fn="${n}" data-c="FootnoteMarker" aria-label="Disclosure ${n==='*'?'for Cash Plus APY':n}" ${extra}>${n==='*'?'*':n}</button>`;

/* ---------- views ---------- */
const tabbar = () => `<nav class="vtab" data-c="TabBar">
  <button data-toast="tab">${I.dash}Dashboard</button><button data-toast="tab">${I.tx}Transact</button>
  <button class="on" data-go="explore">${I.ex}Explore</button><button data-toast="tab">${I.pr}Profile</button></nav>`;

const exploreView = () => `
<section class="view" id="v-explore" aria-label="Explore">
  <header class="vhead"><div class="bar">
    <button class="lft" data-toast="logo" aria-label="Vanguard home"><img class="vmark" src="assets/v-mark-white.png" alt=""></button>
    <span class="title">Explore</span>
    <button class="rgt" data-toast="search" aria-label="Search">${I.search}</button></div></header>
  <div class="scroll">
    <div class="ex-chips chips" role="tablist">
      <button class="chip on" role="tab" aria-selected="true">Overview</button><button class="chip" data-toast="chip">Watchlist</button><button class="chip" data-toast="chip">Compare funds</button><button class="chip" data-toast="chip">Learn</button></div>
    <section class="ex-sec">
      <div class="ex-h"><h2>Browse investment options</h2>${I.chev}</div>
      <p>Products and goals for your financial journey.</p>
      <div class="hscroll">
        <button class="pcard" id="advice-card" data-open="advice">
          <div class="ph" style="background-image:url(assets/hero-photo.jpg);background-position:60% 30%"><span class="tag">Advice</span></div>
          <div class="bd"><h3>Advice that's right for you</h3><p>Not sure which option works best? Compare advice and try our guide.</p></div></button>
        <button class="pcard" data-toast="card">
          <div class="ph" style="background-image:url(assets/woman-phone.jpg);background-position:50% 25%"><span class="tag">Advice</span></div>
          <div class="bd"><h3>Digital Advisor</h3><p>Our powerful, personalized automated investing service.</p></div></button>
      </div>
    </section>
    <section class="ex-sec">
      <div class="ex-h"><h2>Compare funds</h2>${I.chev}</div>
      <p>Analyze investment options with custom filters.</p>
      <div class="hscroll">
        <div class="fcard"><div class="fh"><span class="ficon" style="background:#FFF7DE">${I.mf}</span>Mutual Funds <small>(267)</small></div><p>Our current fund lineup includes a wide selection of both index funds and actively managed funds.</p></div>
        <div class="fcard"><div class="fh"><span class="ficon" style="background:#DEF5F0">${I.etf}</span>ETF</div><p>Combines trading flexibility with the diversification of mutual funds.</p></div>
      </div>
    </section>
    <section class="ex-sec"><div class="ex-h"><h2>Watchlists</h2>${I.chev}</div><p>Keep an eye on the investments you care about.</p><div style="height:120px"></div></section>
  </div>
  ${tabbar()}
</section>`;

const stateCell = inc => `<span class="crow-state ${inc?'yes':'no'}">${inc?I.check:I.no}<span>${inc?'Included':'Not included'}</span></span>`;

const tierCard = (t, i) => `<article class="card" data-c="TierCard" aria-roledescription="slide" aria-label="${i+1} of 4: ${t.name}">
  <div class="eyebrow">${i+1} of 4</div><h3 class="card-title">${t.name}</h3><p class="blurb">${t.blurb}</p>
  <div class="stats" data-c="KeyFacts">
    <div class="stat"><div class="stat-label">Minimum to qualify${fn(t.minFn)}</div><div class="stat-value">${t.min}</div></div>
    <div class="stat"><div class="stat-label">Annual advisory fee (cost per $10,000)${fn(t.feeFn)}</div><div class="stat-value"><span class="q">${t.feeQ}</span>${t.fee.replace('-','–')}</div></div>
  </div>
  <div class="rows">${FEATURES.map(f => f.value
    ? `<div class="crow" data-c="ComparisonRow"><span class="crow-label">${f.label}${fn(f.fn)}</span><span class="crow-value"><b>${t.apy}</b><small>${t.apyLabel}</small></span></div>`
    : `<div class="crow" data-c="ComparisonRow"><span class="crow-label">${f.label}${fn(f.fn)}</span>${stateCell(t[f.key])}</div>`).join('')}</div>
  <button class="btn-primary" data-toast="cta">${t.cta}</button>
</article>`;

const table = () => {
  const cells = [];
  cells.push(`<div class="rh th">Advice service</div>` + TIERS.map((t,i)=>`<div class="th" data-col="${i}">${t.name}</div>`).join(''));
  cells.push(`<div class="rh key">Minimum to qualify</div>` + TIERS.map((t,i)=>`<div class="val key" data-col="${i}"><b>${t.min}${fn(t.minFn)}</b></div>`).join(''));
  cells.push(`<div class="rh key">Annual advisory fee (cost per $10,000)</div>` + TIERS.map((t,i)=>`<div class="val key" data-col="${i}"><span class="q">${t.feeQ}</span><b>${t.fee.replace('-','–')}${fn(t.feeFn)}</b></div>`).join(''));
  FEATURES.forEach((f, r) => {
    const last = r === FEATURES.length-1 ? ' last' : '';
    cells.push(`<div class="rh${last}">${f.label}${fn(f.fn)}</div>` + TIERS.map((t,i)=> f.value
      ? `<div class="val${last}" data-col="${i}"><b style="font-size:16px">${t.apy}</b><span class="q" style="font-size:12px;color:#717777">${t.apyLabel}</span></div>`
      : `<div class="st ${t[f.key]?'yes':'no'}${last}" data-col="${i}">${t[f.key]?I.checkSm:I.no}${t[f.key]?'Included':'Not included'}</div>`).join(''));
  });
  return `<div class="tablewrap" id="tablewrap" data-c="ComparisonTable"><div class="ctable" role="table">${cells.join('')}</div></div>
  <div class="tablehint"><span>Scroll sideways to see all 4</span><span class="bar"><i id="tbar"></i></span></div>`;
};

const adviceView = () => `
<section class="view off-right" id="v-advice" aria-label="Advice">
  <header class="vhead"><div class="bar">
    <button class="lft" data-go="explore" aria-label="Back">${I.back}</button>
    <span class="title">Advice</span>
    <button class="rgt" data-toast="search" aria-label="Search">${I.search}</button></div></header>
  <div class="scroll" id="advice-scroll">
    <div class="hero"><div class="photo"><span class="tag">Advice</span></div>
      <h1>Compare investment advice</h1><p>Financial planning services tailored to your needs.</p></div>
    <div class="band"></div>
    <section class="section" id="compare">
      <h2>Compare our advice services</h2>
      <p id="mode-hint">Swipe to compare. Every card lists the same details in the same order.</p>
      <div class="chips" role="group" aria-label="Comparison view" data-c="ViewToggle">
        <button class="chip" data-mode="cards" aria-pressed="true">Cards</button>
        <button class="chip" data-mode="table" aria-pressed="false">Table</button></div>
    </section>
    <div class="modes">
      <div class="mode" id="mode-cards">
        <div class="carousel" id="carousel" aria-roledescription="carousel">${TIERS.map(tierCard).join('')}</div>
        <div class="dots" id="dots" data-c="PageIndicator">${TIERS.map((t,i)=>`<button aria-label="Go to ${t.name}" data-dot="${i}" class="${i?'':'on'}"></button>`).join('')}</div>
      </div>
      <div class="mode hide" id="mode-table">${table()}</div>
    </div>
    <div class="acc" data-c="Accordion">
      <h3>More about each service</h3>
      ${TIERS.map((t,i)=>`<div class="acc-item"><button aria-expanded="false">${t.name}${I.down}</button>
        <div class="acc-body"><div><p>${t.blurb}</p><button class="link" data-toast="cta">${t.cta} ${I.chev}</button></div></div></div>`).join('')}
    </div>
    <p class="legal">All investing is subject to risk, including the possible loss of the money you invest. Advice services are provided by Vanguard Advisers, Inc., a registered investment advisor. <button data-all="1">See all disclosures</button></p>
  </div>
  ${tabbar()}
</section>`;

const sup = n => `<sup data-wvfn="${n}">${n}</sup>`;
const beforeView = () => `
<section class="view wv off-down" id="v-before" aria-label="Before: web view">
  <header class="wvhead"><div class="bar"><button data-go="explore" aria-label="Close">${I.x}</button><span class="t">Advice that's right for you</span><span class="arrows">${I.arrowsWV}</span></div></header>
  <div class="scroll" id="wv-scroll">
    <div class="wv-top"><h1>Compare investment advice</h1><p>Financial planning services tailored to your needs.</p><button class="pillbtn" id="wv-compare">Compare services</button></div>
    <div class="wv-photo"></div>
    <div class="wv-intro"><h2>Compare our advice services</h2><p>Take control of your financial future with powerful investment advice, whether through expert financial advisors or intuitive digital platforms tailored to your goals.</p></div>
    <div class="wv-acc" id="wv-acc">${TIERS.map((t,i)=>`<div class="ai"><button>${t.name}${I.down}</button><div class="peek">Scroll down to see ${t.name} details.</div></div>`).join('')}</div>
    <h2 class="wv-h2">Personalized investment advice</h2>
    <p class="wv-p">Our advisors provide personalized financial planning and investment management to help you reach your financial goals.</p>
    ${TIERS.map((t,i)=>`<div class="wv-card" id="wv-card-${i}"><div class="hd">${t.name}</div>
      <div class="r"><div class="l">Minimum to qualify</div><div class="v">${t.min}${t.minFn?sup(t.minFn):''}</div></div>
      <div class="r"><div class="l">Annual advisory fee (cost per $10,000)</div><div class="v">${t.feeQ} ${t.fee}${sup(t.feeFn)}</div></div>
      ${FEATURES.map(f=>`<div class="r"><div class="l">${f.label}${f.fn&&f.fn!=='*'?sup(f.fn):''}</div><div class="v ${!f.value&&!t[f.key]?'dash':''}">${f.value?`${t.apyLabel} ${t.apy}`:(t[f.key]?I.checkSm:'—')}</div></div>`).join('')}
    </div>`).join('')}
    <div class="wv-fn" id="wv-fn"><h3>Disclosures</h3>${[1,2,3,4,5].map(n=>`<p id="wvfn-${n}"><b>${n}.</b> ${DISCLOSURES[n].text}</p>`).join('')}<p id="wvfn-s"><b>*</b> ${DISCLOSURES['*'].text}</p></div>
  </div>
</section>`;

$('#views').innerHTML = exploreView() + adviceView() + beforeView();

/* ---------- state ---------- */
const S = {screen:'explore', variant:'after', mode:'cards', sheet:null, sheetView:'one', step:1};
const vEx = $('#v-explore'), vAd = $('#v-advice'), vBe = $('#v-before');

function setScreen(screen, instant=false){
  S.screen = screen;
  [vEx,vAd,vBe].forEach(v => v.classList.toggle('no-anim', instant));
  vEx.className = vEx.className.replace(/\b(off-left|behind)\b/g,'').trim();
  vAd.classList.toggle('off-right', screen!=='advice');
  vBe.classList.toggle('off-down', screen!=='before');
  if (screen==='advice') vEx.classList.add('off-left');
  if (instant) requestAnimationFrame(()=>requestAnimationFrame(()=>[vEx,vAd,vBe].forEach(v=>v.classList.remove('no-anim'))));
  [vEx,vAd,vBe].forEach(v => v.inert = (v.id !== 'v-'+screen));
}

function setMode(mode){
  S.mode = mode;
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode===mode));
  $('#mode-cards').classList.toggle('hide', mode!=='cards');
  $('#mode-table').classList.toggle('hide', mode!=='table');
  $('#mode-hint').textContent = mode==='cards'
    ? 'Swipe to compare. Every card lists the same details in the same order.'
    : 'Scroll sideways to compare. Every column lists the same details in the same order.';
}

/* ---------- carousel ---------- */
const car = $('#carousel');
const curIdx = () => { const max = car.scrollWidth - car.clientWidth; return car.scrollLeft >= max-4 ? TIERS.length-1 : Math.round(car.scrollLeft/STEP); };
car.addEventListener('scroll', () => { const k = curIdx(); $$('#dots button').forEach((d,i)=>d.classList.toggle('on', i===k)); }, {passive:true});
const goCard = (i, smooth=true) => car.scrollTo({left: Math.min(i*STEP, car.scrollWidth), behavior: smooth?'smooth':'instant'});
$('#dots').addEventListener('click', e => { const d = e.target.closest('[data-dot]'); if (d) goCard(+d.dataset.dot); });
// mouse drag to swipe (trackpads & touch already scroll natively)
let drag = null;
car.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('button')) return;
  drag = {x:e.clientX, left:car.scrollLeft, t:performance.now(), moved:false};
});
window.addEventListener('pointermove', e => {
  if (!drag) return; const dx = e.clientX - drag.x;
  if (!drag.moved && Math.abs(dx) > 4) { drag.moved = true; car.classList.add('dragging'); }
  if (drag.moved) car.scrollLeft = drag.left - dx;
});
window.addEventListener('pointerup', e => {
  if (!drag) return; const d = drag; drag = null;
  if (!d.moved) return;
  const dx = e.clientX - d.x, v = dx / Math.max(1, performance.now()-d.t);
  let i = Math.round(car.scrollLeft/STEP);
  if (Math.abs(v) > .35) i = Math.round(d.left/STEP) + (dx < 0 ? 1 : -1);
  i = Math.max(0, Math.min(TIERS.length-1, i));
  car.classList.remove('dragging'); goCard(i);
});

/* ---------- table ---------- */
const tw = $('#tablewrap');
tw.addEventListener('scroll', () => {
  tw.classList.toggle('scrolled', tw.scrollLeft > 2);
  const p = tw.scrollLeft / Math.max(1, tw.scrollWidth - tw.clientWidth);
  $('#tbar').style.left = (p*60)+'%';
}, {passive:true});
tw.addEventListener('pointerover', e => { const c = e.target.closest('[data-col]'); $$('.col-hl', tw).forEach(x=>x.classList.remove('col-hl')); if (c) $$(`[data-col="${c.dataset.col}"]`, tw).forEach(x=>x.classList.add('col-hl')); });
tw.addEventListener('pointerleave', () => $$('.col-hl', tw).forEach(x=>x.classList.remove('col-hl')));
let tdrag = null;
tw.addEventListener('pointerdown', e => { if (e.pointerType==='mouse' && !e.target.closest('button')) tdrag = {x:e.clientX, left:tw.scrollLeft}; });
window.addEventListener('pointermove', e => { if (tdrag) tw.scrollLeft = tdrag.left - (e.clientX - tdrag.x); });
window.addEventListener('pointerup', () => tdrag = null);

/* ---------- accordion ---------- */
$$('.acc-item > button').forEach(b => b.addEventListener('click', () => {
  const it = b.parentElement, open = !it.classList.contains('open');
  it.classList.toggle('open', open); b.setAttribute('aria-expanded', open);
}));

/* ---------- disclosure sheet ---------- */
const sheet = $('#sheet'), scrim = $('#scrim'), inner = $('#sheet-inner');
let lastMarker = null, kbOpen = false;
document.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' ') kbOpen = true; }, true);
document.addEventListener('pointerdown', () => kbOpen = false, true);
function renderSheet(){
  if (S.sheetView === 'all') {
    const order = [1,2,3,4,5,'*'];
    inner.innerHTML = `<div class="sheet-top all">${S.sheet && S.sheet!=='all' ? `<button class="back-link" id="sh-back">${I.chevL} Disclosure ${S.sheet==='*'?'*':S.sheet}</button>` : ''}
      <div class="sheet-head"><div><h2 class="sheet-title" id="sheet-title" style="margin-top:0">All disclosures</h2></div><button class="close" id="sh-close" aria-label="Close">${I.xs}</button></div></div>
      <div class="dl">${order.map(n=>`<div class="d ${String(n)===String(S.sheet)?'hl':''}" id="dl-${n==='*'?'s':n}"><h4>${fn(n,'tabindex="-1"')}${DISCLOSURES[n].title}</h4><p>${DISCLOSURES[n].text}</p></div>`).join('')}</div>`;
    if (S.sheet && S.sheet!=='all') requestAnimationFrame(()=>{ const el = $('#dl-'+(S.sheet==='*'?'s':S.sheet)); el && inner.scrollTo({top: el.offsetTop - 64}); setTimeout(()=>el&&el.classList.remove('hl'), 1400); });
  } else {
    const d = DISCLOSURES[S.sheet];
    inner.innerHTML = `<div class="sheet-head" style="padding-top:8px"><div><div class="sheet-eyebrow">${fn(S.sheet,'tabindex="-1" style="pointer-events:none"')} Disclosure${S.sheet==='*'?'':' '+S.sheet}</div><h2 class="sheet-title" id="sheet-title">${d.title}</h2></div>
      <button class="close" id="sh-close" aria-label="Close">${I.xs}</button></div>
      <p class="sheet-body">${d.text}</p>
      <button class="sheet-link" id="sh-all">See all disclosures ${I.chev}</button>`;
  }
  inner.scrollTop = 0;
}
function openSheet(n, view='one'){
  S.sheet = n; S.sheetView = view; renderSheet();
  sheet.classList.add('on'); scrim.classList.add('on');
  $$('.fn.lit').forEach(x=>x.classList.remove('lit'));
  if (lastMarker) lastMarker.classList.add('lit');
  if (kbOpen) setTimeout(()=>$('#sh-close')?.focus({preventScroll:true}), 350);
  if (S.step!==6 && S.screen==='advice') { S.step = 5; renderNote(); }
}
function closeSheet(){
  sheet.classList.remove('on'); scrim.classList.remove('on'); sheet.style.transform='';
  S.sheet = null;
  if (lastMarker) { const m = lastMarker; setTimeout(()=>m.classList.remove('lit'), 500); if (kbOpen) m.focus({preventScroll:true}); lastMarker = null; }
  if (S.step===5) syncStepFromState();
}
scrim.addEventListener('click', closeSheet);
inner.addEventListener('click', e => {
  if (e.target.closest('#sh-close')) closeSheet();
  else if (e.target.closest('#sh-all')) { S.sheetView='all'; renderSheet(); }
  else if (e.target.closest('#sh-back')) { S.sheetView='one'; renderSheet(); }
});
// drag down to dismiss
let sd = null;
$('#grab').addEventListener('pointerdown', e => { sd = {y:e.clientY, t:performance.now()}; sheet.classList.add('dragging'); $('#grab').setPointerCapture(e.pointerId); });
$('#grab').addEventListener('pointermove', e => { if (!sd) return; const dy = Math.max(0, (e.clientY - sd.y)/scale); sheet.style.transform = `translateY(${dy}px)`; scrim.style.opacity = String(Math.max(0, 1 - dy/400)); });
$('#grab').addEventListener('pointerup', e => {
  if (!sd) return; const dy = (e.clientY - sd.y)/scale, v = dy/Math.max(1, performance.now()-sd.t); sd = null;
  sheet.classList.remove('dragging'); scrim.style.opacity='';
  if (dy > 110 || v > .6) closeSheet(); else sheet.style.transform = '';
});

/* ---------- toast ---------- */
const TOASTS = {tab:'This prototype covers Explore → Compare advice.', search:'Search isn’t part of this prototype.', cta:'Tier detail pages aren’t part of this prototype.', chip:'This prototype covers the Overview tab.', card:'Try “Advice that’s right for you”.', logo:'This prototype covers Explore → Compare advice.'};
let tt; function toast(k){ const t = $('#toast'); t.textContent = TOASTS[k]||k; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove('on'), 2200); }

/* ---------- before web view: far-away footnotes ---------- */
$('#wv-compare').addEventListener('click', () => { const s = $('#wv-scroll'); s.scrollTo({top: $('#wv-acc').offsetTop - 8}); });
$$('#wv-acc .ai > button').forEach(b => b.addEventListener('click', () => b.parentElement.classList.toggle('open')));
vBe.addEventListener('click', e => {
  const s = e.target.closest('[data-wvfn]'); if (!s) return;
  const el = $('#wvfn-'+s.dataset.wvfn); $('#wv-scroll').scrollTo({top: el.offsetTop - 120});
  el.classList.add('hl'); setTimeout(()=>el.classList.remove('hl'), 1600);
});

/* ---------- global clicks ---------- */
document.addEventListener('click', e => {
  const t = e.target;
  const f = t.closest('.fn[data-fn]'); if (f && !f.closest('#sheet')) { lastMarker = f; openSheet(f.dataset.fn==='*'?'*':+f.dataset.fn); return; }
  const m = t.closest('[data-mode]'); if (m) { setMode(m.dataset.mode); if (S.step!==6) syncStepFromState(); return; }
  const g = t.closest('[data-go]'); if (g) { if (g.dataset.go==='explore' && S.screen==='explore') return; closeSheet(); setScreen('explore'); syncStepFromState(); return; }
  const o = t.closest('[data-open]'); if (o) { setScreen(S.variant==='before' ? 'before' : 'advice'); syncStepFromState(); return; }
  const a = t.closest('[data-all]'); if (a) { lastMarker = null; openSheet('all','all'); return; }
  const k = t.closest('[data-toast]'); if (k) toast(k.dataset.toast);
});

/* ---------- presenter panel ---------- */
const STEPS = [
  {t:'Where it starts', s:'Native Explore tab', eyebrow:'Context',
   h:'The entry point was native. What it opened wasn’t.',
   b:['Investors pick between <b>four advice tiers</b>, Digital Advisor to Wealth Management, minimums from $100 to $5M+.',
      'Each tier has its own minimum, fee and features, plus a lot of required disclosure.',
      'Tap <b>Advice that’s right for you</b> to open the comparison.']},
  {t:'Before: the web view', s:'A web page inside the app', eyebrow:'The problem',
   h:'It was called “compare,” but it didn’t let anyone compare.',
   b:['<b>No real comparison.</b> Each tier is a long stacked card. Comparing fees means scroll, remember, scroll again.',
      '<b>Felt like a web page.</b> Type and spacing don’t match the app, and the back/forward arrows look disabled.',
      '<b>Key numbers buried.</b> The accordion lists tier names only, no minimum or fee.',
      '<b>Footnotes and dashes.</b> Tap a superscript: it jumps to the bottom of the page. Dashes make you read what you don’t get.']},
  {t:'After: tier cards', s:'Swipe, same rows, same order', eyebrow:'Decision',
   h:'Fixed row order, basics first.',
   b:['Native, <b>one design for iOS and Android</b>.',
      'Every card has the <b>same 12 rows in the same order</b>, minimum and fee first, so a swipe compares like for like.',
      '<b>“Included” / “Not included”</b> replace the dashes.',
      'The hero stays on top, as in the real design. The fix is a comparison that actually compares once you reach it.']},
  {t:'After: table', s:'Same rows, scan them all', eyebrow:'Decision',
   h:'People compare differently, so they choose how.',
   b:['A <b>Cards / Table toggle</b>: swipe one tier at a time, or scan all four at once.',
      'Both views use the <b>same rows in the same order</b>, so switching never re-teaches the layout.',
      'Row labels stay pinned while the tiers scroll sideways.']},
  {t:'Disclosures', s:'One tap from the number', eyebrow:'Constraint',
   h:'Disclosures can’t be cut. They can move.',
   b:['The legal text stays <b>complete</b>. It moves into a <b>bottom sheet</b>, one tap from the number it explains.',
      'Same sheet from Cards and Table. “See all disclosures” keeps the full list a tap away.',
      'Markers carry a 44pt hit target even though they render at 18pt.']},
  {t:'Built as a system', s:'Reusable components', eyebrow:'Systems fix',
   h:'The hidden problem was rebuilt components and retests.',
   b:['Developers kept recreating the same components; QA kept retesting them.',
      'I specified <b>one platform-agnostic spec and one set of tokens</b> for SwiftUI and Kotlin.',
      'The parts (TierCard, ComparisonRow, ComparisonTable, ViewToggle, FootnoteMarker, DisclosureSheet, PageIndicator) were <b>proposed as design system patterns, and the proposal was accepted</b>.']},
];
$('#steps').innerHTML = STEPS.map((s,i)=>`<li><button data-step="${i+1}"><span class="n">${i+1}</span><span class="t">${s.t}<small>${s.s}</small></span></button></li>`).join('');
function renderNote(){
  const s = STEPS[S.step-1];
  $$('[data-step]').forEach(b => b.setAttribute('aria-current', +b.dataset.step===S.step ? 'step' : 'false'));
  $('#note').innerHTML = `<div class="eyebrow-r">${s.eyebrow}</div><h2>${s.h}</h2><ul>${s.b.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $('#note').style.animation='none'; void $('#note').offsetWidth; $('#note').style.animation='';
}
function setVariant(v){
  S.variant = v;
  $$('[data-ba]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ba===v));
  const on = $(`[data-ba="${v}"]`), th = $('#ba .thumb'); th.style.left = on.offsetLeft+'px'; th.style.width = on.offsetWidth+'px';
}
function setInspect(on){ document.body.classList.toggle('inspect', on); $('#inspect').checked = on; }
function goStep(n, instant=false){
  n = Math.max(1, Math.min(STEPS.length, n));
  if (S.sheet) closeSheet();
  S.step = n;
  setInspect(n===6);
  if (n===1){ setScreen('explore', instant); $('#advice-card').classList.remove('focus-pulse'); void $('#advice-card').offsetWidth; $('#advice-card').classList.add('focus-pulse'); }
  if (n===2){ setVariant('before'); $('#wv-scroll').scrollTo({top:0, behavior:'instant'}); setScreen('before', instant); }
  if (n>=3){ setVariant('after'); setScreen('advice', instant); setMode(n===4?'table':'cards');
    const sc = $('#advice-scroll');
    const target = n===2||n===1 ? 0 : $('#compare').offsetTop - 4;
    if (n===3 || n===4 || n===6) sc.scrollTo({top: target, behavior: instant?'instant':'smooth'});
    if (n===4) tw.scrollTo({left:0});
    if (n===3 || n===6) goCard(0, !instant);
    if (n===5){ sc.scrollTo({top: target, behavior: instant?'instant':'smooth'}); setMode('cards'); goCard(0,false);
      setTimeout(()=>{ lastMarker = $('#carousel .card .fn[data-fn="2"]'); openSheet(2); }, instant?0:450); }
  }
  if (n===1) setVariant(S.variant);
  renderNote();
  history.replaceState(null,'','#step-'+n);
}
function syncStepFromState(){
  S.step = S.screen==='explore' ? 1 : S.screen==='before' ? 2 : (S.mode==='table' ? 4 : 3); renderNote();
}
$('#steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) goStep(+b.dataset.step); });
$('#ba').addEventListener('click', e => { const b = e.target.closest('[data-ba]'); if (!b) return; setVariant(b.dataset.ba); if (S.screen!=='explore') goStep(b.dataset.ba==='before'?2:3); });
$('#inspect').addEventListener('change', e => setInspect(e.target.checked));
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (k==='arrowright') goStep(S.step+1);
  else if (k==='arrowleft') goStep(S.step-1);
  else if (/^[1-6]$/.test(k)) goStep(+k);
  else if (k==='n') document.body.classList.toggle('notes-off');
  else if (k==='i') setInspect(!document.body.classList.contains('inspect'));
  else if (k==='b') { const v = S.variant==='before'?'after':'before'; setVariant(v); goStep(v==='before'?2:3); }
  else if (k==='escape') { if (S.sheet) closeSheet(); else if (S.screen!=='explore') { setScreen('explore'); syncStepFromState(); } }
  else return;
  e.preventDefault();
});

/* ---------- fit phone to window ---------- */
let scale = 1;
function fit(){
  const sc=$('#scaler');
  if (innerWidth <= 560) { scale = 1; sc.style.zoom=''; sc.style.transform=''; return; }
  const c = $('#canvas'); scale = Math.round(Math.min(1.15, (c.clientHeight-48)/898, (c.clientWidth-48)/426)*100)/100;
  sc.style.zoom=''; sc.style.transform='scale('+scale+')'; sc.style.transformOrigin='center center'; sc.style.flex='0 0 auto';
}
addEventListener('resize', fit); new ResizeObserver(fit).observe($('#canvas'));

/* ---------- init ---------- */
const params = new URLSearchParams(location.search);
if (params.get('notes')==='off') document.body.classList.add('notes-off');
document.fonts.ready.then(()=>{ setVariant('after'); fit(); const m = location.hash.match(/step-(\d)/); goStep(m?+m[1]:1, true); });
window.__proto = {goStep, setMode, goCard, openSheet, closeSheet, S, STEPS};
})();
