(() => {
const D = window.DA, G = D.goal, O = D.options;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const sw = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
const svg = (inner, s=20, vb=24) => `<svg width="${s}" height="${s}" viewBox="0 0 ${vb} ${vb}" aria-hidden="true">${inner}</svg>`;
/* UI icons */
const U = {
  home: svg(`<path d="M3.5 10.5 12 4l8.5 6.5V20h-5.5v-5.5h-6V20H3.5Z" ${sw}/>`),
  homeF: svg(`<path d="M3.5 10.5 12 4l8.5 6.5V20h-5.5v-5.5h-6V20H3.5Z" fill="currentColor"/>`),
  search: svg(`<circle cx="10.5" cy="10.5" r="6" ${sw}/><path d="m15 15 5 5" ${sw}/>`),
  saved: svg(`<path d="M6.5 3.5h11v17l-5.5-4-5.5 4Z" ${sw}/>`),
  savedF: svg(`<path d="M6.5 3.5h11v17l-5.5-4-5.5 4Z" fill="currentColor" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>`),
  journey: svg(`<circle cx="5.5" cy="18" r="2" ${sw}/><circle cx="18.5" cy="6" r="2" ${sw}/><path d="M7.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7.5" ${sw}/>`),
  share: svg(`<path d="M12 3.5v11M8 7.5l4-4 4 4M5.5 12v7.5h13V12" ${sw}/>`, 18),
  exp: svg(`<path d="M12 14.5v-11M8 10.5l4 4 4-4M5.5 17v3h13v-3" ${sw}/>`, 18),
  back: svg(`<path d="M15 5 8 12l7 7" ${sw} stroke-width="2"/>`, 22),
  chev: svg(`<path d="m9 6 6 6-6 6" ${sw}/>`, 16),
  down: svg(`<path d="m6 9 6 6 6-6" ${sw}/>`, 14),
  x: svg(`<path d="M6 6l12 12M18 6 6 18" ${sw}/>`, 16),
  check: svg(`<path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`, 14),
  help: svg(`<circle cx="12" cy="12" r="9" ${sw}/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6M12 16.8v.2" ${sw}/>`, 16),
  clock: svg(`<circle cx="12" cy="12" r="8.5" ${sw}/><path d="M12 7.5V12l3 2" ${sw}/>`, 16),
  pin: svg(`<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" ${sw}/><circle cx="12" cy="10" r="2.2" ${sw}/>`, 16),
  doc: svg(`<path d="M6.5 3.5h7l4 4v13h-11Z M13.5 3.5v4h4" ${sw}/>`, 18),
  spark: svg(`<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" ${sw}/>`, 16),
  ext: svg(`<path d="M14 4h6v6M20 4l-8 8M18 14v6H4V6h6" ${sw}/>`, 13),
  flame: svg(`<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.6 3.9-8.8.9 2 2.2 2.9 3.3 3.4.3-2.3 1.3-4.2 2.9-5.9.6 3.3 2.9 5.4 2.9 9.4 0 4.3-2.7 8.1-6.5 8.1Z" ${sw}/>`, 16),
  layers: svg(`<path d="m12 4 8.5 4.5L12 13 3.5 8.5Z M3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5" ${sw}/>`, 18),
};
/* DA option icons: line style in the purple of the system board (system.png) */
const OI = {
  flow: `<rect x="3" y="4" width="8" height="6" rx="1"/><rect x="13" y="4" width="8" height="6" rx="1"/><rect x="8" y="14" width="8" height="6" rx="1"/><path d="M7 10v2h10v-2M12 12v2"/>`,
  persona: `<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19.5c.6-3.4 2.8-5.3 5.5-5.3s4.9 1.9 5.5 5.3"/><path d="M16 6h5M16 10h5M17.5 14H21"/>`,
  backlog: `<rect x="4" y="3.5" width="16" height="4" rx="1"/><rect x="4" y="10" width="16" height="4" rx="1"/><rect x="4" y="16.5" width="11" height="4" rx="1"/>`,
  storymap: `<rect x="3" y="3.5" width="5" height="4" rx=".8"/><rect x="9.5" y="3.5" width="5" height="4" rx=".8"/><rect x="16" y="3.5" width="5" height="4" rx=".8"/><rect x="3" y="10" width="5" height="3.5" rx=".8"/><rect x="9.5" y="10" width="5" height="3.5" rx=".8"/><rect x="9.5" y="16" width="5" height="3.5" rx=".8"/><rect x="16" y="10" width="5" height="3.5" rx=".8"/>`,
  sprint: `<circle cx="12" cy="12" r="8"/><path d="M12 4v3M12 17v3M4 12h3M17 12h3"/><circle cx="12" cy="12" r="2.4"/>`,
  mindmap: `<circle cx="12" cy="12" r="2.8"/><circle cx="4.5" cy="6" r="1.8"/><circle cx="19.5" cy="6" r="1.8"/><circle cx="4.5" cy="18" r="1.8"/><circle cx="19.5" cy="18" r="1.8"/><path d="M6 7.2 9.8 10M18 7.2 14.2 10M6 16.8l3.8-2.8M18 16.8l-3.8-2.8"/>`,
  cycle: `<circle cx="12" cy="4.8" r="2"/><circle cx="19.2" cy="12" r="2"/><circle cx="12" cy="19.2" r="2"/><circle cx="4.8" cy="12" r="2"/><path d="M14 5.4a7.5 7.5 0 0 1 4.6 4.6M18.6 14a7.5 7.5 0 0 1-4.6 4.6M10 18.6A7.5 7.5 0 0 1 5.4 14M5.4 10A7.5 7.5 0 0 1 10 5.4"/>`,
  proto: `<rect x="6.5" y="2.5" width="11" height="19" rx="2.2"/><rect x="9" y="6" width="6" height="4.5" rx=".8"/><path d="M9 13h6M9 15.8h4"/>`,
  paper: `<path d="M4 6.5 14 4l2.2 13.5-10 2.5Z"/><path d="m16.2 6 3.8 1-2.5 12.5"/><path d="M7 10l5-1.2M7.6 13.4l5-1.2"/>`,
  spec: `<path d="M6.5 3.5h7l4 4v13h-11Z"/><path d="M13.5 3.5v4h4M9 12h6M9 15h6M9 18h3.5"/>`,
};
const oicon = (k, s=26) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${OI[k]||OI.flow}</svg>`;
const PHOTO = {uiflow:'flow', persona:'persona', backlog:'backlog', storymap:'storymap', sprint:'sprint', mindmap:'mindmap', eolt:'cycle', uihi:'proto', uilo:'paper', uispec:'spec', uxdesign:'ux'};
const photoSrc = id => `assets/photos/${PHOTO[id]||'flow'}.jpg`;
const art = id => `<img class="ophoto" src="${photoSrc(id)}" alt="">`;
const opt = id => ({id, ...O[id]});
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------- state ---------- */
const S = {step:1, view:'before', device:'mobile', userDev:'mobile', tab:'map', node:null, opt:'uiflow', from:'home',
  saved:new Set(D.journey.saved), used:new Set(['persona']), checked:new Set([0,1]), recent:[...D.recent], q:'', sheet:false};

/* ---------- views ---------- */
const topicCircle = (t, i) => `<button class="topic c-${t.c}" style="--i:${i}" data-topic="${t.id}" data-c="TopicChip"><span class="disc"><b>${t.l}</b></span><span class="tn">${t.name}</span></button>`;
const optRow = (id, extra='') => { const o = opt(id); return `<button class="orow" data-opt="${id}" data-c="OptionRow"><span class="otile c-${o.c}"><img src="${photoSrc(id)}" alt=""><span class="otile-ic c-${o.c}">${oicon(o.icon,18)}</span></span><span class="otx"><b>${o.name}</b><small>${o.sum}</small></span>${extra||`<span class="chev">${U.chev}</span>`}</button>`; };
const goalCard = (g, i) => `<button class="gcard" style="--i:${i}" ${g===G.name?'data-go="goal"':'data-toast="Explore Scope is the process goal built out in this prototype."'} data-c="GoalCard"><span class="gart c-${['violet','teal','orange','blue'][i%4]}"><i></i><i></i></span><span class="gk">Process Goal</span><b>${g}</b>${g===G.name?`<span class="gmeta">${G.nodes.length} decision points</span>`:'<span class="gmeta">&nbsp;</span>'}</button>`;

function vBefore(){
  return `<section class="view before" id="v-before" data-c="BeforeScreen"><div class="scroll">
    <div class="b-banner">${U.help} Reconstruction from the case study’s challenges, not a screenshot</div>
    <div class="b-site">
      <div class="b-nav"><span class="b-logo">Disciplined Agile</span><span>Browser</span><span>Courses</span><span>Certification</span><span>Community</span><span>Blog</span><span>Login</span></div>
      <div class="b-crumb">Home › Browser › Process Goals › Inception › Explore Scope</div>
      <h3>Explore Scope</h3>
      <p>${G.overview} ${G.reasons.map(r=>r.b).join(' ')}</p>
      <p>${G.keyPoints.join(' ')} ${G.uxText}</p>
      <div class="b-links"><a>Continue in the course portal ↗</a><a>Certification dashboard ↗ (separate sign-in)</a><a>Download PDF</a></div>
      <p class="b-dim">${G.outcomes.join(' ')}</p>
      <div class="b-pin p1"><i>1</i><span>Where do I start?</span></div>
      <div class="b-pin p2"><i>2</i><span>Learning lives in another system</span></div>
      <div class="b-pin p3"><i>3</i><span>No sense of progress</span></div>
    </div></div></section>`;
}
function vHome(){
  const o = opt(D.ootd.id);
  return `<section class="view dark" id="v-home"><div class="scroll">
    <header class="hero" data-c="ToolKitHeader"><div class="orbs"><i></i><i></i><i></i></div>
      <div class="hero-in">
        <div class="hero-brand"><img class="hero-mark" src="assets/pmi-mark.png" alt="Project Management Institute"><span class="demo-tag" title="Progress values are sample learner data. Photographs are licensed stock.">Demo data · stock photos</span></div>
        <h1 class="kit"><b>${D.brand.title}</b><span>${D.brand.sub}</span></h1>
        <button class="sfield" data-go="search" data-c="SearchField">${U.search}<span>${D.brand.search}</span></button>
        <h2 class="lbl">Browse By Topic</h2>
        <div class="topics" data-c="TopicRail">${D.topics.map(topicCircle).join('')}</div>
      </div>
    </header>
    <div class="home-grid">
      <section class="ootd" data-c="OptionOfTheDay">
        <div class="date">${D.ootd.date}</div>
        <h2 class="h2">Option of the Day</h2>
        <button class="ocard c-${o.c}" data-opt="${o.id}" data-c="OptionCard"><span class="art">${art(o.id)}<span class="abadge">${oicon(o.icon,20)}</span></span>
          <span class="obody"><b>${o.name}</b><small>${o.sum}</small><span class="ometa"><span class="pill">${o.phase}</span><span class="pill ghost">${o.goal}</span></span></span></button>
      </section>
      <section class="cont" data-c="ContinueCard">
        <button class="ccard" data-go="journey">${ring(D.journey.modules.done/D.journey.modules.total, 58, 'cring')}<span><small>Pick up where you left off</small><b>${D.journey.course.replace('PMI Basics of ','Basics of ').replace(' Online Course','')}</b><span class="cnext">Next: ${D.journey.stages[D.journey.current+1]} ${U.chev}</span></span></button>
      </section>
      <section class="pop" data-c="PopularOptions"><h2 class="h2">Popular Options</h2><div class="olist">${D.popular.map(id=>optRow(id)).join('')}</div></section>
      <section class="goals"><h2 class="h2">Popular Process Goals</h2><div class="grail">${D.popularGoals.map(goalCard).join('')}</div></section>
    </div></div></section>`;
}
function ring(p, s=64, cls='', sw2=7){
  const r = (s-sw2)/2, C = 2*Math.PI*r;
  return `<span class="ring ${cls}" style="--C:${C.toFixed(1)};--p:${p}" data-c="ProgressRing"><svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${s/2}" cy="${s/2}" r="${r}" class="trk" stroke-width="${sw2}"/><circle cx="${s/2}" cy="${s/2}" r="${r}" class="val" stroke-width="${sw2}" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-p)).toFixed(1)}"/></svg><b>${Math.round(p*100)}<i>%</i></b></span>`;
}
function vSearch(){
  return `<section class="view" id="v-search"><div class="scroll">
    <header class="shead" data-c="SearchHeader"><div class="sbox">${U.search}<input id="q" placeholder="${D.brand.search}" autocomplete="off" spellcheck="false"><button class="clr" id="qclr" aria-label="Clear">${U.x}</button></div><button class="cancel" data-back>Cancel</button></header>
    <div id="s-empty">
      <h3 class="h3">Recent Searches</h3><ul class="recent" id="recent" data-c="RecentSearches"></ul>
      <h3 class="h3">Browse all phases</h3>
      <div class="phases" data-c="PhaseGrid">${D.topics.map((t,i)=>`<button class="ph c-${t.c}" style="--i:${i}" data-topic="${t.id}"><span class="phl">${t.l}</span><b>${t.name}</b></button>`).join('')}</div>
    </div>
    <div id="s-res" hidden><div class="rcount" id="rcount"></div><div class="olist" id="rlist" data-c="SearchResults"></div></div>
  </div></section>`;
}
function renderRecent(){
  $('#recent').innerHTML = S.recent.map((r,i)=>{ const o = O[r]; return `<li><button class="rq" data-rq="${o?o.name:r}">${U.clock}<span>${o?o.name:r}</span></button><button class="rx" data-rx="${i}" aria-label="Remove">${U.x}</button></li>`; }).join('') || '<li class="none">No recent searches</li>';
}
function runSearch(){
  const q = S.q.trim().toLowerCase();
  $('#s-empty').hidden = !!q; $('#s-res').hidden = !q; $('#qclr').classList.toggle('on', !!q);
  if (!q) return;
  const hits = Object.keys(O).filter(id => (O[id].name+' '+O[id].sum+' '+O[id].phase).toLowerCase().includes(q));
  const goalHit = (G.name+' '+G.nodes.map(n=>n.name).join(' ')).toLowerCase().includes(q);
  const hl = s => s.replace(new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>');
  const nn = hits.length + (goalHit?1:0); $('#rcount').textContent = `${nn} result${nn===1?'':'s'} for “${S.q.trim()}”`;
  $('#rlist').innerHTML = (goalHit?`<button class="orow goalrow" data-go="goal"><span class="otile c-violet">${U.layers}</span><span class="otx"><b>${hl(G.name)}</b><small>Process Goal · ${G.phase}</small></span><span class="chev">${U.chev}</span></button>`:'') +
    hits.map(id => { const o = opt(id); return `<button class="orow" data-opt="${id}" style="--i:0"><span class="otile c-${o.c}"><img src="${photoSrc(id)}" alt=""><span class="otile-ic c-${o.c}">${oicon(o.icon,18)}</span></span><span class="otx"><b>${hl(o.name)}</b><small>${hl(o.sum)}</small></span><span class="chev">${U.chev}</span></button>`; }).join('') ||
    `<div class="nores">No options match yet. Try “persona” or “prototype”.</div>`;
}
function vGoal(){
  return `<section class="view" id="v-goal"><div class="scroll" id="goal-scroll">
    <header class="ghead" data-c="GoalHeader">
      <div class="gtop"><button class="ib" data-back aria-label="Back">${U.back}</button>
        <div class="gsearch">${U.search}<span>${G.name}</span></div>
        <button class="ib" data-toast="Share link copied" aria-label="Share" data-c="ShareButton">${U.share}</button></div>
      <div class="gtitle"><div><span class="kick">${G.kind}</span><h1>${G.name}</h1>
        <div class="gchips"><button class="chip" data-toast="Phase filter: Inception (sample shows one phase)" data-c="PhaseFilter">${G.phase} ${U.down}</button><button class="chip ghost dsk" data-toast="Share link copied">${U.share} Share</button></div></div>
        <div class="gring" id="gring" data-c="GoalProgress"></div></div>
      <div class="tabs" id="gtabs" role="tablist" data-c="SegmentedTabs"><span class="thumb"></span><button data-tab="map" role="tab">Map</button><button data-tab="steps" role="tab">Steps</button><button data-tab="check" role="tab">Checklist</button></div>
    </header>
    <div class="tabp on" id="t-map">
      <div class="tree" id="tree" data-c="ExploreMap"><div class="tree-in" id="tree-in"><svg class="links" id="links"></svg></div>
        <div class="thint" id="thint">${U.spark} Tap to explore</div></div>
      <div class="crumbs" id="crumbs" data-c="MapBreadcrumb"></div>
      <div class="dpanel" id="dpanel" data-c="DecisionPanel"></div>
    </div>
    <div class="tabp" id="t-steps">
      <h3 class="h3">Do this first</h3><div id="first"></div>
      <h3 class="h3">Then do these</h3><div class="then" id="then"></div>
      <h3 class="h3">Overview</h3><p class="prose clamp" id="ov">${G.overview}</p><button class="more" data-more>Read more</button>
      <h3 class="h3">Why it matters</h3><div class="acc" data-c="Accordion">${G.reasons.map((r,i)=>`<details ${i===0?'open':''}><summary>${r.t}${U.down}</summary><p>${r.b}</p></details>`).join('')}</div>
    </div>
    <div class="tabp" id="t-check">
      <div class="ckhead"><h3 class="h3">Process outcomes to consider</h3><span class="ckcount" id="ckcount"></span></div>
      <ul class="checks" id="checks" data-c="OutcomeChecklist"></ul>
      <h3 class="h3">Key Points</h3><ul class="keypts">${G.keyPoints.map(k=>`<li>${U.pin}<span>${k}</span></li>`).join('')}</ul>
      <h3 class="h3">Additional Resources</h3><button class="res" data-toast="Opens the article in the Tool Kit reader">${U.doc}<span><b>${G.resource}</b><small>From the Disciplined Agile blog</small></span>${U.ext}</button>
    </div>
  </div></section>`;
}
function vOption(){ return `<section class="view dark" id="v-option"><div class="scroll" id="opt-scroll"></div></section>`; }
function renderOption(){
  const o = opt(S.opt), node = G.nodes.find(n=>n.opts.includes(o.id) && (S.node? n.id===S.node : true)) || G.nodes.find(n=>n.opts.includes(o.id));
  const steps = D.howto[o.id] || D.howto._default, saved = S.saved.has(o.id), used = S.used.has(o.id);
  const related = Object.keys(O).filter(k=>k!==o.id && (node?.opts.includes(k) || O[k].phase===o.phase)).slice(0,5);
  $('#opt-scroll').innerHTML = `
    <header class="ohero c-${o.c}" data-c="OptionHero">${art(o.id)}<div class="otop"><button class="ib glass" data-back aria-label="Back">${U.back}</button><button class="ib glass" data-toast="Share link copied" aria-label="Share">${U.share}</button></div>
      <span class="ohicon c-${o.c}">${oicon(o.icon,22)}</span></header>
    <div class="obody2">
      <span class="kick">Option${node?` · ${node.short||node.name}`:''}</span><h1>${o.name}</h1><p class="lead">${o.sum}</p>
      <div class="ometa"><span class="pill">${o.phase}</span><span class="pill ghost">${o.goal}</span></div>
      <div class="oacts" data-c="OptionActions"><button class="btn ${saved?'on':''}" id="savebtn" data-save="${o.id}">${saved?U.savedF:U.saved}<span>${saved?'Saved':'Save'}</span></button>
        <button class="btn primary ${used?'on':''}" id="usebtn" data-use="${o.id}">${used?U.check:U.spark}<span>${used?'Marked as used':'Mark as used'}</span></button></div>
      <h3 class="h3">How to</h3><ol class="howto" data-c="HowToSteps">${steps.map((s,i)=>`<li style="--i:${i}"><i>${i+1}</i><span>${s}</span></li>`).join('')}</ol>
      <h3 class="h3">Where it fits</h3><div class="fits" data-c="WhereItFits"><button class="fp" data-go="goal">${G.name}</button><span class="fl"></span><button class="fp" data-node="${node?.id||''}">${node?(node.short||node.name):'Decision point'}</button><span class="fl"></span><span class="fp on">${o.name}</span></div>
      <h3 class="h3">Related options</h3><div class="rel">${related.map(k=>{const r=opt(k);return `<button class="rcard c-${r.c}" data-opt="${k}"><span class="rart"><img src="${photoSrc(k)}" alt=""></span><b>${r.name}</b></button>`;}).join('')}</div>
    </div>`;
}
function vJourney(){ return `<section class="view" id="v-journey"><div class="scroll" id="j-scroll"></div></section>`; }
function renderJourney(){
  const J = D.journey, p = J.modules.done/J.modules.total, maxH = Math.max(...J.hours);
  const used = [...S.used].filter(k=>O[k]);
  $('#j-scroll').innerHTML = `
    <header class="jhead" data-c="JourneyHeader"><img class="jphoto" src="assets/photos/course.jpg" alt=""><div class="orbs"><i></i><i></i><i></i></div><div class="jin">
      <span class="kick lt">My journey</span><h1>${J.course}</h1>
      <div class="jsum">${ring(p, 96, 'jring', 9)}<div><b>${J.modules.done} of ${J.modules.total} modules</b><small>Sample learner progress</small><button class="btn glassb" data-go="goal">Resume: ${G.name} ${U.chev}</button></div></div></div></header>
    <section class="card" data-c="JourneyMap"><div class="ch"><h3 class="h3">Path to your credential</h3><button class="ib sm" data-tip="stages" aria-label="What is this?">${U.help}</button></div>
      <ol class="stages">${J.stages.map((s,i)=>`<li class="${i<J.current?'done':i===J.current?'now':''}" style="--i:${i}"><i>${i<J.current?U.check:i+1}</i><span>${s}</span></li>`).join('')}</ol>
      <div class="nextup"><span class="nk">Up next</span><b>${J.stages[J.current+1]}</b><span>Finish the course modules, then book your exam from here. No second system.</span></div></section>
    <div class="jgrid">
    <section class="card" data-c="PhaseCoverage"><div class="ch"><h3 class="h3">Options explored by phase</h3></div>
      <ul class="bars">${J.phases.map(([n,a,b],i)=>{ const extra = n==='Inception' ? used.filter(k=>O[k].phase==='Inception').length - 1 : 0; const v=Math.min(b,a+Math.max(0,extra)); return `<li style="--i:${i}"><span class="bn">${n}</span><span class="bt"><i class="c-${['violet','teal','green','orange'][i]}" style="--w:${(v/b*100).toFixed(1)}%"></i></span><span class="bv">${v}/${b}</span></li>`; }).join('')}</ul></section>
    <section class="card" data-c="WhenYouLearn"><div class="ch"><h3 class="h3">When you learn</h3><span class="tagl">Mostly evenings, on your phone</span></div>
      <div class="hours">${J.hours.map((h,i)=>`<i class="${h===maxH?'pk':''} ${i>=17?'eve':''}" style="--h:${Math.max(4,h/maxH*100)}%;--i:${i}" title="${i}:00"></i>`).join('')}</div>
      <div class="hx"><span>6a</span><span>12p</span><span>6p</span><span>12a</span></div></section>
    <section class="card" data-c="OotdStreak"><div class="ch"><h3 class="h3">Option of the Day</h3><span class="tagl">${U.flame} ${J.streak.slice().reverse().findIndex(x=>!x)} day streak</span></div>
      <div class="streak">${J.streak.map((s,i)=>`<i class="${s?'on':''}" style="--i:${i}"></i>`).join('')}</div></section>
    <section class="card" data-c="UsedOptions"><div class="ch"><h3 class="h3">Options you’ve used</h3><span class="tagl">${used.length}</span></div>
      <div class="olist">${used.map(k=>optRow(k)).join('') || '<p class="nores">Mark an option as used and it shows up here.</p>'}</div></section>
    </div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>$('#v-journey').classList.add('drawn')));
}
function vSaved(){ return `<section class="view" id="v-saved"><div class="scroll"><header class="plain"><h1>Saved</h1><p>Options you bookmarked, on any device.</p></header><div class="olist" id="savedlist" data-c="SavedList"></div></div></section>`; }
function renderSaved(){ $('#savedlist').innerHTML = [...S.saved].map(k=>optRow(k)).join('') || '<p class="nores">Nothing saved yet.</p>'; }
function vSystem(){
  const ramps = ['violet','blue','aqua','teal','green','yellow','orange','red'];
  return `<section class="view" id="v-system"><div class="scroll sys">
    <header class="plain"><span class="kick">System</span><h1>The system under the screens</h1><p>Color ramps, line icons, the tree pill and progress parts. One set for phone and web.</p></header>
    <h3 class="h3">Color ramps</h3><div class="ramps" data-c="ColorRamps">${ramps.map(c=>`<div class="ramp c-${c}"><i></i><span>${c}</span></div>`).join('')}</div>
    <h3 class="h3">Option icons</h3><div class="icons" data-c="IconSet">${Object.keys(OI).map(k=>`<span>${oicon(k,30)}<small>${k}</small></span>`).join('')}</div>
    <h3 class="h3">Tree pill</h3><div class="pills" data-c="TreePill"><span class="tp">Explore Purpose</span><span class="tp visited">Explore Usage</span><span class="tp sel">Explore (UX)</span><span class="tp root">Explore Scope</span></div>
    <h3 class="h3">Option cards</h3><div class="fan" data-c="OptionCard">${['persona','uiflow','storymap','backlog'].map((k,i)=>{const o=opt(k);return `<button class="fcard c-${o.c}" style="--i:${i}" data-opt="${k}"><span class="fart">${art()}${oicon(o.icon,34)}</span><b>${o.name}</b><small>${o.sum}</small></button>`;}).join('')}</div>
    <h3 class="h3">Progress</h3><div class="prog" data-c="ProgressParts">${ring(.57,64,'',7)}<ol class="stages mini">${D.journey.stages.slice(0,3).map((s,i)=>`<li class="${i<1?'done':i===1?'now':''}"><i>${i<1?U.check:i+1}</i><span>${s}</span></li>`).join('')}</ol></div>
    <h3 class="h3">Type</h3><div class="type" data-c="TypeScale"><div class="t1">Tool Kit</div><div class="t2">Disciplined Agile</div><div class="t3">Option of the Day</div><div class="t4">JUL 22, 2022</div></div>
  </div></section>`;
}
const tabbar = () => `<nav class="tabbar" id="tabbar" data-c="TabBar"><span class="tind" id="tind"></span>${[['home','Home','home'],['search','Search','search'],['saved','Saved','saved'],['journey','Journey','journey']].map(([v,l,ic])=>`<button data-tabv="${v}">${U[ic]}<span>${l}</span></button>`).join('')}</nav>`;
const rail = () => `<nav class="rail" data-c="NavRail"><img src="assets/pmi-mark.png" alt="PMI">${[['home','Home','home'],['search','Search','search'],['saved','Saved','saved'],['journey','Journey','journey']].map(([v,l,ic])=>`<button data-tabv="${v}">${U[ic]}<span>${l}</span></button>`).join('')}</nav>`;

