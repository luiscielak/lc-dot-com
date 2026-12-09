(() => {
const D = window.FD;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const clone = o => JSON.parse(JSON.stringify(o));
const sw = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const I = {
  pin:`<svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 14.5s5-4.6 5-8.3A5 5 0 0 0 3 6.2c0 3.7 5 8.3 5 8.3Z" ${sw}/><circle cx="8" cy="6.3" r="1.8" ${sw}/></svg>`,
  clock:`<svg width="14" height="14" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.2" ${sw}/><path d="M8 4.8V8l2.2 1.6" ${sw}/></svg>`,
  truck:`<svg width="18" height="18" viewBox="0 0 20 20"><path d="M1.5 5h10v8h-10zM11.5 8h4l3 3v2h-7z" ${sw}/><circle cx="5" cy="14.5" r="1.8" ${sw}/><circle cx="15" cy="14.5" r="1.8" ${sw}/></svg>`,
  check:`<svg width="18" height="18" viewBox="0 0 18 18"><path d="M3.5 9.5l3.6 3.6 7.4-8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cam:`<svg width="18" height="18" viewBox="0 0 20 20"><path d="M2.5 6.5h3l1.6-2.2h5.8l1.6 2.2h3v9.5h-15z" ${sw}/><circle cx="10" cy="11" r="3.2" ${sw}/></svg>`,
  pen:`<svg width="18" height="18" viewBox="0 0 20 20"><path d="M3 17l1-4 9.5-9.5 3 3L7 16zM12 5l3 3" ${sw}/></svg>`,
  phone:`<svg width="22" height="22" viewBox="0 0 22 22"><path d="M5 2.5h3l1.5 4-2 1.3a10 10 0 0 0 6.7 6.7l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 4.5a2 2 0 0 1 2-2Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  back:`<svg width="22" height="22" viewBox="0 0 22 22"><path d="M14 4l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  nav:`<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3 11l18-8-8 18-2-8z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  search:`<svg width="14" height="14" viewBox="0 0 16 16"><circle cx="7" cy="7" r="5" ${sw}/><path d="M11 11l3.5 3.5" ${sw}/></svg>`,
  grip:`<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><circle cx="4" cy="3" r="1"/><circle cx="8" cy="3" r="1"/><circle cx="4" cy="6" r="1"/><circle cx="8" cy="6" r="1"/><circle cx="4" cy="9" r="1"/><circle cx="8" cy="9" r="1"/></svg>`,
  spark:`<svg width="13" height="13" viewBox="0 0 14 14"><path d="M7 1l1.4 4.1L12.5 7 8.4 8.4 7 12.5 5.6 8.4 1.5 7l4.1-1.9z" fill="currentColor"/></svg>`,
  plus:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 2v10M2 7h10" ${sw}/></svg>`,
  minus:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M2 7h10" ${sw}/></svg>`,
  layers:`<svg width="14" height="14" viewBox="0 0 16 16"><path d="M8 2l6 3.2-6 3.2-6-3.2zM2 8.5l6 3.2 6-3.2" ${sw}/></svg>`,
  wifiOff:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M2 7.5a12 12 0 0 1 16 0M5 10.6a7.5 7.5 0 0 1 10 0M8 13.6a3 3 0 0 1 4 0M3 3l14 14" ${sw}/></svg>`,
  sync:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M16 7a6.5 6.5 0 0 0-11.6-1.5M4 13a6.5 6.5 0 0 0 11.6 1.5M4.4 2.5v3h3M15.6 17.5v-3h-3" ${sw}/></svg>`,
  send:`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M2 8l12-6-4.5 12-2-4.5z" ${sw}/></svg>`,
  box:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M2.5 6L10 2.5 17.5 6v8L10 17.5 2.5 14zM2.5 6L10 9.5 17.5 6M10 9.5v8" ${sw}/></svg>`,
  eye:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M1.5 10S4.5 4 10 4s8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6Z" ${sw}/><circle cx="10" cy="10" r="2.5" ${sw}/></svg>`,
  route:`<svg width="20" height="20" viewBox="0 0 20 20"><circle cx="4.5" cy="15.5" r="2" ${sw}/><circle cx="15.5" cy="4.5" r="2" ${sw}/><path d="M6.5 15.5H13a3 3 0 0 0 0-6H7a3 3 0 0 1 0-6h6.5" ${sw}/></svg>`
};
const ST = {unassigned:['Unassigned','un'], assigned:['Assigned','as'], enroute:['En route','en'], onsite:['On site','on'], done:['Completed','dn'], available:['Available','av'], offline:['Offline','off']};
const COL = {un:'#B3261E', as:'#004878', en:'#0098D8', on:'#7A4E00', dn:'#2F6B3A', av:'#5C7A8A', off:'#74746E'};
const TEAM = {'Blue Team':'#004878','Red Team':'#8B2E2E','Green Team':'#1F5C45'};
const TEAM2 = {'Blue Team':'#0098D8','Red Team':'#C45A4A','Green Team':'#3D8F6C'};
const teamOf = t => TEAM[(t.team||'')] || '#004878';
const team2 = t => TEAM2[(t.team||'')] || '#0098D8';
function jobKind(j){
  const x=(j.svc||'').toLowerCase();
  if(x.includes('piano')) return 'piano';
  if(x.includes('painting')||x.includes('art')) return 'art';
  if(x.includes('peloton')||x.includes('exercise')||x.includes('fitness')) return 'peloton';
  if(x.includes('tv')||x.includes('flatscreen')||x.includes('flat screen')) return 'tv';
  if(x.includes('clock')) return 'clock';
  if(x.includes('glass')||x.includes('coffee')||x.includes('table')) return 'table';
  return 'crate';
}
const KIND_L = {piano:'Upright piano', art:'Artwork', peloton:'Peloton', tv:'Television', clock:'Clock', table:'Furniture', crate:'Crating'};
const thumbOf = j => `assets/photos/${jobKind(j)}.jpg`;
const thumbImg = (j, cls='') => `<img class="th-${jobKind(j)}${cls?' '+cls:''}" src="${thumbOf(j)}" alt="">`;
const JK = {
  piano:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="5" width="14" height="11" fill="currentColor"/><rect x="2" y="11" width="16" height="3.2" fill="#fff" stroke="currentColor" stroke-width=".8"/><rect x="5" y="11" width="1.4" height="2" fill="currentColor"/><rect x="8.2" y="11" width="1.4" height="2" fill="currentColor"/><rect x="11.4" y="11" width="1.4" height="2" fill="currentColor"/></svg>`,
  art:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.5" y="3.5" width="15" height="13" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="4.5" y="5.5" width="11" height="9" fill="currentColor" opacity=".15"/><path d="M5.5 13.5l3.5-4.5 2.5 3 1.5-2 3 3.5z" fill="currentColor"/></svg>`,
  peloton:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><circle cx="5.5" cy="14.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="14.5" cy="14.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M5.5 14.5l3.2-6.2h4.2L14.5 14.5M8.7 8.3l2.2 6.2M11.5 5.2h3.2v2.4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
  tv:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><rect x="2" y="4" width="16" height="10.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 14.5h4l1.5 2.5h-7z" fill="currentColor"/></svg>`,
  clock:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><rect x="6" y="1.5" width="8" height="17" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="10" cy="6.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M10 6.5V4.8M10 6.5h1.6" stroke="currentColor" stroke-width="1.2" fill="none"/><rect x="7.5" y="10.5" width="5" height="5" fill="currentColor" opacity=".2"/></svg>`,
  table:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 9l7-3 8 3-7 3z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M10 12v5M4.2 9.6l1.2 6.2M16.5 9.6l-1.2 6.2" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`,
  crate:`<svg class="jk-ic" viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8l7-4 7 4v7l-7 4-7-4z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 8l7 4 7-4M10 12v7" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>`
};
const kindChip = j => { const k=jobKind(j); return `<span class="jk" data-kind="${k}">${JK[k]} ${KIND_L[k]}</span>`; };
const avHTML = (t, extra='') => `<span class="av team-${(t.team||'Blue Team').split(' ')[0].toLowerCase()}" style="--team:${teamOf(t)};--team2:${team2(t)}" ${extra}>${t.init||t}</span>`;

const chip = (st, extra='', label) => `<span class="chip c-${ST[st][1]} ${extra}" data-c="StatusChip"><i></i>${label||ST[st][0]}</span>`;

/* ---------- time ---------- */
const T0 = D.clockStart[0]*3600 + D.clockStart[1]*60 + D.clockStart[2];
const W = {t:T0};
const hm = (s, sec=false) => { s=Math.floor(s); let h=Math.floor(s/3600), m=Math.floor(s%3600/60), x=s%60; const ap=h>=12?'PM':'AM'; h=h%12||12; return `${h}:${String(m).padStart(2,'0')}${sec?':'+String(x).padStart(2,'0'):''}${sec?' '+ap:''}`; };
const hrs = () => W.t/3600;

/* ---------- smooth paths ---------- */
function smooth(p){ if (p.length<3) return 'M'+p.map(q=>q.join(',')).join('L');
  let d=`M${p[0][0]},${p[0][1]}`;
  for (let i=0;i<p.length-1;i++){ const p0=p[i-1]||p[i], p1=p[i], p2=p[i+1], p3=p[i+2]||p2;
    const c1=[p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6], c2=[p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6];
    d+=`C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`; }
  return d; }
const dist = (a,b) => Math.hypot(a[0]-b[0], a[1]-b[1]);
const toRad = d => d*Math.PI/180;
function hav(a,b){
  if (!a||!b) return 0;
  const R=6371000, dLat=toRad(b[1]-a[1]), dLng=toRad(b[0]-a[0]);
  const s=Math.sin(dLat/2)**2 + Math.cos(toRad(a[1]))*Math.cos(toRad(b[1]))*Math.sin(dLng/2)**2;
  return 2*R*Math.asin(Math.min(1, Math.sqrt(s)));
}
function mercY(lat){ const l=toRad(lat); return Math.log(Math.tan(Math.PI/4 + l/2)); }
function projectMerc(ll, w, h, b){
  const x=(ll[0]-b.west)/(b.east-b.west)*w;
  const y=(mercY(b.north)-mercY(ll[1]))/(mercY(b.north)-mercY(b.south))*h;
  return [x,y];
}
function asLL(p){
  if (!p) return null;
  if (Array.isArray(p)) return p;
  if (p.ll) return p.ll;
  if ('lng' in p && 'lat' in p) return [p.lng, p.lat];
  return null;
}
let rs = 7; const rnd = () => (rs = (rs*16807) % 2147483647) / 2147483647;

/* ---------- world state ---------- */
// Background crews keep moving across step changes; only the demo job (D27062-O) and Andre are reset per step.
const BG = { techs: clone(D.techs), jobs: clone(D.jobs), feed: clone(D.feed) };
BG.techs.forEach(t => { if (t.ll) t.xy = t.ll.slice(); if (t.route) { t.p0 = .3 + rnd()*.15; t.t0 = W.t - t.p0*t.dur; t.ll = t.route[0].slice(); t.xy = t.ll.slice(); } });
const tech = id => BG.techs.find(t=>t.id===id);
const job = id => BG.jobs.find(j=>j.id===id);
const AO = tech('ao'), DJ = job('D27062-O');
const ANDRE_ROUTE = D.routes.ao.coords;
const ANDRE_ETA = Math.round(D.routes.ao.seconds/60);
const MAP_BOUNDS = D.bounds;
const MINI_BOUNDS = D.miniBounds;
const S = {step:1, mode:'console', variant:'after', stage:'start', offline:false, queue:[], sel:'D27062-O', tab:'Unassigned',
  ph:{view:'today', tab:'check', checks:[], photo:false, sig:false, p:'none'}, enroute:null};

function setStage(stage){
  // Server state for the demo job + Andre, and the phone's local copy (S.ph.p) which can run ahead while offline.
  S.stage = stage; S.queue = []; setOffline(false, true); S.syncing=false;
  BG.feed = BG.feed.filter(e => !e.demo);
  Object.assign(AO, {status:'available', ll:D.depot.ll? D.depot.ll.slice():[D.depot.lng,D.depot.lat], job:null, checks:0}); AO.xy=AO.ll.slice();
  Object.assign(DJ, {status:'unassigned', tech:null, start:null, end:null});
  S.ph = {view:'today', tab:'check', checks:[], photo:false, sig:false, p:'none'}; S.enroute = null; S.sel='D27062-O'; S.tab='Unassigned';
  const k = STAGE_RANK[stage];
  if (k>=1){ Object.assign(DJ,{status:'assigned', tech:'ao', start:9.95, end:11.2}); Object.assign(AO,{status:'assigned', job:DJ.id}); S.ph.p='assigned';
    pushFeed({at:hm(W.t-60), who:'ao', t:'<b>D27062-O</b> assigned to <b>Andre Okafor</b>', job:DJ.id, s:'assigned', demo:true}); }
  if (k>=2){ DJ.status='enroute'; AO.status='enroute'; S.ph.p='enroute'; S.enroute={t0:W.t-3, dur:16};
    pushFeed({at:hm(W.t-40), who:'ao', t:'<b>Andre Okafor</b> is on the way', job:DJ.id, s:'enroute', demo:true}); }
  if (k>=3){ DJ.status='onsite'; AO.status='onsite'; AO.ll=DJ.ll.slice(); AO.xy=AO.ll.slice(); S.ph.p='onsite'; S.enroute=null; S.ph.view='job'; S.ph.checks=[0,1]; AO.checks=2; S.arrivedAt=hm(W.t-600);
    pushFeed({at:hm(W.t-20), who:'ao', t:'<b>Andre Okafor</b> arrived', job:DJ.id, s:'onsite', demo:true}); }
  if (k>=5){ S.ph.checks=[0,1,2,4,5,6,7]; AO.checks=7; }
  if (k>=1) S.sel = DJ.id;
  refreshAll(true);
}
const STAGE_RANK = {start:0, assigned:1, enroute:2, onsite:3, working:4, proof:5};
function pushFeed(e){ BG.feed.unshift(e); }

/* ---------- console markup ---------- */
function vBefore(){
  return `<section class="view" id="v-before" data-c="BeforeReconstruction">
  <span class="bf-tag">Reconstructed from the case study · not MSS’s actual files</span>
  <div class="bf-head"><h2>100,000+ specialized moves a year, run on paper.</h2><p>Paper schedules, Excel sheets and PDF forms. Once a technician left the depot, dispatch had no live view of the job.</p></div>
  <div class="paper sched"><span class="clip"></span><h3>Tues 5/7 schedule</h3>
    <div class="ln">8–11 &nbsp;Wayne · Peloton Bike</div><div class="ln">9–12 &nbsp;Bryn Mawr · upright piano <span class="q">COD?</span></div>
    <div class="ln"><s>10–1 &nbsp;Consho · glass top</s></div><div class="ln">10–1 &nbsp;Consho → Marcus</div><div class="ln">11–2 &nbsp;Norristown · painting</div>
    <div class="ln">12–3 &nbsp;Berwyn · TV pkg <span class="q">who??</span></div><div class="ln">1–4 &nbsp;Wayne · clock</div><div class="ln">call Andre re: ETA</div></div>
  <div class="paper xl"><div class="xbar">▦ dispatch_MAY_v7_FINAL(2).xlsx</div><table>
    <tr><th></th><th>A · Job #</th><th>B · Town</th><th>C · Window</th><th>D · Tech</th><th>E · Status</th><th>F · Notes</th></tr>
    <tr><td class="rh">2</td><td>D27062-O</td><td>Wayne</td><td>8-11</td><td class="hl">?</td><td class="gr">—</td><td>LVM to confirm ETA</td></tr>
    <tr><td class="rh">3</td><td>D20142-O</td><td>Bryn Mawr</td><td>9-12</td><td></td><td class="gr">—</td><td class="red">COD!!</td></tr>
    <tr><td class="rh">4</td><td>D27034-O</td><td>Conshohocken</td><td>10-1</td><td>Marcus</td><td>sent?</td><td>called 9:20 no answer</td></tr>
    <tr><td class="rh">5</td><td>D11274-O</td><td>Norristown</td><td>11-2</td><td class="hl">?</td><td class="gr">—</td><td>crate 60x72x3</td></tr>
    <tr><td class="rh">6</td><td>D27101-O</td><td>Blue Bell</td><td>8-11</td><td>Kim</td><td>on site?</td><td>check w/ Kim</td></tr>
    <tr><td class="rh">7</td><td>D26988-O</td><td>Media</td><td>8-11</td><td>Leo</td><td class="gr">—</td><td>PDF not back yet</td></tr>
    <tr><td class="rh">8</td><td>D33914-O</td><td>Berwyn</td><td>12-3</td><td class="hl">?</td><td class="gr">—</td><td></td></tr>
    <tr><td class="rh">9</td><td>D26950-O</td><td>Wayne</td><td>7:30</td><td>Dana</td><td>done (per text)</td><td>sig on paper</td></tr>
    <tr><td class="rh">10</td><td></td><td></td><td></td><td></td><td></td><td></td></tr></table></div>
  <div class="paper pdf"><h4>SERVICE ORDER · PDF</h4>
    <div class="row">Job # <span>D27062-O</span></div><div class="row">Customer <span></span></div><div class="row">Service <span>Peloton Bike</span></div>
    <div class="cb"><i></i> Instruction manual in parts box</div><div class="cb"><i></i> Visual &amp; integrity check</div><div class="cb"><i></i> Photos / polaroids taken</div><div class="cb"><i></i> Parts labeled &amp; boxed</div>
    <div class="sig">Customer signature ______________________</div><div class="stamp">FAX TO DISPATCH</div></div>
  <div class="sticky st1">Andre ETA?? no signal in Wayne</div><div class="sticky st2">Kim done? call her</div>
  <div class="bf-cards">
    <div class="bf-card"><b>Paperwork overload</b><p>Manual job tracking increased error rates.</p></div>
    <div class="bf-card"><b>No real-time updates</b><p>Dispatchers lacked visibility into field progress.</p></div>
    <div class="bf-card"><b>Poor usability</b><p>Tools weren’t optimized for mobile use in the field.</p></div>
    <div class="bf-card q"><b>“Once they’re out, we’re basically blind.”</b><p>Dispatcher, field research</p></div>
  </div></section>`;
}
function vResearch(){
  const ins = (g, ic, h, p, to, why) => `<div class="ins" style="--g:${g}" data-c="InsightCard"><div class="ic" style="color:${g}">${ic}</div><h3>${h}</h3><p>${p}</p><div class="arrow" style="color:${g}">→ <b style="color:var(--tx)">${to}</b></div><p style="margin-top:4px;font-size:12px">${why}</p></div>`;
  return `<section class="view" id="v-research" data-c="ResearchBoard">
  <div class="rs-eyebrow">Field research · before any screens</div>
  <h1 class="rs-h">Started in the field, <em>not in a conference room.</em></h1>
  <div class="rs-methods"><span class="pill">${I.truck} Rode along with technicians</span><span class="pill">${I.eye} Shadowed dispatchers</span><span class="pill"><b>10+</b> contextual interviews</span></div>
  <div class="rs-grid">
    ${ins(COL.on, I.wifiOff, 'Spotty connectivity', 'Offline access was critical for techs out in the field.', 'Offline-first app', 'Every action saves on the phone and syncs later, with the time it really happened.')}
    ${ins(COL.en, I.box, 'Simplicity first', 'Field techs wanted less clutter and clearer visibility.', 'One job, one big action', 'Simplified daily schedule, one-tap status, large tap targets.')}
    ${ins(COL.av, I.route, 'Visibility gaps', 'Dispatchers needed real-time insight into where each crew was and what was done.', 'Live dispatch console', 'Map, statuses and a timeline that update as techs tap.')}
  </div>
  <div class="flow" data-c="MappedWorkflow"><div class="flow-top"><span class="ctrl-label">Mapped workflow</span><span class="pill" style="height:24px;font-size:11.5px">Usability tests → offline sync, larger tap targets</span></div>
    <div class="flow-steps"><span class="fl"></span>
      <div class="fs"><span class="dot" style="color:${COL.as}">${I.send}</span><b>Dispatch</b><small>Assign the job to a crew, with instructions attached</small></div>
      <div class="fs"><span class="dot" style="color:${COL.en}">${I.truck}</span><b>Technician view</b><small>The day’s list and job card on the phone</small></div>
      <div class="fs"><span class="dot" style="color:${COL.on}">${I.pin}</span><b>Progress</b><small>One-tap status: on the way, arrived, checklist</small></div>
      <div class="fs"><span class="dot" style="color:${COL.dn}">${I.sync}</span><b>Completion sync</b><small>Photos, signature and status back to dispatch</small></div>
    </div></div>
  <div class="rs-quotes"><div class="rq" data-c="ResearchQuote"><span class="qm">“</span><div><b>We lose track of where each tech is at during the day. Once they’re out, we’re basically blind.</b><small>Dispatcher</small></div></div>
    <div class="rq" data-c="ResearchQuote"><span class="qm">“</span><div><b>I don’t need a ton of features. Just my list of jobs and a quick way to mark them done.</b><small>Field technician</small></div></div></div>
  <div class="rs-foot"><span class="pill">Stakeholders: lead techs</span><span class="pill">Dispatchers</span><span class="pill">Customer / shipper</span><span class="pill">Contractor / owner</span><span class="pill">Moving company rep / driver</span></div>
  </section>`;
}
function vConsole(){
  return `<section class="view" id="v-console">
  <header class="top" data-c="TopBar"><div class="logo"><img class="wordmark" src="assets/brand/mss-wordmark-white.png" alt="MSS"><span class="prod">Dispatch</span><small>Philadelphia region</small></div>
    <span class="live"><i></i>Live</span><span class="clock"><b id="clock">9:41:00 AM</b> · ${D.day}</span>
    <span class="demo-tag" title="Customer names, photos and the board are for the prototype">Demo data · stock photos</span>
    <div class="mix" data-c="StatusMix"><div class="mix-bar" id="mixbar"></div><div class="mix-legend" id="mixleg"></div></div>
    <div class="search">${I.search} Search <kbd>/</kbd></div><span class="av disp" title="Dispatcher">PD</span></header>
  <aside class="col" data-c="JobQueue"><div class="col-h"><h3>Job queue <span class="count hot" id="qcount">4</span></h3><span class="win">${D.day}</span></div>
    <div class="tabs" role="tablist" id="qtabs"></div>
    <div class="hint-drag">${I.grip} Drag a job onto a crew, or use the suggestion</div>
    <div class="queue" id="queue"></div></aside>
  <div class="mapwrap" data-c="LiveMap" id="mapwrap">${mapFrame()}
    <div class="map-ov" id="kpis"></div>
    <div class="legend" data-c="StatusLegend">${['unassigned','assigned','enroute','onsite','done'].map(s=>`<span style="--c:${COL[ST[s][1]]}"><i></i>${ST[s][0]}</span>`).join('')}</div>
    <div class="mapctl"><button type="button" data-map="in" aria-label="Zoom in">${I.plus}</button><button type="button" data-map="out" aria-label="Zoom out">${I.minus}</button><button type="button" data-map="layers" aria-label="Toggle labels">${I.layers}</button></div>
    <button type="button" class="northm" data-map="reset" aria-label="Reset map to region">N</button>
    <div class="map-scale" id="map-scale" data-c="ScaleBar" hidden></div>
    <div class="map-attrib">© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors · <a href="https://openfreemap.org" target="_blank" rel="noopener">OpenFreeMap</a></div>
    <div class="svg-tags" id="svgtags"></div>
    <div class="toast" id="toast" role="status" data-c="Toast"></div></div>
  <section class="tl" data-c="Timeline"><div class="tl-h"><h3>Today’s timeline</h3><span class="win">7 AM – 5 PM</span></div>
    <div class="tl-body"><div class="tl-hours">${[7,8,9,10,11,12,1,2,3,4].map(h=>`<span>${h}${h>=7&&h<12?'a':'p'}</span>`).join('')}</div><div class="tl-rows" id="tlrows"></div><div class="nowline" id="nowline"></div></div></section>
  <aside class="col r" data-c="CrewPanel"><div class="col-h"><h3>Crews <span class="count" id="crewcount">6</span></h3></div>
    <div class="ring-wrap" id="ring"></div>
    <div class="roster" id="roster"></div>
    <div class="col-h feed-h" data-c="LiveFeed"><h3>Live feed</h3><span class="live" style="height:20px;font-size:10px"><i></i>REAL TIME</span></div>
    <div class="feed" id="feed"></div></aside>
  </section>`;
}

function mapFrame(){
  return `<div class="mapgl" id="mapgl" role="img" aria-label="Live map of crews and jobs in the Philadelphia western suburbs"></div>
  <img class="mapstatic" id="mapstatic" src="assets/map/basemap.jpg" alt="" draggable="false">
  <svg class="map-overlay" id="mapsvg" aria-hidden="true">
    <g id="routes"></g><g id="jobpins"></g><g id="depotg"></g>
    <g id="techpins"></g><g id="maplabels"></g>
  </svg>`;
}

/* ---------- tech app markup ---------- */
function techMarkup(){
  return `<div id="tech">
  <div class="push" id="push" data-c="PushNotification"><span class="pi"><img src="assets/brand/mss-app-icon.png" alt=""></span><div><b>New job from Dispatch</b><span id="push-t">D27062-O · Wayne · 8:00–11:00 AM</span></div><small>now</small></div>
  <section class="tv" id="t-today"></section>
  <section class="tv" id="t-job"></section>
  <section class="tv" id="t-camera">
    <div class="vf"></div><div class="vf-grid"></div><div class="flashfx" id="flashfx"></div>
    <div class="cam-top"><button class="backb" data-t="cam-back" aria-label="Back">${I.back}</button><div><b>Before disassembly</b><small>Photo for reassembly · sent to MSS</small></div></div>
    <div class="cam-guide"></div>
    <div class="cam-bot" data-c="CameraCapture"><div class="cam-thumb" id="camthumb"><img class="th-peloton" src="assets/photos/peloton.jpg" alt=""></div><button class="shutter" id="shutter" aria-label="Take photo"><i></i></button><button class="cam-use" id="camuse">Use photo</button></div>
  </section>
  <section class="tv" id="t-sign">
    <div class="j-top"><button class="backb" data-t="sign-back" aria-label="Back">${I.back}</button><div class="ttl"><b>D27062-O</b><small>Customer signature</small></div></div>
    <div class="t-scroll" style="padding-bottom:140px">
      <div class="sig-wrap" data-c="SignaturePad"><b style="font:700 20px/26px var(--display);letter-spacing:-.02em">Hale residence</b><p style="font:400 15px/21px var(--ui);color:var(--t-mut);margin-top:4px">Peloton Bike. Parts packed in a labeled Parts Box.</p>
        <div class="sig-pad" id="sigpad"><canvas id="sigc"></canvas><span class="x"></span><span class="ph">Customer signs with a finger · tap to try</span></div>
        <div class="sig-meta"><span id="sig-when">Signed 9:58 AM · Wayne, PA</span><button id="sig-clear">Clear</button></div></div>
      <div class="sumlist" id="sigsum"></div>
    </div>
    <div class="dock"><button class="big ok" id="sig-ok" disabled>Accept signature</button><div class="sub">Attached to the job for dispatch</div></div>
  </section>
  <section class="tv" id="t-done"><div class="okring" data-c="ConfirmedState">${I.check}</div>
    <div class="done-lbl">Confirmed</div><h2>Job complete</h2><p id="done-p">D27062-O · Hale residence<br>9 of 9 steps · 1 photo · signature</p><span class="ds" id="done-sync">${I.check} Sent to dispatch</span>
    <button class="big pri" data-t="home">Back to today</button></section>
  </div>`;
}
function syncPill(){ if (S.syncing) return `<span class="sync ing" data-c="SyncPill"><i></i>Syncing…</span>`;
  return S.offline ? `<span class="sync off" data-c="SyncPill"><i></i>Offline · ${S.queue.length} saved</span>` : `<span class="sync" data-c="SyncPill"><i></i>Synced</span>`; }
function offBar(){ const n=S.queue.length; return `<div class="offbar ${S.syncing?'syncing':''}" data-c="OfflineBanner">${S.syncing?I.sync:I.wifiOff}<div>${S.syncing?`<b>Back online.</b> Sending your updates to dispatch.`:`<b>No signal.</b> Keep working. Updates save on this phone and send when you’re back online.`}</div>${n?`<span class="q">${n} queued</span>`:''}</div>`; }
const myJobs = () => BG.jobs.filter(j=>j.tech==='ao' || (j.id===DJ.id && S.ph.p!=='none')).sort((a,b)=>(a.start||0)-(b.start||0));
function phStatus(j){ return j.id===DJ.id ? (S.ph.p==='none'?null:S.ph.p) : j.status; }
const TC = {assigned:'as', enroute:'en', onsite:'on', done:'dn'};
const fmtH = h => { if (h==null) return ''; const H=Math.floor(h), m=Math.round((h-H)*60); return `${H%12||12}:${String(m).padStart(2,'0')}`; };
function renderToday(){
  const jobs = myJobs();
  const done = jobs.filter(j=>phStatus(j)==='done').length;
  const next = jobs.find(j=>phStatus(j)!=='done');
  const later = jobs.filter(j=>j!==next && phStatus(j)!=='done').concat(jobs.filter(j=>phStatus(j)==='done'));
  const isDemo = next && next.id===DJ.id;
  const st = next && phStatus(next);
  const action = !isDemo ? `<button class="big pri" data-t="open" data-id="${next?.id}">Open job</button>` :
    st==='assigned' ? `<button class="big go" data-t="omw" data-c="BigButton">${I.truck} On my way</button>` :
    st==='enroute' ? `<button class="big go" data-t="arrive" data-c="BigButton">${I.pin} I’ve arrived</button>` :
    `<button class="big pri" data-t="open" data-id="${DJ.id}" data-c="BigButton">Continue checklist · ${S.ph.checks.length}/9</button>`;
  $('#t-today').innerHTML = `<div class="t-scroll">
    <div class="t-head" data-c="DayHeader">
      <div class="t-brand"><img class="appico" src="assets/brand/mss-app-icon.png" alt="">MSS Dispatch</div>
      <div class="t-hrow"><span class="t-date">${D.day}</span>${syncPill()}</div>
      <div class="t-greet">Good morning</div>
      <div class="t-hi">Andre</div>
      <div class="dayprog">${jobs.map(j=>`<i class="${phStatus(j)==='done'?'d':j===next?'n':''}"></i>`).join('')}</div>
      <div class="dayprog-l"><span><b>${done} of ${jobs.length}</b> jobs done</span><span>Blue Team · Lead tech</span></div></div>
    ${offBar()}
    <div class="t-sec">Next up</div>
    ${next?`<div class="next ${S.newin?'newin':''}" data-c="NextUpCard"><img class="next-thumb th-${jobKind(next)}" src="${thumbOf(next)}" alt="">
      <div class="next-top">${isDemo&&st==='assigned'?`<span class="badge-new">${I.spark} New from Dispatch</span>`:`<span class="jidl">${next.id}</span>`}<span class="tchip tc-${TC[st]||'as'}" data-c="StatusChip"><i></i>${(ST[st]||ST.assigned)[0]}</span></div>
      <h3>${next.cust}</h3><div class="sv">${kindChip(next)} ${next.svc}</div>
      <div class="meta"><div><small>Window</small><b>${next.win}</b></div><div><small>Where</small><b>${next.town}, PA</b></div></div>
      ${next.hi?`<div class="nt auth" style="margin:12px 0 0;font-size:14.5px;padding:10px 12px">${next.auth}</div>`:''}
      <div class="btnrow">${action}<button class="big sec" aria-label="Navigate" data-t="open" data-id="${next.id}">${I.nav}</button></div></div>`:''}
    <div class="t-sec">Later today</div>
    <div class="later">${later.map(j=>`<button class="lj ${phStatus(j)==='done'?'done':''}" data-t="${j.id===DJ.id?'open':'noop'}" data-id="${j.id}" data-c="JobRow"><span class="tm">${fmtH(j.start)}<small>${phStatus(j)==='done'?'done':'start'}</small></span><img class="lj-thumb th-${jobKind(j)}" src="${thumbOf(j)}" alt=""><span class="bd"><b>${j.svc}</b><small>${KIND_L[jobKind(j)]} · ${j.town} · ${j.id}</small></span>${phStatus(j)==='done'?`<span class="tchip tc-dn"><i></i>Done</span>`:''}</button>`).join('')}</div>
  </div>`;
  S.newin = false;
}
function renderJob(){
  const st = S.ph.p, n = S.ph.checks.length, tc = TC[st]||'as';
  const left = D.checklist.length - n;
  const dock = st==='assigned' ? `<button class="big go" data-t="omw" data-c="BigButton">${I.truck} On my way</button><div class="sub">Dispatch sees your ETA</div>`
    : st==='enroute' ? `<button class="big go" data-t="arrive" data-c="BigButton">${I.pin} I’ve arrived</button><div class="sub" id="eta-sub">ETA ${etaMin()} min · Wayne, PA</div>`
    : st==='onsite' ? `<button class="big ok" data-t="complete" data-c="BigButton" ${left?'disabled':''}>${left?`${left} step${left>1?'s':''} left`:'Complete job'}</button><div class="sub">${left?'Finish the checklist to complete':'Photo and signature attached'}</div>`
    : `<button class="big sec" data-t="home">Back to today</button>`;
  const chk = D.checklist.map((c,i)=>{ const d=S.ph.checks.includes(i), q=S.queue.find(x=>x.check===i);
    const a = c.kind==='photo' ? (S.ph.photo?`<img class="thumbimg th-peloton" src="assets/photos/peloton.jpg" alt="Photo taken">`:`<span class="act" data-t="camera">${I.cam} Photo</span>`)
      : c.kind==='sign' ? (S.ph.sig?`<span class="act" style="background:#FFFFFF;border-color:#E2E2DC;color:#0A0A0A">${I.pen} Signed</span>`:`<span class="act" data-t="sign">${I.pen} Sign</span>`) : '';
    return `<button class="ck ${d?'done':''} ${c.kind?'req':''}" data-ck="${i}" data-c="ChecklistRow"><span class="box">${I.check}</span><span class="ckt"><b>${c.t}</b>${c.d?`<small>${c.d}</small>`:''}${q?`<span class="qd">saved offline ${q.at}</span>`:''}</span>${a}</button>`; }).join('');
  $('#t-job').innerHTML = `
    <div class="j-top"><button class="backb" data-t="home" aria-label="All jobs">${I.back}</button><div class="ttl"><b>${DJ.id}</b><small>${DJ.win}</small></div><span class="tchip tc-${tc}" data-c="StatusChip"><i></i>${(ST[st]||ST.assigned)[0]}</span></div>
    <div class="t-scroll">
      ${offBar()}
      <div class="minimap" data-c="RouteMiniMap" style="${S.offline||S.syncing?'margin-top:10px':''}">${miniMap()}</div>
      <div class="jhead"><img class="jhead-thumb th-${jobKind(DJ)}" src="${thumbOf(DJ)}" alt=""><div><h2>${DJ.cust}</h2><p>${kindChip(DJ)} ${DJ.svc} · ${DJ.town}, PA</p></div></div>
      <div class="ttabs" role="tablist" data-c="BigTabs" id="ttabs"><span class="thumb"></span>
        ${[['check','Checklist',`${n}/9`],['items','Items','1'],['notes','Notes','2'],['contacts','Contacts','3']].map(([k,l,c])=>`<button role="tab" data-tab="${k}" aria-selected="${S.ph.tab===k}">${l}<small>${c}</small></button>`).join('')}</div>
      <div class="tpanel ${S.ph.tab==='check'?'on':''}" id="tp-check">${chk}</div>
      <div class="tpanel ${S.ph.tab==='items'?'on':''}" id="tp-items">${DJ.items.map(it=>`<div class="it" data-c="ItemCard"><img class="it-thumb th-${jobKind(DJ)}" src="${thumbOf(DJ)}" alt=""><div><small>${it.k}</small><b>${it.n}</b><div class="tagrow">${it.t.map(t=>`<span class="tg dark">${t}</span>`).join('')}</div></div></div>`).join('')}
        <div class="it"><small>Mover</small><b>${DJ.mover}</b></div></div>
      <div class="tpanel ${S.ph.tab==='notes'?'on':''}" id="tp-notes"><div class="nt auth"><small>AUTHORIZATION NOTES</small>${DJ.auth}</div>${DJ.notes.map(x=>`<div class="nt"><small>${x.at}</small>${x.t}</div>`).join('')}</div>
      <div class="tpanel ${S.ph.tab==='contacts'?'on':''}" id="tp-contacts">${D.contacts.map(c=>`<div class="ct"><div><b>${c.n}</b><small>${c.s}</small></div><button class="call" aria-label="Call ${c.n}">${I.phone}</button></div>`).join('')}</div>
    </div>
    <div class="dock" data-c="ActionDock">${dock}</div>`;
  requestAnimationFrame(()=>tabThumb());
}
function tabThumb(){ const on=$('#ttabs [aria-selected=true]'), th=$('#ttabs .thumb'); if(on&&th){ th.style.left=on.offsetLeft+'px'; th.style.width=on.offsetWidth+'px'; } }
function miniMap(){
  const r = ANDRE_ROUTE, st=S.ph.p, b=MINI_BOUNDS, W=400, H=200;
  const P = ll => projectMerc(ll, W, H, b);
  const pos = P(st==='enroute' ? along('ao', r, andreP()) : st==='assigned' ? r[0] : r[r.length-1]);
  const end = P(r[r.length-1]);
  const d = smooth(r.map(P));
  return `<div class="mm-bg" style="background-image:url(assets/map/minimap.jpg)"></div>
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
    <path d="${d}" fill="none" stroke="#FFFFFF" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${COL.en}" stroke-width="3.5" ${st==='assigned'?'stroke-dasharray="6 6"':''} stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(${end[0].toFixed(1)},${end[1].toFixed(1)})"><rect x="-7" y="-7" width="14" height="14" fill="#0A0A0A" stroke="#FFFFFF" stroke-width="1.5"/><text text-anchor="middle" dominant-baseline="central" font-size="8" font-weight="700" fill="#FFFFFF">2</text></g>
    <text x="${(end[0]+12).toFixed(1)}" y="${(end[1]+4).toFixed(1)}" font-size="11" font-weight="600" fill="#0A0A0A" font-family="Inter,sans-serif">Wayne</text>
    <g id="mm-dot" transform="translate(${pos[0].toFixed(1)},${pos[1].toFixed(1)})"><circle r="8" fill="${COL.en}" stroke="#FFFFFF" stroke-width="2"/><text text-anchor="middle" dominant-baseline="central" font-size="8" font-weight="700" fill="#FFFFFF">1</text></g></svg>
    ${st==='enroute'?`<div class="eta">ETA <b id="mm-eta">${etaMin()}</b> min</div>`:st==='assigned'?`<div class="eta">${I.clock} ${DJ.win}</div>`:`<div class="eta">${I.pin} On site · Wayne</div>`}`;
}

/* ---------- console renderers ---------- */
const techStatus = t => (t.id==='ao' && S.offline) ? 'offline' : t.status;
function etaFrom(a,b){
  const A=asLL(a), B=asLL(b); if (!A||!B) return 3;
  // Use the stored OSRM duration when this is Andre’s trip to the demo job.
  const depot = [D.depot.lng, D.depot.lat], dest = DJ.ll||DJ.xy;
  if (ANDRE_ETA && hav(A, depot)<250 && hav(B, dest)<250) return ANDRE_ETA;
  const miles = hav(A,B)/1609.34;
  return Math.max(3, Math.round(miles/28*60));
}
function etaMin(){ if (!S.enroute) return etaFrom(AO.ll||AO.xy, DJ.ll||DJ.xy); const p = andreP(); return Math.max(0, Math.ceil(ANDRE_ETA*(1-p))); }
function renderQueue(){
  const groups = {Unassigned: BG.jobs.filter(j=>j.status==='unassigned'), Active: BG.jobs.filter(j=>['assigned','enroute','onsite'].includes(j.status)&&j.cust), Done: BG.jobs.filter(j=>j.status==='done')};
  $('#qtabs').innerHTML = Object.entries(groups).map(([k,v])=>`<button class="tab" role="tab" data-qtab="${k}" aria-selected="${S.tab===k}">${k}<span class="count ${k==='Unassigned'&&v.length?'hot':''}">${v.length}</span></button>`).join('');
  $('#qcount').textContent = groups.Unassigned.length; $('#qcount').classList.toggle('hot', groups.Unassigned.length>0);
  $('#queue').innerHTML = groups[S.tab].map(j=>{ const st=j.status, sc=COL[ST[st][1]], t = j.tech && tech(j.tech);
    return `<article class="jc ${S.sel===j.id?'sel':''}" data-job="${j.id}" style="--sc:${sc}" data-c="JobCard" ${st==='unassigned'?'':'data-locked'}>
      <div class="jc-media"><img class="th-${jobKind(j)}" src="${thumbOf(j)}" alt=""><div class="jc-top"><span class="jid">${j.id}</span>${st==='unassigned'?`<span class="win">${j.win||''}</span>`:chip(st)}</div></div>
      <h4>${j.svc}</h4>${kindChip(j)}<div class="where">${I.pin} ${j.town}${j.mover?` · ${j.mover}`:''}${t?` · ${t.name.split(' ')[0]}`:''}</div>
      ${j.tags?`<div class="tagrow">${j.hi?'<span class="tg hi">High touch</span>':''}${j.tags.map(x=>`<span class="tg">${x}</span>`).join('')}</div>`:''}
      ${st==='unassigned'&&j.demo&&AO.status==='available'?`<div class="sug" data-c="SuggestedCrew">${avHTML(AO)}<span><b>Andre O.</b> · nearest free crew · ${etaFrom(AO.xy, j.xy)} min</span><button data-assign="${j.id}" data-tech="ao">Assign</button></div>`:''}
    </article>`; }).join('') || `<p class="queue-empty">Nothing in this list.</p>`;
}
function renderRoster(){
  const ts = BG.techs;
  $('#crewcount').textContent = ts.length;
  const cnt = s => ts.filter(t=>techStatus(t)===s).length;
  const active = cnt('enroute')+cnt('onsite');
  const C = 2*Math.PI*18; let off=0;
  const arcs = [['enroute',COL.en],['onsite',COL.on],['assigned',COL.as],['available',COL.av],['offline',COL.off]].map(([s,c])=>{ const L=cnt(s)/ts.length*C; if(!L) return '';
    const a=`<circle r="18" cx="24" cy="24" fill="none" stroke="${c}" stroke-width="4" stroke-dasharray="${Math.max(0,L-2.5).toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 24 24)"/>`; off+=L; return a; }).join('');
  $('#ring').innerHTML = `<svg width="48" height="48" data-c="CrewRing"><circle r="18" cx="24" cy="24" fill="none" stroke="#E2E2DC" stroke-width="4"/>${arcs}</svg><div class="rl"><b>${active} of ${ts.length}</b>crews in the field now</div>`;
  $('#roster').innerHTML = ts.map(t=>{ const st=techStatus(t), j=t.job&&job(t.job);
    const sub = st==='offline' ? `Last update ${S.lastSeen} · ${t.job||''}` : st==='available' ? 'Ready for a job' : j ? `${j.id} · ${j.town}${t.id==='ao'&&st==='onsite'?` · <b style="color:var(--ochre)">${t.checks||0}/9 steps</b>`:''}` : '';
    const doneN = BG.jobs.filter(x=>x.tech===t.id&&x.status==='done').length, tot = BG.jobs.filter(x=>x.tech===t.id).length;
    return `<div class="tr" data-tech="${t.id}" style="--c:${COL[ST[st][1]]}" data-c="CrewRow">${avHTML(t)}<div class="nm"><b>${t.name}</b><small>${t.team} · ${sub}</small><div class="prog"><i style="width:${tot?doneN/tot*100:0}%"></i></div></div>${chip(st, t._pulse?'pulse':'')}</div>`; }).join('');
  ts.forEach(t=>t._pulse=false);
}
function renderFeed(){
  $('#feed').innerHTML = BG.feed.slice(0,9).map(e=>`<div class="ev ${e._new?'new':''}" style="--c:${COL[ST[e.s][1]]}"><span class="t">${e.at}</span><span class="d"></span><div class="x">${e.t}${e.off?`<br><span class="off">recorded offline ${e.off} · synced ${e.sat||e.at}</span>`:''}<span class="jid">${e.job}</span></div></div>`).join('');
  BG.feed.forEach(e=>e._new=false);
}
function sparkBars(vals, c){ const m=Math.max(1,...vals); return `<svg width="108" height="22" viewBox="0 0 108 22">${vals.map((v,i)=>`<rect x="${i*11}" y="${(22-Math.max(2,v/m*20)).toFixed(1)}" width="8" height="${Math.max(2,v/m*20).toFixed(1)}" fill="${c}" opacity="${v?1:.25}"/>`).join('')}</svg>`; }
function sparkLine(seed, c){ rs=seed*977; let pts=[]; for(let i=0;i<12;i++) pts.push([+(i*9.8).toFixed(1), +(4+rnd()*14).toFixed(1)]); return `<svg width="108" height="22" viewBox="0 0 108 22"><path d="${smooth(pts)}L108,22L0,22Z" fill="${c}" opacity=".1"/><path d="${smooth(pts)}" fill="none" stroke="${c}" stroke-width="1.6"/></svg>`; }
let lastK = {};
function renderKPIs(){
  const j = BG.jobs, n = s => j.filter(x=>x.status===s).length;
  const hourly = Array.from({length:10},(_,i)=>j.filter(x=>x.status==='done'&&x.end!=null&&Math.floor(x.end)===7+i).length);
  const K = [
    ['un','Unassigned',n('unassigned'),'in the queue',sparkLine(3,COL.un)],
    ['en','En route',n('enroute'),'crews moving',sparkLine(5,COL.en)],
    ['on','On site',n('onsite'),'with the customer',sparkLine(9,COL.on)],
    ['dn','Completed',n('done'),`of ${j.length} today`,sparkBars(hourly,COL.dn)]
  ];
  $('#kpis').innerHTML = K.map(([c,l,v,s,g])=>`<div class="kpi ${lastK[c]!=null&&lastK[c]!==v?'bump':''}" style="--c:${COL[c]}" data-c="KpiTile"><div class="k"><i></i>${l}</div><div class="v">${v}</div><div class="kpi-sub">${s}</div>${g}</div>`).join('');
  K.forEach(([c,,v])=>lastK[c]=v);
  const order=[['unassigned','un'],['assigned','as'],['enroute','en'],['onsite','on'],['done','dn']];
  $('#mixbar').innerHTML = order.map(([s,c])=>`<i style="flex-grow:${n(s)};background:${COL[c]}"></i>`).join('');
  $('#mixleg').innerHTML = order.map(([s,c])=>`<span><b style="color:${COL[c]}">${n(s)}</b>${ST[s][0]}</span>`).join('');
}
function renderTimeline(){
  $('#tlrows').innerHTML = BG.techs.map(t=>{ const st=techStatus(t);
    const blocks = BG.jobs.filter(j=>j.tech===t.id && j.start!=null).map(j=>{ const c=COL[ST[j.status][1]]; const L=(j.start-7)/10*100, Wd=(j.end-j.start)/10*100;
      return `<div class="tb ${['enroute','onsite'].includes(j.status)?'live':''} ${j._new?'new':''}" style="left:${L.toFixed(2)}%;width:${Wd.toFixed(2)}%;--c:${c}" data-c="TimelineBlock" title="${j.id}">${j.id}</div>`; }).join('');
    return `<div class="tl-row" style="--c:${COL[ST[st][1]]}"><span class="nm"><i></i>${t.name.split(' ')[0]} ${t.name.split(' ')[1][0]}.</span><div class="tl-lane">${blocks}</div></div>`; }).join('');
  BG.jobs.forEach(j=>j._new=false);
  nowLine();
}
function nowLine(){ const nl=$('#nowline'), body=$('.tl-body'); if(!nl||!body) return;
  const x = 96 + (hrs()-7)/10 * (body.clientWidth-96); nl.style.left = x.toFixed(1)+'px'; nl.dataset.t = hm(W.t); }

/* ---------- map: MapLibre + overlay pins ---------- */
const NS = 'http://www.w3.org/2000/svg';
let _fdmap = null;

function routeFor(t){ if (t.id==='ao') return (['assigned','enroute'].includes(t.status)) ? ANDRE_ROUTE : null; return (t.route && t.status==='enroute') ? t.route : null; }

function mapElSize(){
  const el = $('#mapgl') || $('#mapstatic') || $('#mapwrap');
  return [Math.max(1, el?.clientWidth||680), Math.max(1, el?.clientHeight||548)];
}
function mapReady(){ return !!( _fdmap && _fdmap.isStyleLoaded && _fdmap.isStyleLoaded() ); }
function toXY(ll, bounds){
  const p = asLL(ll); if (!p) return [0,0];
  if (mapReady()){
    const q = _fdmap.project({lng:p[0], lat:p[1]});
    return [q.x, q.y];
  }
  const [w,h] = mapElSize();
  return projectMerc(p, w, h, bounds||MAP_BOUNDS);
}
function sizeOverlay(){
  const svg = $('#mapsvg'); if (!svg) return;
  const [w,h] = mapElSize();
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
  svg.setAttribute('width', w);
  svg.setAttribute('height', h);
}
function fitMapBounds(anim){
  if (!_fdmap) return;
  const b = MAP_BOUNDS;
  _fdmap.fitBounds([[b.west,b.south],[b.east,b.north]], {padding:0, duration:anim?500:0, bearing:0, pitch:0});
}
function resizeMap(){
  sizeOverlay();
  if (_fdmap){ try{ _fdmap.resize(); }catch(e){} }
  renderMapStatic();
  updateScale();
}

function useStaticMap(){
  const img = $('#mapstatic'); if (img) img.classList.add('on');
  $('#mapgl')?.classList.remove('ready');
  $('#mapwrap')?.setAttribute('data-map','static');
  sizeOverlay(); renderMapStatic(); updateScale();
}

function initMap(){
  const el = $('#mapgl'); if (!el) return;
  if (_fdmap){ resizeMap(); return; }
  // Show the pre-rendered basemap immediately so recordings still have a real map
  // if tiles are slow. MapLibre fades in on top when the style is ready.
  $('#mapstatic')?.classList.add('on');
  if (typeof maplibregl === 'undefined'){ useStaticMap(); bindMapControls(); return; }
  try{
    const b = MAP_BOUNDS;
    _fdmap = new maplibregl.Map({
      container: el,
      style: 'https://tiles.openfreemap.org/styles/positron',
      bounds: [[b.west, b.south],[b.east, b.north]],
      fitBoundsOptions: {padding:0, animate:false},
      attributionControl: false,
      interactive: true,
      dragRotate: false,
      pitchWithRotate: false,
      fadeDuration: 0,
      maxPitch: 0,
      minZoom: 8,
      maxZoom: 16
    });
    window._fdmap = _fdmap;
    const sync = ()=>{ sizeOverlay(); renderMapStatic(); updateScale(); };
    _fdmap.on('load', ()=>{
      el.classList.add('ready');
      $('#mapstatic')?.classList.remove('on');
      $('#mapwrap')?.setAttribute('data-map','ready');
      sync();
    });
    _fdmap.on('error', ev=>{
      // Tile or style errors should not blank the map — keep the static image.
      const msg = ev && ev.error && ev.error.message || '';
      if (msg && !initMap._err){ initMap._err = true; console.warn('Map tile warning:', msg); }
    });
    _fdmap.on('move', sync);
    _fdmap.on('resize', sync);
    setTimeout(()=>{ if (!mapReady()) useStaticMap(); }, 8000);
  }catch(e){
    console.warn('MapLibre failed to start, using static basemap', e);
    useStaticMap();
  }
  bindMapControls();
}

function bindMapControls(){
  const wrap = $('#mapwrap'); if (!wrap || wrap._bound) return; wrap._bound = true;
  wrap.addEventListener('click', e=>{
    const b = e.target.closest('[data-map]'); if (!b) return;
    const k = b.dataset.map;
    if (k==='in'){ if (_fdmap) _fdmap.zoomIn({duration:220}); }
    else if (k==='out'){ if (_fdmap) _fdmap.zoomOut({duration:220}); }
    else if (k==='layers') wrap.classList.toggle('labels-off');
    else if (k==='reset') fitMapBounds(true);
  });
}

function updateScale(){
  const el = $('#map-scale'); if (!el) return;
  // Real scale from the current view (live or static). 100 CSS px in miles.
  const [w,h] = mapElSize();
  const mid = h/2;
  let a, b;
  if (mapReady()){
    a = _fdmap.unproject([0, mid]); b = _fdmap.unproject([100, mid]);
    a = [a.lng, a.lat]; b = [b.lng, b.lat];
  } else {
    a = [MAP_BOUNDS.west, (MAP_BOUNDS.north+MAP_BOUNDS.south)/2];
    const milesPerPx = (hav([MAP_BOUNDS.west, a[1]], [MAP_BOUNDS.east, a[1]])/1609.34) / w;
    const miles = milesPerPx * 100;
    paintScale(el, miles);
    return;
  }
  paintScale(el, hav(a,b)/1609.34);
}
function paintScale(el, miles100){
  // Pick a nice length near 100px: 1, 2, 5, 10 miles (or fractions).
  const target = miles100;
  const nice = [0.25,0.5,1,2,5,10,20].reduce((best,n)=> Math.abs(n-target)<Math.abs(best-target)?n:best, 1);
  const px = Math.max(28, Math.min(160, nice/target*100));
  el.hidden = false;
  el.style.width = px.toFixed(0)+'px';
  el.innerHTML = `<span>0</span><span>${nice} mi</span><i></i>`;
}

function renderMapStatic(){
  const R = $('#routes'); if (!R) return;
  sizeOverlay();
  const keepPrev = R.querySelector('.preview'); R.innerHTML = '';
  BG.techs.forEach(t=>{
    const r = routeFor(t); if (!r) return;
    const st = t.status==='assigned'?'as':'en', c = t.id==='ao'?COL.en:'#8A8A84';
    const pts = r.map(ll=>toXY(ll));
    const d = smooth(pts);
    R.insertAdjacentHTML('beforeend', `<path class="route line ${t.id==='ao'?'acc':'muted'}" d="${d}" stroke="${c}" data-route="${t.id}" data-c="RoutePath"/>`);
    if (t._draw){
      const p = R.querySelector(`[data-route="${t.id}"]`);
      // Length in screen pixels of the projected path.
      let L = 0; for (let i=1;i<pts.length;i++) L += dist(pts[i-1], pts[i]);
      p.classList.remove('dash'); p.style.strokeDasharray=`${L}`; p.style.setProperty('--len', L); p.classList.add('draw');
      setTimeout(()=>{ p.classList.remove('draw'); p.style.strokeDasharray=''; if (st==='as') p.classList.add('dash'); }, 1250);
      t._draw=false;
    } else if (st==='as'){
      const p = R.querySelector(`[data-route="${t.id}"]`); if (p) p.classList.add('dash');
    }
  });
  if (keepPrev) R.appendChild(keepPrev);

  const dep = $('#depotg');
  if (dep){
    const dxy = toXY([D.depot.lng, D.depot.lat]);
    dep.innerHTML = `<g class="depot" transform="translate(${dxy[0].toFixed(1)},${dxy[1].toFixed(1)})"><rect x="-8" y="-8" width="16" height="16"/><path d="M-4 2v-4l4-3 4 3v4z" fill="#FFFFFF"/><text class="m-town" x="0" y="22" text-anchor="middle">${D.depot.label}</text></g>`;
  }

  $('#jobpins').innerHTML = BG.jobs.filter(j=>j.cust && j.status!=='done' && j.status!=='onsite').map(j=>{
    const c=COL[ST[j.status][1]], un=j.status==='unassigned', xy=toXY(j.ll||j.xy);
    return `<g class="jobpin ${S.sel===j.id?'sel':''}" data-jobpin="${j.id}" transform="translate(${xy[0].toFixed(1)},${xy[1].toFixed(1)})" data-c="JobPin">${un?`<circle class="halo" r="10" fill="${c}"/>`:''}<rect class="dia" x="-6" y="-6" width="12" height="12" fill="${un?c:'#FFFFFF'}" stroke="${un?'#FFFFFF':c}" stroke-width="${un?1.5:2}"/></g>`;
  }).join('');

  const P = $('#techpins');
  if (P && !P.children.length){
    P.innerHTML = BG.techs.map(t=>`<g class="pin" data-tech="${t.id}" data-c="CrewPin"><circle class="halo" r="16"/><circle class="ring" r="20" fill="none" stroke="transparent"/><circle class="shell" r="15.5" fill="#FFFFFF"/><circle class="body" r="13.5"/><text>${t.init}</text><circle class="st-dot" r="4.2" cx="10" cy="10" stroke="#FFFFFF" stroke-width="1.6"/></g>`).join('');
  }
  BG.techs.forEach(t=>{
    const g=P && P.querySelector(`[data-tech="${t.id}"]`); if (!g) return;
    const st=techStatus(t), c=COL[ST[st][1]], tc=teamOf(t);
    g.querySelector('.halo').setAttribute('fill', c);
    g.querySelector('.body').setAttribute('fill', st==='offline'?'#FFFFFF':tc);
    g.querySelector('.body').setAttribute('stroke', 'none');
    g.querySelector('text').style.fill = st==='offline'?'#5C5C58':'#FFFFFF';
    g.querySelector('.st-dot').setAttribute('fill', st==='offline'?'#74746E':c);
    g.querySelector('.body').style.filter = 'none';
    g.classList.toggle('stale', st==='offline');
  });
  labels();
  updateScale();
}
function labels(){
  const L = $('#maplabels'); if(!L) return; let h='';
  const j = job(S.sel);
  if (j && j.status!=='done' && j.status!=='onsite' && j.cust){
    const xy=toXY(j.ll||j.xy), txt=`${j.id} · ${j.town}`;
    h+=`<g transform="translate(${(xy[0]+12).toFixed(1)},${(xy[1]-24).toFixed(1)})"><rect class="lbl-bg" width="${(txt.length*5.7+14).toFixed(0)}" height="19"/><text class="lbl" x="7" y="13">${txt}</text></g>`;
  }
  const st = techStatus(AO);
  if (st!=='available'){
    const p = toXY(aoDisplayPos());
    const txt = st==='offline'?`Andre · last seen ${S.lastSeen}`:st==='enroute'?`Andre · ETA ${etaMin()} min`:st==='assigned'?'Andre · assigned':'Andre · on site';
    const c = COL[ST[st][1]], w=(txt.length*5.7+14);
    h+=`<g id="ao-lbl" transform="translate(${(p[0]-w/2).toFixed(1)},${(p[1]+20).toFixed(1)})"><rect class="lbl-bg" width="${w.toFixed(0)}" height="19" style="stroke:${c}"/><text class="lbl" x="7" y="13">${txt}</text></g>`;
  }
  L.innerHTML = h;
}

/* along() walks a [lng,lat] polyline by ground distance. */
const pathCache = {};
function pathLen(pts){
  let L=0, acc=[0];
  for (let i=1;i<pts.length;i++){ L+=hav(pts[i-1], pts[i]); acc.push(L); }
  return {L, acc, pts};
}
function along(key, pts, p){
  if (!pathCache[key]) pathCache[key] = pathLen(pts);
  const c = pathCache[key];
  const t = Math.min(1, Math.max(0, p)) * c.L;
  if (t<=0) return c.pts[0].slice();
  for (let i=1;i<c.acc.length;i++){
    if (c.acc[i] >= t){
      const u = (t - c.acc[i-1]) / Math.max(1e-6, c.acc[i]-c.acc[i-1]);
      const a=c.pts[i-1], b=c.pts[i];
      return [a[0]+(b[0]-a[0])*u, a[1]+(b[1]-a[1])*u];
    }
  }
  return c.pts[c.pts.length-1].slice();
}
const andreP = () => S.enroute ? Math.min(1,(W.t + (performance.now()-W.ms)/1000 - S.enroute.t0)/S.enroute.dur) : 0;
function andrePos(){ return S.enroute ? along('ao', ANDRE_ROUTE, andreP()) : (AO.ll||AO.xy); }
function aoDisplayPos(){ return (S.offline && S.frozen) ? S.frozen : andrePos(); }
function frame(){
  const now = W.t + (performance.now()-W.ms)/1000;
  BG.techs.forEach(t=>{
    let ll = t.ll || t.xy;
    if (t.id==='ao'){ ll = aoDisplayPos(); }
    else if (t.route && t.status==='enroute'){
      const p=(now - t.t0)/t.dur; ll = along(t.id, t.route, p); t.ll=ll; t.xy=ll;
      if (p>=1){ t.status='onsite'; const j=job(t.job); j.status='onsite'; t._pulse=true; pushFeed({at:hm(W.t), who:t.id, t:`<b>${t.name}</b> arrived`, job:j.id, s:'onsite', _new:true}); refreshConsole(); }
    }
    const g = $(`#techpins [data-tech="${t.id}"]`);
    if (g){ const xy=toXY(ll); g.setAttribute('transform', `translate(${xy[0].toFixed(1)},${xy[1].toFixed(1)})`); }
  });
  const lbl = $('#ao-lbl');
  if (lbl){ const p=toXY(aoDisplayPos()), w=+lbl.querySelector('rect').getAttribute('width'); lbl.setAttribute('transform', `translate(${(p[0]-w/2).toFixed(1)},${(p[1]+20).toFixed(1)})`); }
  if (S.ph.p==='enroute'){
    const dot=$('#mm-dot');
    if (dot){ const p=toXY(along('ao', ANDRE_ROUTE, andreP()), MINI_BOUNDS); /* minimap uses its own projection */
      const [x,y] = projectMerc(along('ao', ANDRE_ROUTE, andreP()), 400, 200, MINI_BOUNDS);
      dot.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`);
    }
  }
  requestAnimationFrame(frame);
}
W.ms = performance.now();
setInterval(()=>{ W.t += 1; W.ms = performance.now(); const c=$('#clock'); if(c) c.textContent = hm(W.t, true); $('#sb-time').textContent = hm(W.t);
  if (S.enroute){ const e=etaMin(); const a=$('#mm-eta'); if(a) a.textContent=e; const s=$('#eta-sub'); if(s) s.textContent=`ETA ${e} min · Wayne, PA`; labels(); }
  if (W.t%10===0) nowLine(); }, 1000);

/* ---------- actions ---------- */
function toast(html){ const t=$('#toast'); t.innerHTML = `<span class="ti">${I.send}</span><span>${html}</span>`; t.classList.add('on'); clearTimeout(toast.h); toast.h=setTimeout(()=>t.classList.remove('on'), 3400); }
function push(text){ const p=$('#push'); $('#push-t').textContent=text; p.classList.add('on'); clearTimeout(push.h); push.h=setTimeout(()=>p.classList.remove('on'), 3600); }
function assign(jid, tid){
  const j=job(jid), t=tech(tid); if (!j || !t || j.status!=='unassigned') return;
  const card = $(`.jc[data-job="${jid}"]`); if (card) card.classList.add('gone');
  setTimeout(()=>{
    const free = t.status==='available';
    j.status='assigned'; j.tech=tid; j._new=true;
    j.start = free ? hrs()+etaFrom(t.xy,j.xy)/60 : Math.max(hrs()+.5, BG.jobs.filter(x=>x.tech===tid&&x.end&&x!==j).reduce((m,x)=>Math.max(m,x.end),0)+.15);
    j.end = j.start + 1.25;
    if (free){ t.status='assigned'; t.job=jid; t._draw=true; }
    t._pulse=true; S.sel = jid;
    pushFeed({at:hm(W.t), who:tid, t:`<b>${jid}</b> assigned to <b>${t.name}</b>`, job:jid, s:'assigned', _new:true, demo:jid===DJ.id});
    if (jid===DJ.id && tid==='ao'){ S.ph.p='assigned'; S.stage='assigned'; S.newin=true; push(`${jid} · Wayne · ${j.win}`); showT('today'); }
    toast(`<b>${jid}</b> sent to ${t.name.split(' ')[0]}’s phone · ${free?`ETA ${etaFrom(t.xy,j.xy)} min`:'queued after the current job'}`);
    refreshConsole(); flashRow(tid);
  }, card?320:0);
}
function flashRow(id){ const r=$(`.tr[data-tech="${id}"]`); if(r){ r.classList.remove('flash'); void r.offsetWidth; r.classList.add('flash'); } }
// Phone actions go through `act`: applied to the console now when online, queued with their real time when offline.
const hms = () => { const x=Math.floor(W.t)%60; return hm(W.t)+':'+String(x).padStart(2,'0'); };
function act(label, apply, extra={}){ const at = hms(); if (S.offline) S.queue.push({label, apply, at, ...extra}); else apply(at, null); }
function omw(){ if (S.ph.p!=='assigned') return; S.ph.p='enroute'; S.enroute={t0:W.t, dur:16}; S.stage='enroute';
  act('On my way', (at, off)=>{ DJ.status='enroute'; AO.status='enroute'; AO._pulse=true; pushFeed({at:hm(W.t), sat:hms(), off, who:'ao', t:'<b>Andre Okafor</b> is on the way', job:DJ.id, s:'enroute', _new:true, demo:true}); refreshConsole(); flashRow('ao'); });
  refreshPhone(); }
function arrive(){ if (S.ph.p!=='enroute') return; S.ph.p='onsite'; S.enroute=null; AO.ll=(DJ.ll||DJ.xy).slice(); AO.xy=AO.ll.slice(); S.arrivedAt=hm(W.t); S.stage='onsite';
  act('Arrived', (at, off)=>{ DJ.status='onsite'; AO.status='onsite'; AO._pulse=true; pushFeed({at:hm(W.t), sat:hms(), off, who:'ao', t:'<b>Andre Okafor</b> arrived', job:DJ.id, s:'onsite', _new:true, demo:true}); refreshConsole(); flashRow('ao'); });
  S.ph.tab='check'; showT('job'); renderToday(); }
function toggleCheck(i){ if (S.ph.p!=='onsite') return; const c=D.checklist[i]; if (c.kind) return;
  const on = !S.ph.checks.includes(i); S.ph.checks = on ? [...S.ph.checks, i] : S.ph.checks.filter(x=>x!==i);
  if (on) act(c.t, (at, off)=>{ AO.checks=(AO.checks||0)+1; if (off) pushFeed({at:hm(W.t), sat:hms(), off, who:'ao', t:`<b>Andre Okafor</b> checked off <b>${c.t}</b>`, job:DJ.id, s:'onsite', _new:true, demo:true}); refreshConsole(); }, {check:i});
  else { const qi = S.queue.findIndex(x=>x.check===i); if (qi>=0) S.queue.splice(qi,1); else { AO.checks=Math.max(0,(AO.checks||0)-1); refreshConsole(); } }
  renderJob(); renderToday(); }
function photoDone(){ if (S.ph.photo) return; S.ph.photo=true; if(!S.ph.checks.includes(3)) S.ph.checks.push(3);
  act('Photo', (at, off)=>{ AO.checks=(AO.checks||0)+1; pushFeed({at:hm(W.t), sat:hms(), off, who:'ao', t:'<b>Andre Okafor</b> added a photo before disassembly', job:DJ.id, s:'onsite', _new:true, demo:true}); refreshConsole(); }, {check:3}); }
function sigDone(){ if (S.ph.sig) return; S.ph.sig=true; if(!S.ph.checks.includes(8)) S.ph.checks.push(8);
  act('Signature', ()=>{ AO.checks=(AO.checks||0)+1; refreshConsole(); }, {check:8}); }
function complete(){ if (S.ph.p!=='onsite' || S.ph.checks.length<9) return; S.ph.p='done'; S.stage='done';
  act('Complete', (at, off)=>{ DJ.status='done'; DJ.end=Math.max(hrs(), DJ.start+.3); AO.status='available'; AO.job=null; AO._pulse=true; S.sel=null;
    pushFeed({at:hm(W.t), sat:hms(), off, who:'ao', t:'<b>Andre Okafor</b> completed the job with photo and signature', job:DJ.id, s:'done', _new:true, demo:true}); refreshConsole(); flashRow('ao');
    toast(`<b>${DJ.id}</b> completed · photo and signature attached`); });
  $('#done-sync').className = 'ds'+(S.offline?' q':''); $('#done-sync').innerHTML = S.offline?`${I.wifiOff} Saved on phone · sends when you’re back online`:`${I.check} Sent to dispatch`;
  showT('done'); renderToday(); }
function setOffline(on, quiet=false){
  if (on===S.offline) return;
  S.offline = on; document.body.classList.toggle('offline', on);
  $('#signal').setAttribute('aria-pressed', on); $('#signal-t').textContent = on?'Signal: none':'Signal: good'; $('#net').textContent = on?'':'5G';
  if (on){ S.lastSeen = hm(W.t); S.frozen = andrePos().slice(); if (!quiet) refreshAll(); return; }
  if (quiet || !S.queue.length){ S.frozen=null; if(!quiet) refreshAll(); return; }
  // Reconnect: show syncing, then replay the queue in order with the time each action really happened.
  S.syncing = true; S.frozen=null; refreshAll();
  const q = S.queue.slice(); let i=0;
  const next = () => { if (!S.syncing) return; if (i>=q.length){ S.queue=[]; S.syncing=false; refreshAll(); if (S.ph.view==='done') { $('#done-sync').className='ds'; $('#done-sync').innerHTML=`${I.check} Sent to dispatch`; } return; }
    const it=q[i++]; S.queue = q.slice(i); it.apply(it.at, it.at); refreshPhone(); setTimeout(next, 450); };
  setTimeout(next, 900);
}

/* ---------- drag to assign (pointer events) ---------- */
let drag=null;
const zoomNow = () => {
  const inline = $('#scaler').style.transform || '';
  const m = inline.match(/scale\(([0-9.]+)\)/);
  if (m) return parseFloat(m[1]) || 1;
  const cs = getComputedStyle($('#scaler')).transform;
  if (!cs || cs === 'none') return 1;
  const mm = cs.match(/matrix\(([^,]+)/);
  return mm ? parseFloat(mm[1]) : 1;
};
document.addEventListener('pointerdown', e=>{
  const card = e.target.closest('.jc'); if (!card || e.target.closest('button') || card.hasAttribute('data-locked')) return;
  const r = card.getBoundingClientRect();
  drag = {id:card.dataset.job, card, sx:e.clientX, sy:e.clientY, ox:r.width-26, oy:16, w:r.width, started:false}; // ghost sits up-left of the pointer so drop targets stay visible
});
document.addEventListener('pointermove', e=>{
  if (!drag) return;
  if (!drag.started){ if (Math.hypot(e.clientX-drag.sx, e.clientY-drag.sy) < 5) return; startDrag(); }
  drag.ghost.style.left=(e.clientX-drag.ox)+'px'; drag.ghost.style.top=(e.clientY-drag.oy)+'px';
  const el = document.elementFromPoint(e.clientX, e.clientY); const tgt = el && el.closest('#roster [data-tech], #techpins [data-tech]');
  const id = tgt ? tgt.dataset.tech : null;
  $$('.drophover').forEach(x=>x.classList.remove('drophover'));
  if (id) $$(`#roster [data-tech="${id}"], #techpins [data-tech="${id}"]`).forEach(x=>x.classList.add('drophover'));
  if (id!==drag.over){ drag.over=id; preview(id); }
});
function startDrag(){
  drag.started = true; drag.card.classList.add('dragging'); S.sel = drag.id; renderMapStatic();
  const z = zoomNow(); drag.z = z;
  const g = drag.card.cloneNode(true); g.classList.remove('dragging','sel'); g.classList.add('ghost'); g.removeAttribute('data-c');
  g.style.width = drag.w+'px'; g.style.zoom = ''; g.style.left=(drag.sx-drag.ox)+'px'; g.style.top=(drag.sy-drag.oy)+'px';
  drag.ghost = g; document.body.appendChild(g);
  $$('#roster .tr, #techpins .pin').forEach(x=>x.classList.add('droptarget'));
}
document.addEventListener('pointerup', ()=>{
  if (!drag) return; const d=drag; drag=null;
  if (!d.started){ S.sel = d.id; renderQueue(); renderMapStatic(); return; }
  $$('.droptarget,.drophover').forEach(x=>x.classList.remove('droptarget','drophover')); preview(null);
  d.ghost.remove(); d.card.classList.remove('dragging');
  if (d.over) assign(d.id, d.over);
});
function preview(tid){ const R=$('#routes'); if(!R) return; R.querySelector('.preview')?.remove(); if (!tid) return; const t=tech(tid), j=job(drag?.id||S.sel); if(!t||!j) return;
  const a=toXY(t.id==='ao'?aoDisplayPos():(t.ll||t.xy)), b=toXY(j.ll||j.xy), m=[(a[0]+b[0])/2, (a[1]+b[1])/2 - 34];
  R.insertAdjacentHTML('beforeend', `<path class="route preview" d="M${a[0].toFixed(1)},${a[1].toFixed(1)} Q${m[0].toFixed(1)},${m[1].toFixed(1)} ${b[0].toFixed(1)},${b[1].toFixed(1)}"/>`); }

/* ---------- signature pad ---------- */
function initSig(){
  const c=$('#sigc'), pad=$('#sigpad'), ctx=c.getContext('2d'); let down=false, last=null, len=0;
  const size=()=>{ c.width=pad.clientWidth*2; c.height=pad.clientHeight*2; ctx.lineWidth=5; ctx.lineCap='round'; ctx.lineJoin='round'; ctx.strokeStyle='#0A0A0A'; };
  const pt=e=>{ const r=c.getBoundingClientRect(); return [(e.clientX-r.left)*c.width/r.width, (e.clientY-r.top)*c.height/r.height]; };
  c.addEventListener('pointerdown', e=>{ down=true; last=pt(e); try{ c.setPointerCapture(e.pointerId); }catch(_){} });
  c.addEventListener('pointermove', e=>{ if(!down) return; const p=pt(e); ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); len+=dist(p,last); last=p; if(len>240){ pad.classList.add('has'); $('#sig-ok').disabled=false; } });
  c.addEventListener('pointerup', ()=>down=false);
  c.addEventListener('click', ()=>{ if (len>240) return; size(); const w=c.width, h=c.height; ctx.beginPath();
    for (let i=0;i<=60;i++){ const t=i/60, x=w*(.14+.72*t), y=h*(.58-.16*Math.sin(t*Math.PI*3.2)*(1-t*.4)); i?ctx.lineTo(x,y):ctx.moveTo(x,y); }
    ctx.stroke(); len=999; pad.classList.add('has'); $('#sig-ok').disabled=false; });
  $('#sig-clear').onclick=()=>{ size(); len=0; pad.classList.remove('has'); $('#sig-ok').disabled=true; };
  initSig.reset = ()=>{ size(); len=0; pad.classList.remove('has'); $('#sig-ok').disabled=true; };
}

/* ---------- views ---------- */
const app = document.createElement('div'); app.id='app'; app.style.cssText='position:absolute;inset:0';
app.innerHTML = vBefore()+vResearch()+vConsole();
$('#vp-desktop').appendChild(app);
$('#vp-mobile').innerHTML = techMarkup();
initSig();
initMap();
function showView(v, instant=false){ $$('.view', app).forEach(x=>{ x.classList.toggle('instant', instant); x.classList.toggle('on', x.id==='v-'+v); x.inert = x.id!=='v-'+v; });
  if (instant) requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.view',app).forEach(x=>x.classList.remove('instant'))));
  $('#url').textContent = {before:'Before · reconstructed from the case study', research:'Field research · ride-alongs and interviews', console:'dispatch.mss.app/live'}[v]; S.view=v;
  if (v==='console') requestAnimationFrame(()=>{ resizeMap(); requestAnimationFrame(resizeMap); }); }
const TORDER = ['today','job','camera','sign','done'];
function showT(v, instant=false){ const prev=S.ph.view; S.ph.view=v; const back = TORDER.indexOf(v) < TORDER.indexOf(prev);
  $$('.tv').forEach(x=>{ x.classList.toggle('instant', instant); x.classList.toggle('back', back && x.id!=='t-'+v); x.classList.toggle('on', x.id==='t-'+v); x.inert = x.id!=='t-'+v; });
  if (instant) requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.tv').forEach(x=>x.classList.remove('instant'))));
  document.querySelector('.phone .sb').style.color = (v==='camera') ? '#F5F5F0' : '';
  if (v==='job') renderJob(); if (v==='today') renderToday();
  if (v==='camera'){ $('#camthumb').classList.remove('on'); $('#camuse').classList.remove('on'); }
  if (v==='sign'){ initSig.reset(); $('#sig-when').textContent = `Signed ${hm(W.t)} · Wayne, PA`; $('#sigsum').innerHTML = `<div><span>Steps done</span><b>${S.ph.checks.length}/9</b></div><div><span>Photos</span><b>${S.ph.photo?1:0}</b></div><div><span>Arrived</span><b>${S.arrivedAt||''}</b></div>`; }
  if (v==='done') $('#done-p').innerHTML = `${DJ.id} · ${DJ.cust}<br>9 of 9 steps · ${S.ph.photo?1:0} photo · signature`;
}
function refreshPhone(){ renderToday(); if (S.ph.view==='job') renderJob(); }
function refreshConsole(){ renderQueue(); renderRoster(); renderFeed(); renderKPIs(); renderTimeline(); renderMapStatic(); }
function refreshAll(instant){ refreshConsole(); showT(S.ph.view, instant); renderToday(); }

/* ---------- events ---------- */
app.addEventListener('click', e=>{
  const a = e.target.closest('[data-assign]'); if (a){ assign(a.dataset.assign, a.dataset.tech); return; }
  const qt = e.target.closest('[data-qtab]'); if (qt){ S.tab = qt.dataset.qtab; renderQueue(); return; }
});
app.addEventListener('mouseover', e=>{ const c=e.target.closest('.jc'); if (c && !drag && S.sel!==c.dataset.job && job(c.dataset.job).cust && job(c.dataset.job).status!=='done'){ S.sel=c.dataset.job; $$('.jc').forEach(x=>x.classList.toggle('sel', x===c)); renderMapStatic(); } });
$('#vp-mobile').addEventListener('click', e=>{
  const t = e.target.closest('[data-t]'); const ck = e.target.closest('[data-ck]'); const tab = e.target.closest('[data-tab]');
  if (t){ const k=t.dataset.t;
    if (k==='omw') omw(); else if (k==='arrive') arrive(); else if (k==='complete') complete();
    else if (k==='open'){ if (t.dataset.id===DJ.id) showT('job'); }
    else if (k==='home') showT('today');
    else if (k==='camera') showT('camera'); else if (k==='sign') showT('sign');
    else if (k==='cam-back' || k==='sign-back') showT('job');
    return; }
  if (tab){ S.ph.tab = tab.dataset.tab; $$('#ttabs [data-tab]').forEach(b=>b.setAttribute('aria-selected', b===tab)); $$('.tpanel').forEach(p=>p.classList.toggle('on', p.id==='tp-'+S.ph.tab)); tabThumb(); return; }
  if (ck) toggleCheck(+ck.dataset.ck);
});
$('#shutter').addEventListener('click', ()=>{ const f=$('#flashfx'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); $('#camthumb').classList.add('on'); $('#camuse').classList.add('on'); });
$('#camuse').addEventListener('click', ()=>{ photoDone(); showT('job'); });
$('#sig-ok').addEventListener('click', ()=>{ sigDone(); showT('job'); });
$('#signal').addEventListener('click', ()=>setOffline(!S.offline));

/* ---------- presenter: steps ---------- */
const STEPS = [
  {g:'Problem', t:'Before', s:'paper, Excel, PDF', view:'before', mode:'console', eyebrow:'The problem',
    h:'Dispatch ran on paper. Once a tech left, nobody could see the job.',
    b:['A nationwide logistics company coordinated <b>over 100,000 specialized moves a year</b> with paper schedules, Excel sheets and PDF forms.',
      'Three problems from the case study: <b>paperwork overload</b> (manual tracking raised error rates), <b>no real-time updates</b>, and tools <b>not built for mobile use</b> in the field.',
      'This screen is a reconstruction to set the scene. These aren’t their actual files.']},
  {g:'Problem', t:'Field research', s:'ride-alongs', view:'research', mode:'console', eyebrow:'Research',
    h:'I started in the field, not in a conference room.',
    b:['I <b>rode along with technicians</b>, <b>shadowed dispatchers</b>, and ran <b>more than 10 contextual interviews</b>.',
      'Three findings, each with a design response: <b>spotty connectivity</b> → offline-first, <b>simplicity first</b> → one job and one big action, <b>visibility gaps</b> → a live console.',
      'Usability tests led to <b>offline sync, larger tap targets</b> and UI refinements.']},
  {g:'Dispatcher', t:'Live console', s:'see the field', view:'console', mode:'console', stage:'start', eyebrow:'Decision',
    h:'A dispatcher dashboard for live monitoring.',
    b:['The answer to “we’re basically blind”: <b>every crew on one live map</b>, moving as they drive.',
      '<b>One status system</b> across pins, chips, timeline and feed: unassigned, assigned, en route, on site, completed. Status is a quiet label with a color dot; teal marks the one live route.',
      'Queue on the left, crews and a live feed on the right, today’s timeline underneath. Everything on screen is demo data.']},
  {g:'Dispatcher', t:'Assign', s:'drag or one click', view:'console', mode:'live', stage:'start', eyebrow:'Decision',
    h:'Real-time assignment: drag a job onto a crew.',
    b:['Drag <b>D27062-O</b> onto Andre, in the crew list or on his pin. Valid targets light up and a dashed preview shows the trip.',
      'Or skip the drag: the card <b>suggests the nearest free crew</b> with an ETA. One click.',
      'The job lands on Andre’s phone right away, with its instructions. No phone call, no fax.']},
  {g:'Technician', t:'Today', s:'one-tap status', view:'console', mode:'live', stage:'assigned', eyebrow:'Decision',
    h:'A simple daily schedule and one-tap status updates.',
    b:['The tech sees <b>today only</b>: what’s next, a progress bar, and what comes later.',
      'Tap <b>On my way</b>. On the console Andre turns en route, his route becomes the one teal line on the map and his pin moves with an ETA.',
      'The shipped app had this exact “On my way” step. Here it’s one big button.']},
  {g:'Technician', t:'Job card', s:'gloves on', view:'console', mode:'tech', stage:'onsite', eyebrow:'Decision',
    h:'Job cards with detailed instructions, built for gloves.',
    b:['The shipped app’s <b>service notes</b> for this service (manual, integrity check, photos before disassembly, painter’s tape labels, parts box, customer signature) become a <b>checklist</b>.',
      'Gloves-on sizes: <b>64px action button, 72px checklist rows, 52px back button</b>. The main action always sits in the same place.',
      'The phone uses the same type, hairlines and status dots as the console, with <b>64px actions and 72px checklist rows</b> so it stays legible in daylight, gloves on.']},
  {g:'Technician', t:'Offline', s:'keeps working', view:'console', mode:'live', stage:'working', eyebrow:'Decision',
    h:'Offline-first: losing signal doesn’t stop the job.',
    b:['Press <b>O</b> (or the Signal button) to drop the signal. The phone says so plainly and the tech keeps checking off steps. Each one <b>saves on the phone</b> with its time.',
      'The console doesn’t guess. Andre is marked <b>Offline with “last seen”</b> and his pin freezes where it was.',
      'Bring the signal back: the queue replays in order and the feed shows <b>when each step really happened</b> and when it synced.']},
  {g:'Technician', t:'Proof', s:'photo + signature', view:'console', mode:'live', stage:'proof', eyebrow:'Decision',
    h:'Proof of work without paperwork.',
    b:['The shipped notes asked for <b>photos before disassembly</b> (“digital pics to forward to MSS, or polaroids”) and <b>a customer signature on your paperwork</b>. Both happen in the app now.',
      'Take the photo, get the signature, <b>Complete job</b>. The phone shows a clear confirmed state; on the console the job turns completed, the count ticks up, the timeline block closes.',
      'Result: <b>47% faster dispatch times</b>, the one confirmed number.']},
  {g:'System', t:'Components', s:'the parts', view:'console', mode:'live', inspect:true, eyebrow:'Craft',
    h:'One system across console and app.',
    b:['The outcome included a <b>modular design system built for future scalability</b>. Here: status chips, crew rows, job cards, KPI tiles, timeline blocks, big buttons, checklist rows.',
      'The console and the phone use the real MSS mark and the navy and cyan from mss1.com, with the same status colors and hairlines.',
      'Component names are labels for this walkthrough.']},
];
$('#steps').innerHTML = STEPS.map((s,i)=>`${i===0||STEPS[i-1].g!==s.g?`<li class="grp">${s.g}</li>`:''}<li><button data-step="${i+1}"><span class="n">${i+1}</span><span class="t">${s.t}<small>${s.s}</small></span></button></li>`).join('');
function renderNote(){ const s=STEPS[S.step-1];
  $$('[data-step]').forEach(b=>b.setAttribute('aria-current', +b.dataset.step===S.step?'step':'false'));
  $('#note').innerHTML = `<div class="eyebrow-r">${s.eyebrow}</div><h2>${s.h}</h2><ul>${s.b.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $('#note').style.animation='none'; void $('#note').offsetWidth; $('#note').style.animation=''; }
function seg(id, attr, val){ $$(`#${id} [${attr}]`).forEach(b=>b.setAttribute('aria-pressed', b.getAttribute(attr)===val)); const on=$(`#${id} [${attr}="${val}"]`), th=$(`#${id} .thumb`); if(on){ th.style.left=on.offsetLeft+'px'; th.style.width=on.offsetWidth+'px'; } }
function setInspect(on){ document.body.classList.toggle('inspect', on); $('#inspect').checked=on; if (on) svgTags(); }
function svgTags(){
  const P=ll=>{ const xy=toXY(ll); return `left:${xy[0].toFixed(0)}px;top:${xy[1].toFixed(0)}px`; };
  const j=BG.jobs.find(x=>x.status==='unassigned'&&x.cust); const r=BG.techs.find(t=>t.id!=='ao'&&t.route&&t.status==='enroute');
  const rp = r ? along(r.id, r.route, .2) : [D.depot.lng, D.depot.lat]; const tp = tech('kt').ll||tech('kt').xy;
  $('#svgtags').innerHTML = `${j?`<span style="${P(j.ll||j.xy)}">JobPin</span>`:''}<span style="${P(tp)}">CrewPin</span><span style="${P(rp)}">RoutePath</span>`; }
function setMode(m){ const s=STEPS[S.step-1]; if (s.view!=='console') m='console';
  if (m==='live' && innerWidth<=640) m = S.step>=5 && S.step<=8 ? 'tech' : 'console'; /* phones: show one surface at a readable size */
  S.mode=m; document.body.classList.remove('m-console','m-tech','m-live'); document.body.classList.add('m-'+m); seg('dev','data-dev',m);
  $$('#dev button').forEach(b=>b.disabled = s.view!=='console'); fit(); requestAnimationFrame(()=>{ tabThumb(); nowLine(); }); }
function setVariant(v){ S.variant=v; seg('ba','data-ba',v); }
function goStep(n, instant=false){
  n=Math.max(1,Math.min(STEPS.length,n)); const s=STEPS[n-1]; S.step=n;
  setInspect(!!s.inspect); setVariant(n===1?'before':'after'); $('#toast')?.classList.remove('on'); $('#push')?.classList.remove('on');
  showView(s.view, instant);
  if (s.stage && (s.stage!==S.stage || n===3)) setStage(s.stage);
  if (['onsite','working','proof'].includes(s.stage)){ S.ph.tab='check'; showT('job', true); }
  else if (s.stage) showT('today', true);
  else if (s.inspect && S.view==='console') showT(S.ph.p==='onsite'?'job':'today', true);
  setMode(s.mode); renderNote(); history.replaceState(null,'','#step-'+n);
}
$('#steps').addEventListener('click', e=>{ const b=e.target.closest('[data-step]'); if(b) goStep(+b.dataset.step); });
$('#ba').addEventListener('click', e=>{ const b=e.target.closest('[data-ba]'); if(b) goStep(b.dataset.ba==='before'?1:3); });
$('#dev').addEventListener('click', e=>{ const b=e.target.closest('[data-dev]'); if(b&&!b.disabled) setMode(b.dataset.dev); });
$('#inspect').addEventListener('change', e=>setInspect(e.target.checked));
document.addEventListener('keydown', e=>{
  if (e.metaKey||e.ctrlKey||e.altKey||e.target.tagName==='INPUT') return;
  const k=e.key.toLowerCase();
  if (k==='arrowright') goStep(S.step+1); else if (k==='arrowleft') goStep(S.step-1);
  else if (/^[1-9]$/.test(k)) goStep(+k);
  else if (k==='n'){ document.body.classList.toggle('notes-off'); setTimeout(fit, 450); }
  else if (k==='i') setInspect(!document.body.classList.contains('inspect'));
  else if (k==='b') goStep(S.variant==='before'?3:1);
  else if (k==='d'){ const o=['console','tech','live']; setMode(o[(o.indexOf(S.mode)+1)%3]); }
  else if (k==='o') setOffline(!S.offline);
  else if (k==='escape'){ if (S.ph.view==='camera'||S.ph.view==='sign') showT('job'); }
  else return;
  e.preventDefault();
});

/* ---------- fit ---------- */
function fit(){
  const c=$('#canvas'); const dims = {console:[1280,844], tech:[414,916], live:[1280+44+414,916]}[S.mode];
  const z = Math.min(1, (c.clientHeight-48)/dims[1], (c.clientWidth-48)/dims[0]);
  const zz = Math.round(z*1000)/1000;
  const sc = $('#scaler');
  sc.style.zoom = '';
  sc.style.transform = 'scale('+zz+')';
  sc.style.transformOrigin = 'center center';
  sc.style.margin = ((zz-1)*dims[1]/2)+'px '+((zz-1)*dims[0]/2)+'px';
  requestAnimationFrame(()=>{ resizeMap(); requestAnimationFrame(resizeMap); });
}
addEventListener('resize', fit); new ResizeObserver(fit).observe($('#canvas'));

/* ---------- init ---------- */
if (new URLSearchParams(location.search).get('notes')==='off') document.body.classList.add('notes-off');
document.fonts.ready.then(()=>{ setVariant('after'); setStage('start'); const m=location.hash.match(/step-(\d)/); goStep(m?+m[1]:1, true); requestAnimationFrame(frame); });
window.__proto = {goStep, S, BG, W, setOffline, assign, job, tech, STEPS};
})();