const app = document.createElement('div'); app.className = 'app'; app.id = 'app';
app.innerHTML = rail() + `<div class="views" id="views">${vBefore()+vHome()+vSearch()+vGoal()+vOption()+vJourney()+vSaved()+vSystem()}</div>` + tabbar() +
  `<div class="tip" id="tip" role="tooltip" data-c="ContextTip"></div><div class="toast" id="toast" role="status" data-c="Toast"></div>`;
$('#vp-mobile').appendChild(app);

/* ---------- explore map (tree) ---------- */
function layout(){
  const tree = $('#tree'), W = tree.clientWidth, wide = W > 700;
  const L = wide ? {rx:28, rw:150, x1:Math.round(W*.28), w1:220, x2:Math.round(W*.64), w2:250, h:34, gap:12, top:24}
                 : {rx:14, rw:112, x1:146, w1:182, x2:368, w2:150, h:32, gap:9, top:18};
  L.wide = wide; return L;
}
function drawTree(animate=true){
  const L = layout(), inn = $('#tree-in'), N = G.nodes, sel = S.node && N.find(n=>n.id===S.node);
  const H1 = N.length*L.h + (N.length-1)*L.gap, TH = H1 + L.top*2; $('#tree').style.height = TH+'px';
  const y1 = i => L.top + i*(L.h+L.gap) + L.h/2, cy = L.top + H1/2;
  let html = `<button class="tp root" style="left:${L.rx}px;top:${cy-L.h/2}px;width:${L.rw}px;height:${L.h}px" data-node="">${G.name}</button>`;
  let paths = N.map((n,i)=>`<path pathLength="1" class="${sel&&sel.id===n.id?'hot':''}" d="M${L.rx+L.rw} ${cy} C${(L.rx+L.rw+L.x1)/2} ${cy}, ${(L.rx+L.rw+L.x1)/2} ${y1(i)}, ${L.x1} ${y1(i)}" style="--d:${i*40}ms"/>`).join('');
  html += N.map((n,i)=>`<button class="tp ${sel&&sel.id===n.id?'sel':''} ${S.visited?.has(n.id)&&!(sel&&sel.id===n.id)?'visited':''}" style="left:${L.x1}px;top:${y1(i)-L.h/2}px;width:${L.w1}px;height:${L.h}px;--d:${i*40}ms" data-node="${n.id}" data-c="${i===0?'TreePill':''}">${L.wide?n.name:(n.short||n.name)}</button>`).join('');
  if (sel){
    const si = N.indexOf(sel), k = sel.opts.length, H2 = k*L.h + (k-1)*L.gap;
    let t2 = Math.max(L.top, Math.min(TH-L.top-H2, y1(si) - H2/2));
    sel.opts.forEach((id,j)=>{ const y = t2 + j*(L.h+L.gap) + L.h/2, o = O[id];
      paths += `<path pathLength="1" class="l2 c-${o.c}" d="M${L.x1+L.w1} ${y1(si)} C${(L.x1+L.w1+L.x2)/2} ${y1(si)}, ${(L.x1+L.w1+L.x2)/2} ${y}, ${L.x2} ${y}" style="--d:${120+j*60}ms"/>`;
      html += `<button class="tp opt c-${o.c}" style="left:${L.x2}px;top:${y-L.h/2}px;width:${L.w2}px;height:${L.h}px;--d:${180+j*60}ms" data-opt="${id}" data-c="${j===0?'OptionPill':''}"><i></i>${o.name}</button>`; });
  }
  inn.innerHTML = `<svg class="links ${animate?'anim':''}" width="100%" height="${TH}">${paths}</svg>` + html;
  inn.style.transform = (!L.wide && sel) ? `translateX(${-(L.x1-L.rx)}px)` : 'none';
  $('#thint').classList.toggle('on', !sel);
  if (animate) requestAnimationFrame(()=>requestAnimationFrame(()=>inn.querySelector('svg').classList.add('in')));
  else inn.querySelector('svg').classList.add('in','now');
  // breadcrumb + decision panel
  $('#crumbs').innerHTML = `<span ${sel?'role="button" tabindex="0" class="cb" data-node=""':''}><b>${sel&&!L.wide?'‹ ':''}${G.name}</b><small>${G.kind}</small></span>${sel?`<em>»</em><span class="on"><b>${sel.name}</b><small>Decision Point <button class="qm" data-tip="dp" aria-label="What is a decision point?">${U.help}</button></small></span>`:''}`;
  $('#dpanel').innerHTML = sel ? `<p class="prose">${sel.id==='ux'&&L.wide?G.uxText:sel.sum}</p><h3 class="h3">${sel.opts.length} options for this decision</h3><div class="olist">${sel.opts.map(optRow).join('')}</div>`
    : `<h3 class="h3">Decision points</h3><p class="prose muted">${G.nodes.length} decisions shape how your team explores scope. Pick one on the map to see its options.</p>`;
}
S.visited = new Set();
function selectNode(id){ if (S.node) S.visited.add(S.node); S.node = id || null; drawTree(); }

/* ---------- goal tabs + checklist ---------- */
function setTab(t){
  S.tab = t; $$('#gtabs [data-tab]').forEach(b=>b.setAttribute('aria-selected', b.dataset.tab===t));
  const on = $(`#gtabs [data-tab="${t}"]`), th = $('#gtabs .thumb'); th.style.left = on.offsetLeft+'px'; th.style.width = on.offsetWidth+'px';
  $$('#v-goal .tabp').forEach(p=>p.classList.toggle('on', p.id==='t-'+t));
  if (t==='map') drawTree();
}
function renderSteps(){
  const N = G.nodes, first = N[0], rest = N.slice(1);
  const st = n => S.visited.has(n.id) || S.node===n.id;
  $('#first').innerHTML = `<button class="step1" data-node="${first.id}" data-c="DoThisFirst"><span class="sn">1</span><span><b>${first.name}</b><small>${first.sum}</small></span>${U.chev}</button>`;
  $('#then').innerHTML = rest.map((n,i)=>`<button class="stepn ${st(n)?'done':''}" data-node="${n.id}" style="--i:${i}"><span class="sn">${st(n)?U.check:i+2}</span><span>${n.name}</span>${U.chev}</button>`).join('');
}
function renderChecks(){
  const n = G.outcomes.length, k = S.checked.size;
  $('#checks').innerHTML = G.outcomes.map((o,i)=>`<li><button class="ck ${S.checked.has(i)?'on':''}" data-ck="${i}" role="checkbox" aria-checked="${S.checked.has(i)}"><span class="box">${U.check}</span><span>${o}</span></button></li>`).join('');
  $('#ckcount').textContent = `${k} of ${n}`;
  $('#gring').innerHTML = ring(k/n, 54, 'gr', 6) + `<small>outcomes<br>covered</small>`;
}

/* ---------- navigation ---------- */
const TABV = {home:'home', search:'search', saved:'saved', journey:'journey', goal:'home', option:'home'};
const URLS = {before:'disciplinedagile.com/browser › reconstructed', home:'pmi.org/disciplined-agile/toolkit', search:'pmi.org/disciplined-agile/toolkit/search',
  goal:'pmi.org/disciplined-agile/toolkit/explore-scope', option:'pmi.org/disciplined-agile/toolkit/options/', journey:'pmi.org/disciplined-agile/toolkit/journey',
  saved:'pmi.org/disciplined-agile/toolkit/saved', system:'Design system · Tool Kit'};
const DARK = ['home','option','journey'];
const ORDER = ['before','home','search','saved','journey','goal','option','system'];
function show(view, instant=false){
  const prev = S.view; if (prev!==view && !['option'].includes(prev)) S.from = prev;
  S.view = view; closeTip();
  const back = ORDER.indexOf(view) < ORDER.indexOf(prev) && view!=='home';
  $$('.view', app).forEach(v => { const on = v.id==='v-'+view; v.classList.toggle('instant', instant); v.classList.toggle('back', back); v.classList.toggle('on', on); v.inert = !on; if(!on) v.classList.remove('drawn'); });
  if (instant) requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.view',app).forEach(v=>v.classList.remove('instant'))));
  app.dataset.view = view; $('#sb').classList.toggle('light', DARK.includes(view) && S.device==='mobile');
  $('#url').textContent = URLS[view] + (view==='option' ? S.opt : '');
  const sc = $('#v-'+view+' .scroll'); if (sc) sc.scrollTo({top:0, behavior:'instant'});
  if (view==='option') renderOption();
  if (view==='journey') renderJourney();
  if (view==='saved') renderSaved();
  if (view==='search'){ renderRecent(); runSearch(); }
  if (view==='goal'){ renderSteps(); renderChecks(); requestAnimationFrame(()=>setTab(S.tab)); }
  const tv = TABV[view]; $$('[data-tabv]', app).forEach(b=>b.classList.toggle('on', b.dataset.tabv===tv));
  const ab = $(`#tabbar [data-tabv="${tv}"]`); if (ab){ $('#tind').style.transform = `translateX(${ab.offsetLeft}px)`; $('#tind').style.width = ab.offsetWidth+'px'; }
  app.classList.toggle('chrome-off', ['before','system'].includes(view));
}
let tt; function toast(msg){ const t = $('#toast'); t.innerHTML = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove('on'), 2200); }
const TIPS = {dp:'<b>Decision point</b> A choice your team makes on the way to this goal. Each one lists options, so you can compare them and pick what fits your context.',
  stages:'<b>Your path</b> Discovery, Sign Up, Enrollment, Exam and Credentialing in one place, so you always know what comes next.'};
function openTip(key, anchor){
  const t = $('#tip'), a = anchor.getBoundingClientRect(), r = app.getBoundingClientRect(), z = r.width / app.offsetWidth || 1;
  t.innerHTML = TIPS[key]; t.classList.add('on');
  const x = Math.min(app.offsetWidth - t.offsetWidth - 12, Math.max(12, (a.left - r.left)/z - t.offsetWidth/2 + 8));
  t.style.left = x+'px'; t.style.top = ((a.bottom - r.top)/z + 10)+'px'; t.style.setProperty('--ax', ((a.left - r.left)/z - x + 8)+'px');
}
function closeTip(){ $('#tip')?.classList.remove('on'); }

app.addEventListener('input', e => { if (e.target.id==='q'){ S.q = e.target.value; runSearch(); } });
app.addEventListener('keydown', e => { if (e.target.id==='q' && e.key==='Enter' && S.q.trim()){ S.recent = [S.q.trim(), ...S.recent.filter(r=>r!==S.q.trim())].slice(0,4); e.target.blur(); } if (e.key==='Escape') e.target.blur(); });
app.addEventListener('click', e => {
  const c = s => e.target.closest(s);
  if (!c('[data-tip]') && !c('#tip')) closeTip();
  if (c('[data-tip]')) { e.stopPropagation(); const b = c('[data-tip]'); $('#tip').classList.contains('on') ? closeTip() : openTip(b.dataset.tip, b); return; }
  if (c('[data-opt]')) { S.opt = c('[data-opt]').dataset.opt; show('option'); syncStep(); return; }
  if (c('[data-node]')) { const id = c('[data-node]').dataset.node; if (S.view!=='goal'){ S.tab='map'; S.node=id||null; show('goal'); } else { if (S.tab!=='map') setTab('map'); selectNode(id); } syncStep(); return; }
  if (c('[data-tab]')) { setTab(c('[data-tab]').dataset.tab); syncStep(); return; }
  if (c('[data-ck]')) { const i = +c('[data-ck]').dataset.ck; S.checked.has(i)?S.checked.delete(i):S.checked.add(i); renderChecks(); if (S.checked.size===G.outcomes.length) toast(`${U.check} All outcomes covered for ${G.name}`); return; }
  if (c('[data-save]')) { const id = c('[data-save]').dataset.save; S.saved.has(id)?S.saved.delete(id):S.saved.add(id); renderOption(); toast(S.saved.has(id)?'Saved. Find it under Saved on any device.':'Removed from Saved'); return; }
  if (c('[data-use]')) { const id = c('[data-use]').dataset.use; if (!S.used.has(id)){ S.used.add(id); renderOption(); toast(`${U.check} Added to your journey`); } return; }
  if (c('[data-tabv]')) { const v = c('[data-tabv]').dataset.tabv; if (v==='search') S.q=''; show(v); if (v==='search') { $('#q').value=''; runSearch(); } syncStep(); return; }
  if (c('[data-go]')) { const g = c('[data-go]').dataset.go; if (g==='goal' && S.view!=='goal'){ S.tab='map'; } if (g==='search'){ S.q=''; $('#q').value=''; } show(g); if (g==='search') setTimeout(()=>$('#q').focus({preventScroll:true}), 350); syncStep(); return; }
  if (c('[data-back]')) { const to = S.view==='option' ? (S.from==='option'?'home':S.from) : S.view==='goal' ? 'home' : 'home'; show(to==='before'?'home':to); syncStep(); return; }
  if (c('[data-rq]')) { S.q = c('[data-rq]').dataset.rq; $('#q').value = S.q; runSearch(); return; }
  if (c('[data-rx]')) { S.recent.splice(+c('[data-rx]').dataset.rx,1); renderRecent(); return; }
  if (c('#qclr')) { S.q=''; $('#q').value=''; runSearch(); $('#q').focus(); return; }
  if (c('[data-topic]')) { const t = D.topics.find(x=>x.id===c('[data-topic]').dataset.topic); if (t.id==='inception'){ S.tab='map'; S.node=null; show('goal'); syncStep(); } else toast(`${t.name}: the sample builds out Inception › Explore Scope`); return; }
  if (c('[data-more]')) { $('#ov').classList.toggle('clamp'); c('[data-more]').textContent = $('#ov').classList.contains('clamp')?'Read more':'Show less'; return; }
  if (c('[data-toast]')) { toast(c('[data-toast]').dataset.toast); return; }
});

/* ---------- presenter ---------- */
const STEPS = [
  {g:'Problem', t:'Before', s:'fragmented', view:'before', src:'miro', eyebrow:'The problem',
   h:'Learners didn’t know where to start.',
   b:['A reconstruction, not a screenshot. It stands for the four challenges in the case study: <b>no clear guidance, high drop-offs, disconnected systems, low trust</b> from international learners.',
      'Research: interviews and usability tests, session analytics with heatmaps, a learner survey and support tickets. The pattern: <b>people learned outside work hours, on their phones</b>.',
      'So the reframe: design the phone first, and make “what do I do next?” answerable on every screen.']},
  {g:'Browse', t:'Tool Kit home', s:'Option of the Day', view:'home', src:'wireframes', eyebrow:'Decision',
   h:'One door in: search, topics, and one idea a day.',
   b:['Structure is straight from my grayscale wireframes: <b>search, Browse By Topic, Option of the Day, Popular Options, Popular Process Goals</b>. Press <b>W</b> to show them.',
      '<b>Option of the Day</b> gives a reason to open the app for two minutes on a commute. Low effort, and it builds a habit.',
      'Hi-fi choices: the DA purple carries the chrome, and each option gets its own ramp from the system board, so content is colorful and the frame stays calm.']},
  {g:'Browse', t:'Search', s:'one search', view:'search', src:'sketch-search', eyebrow:'Decision',
   h:'One search, with recents and phases before you type.',
   b:['Critique sticky: <b>“Why are there two types of search functionality?”</b> So there’s one field, and it opens with <b>Recent Searches</b> and <b>Browse all phases</b>, like the notebook sketch.',
      'Type <b>story</b> or <b>prototype</b>: results match names and summaries live, and the process goal shows up too.']},
  {g:'Explore', t:'Explore map', s:'the decision tree', view:'goal', tab:'map', node:null, src:'sketch-scope', eyebrow:'Decision',
   h:'Keep the decision tree on mobile instead of hiding it.',
   b:['The Explore Scope map is the hardest thing to fit on a phone. In critique someone wrote <b>“I like how this super complex diagram is working in a mobile context.”</b>',
      'Another sticky: <b>“I wonder if there could be more connection between this top tree and the cards below.”</b> So the tree <b>is</b> the navigation, and the panel under it follows what you tap.',
      'The header keeps <b>Share</b> and drops Export, as the shipped screen did. Sticky: <b>“I wonder if export is relevant on mobile?”</b>']},
  {g:'Explore', t:'Decision point', s:'→ option', view:'goal', tab:'map', node:'ux', src:'critique', eyebrow:'Decision',
   h:'Pan to the decision, then show its options.',
   b:['Tap <b>Explore (UX)</b>: the map pans so the decision and its options fit the screen, and the lines draw in to show where you came from.',
      'Sticky: <b>“I wonder what decision point means.”</b> So the term has a contextual tooltip. Tap the <b>?</b> in the breadcrumb.',
      'Open an option: <b>How to</b> steps answer the sticky <b>“I wish I could access step on how to do…”</b>. Save it or mark it as used.']},
  {g:'Explore', t:'Steps & checklist', s:'progress', view:'goal', tab:'check', node:null, src:'critique', eyebrow:'Decision',
   h:'Tabs instead of one long page, and outcomes that check off.',
   b:['Sticky: <b>“I wish I didn’t have to scroll so much to get to the info.”</b> So the page splits into <b>Map, Steps, Checklist</b>.',
      'Sticky: <b>“I wonder if these mark as complete as I go through the process?”</b> They do, and the ring in the header fills.',
      'Another asked <b>“should these be bullets instead of check boxes?”</b> I kept checkboxes because they save progress. Bullets wouldn’t. Steps tab: <b>“Do this first, then do these”</b> from the sketch.']},
  {g:'Progress', t:'My journey', s:'dashboard', view:'journey', src:null, eyebrow:'Decision',
   h:'A guided dashboard: where am I, what’s next, how far I’ve come.',
   b:['From the mapped workflow: <b>Discovery → Sign Up → Enrollment → Exam → Credentialing</b> on one path, so nobody has to switch systems to find the next step.',
      'Visual progress: modules, options explored by phase, when you learn, and an Option of the Day streak. <b>All values are sample learner data.</b>',
      'This is the hi-fi version of “guided dashboards and visual progress tracking” from the case study. No sketch exists for it.']},
  {g:'Web', t:'Desktop map', s:'responsive web', view:'goal', tab:'map', node:'ux', dev:'desktop', src:'shipped', eyebrow:'Decision',
   h:'Same parts, more room: the whole map at once.',
   b:['Mirrors the shipped desktop: search bar with the goal, <b>Inception Phase</b> filter, Share, the full tree, and the breadcrumb <b>Explore Scope › Explore User Experience (UX)</b>.',
      'No pan on desktop. All three levels show, and the decision text sits under the map.',
      'Same components and tokens as the phone. Press <b>D</b> on any screen to flip.']},
  {g:'System', t:'Components', s:'inspect', view:'system', inspect:true, src:'system', eyebrow:'System',
   h:'The system under the screens.',
   b:['Color ramps, line icons, the tree pill states and the gradient option cards, rebuilt from my system board. Press <b>W</b> to compare.',
      'Pink labels name each component. Press <b>I</b> on any screen to see them.',
      'Component names are labels for this walkthrough.']},
];
const SRC = {miro:['assets/ref/miro.jpg','Discovery workshop: the empathy map, and the notes that did not fit on it.'],
  wireframes:['assets/ref/wireframes.jpg','Grayscale wireframes of Tool Kit home on laptop and phone.'],
  'sketch-search':['assets/ref/sketch-search.jpg','Notebook: Tool Kit search, recent searches, browse by phase.'],
  'sketch-scope':['assets/ref/sketch-scope.jpg','Notebook: the Explore Scope flow, Steps / Saved / Share, “Do this first”.'],
  critique:['assets/ref/critique.jpg','Critique on the wireframes. Notes sit on the screens, not in a separate deck.'],
  shipped:['assets/ref/shipped.jpg','Shipped: Explore on the monitor, Option of the Day on the phone.'],
  system:['assets/ref/system.jpg','The system board: color, icons, and the explore flow as one map.'],
  papers:['assets/ref/papers.jpg','Paper prototyping kit used during research.']};
$('#steps').innerHTML = STEPS.map((s,i)=>`${i===0||STEPS[i-1].g!==s.g?`<li class="grp">${s.g}</li>`:''}<li><button data-step="${i+1}"><span class="n">${i+1}</span><span class="t">${s.t}<small>${s.s}</small></span></button></li>`).join('');
function renderNote(){
  const s = STEPS[S.step-1];
  $$('[data-step]').forEach(b => b.setAttribute('aria-current', +b.dataset.step===S.step ? 'step' : 'false'));
  $('#note').innerHTML = `<div class="eyebrow-r">${s.eyebrow}</div><h2>${s.h}</h2><ul>${s.b.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $('#note').style.animation='none'; void $('#note').offsetWidth; $('#note').style.animation='';
  renderSrc();
}
function renderSrc(){
  const s = STEPS[S.step-1], k = s.src;
  if (k){ $('#srcimg').src = SRC[k][0]; $('#srccap').textContent = SRC[k][1]; $('#srcfig').classList.remove('empty'); }
  else { $('#srcimg').removeAttribute('src'); $('#srccap').textContent = 'No sketch for this screen. It’s built from the case study’s “guided dashboards and visual progress tracking.”'; $('#srcfig').classList.add('empty'); }
}
function seg(id, attr, val){ $$(`#${id} [${attr}]`).forEach(b=>b.setAttribute('aria-pressed', b.getAttribute(attr)===val)); const on = $(`#${id} [${attr}="${val}"]`), th = $(`#${id} .thumb`); th.style.left = on.offsetLeft+'px'; th.style.width = on.offsetWidth+'px'; }
function setVariant(v){ seg('ba','data-ba',v); }
function setInspect(on){ document.body.classList.toggle('inspect', on); $('#inspect').checked = on; }
function setSrc(on){ document.body.classList.toggle('src-on', on); $('#srcbtn').checked = on; }
function setDevice(d){
  S.device = d; document.body.classList.toggle('mobile', d==='mobile'); seg('dev','data-dev',d);
  if (innerWidth > 640) $(d==='mobile'?'#vp-mobile':'#vp-desktop').appendChild(app);
  $('#sb').classList.toggle('light', DARK.includes(S.view) && d==='mobile');
  fit(); requestAnimationFrame(()=>{ if (S.view==='goal'){ setTab(S.tab); } show(S.view, true); });
}
function goStep(n, instant=false){
  n = Math.max(1, Math.min(STEPS.length, n)); const s = STEPS[n-1]; const was = STEPS[S.step-1]; S.step = n;
  closeTip(); $('#toast')?.classList.remove('on'); setInspect(!!s.inspect); setVariant(n===1?'before':'after');
  if (s.view==='search'){ S.q=''; $('#q').value=''; }
  if (s.tab) S.tab = s.tab; if ('node' in s) { if (S.node) S.visited.add(S.node); S.node = s.node; }
  const dev = s.dev || (was && was.dev ? S.userDev : S.device);
  if (dev !== S.device) { S.view = s.view; setDevice(dev); }
  show(s.view, instant); renderNote(); history.replaceState(null,'','#step-'+n);
}
function syncStep(){
  let n = S.step;
  if (S.view==='before') n = 1; else if (S.view==='home') n = 2; else if (S.view==='search') n = 3; else if (S.view==='journey'||S.view==='saved') n = 7; else if (S.view==='system') n = 9;
  else if (S.view==='option') n = S.step===8 ? 8 : 5;
  else if (S.view==='goal') n = S.device==='desktop' && S.step===8 ? 8 : S.tab==='map' ? (S.node ? 5 : 4) : 6;
  if (n!==S.step){ S.step = n; setVariant(n===1?'before':'after'); if (n!==9) setInspect(false); renderNote(); history.replaceState(null,'','#step-'+n); }
}
$('#steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) goStep(+b.dataset.step); });
$('#ba').addEventListener('click', e => { const b = e.target.closest('[data-ba]'); if (b) goStep(b.dataset.ba==='before'?1:2); });
$('#dev').addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (b){ S.userDev = b.dataset.dev; setDevice(b.dataset.dev); } });
$('#inspect').addEventListener('change', e => setInspect(e.target.checked));
$('#srcbtn').addEventListener('change', e => setSrc(e.target.checked));
$('#srcfig').addEventListener('click', () => setSrc(false));
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.tagName==='INPUT') return;
  const k = e.key.toLowerCase();
  if (k==='arrowright') goStep(S.step+1);
  else if (k==='arrowleft') goStep(S.step-1);
  else if (/^[1-9]$/.test(k)) goStep(+k);
  else if (k==='n') { document.body.classList.toggle('notes-off'); setTimeout(fit, 380); }
  else if (k==='i') setInspect(!document.body.classList.contains('inspect'));
  else if (k==='w') setSrc(!document.body.classList.contains('src-on'));
  else if (k==='b') goStep(S.step===1?2:1);
  else if (k==='d') { S.userDev = S.device==='mobile'?'desktop':'mobile'; setDevice(S.userDev); }
  else if (k==='escape') { if (document.body.classList.contains('src-on')) setSrc(false); else closeTip(); }
  else return;
  e.preventDefault();
});

/* ---------- fit ---------- */
function fit(){
  if (innerWidth <= 640) { if (app.parentNode !== $('#vp-bare')) $('#vp-bare').appendChild(app); document.body.classList.add('bare-on'); $('#scaler').style.transform=''; return; }
  const c = $('#canvas'), w = S.device==='mobile' ? 414 : 1280, h = S.device==='mobile' ? 868 : 844;
  const z = Math.min(1, (c.clientHeight-48)/h, (c.clientWidth-48)/w);
  const sc=$('#scaler'); sc.style.zoom=''; sc.style.transform='scale('+(Math.round(z*1000)/1000)+')'; sc.style.transformOrigin='center center'; sc.style.flex='0 0 auto';
}
addEventListener('resize', () => { fit(); if (S.view==='goal' && S.tab==='map') drawTree(false); }); new ResizeObserver(fit).observe($('#canvas'));

/* focus inside the phone must never scroll the frame itself */
document.addEventListener('scroll', e => { const t = e.target; if (t.nodeType===1 && !t.closest('.scroll') && !t.closest('.panel') && !t.classList.contains('tree')) { t.scrollTop = 0; t.scrollLeft = 0; } }, true);
/* ---------- init ---------- */
if (new URLSearchParams(location.search).get('notes')==='off') document.body.classList.add('notes-off');
document.fonts.ready.then(()=>{ seg('ba','data-ba','after'); seg('dev','data-dev','mobile'); fit(); const m = location.hash.match(/step-(\d)/);
  goStep(m?+m[1]:1, true); if (new URLSearchParams(location.search).get('device')==='desktop') { S.userDev='desktop'; setDevice('desktop'); } });
window.__proto = {goStep, setDevice, S, show, STEPS};
})();
