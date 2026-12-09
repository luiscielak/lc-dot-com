(() => {
const D = window.PP;
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const money = n => '$' + n.toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
const sw = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const I = {
  cart:`<svg width="17" height="16" viewBox="0 0 18 16"><path d="M1 1.5h2.4l1.9 9h9.2l1.6-6.5H4.4" ${sw}/><circle cx="6.6" cy="14" r="1.3" fill="currentColor"/><circle cx="13.4" cy="14" r="1.3" fill="currentColor"/></svg>`,
  down:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M3 5l4 4 4-4" ${sw}/></svg>`,
  search:`<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="7" cy="7" r="5" ${sw}/><path d="M11 11l3.5 3.5" ${sw}/></svg>`,
  filter:`<svg width="13" height="13" viewBox="0 0 13 13"><path d="M1 1.5h11L7.6 7v4.5L5.4 10V7Z" fill="currentColor"/></svg>`,
  play:`<svg width="20" height="22" viewBox="0 0 20 22"><path d="M3 2l15 9-15 9Z" fill="#fff"/></svg>`,
  check:`<svg width="11" height="11" viewBox="0 0 12 12"><path d="M2.5 6.3l2.4 2.4 4.6-5" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  checkG:`<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.8 8.2l2.1 2.1 4.2-4.5" ${sw}/></svg>`,
  warn:`<svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 4.5v4.2M8 11.2v.1" ${sw}/></svg>`,
  right:`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3 8h10M9 4l4 4-4 4" ${sw}/></svg>`,
  left:`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M13 8H3M7 4L3 8l4 4" ${sw}/></svg>`,
  chevL:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M9 3L5 7l4 4" ${sw}/></svg>`,
  chevR:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M5 3l4 4-4 4" ${sw}/></svg>`,
  x:`<svg width="16" height="16" viewBox="0 0 16 16"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" ${sw} stroke-width="2"/></svg>`,
  edit:`<svg width="13" height="13" viewBox="0 0 14 14"><path d="M2 12h10M2.5 9.5l7-7 2 2-7 7H2.5Z" ${sw} stroke-width="1.5"/></svg>`,
  home:`<svg width="15" height="15" viewBox="0 0 16 16"><path d="M2 7.5L8 2l6 5.5V14H10v-4H6v4H2Z" fill="currentColor"/></svg>`,
  gear:`<svg width="15" height="15" viewBox="0 0 16 16"><circle cx="8" cy="8" r="2.4" ${sw}/><path d="M8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2M3.4 3.4l1.4 1.4M11.2 11.2l1.4 1.4M3.4 12.6l1.4-1.4M11.2 4.8l1.4-1.4" ${sw}/></svg>`,
  ext:`<svg width="12" height="12" viewBox="0 0 12 12"><path d="M7 1.5h3.5V5M10.5 1.5L5.5 6.5M9 7.5v3H1.5V3h3" ${sw} stroke-width="1.5"/></svg>`,
  burger:`<svg width="20" height="20" viewBox="0 0 20 20"><path d="M3 5h14M3 10h14M3 15h14" ${sw}/></svg>`,
  plus:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 2v10M2 7h10" ${sw} stroke-width="2"/></svg>`,
  apps:`<svg width="24" height="24" viewBox="0 0 24 24" fill="#1E7FA0">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${3+c*7}" y="${3+r*7}" width="5" height="5" rx="1.2"/>`).join('')).join('')}</svg>`,
  apps4:`<svg width="26" height="26" viewBox="0 0 26 26" fill="#1E7FA0"><rect x="3" y="3" width="9" height="9" rx="2"/><rect x="14" y="3" width="9" height="9" rx="2"/><rect x="3" y="14" width="9" height="9" rx="2"/><rect x="14" y="14" width="9" height="9" rx="2"/></svg>`,
  dl:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M7 1.5v8M3.5 6L7 9.5 10.5 6M2 12.5h10" ${sw}/></svg>`,
  print:`<svg width="15" height="14" viewBox="0 0 15 14"><path d="M4 4V1.5h7V4M4 10H2V5h11v5h-2M4 8h7v4.5H4Z" ${sw} stroke-width="1.6"/></svg>`,
  tag:`<svg width="14" height="14" viewBox="0 0 14 14"><path d="M1.5 7.2V1.5h5.7l5.3 5.3-5.7 5.7Z" ${sw} stroke-width="1.5"/><circle cx="4.5" cy="4.5" r="1" fill="currentColor"/></svg>`,
  mc:`<svg width="22" height="14" viewBox="0 0 22 14"><circle cx="8" cy="7" r="6" fill="#EB001B"/><circle cx="14" cy="7" r="6" fill="#F79E1B" fill-opacity=".9"/><path d="M11 2.2a6 6 0 0 1 0 9.6 6 6 0 0 1 0-9.6Z" fill="#FF5F00"/></svg>`,
  copy:`<svg width="13" height="13" viewBox="0 0 13 13"><rect x="4" y="4" width="7.5" height="7.5" rx="1.5" ${sw} stroke-width="1.4"/><path d="M2 8.5V2h6.5" ${sw} stroke-width="1.4"/></svg>`,
};
const tagHtml = p => `<span class="tag ${p.tagc}" data-c="ProductTag"><i></i>${p.tag}</span>`;
const acmePrice = p => p.acme ? +(p.list*(1-D.company.discount)).toFixed(2) : p.list;

/* ---------- state ---------- */
const S = {step:1, view:'before', device:'desktop', variant:'after', cart:new Set(), pending:1, wz:{step:1, emails:[]}, peopleTab:'Users', sortAsc:true, statusFilter:'All', drawer:false, modal:false, invited:[]};

/* ---------- shells ---------- */
const DEMO = `<span class="demo-tag" title="Names, companies and photographs are for the prototype">Demo data · stock photos</span>`;
const learnerHdr = (auth=true) => `<header class="hdr" data-c="AppHeader">
  ${auth?`<button class="hbtn cartm" data-act="cart" aria-label="Cart">${I.cart}<span class="badge" data-cartn hidden>0</span></button>`:''}
  <img class="mark" src="assets/pmi-mark.png" alt="PMI"><span class="pt">Partner Platform</span>${DEMO}<span class="sp"></span>
  ${auth?`<button class="hbtn hide-m" data-act="cart" data-c="CartButton">Cart ${I.cart}<span class="badge" data-cartn hidden>0</span></button>
  <button class="hbtn hide-m" data-toast="Account menu isn’t part of this prototype.">${D.user.short} ${I.down}</button>
  <button class="hbtn burger" data-toast="Menu: Home, Settings, Help Guides." aria-label="Menu">${I.burger}</button>`:''}
</header>`;
const learnerSide = () => `<nav class="side" data-c="SideNav">
  <button class="nav back" data-toast="Goes back to myPMI.">${I.chevL} Go back to myPMI</button>
  <button class="nav on" data-go="store">${I.home} Home</button>
  <button class="nav" data-toast="Settings aren’t part of this prototype.">${I.gear} Settings</button>
  <div class="help"><b>Help Guides</b>Visit our help section for guidance and quick solutions.<br><a data-toast="Opens the learner help guide.">Learner ${I.ext}</a></div>
</nav>`;
const footer = () => `<footer class="ftr"><div class="top"><img src="assets/pmi-logo-full.png" alt="Project Management Institute"><img src="assets/pmi-wordmark.png" alt="PMI"></div>
  <div class="links"><span>Privacy</span><span>Sitemap</span><span>Terms of Use</span><span>Purchasing Terms</span><span>Advertising &amp; Sponsorship</span><span>© 2025 Project Management Institute, Inc.</span></div></footer>`;
const adminHdr = () => `<header class="hdr" data-c="AppHeader"><img class="full" src="assets/pmi-logo-full.png" alt="Project Management Institute">${DEMO}<span class="sp"></span>
  <button class="hbtn" data-toast="Account menu isn’t part of this prototype."><span class="avatar">AS</span>Agent Smith ${I.down}</button></header>`;
const adminSide = act => `<nav class="side" data-c="SideNav"><div class="ttl">Partner Platform<br>(Admin)</div>
  ${[['Home','a-home'],['People','a-people'],['Reports','a-reports'],['Product Groups'],['Invoices'],['Settings'],['Logs']].map(([n,g])=>`<button class="nav ${act===n?'on':''}" ${g?`data-go="${g}"`:`data-toast="${n} isn’t part of this prototype."`}>${n}</button>`).join('')}
</nav>`;
const adminView = (id, act, inner) => `<section class="view admin" id="v-${id}">${adminHdr()}<div class="body">${adminSide(act)}<div class="main"><div class="wrap">
  <div class="eyebrow">B2B ${D.company.name} Partner Platform</div>${inner}</div></div></div></section>`;

/* ---------- views ---------- */
const vBefore = () => `<section class="view before" id="v-before"><header class="hdr"><img class="mark" src="assets/pmi-mark.png" alt=""><span class="pt">Before: access by promo code</span><span class="sp"></span><span class="bf-label">${I.warn} Reconstructed from the case study, not a PMI screen</span></header>
<div class="body"><div class="main"><div class="wrap">
  <div class="h1" style="margin-top:6px">Enterprise training ran on consumer promo codes.</div>
  <p style="font:400 15px/22px var(--ui);color:var(--ink-2);margin-top:8px;max-width:720px">The B2C discount model was incompatible with enterprise procurement. Legal wanted security, Sales wanted growth, IT wanted simplicity.</p>
  <div class="flow">
    <div class="node"><div class="ic">${I.tag.replace('width="14" height="14"','width="26" height="26"')}</div><h4>A company gets a code</h4><p>Discounts handed out as consumer promo codes.</p></div>
    <div class="node bad"><div class="ic" style="color:var(--pmi-red)"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M3 7h20v13H3Z M3 7l10 7 10-7" ${sw}/></svg></div><h4>Codes travel</h4><p>Forwarded well beyond the people they were meant for.</p></div>
    <div class="node bad"><div class="ic" style="color:var(--pmi-red)"><svg width="26" height="26" viewBox="0 0 26 26"><circle cx="13" cy="13" r="9" ${sw}/><path d="M4 13h18M13 4c3 3 3 15 0 18M13 4c-3 3-3 15 0 18" ${sw}/></svg></div><h4>Leaked weekly</h4><p>Codes showed up on Reddit and social platforms.</p></div>
    <div class="node bad"><div class="ic" style="color:var(--pmi-red)">${I.cart.replace('width="17" height="16"','width="26" height="24"')}</div><h4>Anyone redeems</h4><p>Most promo-code use was unauthorized.</p></div>
    <div class="node bad"><div class="ic" style="color:var(--pmi-red)"><svg width="26" height="26" viewBox="0 0 26 26"><path d="M3 13s4-7 10-7 10 7 10 7-4 7-10 7S3 13 3 13Z M4 22L22 4" ${sw}/></svg></div><h4>Nobody can see it</h4><p>No insight into employee purchasing. Fraud tickets pile up.</p></div>
  </div>
  <div class="chal">
    <div class="card"><h4>Massive fraud</h4><p>Lost every year to code abuse.</p><div class="num">$650K / yr</div></div>
    <div class="card"><h4>Security</h4><p>Codes leaked weekly on Reddit and social platforms.</p></div>
    <div class="card"><h4>Poor visibility</h4><p>Organizations had no insight into employee purchasing patterns.</p></div>
    <div class="card"><h4>Support overload</h4><p>Teams were overwhelmed with fraud-related tickets.</p></div>
  </div>
  <div class="reframe" data-c="Reframe">
    <div class="q old"><small>The question we were handed</small>“How do we fix promo codes?”</div>
    <div style="color:var(--pmi-purple)">${I.right.replace(/16/g,'28')}</div>
    <div class="q new"><small>The question I asked instead</small>“What’s preventing us from scaling with enterprise clients?”</div>
  </div>
</div></div></div></section>`;

const vSignin = () => `<section class="view" id="v-signin">${learnerHdr(false)}<div class="auth"><div class="card" data-c="DomainSignIn">
  <div class="cobrand"><img class="acme" src="assets/acme-logo.png" alt="Acme Corp."><span class="x">${I.x}</span><img class="pm" src="assets/pmi-mark.png" alt="PMI"></div>
  <h1>Your company’s PMI training, in one place</h1>
  <p class="lead">${D.company.name} has a Partner Platform agreement with PMI. Sign in with your work email to see the memberships, certifications and courses your company offers.</p>
  <div class="field"><label for="email">Work email</label><input class="input" id="email" type="email" autocomplete="off" placeholder="name@company.com" value="">
    <div class="hint idle" id="email-hint">${I.checkG} We’ll check your email domain against your company’s agreement.</div></div>
  <button class="btn btn-primary" id="signin-go" disabled>Continue with company sign-in</button>
  <p class="fine">No promo code needed. Access comes from your company’s verified domain.</p>
</div></div></section>`;

const vConsent = () => `<section class="view" id="v-consent">${learnerHdr(false)}<div class="auth"><div class="card" data-c="ConsentCard">
  <div class="cobrand"><img class="acme" src="assets/acme-logo.png" alt="Acme Corp."><span class="x">${I.x}</span><img class="pm" src="assets/pmi-mark.png" alt="PMI"></div>
  <h1>Share your training progress with ${D.company.name}?</h1>
  <p class="lead">Your company uses this to see who is enrolled and to support your reimbursement. You can change this later in Settings.</p>
  <div class="consent-list">
    <label><input class="cb" type="checkbox" checked><div><b>Enrollments and purchases</b><span>Which products you redeem through the Partner Platform</span></div></label>
    <label><input class="cb" type="checkbox" checked><div><b>Course progress</b><span>Not started, in progress or completed</span></div></label>
    <label><input class="cb" type="checkbox" checked><div><b>Certification status</b><span>Exam scheduled, certified</span></div></label>
  </div>
  <div class="row-btns"><button class="btn btn-secondary" data-toast="You can still use the store. Your company just won’t see your progress.">Not now</button><button class="btn btn-primary" data-go="store">Allow and continue</button></div>
</div></div></section>`;

const productCard = p => `<article class="card pcard" data-c="ProductCard" data-pid="${p.id}" data-name="${p.name.toLowerCase()} ${p.tag.toLowerCase()}">
  <div class="pcard-media"><img src="${p.photo}" alt="${p.alt}" width="1600" height="900"></div>
  <div class="pcard-body">${tagHtml(p)}<h4>${p.name}</h4>
  <p class="desc">${p.desc.replace('…','… ')}<a class="link" data-toast="Product details open on pmi.org.">More Details</a></p>
  <div class="meta" data-c="PriceNote">${p.acme?`<div class="save">${I.tag} Price includes 12% ${D.company.name} discount</div>`:''}
    <div class="price">${money(acmePrice(p))}${p.acme?`<s>${money(p.list)}</s>`:''}</div></div>
  <div class="act"><button class="btn btn-secondary" data-add="${p.id}">${p.cta==='apply'?'Apply Now':`${I.plus} Add to Cart`}</button></div></div>
</article>`;

const vStore = () => `<section class="view" id="v-store">${learnerHdr()}<div class="body">${learnerSide()}<div class="main" id="store-main"><div class="wrap">
  <div class="ptitle">Partner Platform</div>
  <div class="card welcome" data-c="WelcomePanel"><div><h3>Welcome to Your PMI Partner Platform</h3>
    <div class="intro"><img src="assets/acme-logo.png" alt="Acme Corp."><p>On behalf of the entire Learning and Development Team we are thrilled to offer these courses and certifications to all of our global project management staff.</p></div>
    <p style="margin-top:12px">The courses included here will help you reach your goals and continue to deliver amazing results for our customers and partners. Be sure to discuss with your manager your progress as you work through these exciting courses and certifications.</p>
    <p>If you have questions or need assistance getting started please do not hesitate to contact <a class="link" data-toast="Opens an email to your learning team.">learning@company.com</a></p></div>
    <div><div class="player" id="player" data-c="CompanyVideo" role="button" aria-label="Play company welcome video"><img class="poster" src="assets/photos/welcome.jpg" alt="Acme Learning and Development session"><span class="play">${I.play}</span><span class="spin" aria-hidden="true"></span><div class="bar">${I.play.replace('width="20" height="22"','width="10" height="11"')}<i></i><span>1:42</span></div></div>
    <a class="link tr" data-toast="Opens the video transcript.">Video Transcript</a></div></div>
  <div class="redeem-h"><div class="h2">Available to Redeem</div>
    <label class="search" data-c="SearchField"><input id="store-q" placeholder="Search Products" aria-label="Search products"><span class="sbtn">${I.search}</span></label></div>
  <div class="grid" id="grid">${D.products.map(productCard).join('')}<div class="empty" id="empty"><b>No products match “<span></span>”</b><p>Try a name or type, like PMP or course.</p></div></div>
</div>${footer()}</div></div>
<div class="scrim" id="scrim"></div>
<aside class="drawer" id="drawer" data-c="CartDrawer" aria-label="Cart"><div class="dh"><h3>Your cart</h3><button class="x" data-act="close" aria-label="Close">${I.x}</button></div><div class="db" id="cart-body"></div><div class="df" id="cart-foot"></div></aside>
</section>`;

function totals(){
  const items = D.products.filter(p => S.cart.has(p.id));
  const sub = items.reduce((a,p)=>a+p.list,0);
  const mem = S.cart.has('mem') ? items.reduce((a,p)=>a+(p.memberDiscount||0),0) : 0;
  const acme = items.reduce((a,p)=>a+(p.acme?+(p.list*D.company.discount).toFixed(2):0),0);
  const tax = +((sub-mem-acme)*0.08).toFixed(2);
  return {items, sub, mem, acme, tax, total:+(sub-mem-acme+tax).toFixed(2)};
}
const linePrice = p => p.list - (p.acme?+(p.list*D.company.discount).toFixed(2):0) - (S.cart.has('mem')?(p.memberDiscount||0):0);

function renderCart(){
  const t = totals();
  $$('[data-cartn]').forEach(b => { b.hidden = !t.items.length; b.textContent = t.items.length; });
  $$('[data-add]').forEach(b => { const on = S.cart.has(b.dataset.add); b.classList.toggle('incart', on);
    const p = D.products.find(x=>x.id===b.dataset.add);
    b.innerHTML = on ? `<span class="ck">${I.check}</span> In Cart` : (p.cta==='apply'?'Apply Now':`${I.plus} Add to Cart`); });
  $('#cart-body').innerHTML = t.items.length ? t.items.map(p=>`<div class="line"><img class="thumb" src="${p.photo}" alt=""><div><b>${p.name}</b><span>${p.sub}</span><br><button class="rm" data-rm="${p.id}">Remove</button></div>
      <div class="r"><b>${money(linePrice(p))}</b>${linePrice(p)!==p.list?`<s>${money(p.list)}</s>`:''}</div></div>`).join('') + `
    <div class="totals" data-c="PriceBreakdown"><div><span>Subtotal</span><span>${money(t.sub)}</span></div>
      ${t.mem?`<div class="disc"><span>PMI Member Discount</span><span>-${money(t.mem)}</span></div>`:''}
      ${t.acme?`<div class="disc"><span>${D.company.name} Discount</span><span>-${money(t.acme)}</span></div>`:''}
      <div><span>Tax (8%)</span><span>${money(t.tax)}</span></div>
      <div class="tot"><span>Order Total</span><b>${money(t.total)}</b></div></div>
    <div class="pay">${I.mc} ${D.user.card}</div>`
    : `<div class="none"><b>Your cart is empty</b><p>Add something your company offers.</p></div>`;
  $('#cart-foot').innerHTML = `<button class="btn btn-primary" id="place" ${t.items.length?'':'disabled'}>Place order</button><p class="note2">You’ll get a receipt with everything your expense system needs.</p>`;
}

const vReceipt = () => `<section class="view" id="v-receipt">${learnerHdr()}<div class="body"><div class="main"><div class="wrap narrow rc" id="rc"></div>${footer()}</div></div></section>`;
function renderReceipt(){
  const t = totals(), u = D.user;
  $('#rc').innerHTML = `<div class="rc-grid"><div>
    <div class="rc-top"><h1>Thanks for your order, ${u.first}!</h1></div>
    <div class="ord">Order # CAN-ORD-15-000209981</div>
    <p class="em">An order confirmation email has been sent to <b>${u.email}</b><br>If you do not receive the email, please check your spam/junk folder.</p>
    <dl class="kv"><dt>Date Ordered:</dt><dd>30 Apr 2025</dd><dt>Order Total:</dt><dd>${money(t.total)}</dd>
      <dt>Payment Method:</dt><dd><span class="mc">${I.mc}</span> ${u.card}</dd><dt>Account Name:</dt><dd>${u.account}</dd>
      <dt>Account ID:</dt><dd>${u.accountId}</dd><dt>Ordered by:</dt><dd>${u.full}</dd><dt>Billing Address:</dt><dd>${u.address.join('<br>')}</dd></dl>
    <div class="access"><h3>Access Your Items</h3><div class="two">
      <div><p>Get started with your newly purchased products</p><button class="btn btn-primary" data-go="store">Return to Partner Platform</button></div>
      <div><p>View your orders or purchase additional products</p><button class="btn btn-secondary" data-toast="Order history isn’t part of this prototype.">Go to Orders</button></div></div></div>
  </div><div>
    <div class="rc-top" style="justify-content:flex-end;margin-bottom:14px"><div class="btns"><button class="btn btn-secondary" data-toast="Downloads the receipt as a PDF for expense reports.">${I.dl} Download PDF</button><button class="btn btn-secondary" data-toast="Opens the print dialog.">${I.print} Print Order</button></div></div>
    <div class="card receipt" id="receipt" data-c="OrderReceipt"><h3>Order Receipt</h3><div class="cnt">${t.items.length} Items ordered</div>
      ${t.items.map(p=>`<div class="it"><div><b>${p.name}</b><br>${p.sub}</div><div class="r">${money(linePrice(p))}${linePrice(p)!==p.list?`<s>${money(p.list)}</s>`:''}</div></div>`).join('')}
      <div class="sum"><div><span>Subtotal</span><span>${money(t.sub)}</span></div>${t.mem?`<div><span>PMI Member Discount</span><span>-${money(t.mem)}</span></div>`:''}
      ${t.acme?`<div><span>${D.company.name} Discount</span><span>-${money(t.acme)}</span></div>`:''}<div><span>Tax (8%)</span><span>${money(t.tax)}</span></div>
      <div class="tot"><span>Order Total</span><b>${money(t.total)}</b></div></div></div>
    <div class="help-card"><h3>Have questions?</h3><p>We are here to help. Contact Customer care.</p><button class="btn btn-secondary" data-toast="Opens PMI customer care.">Contact Us Now</button></div>
  </div></div>`;
}

const A = D.agreement;
const statCard = (l, v, cls='') => `<div class="card stat ${cls}" data-c="StatCard"><div class="l">${l}</div><div class="v">${v}</div></div>`;
const vHome = () => adminView('a-home','Home', `<div class="h1" style="font-size:28px">Home</div>
  <div class="crumbs"><a class="link" data-toast="All agreements list isn’t part of this walkthrough.">All Agreements</a>${I.chevR}<span>${A.crumb}</span></div>
  <div class="agr"><div><h2>Agreement ID: ${A.id}</h2><a class="edit" data-toast="Lets the admin name the agreement.">${I.edit} Add Agreement Name</a></div><button class="btn btn-primary" data-act="wizard" style="height:44px">Add People</button></div>
  <div class="contact"><div><div class="lbl">Your Point of Contact:</div><b>${A.poc}</b> ${A.phone}, <a class="link">${A.email}</a><br><a class="edit" data-toast="Edit point of contact.">${I.edit} Edit Point of Contact</a></div>
    <div><div class="lbl">Your Platform Link:</div><a class="link">${A.link}</a><br><a class="edit" data-act="copy">${I.copy} Copy Link</a></div></div>
  <div class="stats">${statCard('Status',`<span class="dot-ok">${I.check}</span> ${A.status}`,'good')}${statCard('Created',A.created)}${statCard('Expires',A.expires)}
    ${statCard('Payment Arrangement',A.payment)}${statCard('Total Spend',A.spend)}${statCard('Total Savings',A.savings)}${statCard('Total Registered Users',A.users)}${statCard('Total Products Enrolled',A.enrolled)}</div>
  <div class="card panel2" data-c="DataTable"><div class="ph"><h3>Product Details</h3><p>Review the details, pricing, and redemption totals of all products available in this deal.</p></div>
    <table class="tbl"><thead><tr><th>SKU</th><th>Product Name ↑</th><th>Discount</th><th class="num">Estimated Quantity</th><th class="num">Redeemed</th><th class="num">Total Spent</th></tr></thead>
    <tbody>${D.productRows.map(r=>`<tr><td>${r[0]}</td><td class="nm">${r[1]}</td><td>${r[2]}</td><td class="num">${r[3]}</td><td class="num">${r[4]}</td><td class="num">${r[5]}</td></tr>`).join('')}</tbody></table></div>`);

const ADMINS = [['Agent Smith','agent.smith@company.com','Super admin'],['John Smith','john.smith@pmi.org','Point of contact'],['Dana Wells','dwells@company.com','Admin']];
const vPeople = () => adminView('a-people','People', `<div class="h1" style="font-size:28px">People</div>
  <div class="stats">${statCard('Total Registered Users',A.users)}${statCard('Administrators',3)}<div class="card stat" data-c="StatCard"><div class="l">Pending Invites</div><div class="v" id="pending">${S.pending}</div></div></div>
  <div class="card panel2" data-c="DataTable"><div class="tabs" data-c="Tabs" id="ptabs">${['Users','Administrators','PMI Internal'].map(t=>`<button class="${t==='Users'?'on':''}" data-ptab="${t}">${t}</button>`).join('')}</div>
    <div class="toolbar"><label class="search" data-c="SearchField"><input id="people-q" placeholder="Search by name or email address"><span class="sbtn">${I.search}</span></label>
      <button class="filters" data-toast="Filter by country, product group or registration.">${I.filter} Filters ${I.down}</button><span class="sp"></span>
      <button class="btn btn-secondary" data-toast="Downloads the people list as .csv.">Download .csv</button><button class="btn btn-primary" data-act="wizard">Add People</button></div>
    <table class="tbl" id="ptable"></table></div>`);
function renderPeople(){
  const q = ($('#people-q')?.value||'').toLowerCase();
  if (S.peopleTab==='Users'){
    let rows = [...S.invited.map(e=>[e.split('@')[0],e,'—','—','All Products (Agreement ID: C003009-006278)','Invite pending','Today','Agent Smith', true]), ...D.people];
    rows = rows.filter(r => (r[0]+r[1]).toLowerCase().includes(q));
    rows.sort((a,b)=> (S.sortAsc?1:-1) * a[0].localeCompare(b[0]));
    $('#ptable').innerHTML = `<thead><tr><th class="sort" data-sort>Name <span class="ar">${S.sortAsc?'↑':'↓'}</span></th><th>Country / Region</th><th>Product Group(s)</th><th>Registration</th><th>Invited By</th></tr></thead>
      <tbody>${rows.map(r=>`<tr${r[8]?' style="animation:fadeUp .4s var(--ease)"':''}><td class="nm"><a class="link">${r[0]}</a><span class="s">${r[1]}</span><span class="s">ID: ${r[2]}</span></td><td>${r[3]}</td><td>${r[4]}</td>
        <td>${r[5].startsWith('Domain')?`<span class="pill dom">${r[5]}</span>`:r[8]?`<span class="pill">${r[5]}</span>`:r[5]}<span class="s" style="margin-top:4px">${r[6]}</span></td><td>${r[7]}</td></tr>`).join('') || `<tr class="empty-row"><td colspan="5"><b>No people match “${q}”</b><p>Try another name or email.</p></td></tr>`}</tbody>`;
  } else if (S.peopleTab==='Administrators'){
    $('#ptable').innerHTML = `<thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>${ADMINS.filter(r=>(r[0]+r[1]).toLowerCase().includes(q)).map(r=>`<tr><td class="nm">${r[0]}</td><td>${r[1]}</td><td><span class="pill">${r[2]}</span></td></tr>`).join('')}</tbody>`;
  } else {
    $('#ptable').innerHTML = `<thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody><tr><td class="nm">John Smith</td><td>john.smith@pmi.org</td><td><span class="pill">PMI account manager</span></td></tr></tbody>`;
  }
}

const vReports = () => adminView('a-reports','Reports', `<div class="h1" style="font-size:28px">Reports</div>
  <div class="tabs big" data-c="Tabs">${D.reportTabs.map((t,i)=>`<button class="${i?'':'on'}" data-rtab>${t}</button>`).join('')}</div>
  <div id="rep-over"><div class="agr" style="margin-top:20px;align-items:center"><h2 style="font-size:22px">Overview</h2><button class="btn btn-primary" data-toast="Downloads this report as .csv.">Download .csv</button></div>
    <div class="tabs small" data-c="Tabs">${['All Time','This Month','Previous Month','Custom Date Range'].map((t,i)=>`<button class="${i?'':'on'}" data-time>${t}</button>`).join('')}</div>
    <div class="stats" style="margin-top:14px">${statCard('Total Registered Users',D.reportStats.users)}${statCard('Total Spent',D.reportStats.spent)}${statCard('Total Products',D.reportStats.products)}</div>
    ${D.reportGroups.map(g=>`<div class="card panel2" data-c="DataTable"><div class="ph"><h3>${g.title}</h3><p>${g.blurb}</p></div><table class="tbl"><thead><tr>${g.cols.map((c,i)=>`<th class="${i?'num':''}">${c}${i===1?' ↓':''}</th>`).join('')}</tr></thead>
      <tbody>${g.rows.map(r=>`<tr class="${r[1]==='EL034'?'click':''}" ${r[1]==='EL034'?'data-go="a-detail"':''}><td class="nm">${r[1]==='EL034'?`<a class="link">${r[0]}</a>`:r[0]}<span class="s">SKU: ${r[1]}</span></td>${r.slice(2).map(c=>`<td class="num">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`).join('')}
  </div>`);

const DT = D.detail;
const vDetail = () => {
  const pct = Math.round(DT.enrolled/DT.total*100), C = 2*Math.PI*78;
  return adminView('a-detail','Reports', `<div class="h1" style="font-size:28px">Reports</div>
  <div class="tabs big" data-c="Tabs">${D.reportTabs.map((t,i)=>`<button class="${i===1?'on':''}" data-rtab>${t}</button>`).join('')}</div>
  <button class="back-btn" data-go="a-reports">${I.chevL} Back to overview</button>
  <div class="h2" style="font-size:22px;margin-top:18px">${DT.name}<span class="sku">SKU: ${DT.sku}</span></div>
  <div class="tabs small" data-c="Tabs">${['All Time','This Month','Previous Month','Custom Date Range'].map((t,i)=>`<button class="${i?'':'on'}" data-time>${t}</button>`).join('')}</div>
  <div class="dgrid">${statCard('Total Spent',DT.spent)}${statCard('Enrolled',DT.enrolled)}
    <div class="card" style="grid-row:span 2;padding:16px 18px" data-c="StatusBreakdown"><h3 style="font:600 15px/20px var(--ui)">Course breakdown by status</h3><p style="font-size:12.5px;color:var(--ink-2)">${DT.enrolled} users have enrolled</p>
      <table class="tbl brk" style="margin-top:8px"><thead><tr><th style="padding-left:0">Course Status</th><th class="num">Total</th><th>Total Percent</th></tr></thead><tbody>
      ${DT.status.map(([s,n])=>`<tr><td style="padding-left:0"><span class="pill ${s==='In Progress'?'prog':s==='Completed'?'done':''}">${s}</span></td><td class="num nm">${n}</td><td><div class="meter"><i><b data-w="${Math.round(n/DT.enrolled*100)}" style="width:0"></b></i><span>${Math.round(n/DT.enrolled*100)}%</span></div></td></tr>`).join('')}</tbody></table></div>
    <div class="card avail" style="padding:16px 18px" data-c="AvailabilityDonut"><h3 style="font:600 15px/20px var(--ui)">Product availability</h3><p style="font-size:12.5px;color:var(--ink-2)"><b>${pct}%</b> have been enrolled</p>
      <div class="donut-wrap"><svg width="190" height="190" viewBox="0 0 190 190"><circle cx="95" cy="95" r="78" fill="none" stroke="#EAEAEC" stroke-width="16"/>
        <circle id="donut" cx="95" cy="95" r="78" fill="none" stroke="url(#dg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C}" transform="rotate(-90 95 95)" data-off="${C*(1-DT.enrolled/DT.total)}"/>
        <defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#47C1E0"/><stop offset="1" stop-color="#1E86AB"/></linearGradient></defs></svg>
        <div class="donut-c"><div class="big">${DT.enrolled}<small>/${DT.total}</small></div><div class="av">${DT.total-DT.enrolled} Available</div></div>
        <span class="legend" style="right:calc(50% - 170px);top:14px"><i style="background:#1E86AB"></i><b>${DT.enrolled}</b> Enrolled</span>
        <span class="legend" style="left:calc(50% - 170px);bottom:14px"><i style="background:#CFCFD4"></i><b>${DT.total-DT.enrolled}</b> Available</span></div></div>
  </div>
  <div class="card panel2" data-c="DataTable"><div class="ph"><h3>People enrolled in this course</h3></div>
    <div class="toolbar" style="padding-top:4px"><label class="search" data-c="SearchField"><input id="det-q" placeholder="Search by name or email address"><span class="sbtn">${I.search}</span></label>
      <div style="position:relative"><button class="filters" id="fstatus">${I.filter} <span>Filter by status</span> ${I.down}</button>
        <div id="fmenu" class="card" style="position:absolute;top:30px;left:0;z-index:5;padding:6px;min-width:170px;display:none">${['All','Not Started','In Progress','Completed'].map(s=>`<button data-fs="${s}" style="display:block;width:100%;text-align:left;padding:8px 10px;border-radius:4px;font:500 13px var(--ui)">${s}</button>`).join('')}</div></div></div>
    <table class="tbl" id="dtable"></table></div>`);
};
function renderDetail(){
  const q = ($('#det-q')?.value||'').toLowerCase();
  const rows = DT.people.filter(r => (S.statusFilter==='All'||r[3]===S.statusFilter) && (r[0]+r[2]).toLowerCase().includes(q));
  $('#dtable').innerHTML = `<thead><tr><th>Name</th><th>Email Address</th><th>Course Status</th><th>Progress Completed</th><th>Order Date ↓</th></tr></thead><tbody>
    ${rows.map(r=>`<tr><td class="nm">${r[0]}<span class="s">ID: ${r[1]}</span></td><td>${r[2]}</td><td><span class="pill ${r[3]==='In Progress'?'prog':r[3]==='Completed'?'done':''}">${r[3]}</span></td>
      <td><div class="meter" data-c="ProgressMeter"><i><b style="width:${r[4]}%"></b></i><span>${r[4]}%</span></div></td><td>${r[5]}</td></tr>`).join('') || `<tr class="empty-row"><td colspan="5"><b>No people match this filter</b><p>Clear search or choose another status.</p></td></tr>`}</tbody>`;
  $('#fstatus span').textContent = S.statusFilter==='All' ? 'Filter by status' : S.statusFilter;
}
function animateDetail(){
  const d = $('#donut'); if (!d) return; d.style.strokeDashoffset = d.getAttribute('stroke-dasharray');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ d.style.strokeDashoffset = d.dataset.off; $$('#v-a-detail .meter b[data-w]').forEach(b=>b.style.width=b.dataset.w+'%'); }));
}

/* wizard */
const modalHtml = () => `<div class="modal" id="modal" data-c="AddPeopleWizard"><div class="mscrim" data-act="wclose"></div><div class="sheet">
  <button class="x mx" data-act="wclose" aria-label="Close">${I.x}</button>
  <div class="stepper" id="stepper" data-c="Stepper"></div><div class="wz" id="wz"></div></div></div>`;
function renderWizard(){
  const st = S.wz.step, names = ['Select Agreement','Select Products','Invite People'];
  $('#stepper').innerHTML = names.map((n,i)=>`<div class="st ${i+1===st?'cur':''} ${i+1<st?'done':''}"><span class="c">${i+1<st?I.check:i+1}</span>${n}</div>`).join('');
  if (st===4) $('#stepper').innerHTML = names.map(n=>`<div class="st done"><span class="c">${I.check}</span>${n}</div>`).join('');
  const wz = $('#wz');
  if (st===1) wz.innerHTML = `<div class="wz-in"><h2>First, select which training program to add users to.</h2><h4>Active agreements</h4>
    ${D.agreements.map((a,i)=>`<div class="card opt" data-c="AgreementOption"><span class="oi">${I.apps}</span><div class="ob"><div class="t">${a.id} <span>(${a.n} Products)</span></div>
      Payment Arrangement: <b>${a.pay}</b><br>Created: ${a.created} | Expires: ${a.expires}<br><a class="link" data-more style="font-size:12px">+ Show ${a.n} Products</a>
      <div class="more">PMI® Membership<br>Project Management Professional (PMP)®</div></div><button class="btn btn-secondary" data-wnext>Select &amp; Proceed ${I.right}</button></div>`).join('')}</div>`;
  if (st===2) wz.innerHTML = `<div class="wz-in"><h2>Which products do you want to grant access to?</h2><p class="center" style="margin-bottom:12px">Enable users to access <b>all products</b></p>
    <div class="card opt" data-c="AgreementOption"><span class="oi">${I.apps4}</span><div class="ob"><div class="t">All Products <span>(6 Products)</span></div>Choose this option to grant access to <b>all 6 available training products</b><br><a class="link" data-more style="font-size:12px">+ Show 6 Products</a>
      <div class="more">${D.products.map(p=>p.name).join('<br>')}</div></div><button class="btn btn-secondary" data-wnext>Select All Products ${I.right}</button></div>
    <div class="or">Or, give users access to <b>specific products</b> by using product groups</div>
    <div class="center"><button class="btn btn-secondary" data-toast="Product groups let admins bundle specific products for a team.">${I.plus} New Product Group</button></div>
    <div class="center" style="margin-top:26px"><button class="btn btn-ghost" data-wback>${I.left} Go Back</button></div></div>`;
  if (st===3){ wz.innerHTML = `<div class="wz-in inv"><h2>Choose who to invite to <b>All Products</b> by email.</h2>
    <div class="field" style="margin-top:0"><label for="inv">Email Address</label><input class="input" id="inv" placeholder="" autocomplete="off"><div class="chips" id="chips"></div>
    <p class="help">Include multiple, comma-separated emails to invite more than one person at a time.</p></div>
    <p class="csv">Or use <a class="link" data-toast="Downloads the invite template.">this template</a> and <a class="link" data-toast="Opens a file picker for the .csv.">upload a .csv file</a>.</p>
    <div class="row-btns"><button class="btn btn-secondary" data-wback>${I.left} Go Back</button><button class="btn btn-primary" id="invite" disabled>Invite New User</button></div></div>`; renderChips(); }
  if (st===4){ const n = S.wz.emails.filter(okEmail).length; wz.innerHTML = `<div class="wz-in success"><div class="big-ok"><svg width="30" height="30" viewBox="0 0 30 30"><path d="M8 15.5l4.6 4.6L22.5 10" fill="none" stroke="#348330" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <h2 style="margin-top:18px">${n} ${n===1?'invite':'invites'} sent</h2><p class="center" style="color:var(--ink-2)">They’ll get an email to join ${D.company.name}’s Partner Platform with access to All Products.</p>
    <div class="center" style="margin-top:24px"><button class="btn btn-primary" data-act="wdone">Back to People</button></div></div>`; }
}
const okEmail = e => /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(e);
function renderChips(){
  const c = $('#chips'); if (!c) return;
  c.innerHTML = S.wz.emails.map((e,i)=>`<span class="chipx ${okEmail(e)?'':'badc'}" title="${okEmail(e)?'':'Check this email address'}">${e}<button data-chip="${i}" aria-label="Remove">${I.x.replace('width="16" height="16"','width="10" height="10"')}</button></span>`).join('');
  const valid = S.wz.emails.length && S.wz.emails.every(okEmail);
  $('#invite').disabled = !valid;
  $('#invite').textContent = S.wz.emails.length>1 ? `Invite ${S.wz.emails.length} New Users` : 'Invite New User';
  $('#inv').classList.toggle('err', S.wz.emails.some(e=>!okEmail(e)));
}
function openWizard(step=1){ S.modal = true; S.wz = {step, emails:[]}; renderWizard(); $('#modal').classList.add('on'); }
function closeWizard(){ S.modal = false; $('#modal')?.classList.remove('on'); }

/* ---------- before sub-flow: the old B2C promo-code workflow (all reconstructed, all demo data) ---------- */
const CODE = 'ACMEPM12';
const OBADGE = `<span class="bf-label">${I.warn} Reconstructed from the case study, not a PMI screen</span>`;
const obWrap = (id, cls, inner, fact) => `<section class="view ob ${cls}" id="v-${id}"><div class="ob-in">${inner}</div>
<div class="ob-foot" data-c="BeforeFooter">${OBADGE}<span class="ob-fact"><b>Case study:</b> ${fact}</span><span class="ob-demo">Demo data</span></div></section>`;

const HOPS = [
  ['All Staff at Acme', 'The original email, sent to everyone.'],
  ['A personal inbox', 'Forwarded “so I have it at home.”'],
  ['A study group chat', 'Pasted in for the people prepping together.'],
  ['A friend at another company', 'Forwarded: “this works, try it.”'],
  ['A public forum', 'Posted for anyone to use.'],
];
const vbMail = () => obWrap('b-mail','ob-mail',`
<div class="m-top"><span class="m-logo"><svg width="22" height="16" viewBox="0 0 22 16"><rect x="1" y="1" width="20" height="14" rx="1.5" fill="#fff" stroke="#5B6B7C"/><path d="M1.5 1.8L11 9l9.5-7.2" fill="none" stroke="#5B6B7C"/></svg>Mail</span>
  <span class="m-search">Search mail</span><span class="sp"></span><span class="m-me">employee@acme.example</span></div>
<div class="m-body">
  <aside class="m-folders"><button class="m-compose" data-toast="Compose isn’t part of this reconstruction.">Compose</button>
    <a class="on">Inbox <b>3</b></a><a>Starred</a><a>Sent</a><a>Drafts</a><a>Spam</a></aside>
  <div class="m-list">
    <div class="m-row on"><b>Learning &amp; Development</b><span class="m-subj">PMI discount code for our team <i id="fwdn" hidden></i></span><small>9:12 AM</small></div>
    <div class="m-row"><b>IT Helpdesk</b><span class="m-subj">Your password expires in 5 days</span><small>Mon</small></div>
    <div class="m-row"><b>Facilities</b><span class="m-subj">Office closed for the holiday</span><small>Mon</small></div>
  </div>
  <div class="m-read" data-c="PromoEmail">
    <h2>PMI discount code for our team</h2>
    <div class="m-from"><span class="m-av">L</span><div><b>Learning &amp; Development</b> <span>&lt;learning@acme.example&gt;</span><br><small>to All Staff</small></div><span class="m-date">9:12 AM</span></div>
    <div class="m-text"><p>Hi everyone,</p>
      <p>PMI is giving Acme employees <b>12% off</b> courses and certifications. Enter this code at checkout on the PMI store:</p>
      <div class="m-code" data-c="PromoCode">${CODE}</div>
      <p>Please keep this code inside Acme.</p><p>Thanks,<br>The L&amp;D Team</p></div>
    <div class="m-actions"><button class="m-btn" data-toast="Reply isn’t part of this reconstruction.">Reply</button><button class="m-btn pri" id="fwd-btn">Forward</button></div>
  </div>
  <aside class="m-trail" data-c="ForwardTrail"><h4>Where this email went</h4><ol id="trail"></ol>
    <button class="ob-next" id="trail-next" data-bnext hidden>See where it ended up ${I.right}</button></aside>
</div>`, 'Discounts were handed out as consumer promo codes, and codes traveled well beyond the people they were meant for.');

const obStoreHdr = () => `<div class="s-top"><img src="assets/pmi-mark.png" alt=""><b>Store</b>
  <nav><a>Certifications</a><a>Courses</a><a>Membership</a><a>Books</a></nav><span class="sp"></span><a>Sign in</a><a class="s-cart">Cart (1)</a></div>
<div class="s-crumb"><span>1. Cart</span>›<span class="on">2. Checkout</span>›<span>3. Confirmation</span></div>`;
const CK = {
  'b-checkout': {name:'Tebo Irving', email:'tebo.irving@personalmail.example', country:'United States', prod:'Introduction to Project Management™', sub:'Online course', price:129, pre:'', outsider:false},
  'b-outsider': {name:'Sam Lee', email:'sam.lee@othermail.example', country:'Canada', prod:'Project Management Professional (PMP)®', sub:'Certification', price:600, pre:CODE, outsider:true},
};
const vbCheckout = (id) => { const c = CK[id]; return obWrap(id,'ob-store',`${obStoreHdr()}
<div class="s-body">
  <div class="s-left">
    <h1>Checkout</h1>
    <table class="s-cartt" data-c="ConsumerCart"><thead><tr><th>Item</th><th>Qty</th><th>Price</th></tr></thead>
      <tbody><tr><td><b>${c.prod}</b><br><small>${c.sub}</small></td><td>1</td><td>${money(c.price)}</td></tr></tbody></table>
    <fieldset class="s-bill" data-c="GuestCheckout"><legend>Billing information <small>(checking out as guest)</small></legend>
      <label>Full name<input value="${c.name}" readonly></label><label>Email<input value="${c.email}" readonly></label>
      <label>Country<input value="${c.country}" readonly></label><label>Card<input value="•••• •••• •••• 4242 (demo)" readonly></label></fieldset>
    <div class="s-knows ${c.outsider?'alarm':''}" data-c="WhatTheStoreKnows"><h4>What the store knows about this buyer</h4>
      <dl><dt>Name</dt><dd>${c.name}</dd><dt>Email</dt><dd>${c.email}</dd><dt>Employer</dt><dd class="q">Not asked</dd><dt>Company agreement</dt><dd class="q">None</dd><dt>Who issued the code</dt><dd class="q">Unknown</dd></dl>
      ${c.outsider?`<p class="s-warn">${I.warn} This buyer has never worked at Acme. Nothing here can tell.</p>`:''}</div>
  </div>
  <aside class="s-sum" id="${id}-sum" data-c="OrderSummary"><h3>Order summary</h3>
    <div class="s-line"><span>Subtotal</span><span>${money(c.price)}</span></div>
    <label class="s-promo">Promo code${c.outsider?' <small>(pasted from the forum)</small>':''}<span><input id="${id}-code" value="${c.pre}" placeholder="Enter code" autocomplete="off" spellcheck="false"><button class="s-apply" data-apply="${id}">Apply</button></span></label>
    ${c.outsider?'':`<a class="s-paste" data-paste="${id}">Paste the code from the email</a>`}
    <div class="s-msg" id="${id}-msg"></div>
    <div class="s-line disc" id="${id}-disc" hidden><span>Promo ${CODE} (12%)</span><span>−${money(+(c.price*.12).toFixed(2))}</span></div>
    <div class="s-line tot"><span>Total</span><span id="${id}-tot">${money(c.price)}</span></div>
    <button class="s-place" data-place="${id}">Place order</button>
    <small class="s-fine">Demo prices. By placing your order you agree to the terms of sale.</small>
  </aside>
</div>`, id==='b-checkout'
  ? 'The B2C discount model was incompatible with enterprise procurement.'
  : 'Most promo-code use was unauthorized: about $650K a year lost to code abuse.'); };

const COMMENTS = [
  ['demo_user_02','Just used it for an online course. Still works.', 41],
  ['demo_user_03','Worked on the PMP exam fee too. Thanks!', 28],
  ['demo_user_04','Does it stack with membership pricing?', 9],
  ['demo_user_05','Shared it in our study group. Get it before it dies.', 17],
];
const vbForum = () => obWrap('b-forum','ob-forum',`
<div class="f-top"><span class="f-logo"><i></i>StudyBoard</span><span class="f-search">Search StudyBoard</span><span class="sp"></span><a>Log in</a><a class="f-join">Sign up</a></div>
<div class="f-body">
  <div class="f-main">
    <div class="f-crumb">StudyBoard › <b>Certifications &amp; exams</b></div>
    <article class="f-post" data-c="PublicPost">
      <div class="f-vote"><button data-vote="1" aria-label="Upvote">▲</button><b id="vote">248</b><button data-vote="-1" aria-label="Downvote">▼</button></div>
      <div class="f-pc"><div class="f-meta">Posted by <b>demo_user_01</b> · 3 days ago</div>
        <h2>[Working] 12% off PMI courses and certifications, code inside</h2>
        <p>Got this from a friend’s work email. Works on the regular PMI store, just paste it at checkout.</p>
        <button class="f-spoil" id="spoil" data-c="LeakedCode"><span class="f-hide">Click to reveal code</span><span class="f-show">${CODE}</span></button>
        <div class="f-acts"><span>64 comments</span><span>Share</span><span>Save</span><button class="f-copy" id="copycode" hidden>Copy code</button></div></div>
    </article>
    <div class="f-comments">${COMMENTS.map(([u,t,n])=>`<div class="f-c"><span class="f-av">${u.slice(-2)}</span><div><div class="f-meta"><b>${u}</b> · 2 days ago</div><p>${t}</p><div class="f-meta">▲ ${n} · Reply</div></div></div>`).join('')}</div>
  </div>
  <aside class="f-side"><div class="f-card"><h4>About this board</h4><p>Study tips, exam prep and deals for project management certifications. Demo board, not a real site.</p></div>
    <div class="f-card" data-c="WeeklyLeaks"><h4>More code threads</h4>
      <a><b>New PMI code (the old one died)</b><small>1 week ago</small></a><a><b>Any working PMI discount codes?</b><small>2 weeks ago</small></a>
      <a><b>PMI promo code megathread</b><small>3 weeks ago</small></a><a><b>Code for CAPM, works today</b><small>4 weeks ago</small></a></div></aside>
</div>`, 'Codes leaked weekly on Reddit and social platforms.');

const EXPORT = [ // all demo
  ['Wk 1','DEMO-1001','Introduction to Project Management™',129],['Wk 1','DEMO-1002','Project Management Professional (PMP)®',600],
  ['Wk 1','DEMO-1003','PMI Study Hall™ Plus',360],['Wk 2','DEMO-1004','Introduction to Project Management™',129],
  ['Wk 2','DEMO-1005','Certified Associate in Project Management (CAPM)®',600],['Wk 2','DEMO-1006','Project Management Professional (PMP)®',600],
  ['Wk 2','DEMO-1007','PMI Basics of Disciplined Agile® Online Course',129],['Wk 3','DEMO-1008','Project Management Professional (PMP)®',600],
  ['Wk 3','DEMO-1009','PMI Study Hall™ Plus',360],['Wk 3','DEMO-1010','Introduction to Project Management™',129],
  ['Wk 4','DEMO-1011','Certified Associate in Project Management (CAPM)®',600],['Wk 4','DEMO-1012','Project Management Professional (PMP)®',600],
  ['Wk 4','DEMO-1013','PMI Basics of Disciplined Agile® Online Course',129],['Wk 4','DEMO-1014','PMI Study Hall™ Plus',360],
];
const vbAdmin = () => obWrap('b-admin','ob-sheet',`
<div class="x-top"><span class="x-file"><svg width="18" height="20" viewBox="0 0 18 20"><path d="M2 1h10l4 4v14H2Z" fill="#fff" stroke="#3F7A4E"/><path d="M5 9h8M5 12h8M5 15h8M8 7v10" stroke="#3F7A4E"/></svg>promo_code_usage_export.csv</span>
  <span class="x-menu">File&nbsp;&nbsp;Edit&nbsp;&nbsp;View&nbsp;&nbsp;Insert&nbsp;&nbsp;Format&nbsp;&nbsp;Data</span><span class="sp"></span><span class="x-who">Opened by the Acme training admin</span></div>
<div class="x-fx"><span>G<b id="x-ref">1</b></span><i>fx</i><span id="x-val">Buyer</span></div>
<div class="x-body">
  <div class="x-gridwrap" data-c="UsageExport"><table class="x-grid"><thead><tr><th></th>${'ABCDEFG'.split('').map(l=>`<th>${l}</th>`).join('')}</tr></thead><tbody>
    <tr class="x-h"><td>1</td><td>Week</td><td>Order ID</td><td>Promo code</td><td>Product</td><td>List price</td><td>Discount</td><td class="x-b">Buyer</td></tr>
    ${EXPORT.map((r,i)=>`<tr data-xrow="${i+2}"><td>${i+2}</td><td>${r[0]}</td><td>${r[1]}</td><td>${CODE}</td><td>${r[2]}</td><td>${money(r[3])}</td><td>${money(+(r[3]*.12).toFixed(2))}</td><td class="x-b">(not provided)</td></tr>`).join('')}
    <tr class="x-t"><td>${EXPORT.length+2}</td><td colspan="2"><b>Redemptions: ${EXPORT.length}</b></td><td></td><td></td><td></td><td></td><td class="x-b"></td></tr>
  </tbody></table></div>
  <aside class="x-side" data-c="AdminQuestions"><h4>What the admin needs to know</h4>
    <ul><li><span>?</span>Which of these orders are our people?</li><li><span>?</span>Who actually finished a course?</li><li><span>?</span>Did any of this leave the company?</li></ul>
    <div class="x-answer" id="x-answer"><b>Click a row.</b> See what the export says about the buyer.</div></aside>
</div>`, 'Organizations had no insight into employee purchasing patterns.');

const TICKETS = [ // all demo
  ['Promo code used by people outside our company','Partner account'],
  ['Code posted on a forum, can you shut it off?','Partner account'],
  ['Paid full price, my coworker got 12% off. Refund?','Learner'],
  ['Is this discount code legit? Found it online','Learner'],
  ['Unrecognized orders using our company code','Partner account'],
  ['Code says expired, a friend said it works','Learner'],
  ['Need a list of who used our code','Partner account'],
  ['Chargeback on a discounted order','Billing'],
];
const MORE_TICKETS = [
  ['Our code is on social media again','Partner account'],['New code please, the old one leaked','Partner account'],
  ['Discount didn’t apply, code from a forum','Learner'],['Who redeemed code ' + CODE + '?','Partner account'],
  ['Refund request: discount used by mistake','Billing'],['Report: code shared in a group chat','Learner'],
];
const tkRow = (t, i, fresh=false) => `<tr class="${fresh?'fresh':''}"><td class="t-id">#DEMO-${String(4100+i)}</td><td><b>${t[0]}</b></td><td>${t[1]}</td><td><span class="t-tag">promo code</span></td><td class="t-w">${fresh?'just now':(TICKETS.length-i)*7+' min'}</td></tr>`;
const tkInitial = () => TICKETS.map((t,i)=>tkRow(t,i)).reverse().join('');
const vbSupport = () => obWrap('b-support','ob-desk',`
<div class="d-top"><span class="d-logo">Support Desk</span><span class="d-search">Search tickets</span><span class="sp"></span><span class="d-agent">Agent view</span></div>
<div class="d-body">
  <aside class="d-views"><h5>Views</h5><a>Unassigned <b id="d-un">${TICKETS.length+11}</b></a><a class="on">Promo code / fraud <b id="d-n">${TICKETS.length}</b></a><a>My tickets <b>4</b></a><a>Solved this week</a></aside>
  <div class="d-main"><div class="d-head"><h2>Promo code / fraud</h2><span class="d-live" id="d-live"><i></i>New tickets arriving</span><span class="sp"></span><button class="d-btn" id="d-refresh">Refresh</button></div>
    <table class="d-tbl" data-c="SupportQueue"><thead><tr><th>ID</th><th>Subject</th><th>From</th><th>Tag</th><th>Waiting</th></tr></thead>
      <tbody id="d-rows">${tkInitial()}</tbody></table></div>
</div>`, 'Support teams were overwhelmed with fraud-related tickets.');

/* before interactions */
let hop = 1, tkTimer = null, tkAdded = 0;
function renderTrail(){ const ol = $('#trail'); if (!ol) return;
  ol.innerHTML = HOPS.slice(0,hop).map(([h,s],i)=>`<li class="${i===hop-1&&i?'new':''} ${i===HOPS.length-1?'pub':''}"><span class="hn">${i+1}</span><div><b>${h}</b><small>${s}</small></div></li>`).join('');
  $('#fwdn').hidden = hop<2; $('#fwdn').textContent = `forwarded ${hop-1}×`;
  $('#trail-next').hidden = hop < HOPS.length; $('#fwd-btn').disabled = hop >= HOPS.length; }
function resetBefore(){
  hop = 1; renderTrail();
  Object.entries(CK).forEach(([id,c]) => { const s = $('#'+id+'-sum'); if (!s) return; s.classList.remove('done');
    $('#'+id+'-code').value = c.pre; $('#'+id+'-msg').textContent=''; $('#'+id+'-msg').className='s-msg'; $('#'+id+'-disc').hidden = true; $('#'+id+'-tot').textContent = money(c.price);
    $('#'+id+'-conf')?.remove(); });
  $('#spoil')?.classList.remove('open'); if ($('#copycode')) $('#copycode').hidden = true; if ($('#vote')) $('#vote').textContent = '248';
  $$('[data-xrow]').forEach(r=>r.classList.remove('sel')); if ($('#x-answer')) $('#x-answer').innerHTML = '<b>Click a row.</b> See what the export says about the buyer.';
  stopTickets(); tkAdded = 0; if ($('#d-rows')) { $('#d-rows').innerHTML = tkInitial(); $('#d-n').textContent = TICKETS.length; $('#d-un').textContent = TICKETS.length+11; }
}
function addTicket(){ if (tkAdded >= MORE_TICKETS.length) { stopTickets(); $('#d-live')?.classList.add('stopped'); return; }
  const i = TICKETS.length + tkAdded, t = MORE_TICKETS[tkAdded++]; $('#d-rows').insertAdjacentHTML('afterbegin', tkRow(t, i, true));
  $('#d-n').textContent = TICKETS.length + tkAdded; $('#d-un').textContent = TICKETS.length + 11 + tkAdded;
  ['#d-n','#d-un'].forEach(s=>{ const b=$(s); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }); }
function startTickets(){ stopTickets(); $('#d-live')?.classList.remove('stopped'); tkTimer = setInterval(addTicket, 1700); }
function stopTickets(){ clearInterval(tkTimer); tkTimer = null; }
function applyCode(id){ const c = CK[id], v = $('#'+id+'-code').value.trim().toUpperCase(), m = $('#'+id+'-msg');
  if (!v) { m.className='s-msg bad'; m.textContent='Enter a promo code.'; return false; }
  if (v !== CODE) { m.className='s-msg bad'; m.textContent='That code isn’t valid.'; return false; }
  m.className='s-msg ok'; m.innerHTML = `${I.checkG} Promo code applied. No questions asked.`; $('#'+id+'-disc').hidden = false;
  $('#'+id+'-tot').textContent = money(+(c.price*.88).toFixed(2)); return true; }
function placeOrder(id){ const c = CK[id], s = $('#'+id+'-sum'); if ($('#'+id+'-disc').hidden && !applyCode(id)) {}
  s.classList.add('done');
  s.insertAdjacentHTML('beforeend', `<div class="s-conf" id="${id}-conf" data-c="OrderConfirmed"><div class="s-ok">${I.check.replace(/11/g,'22')}</div><h3>Order confirmed</h3>
    <p>Thanks, ${c.name.split(' ')[0]}! Order <b>#DEMO-${id==='b-checkout'?'2001':'2002'}</b> is complete.</p>
    <p class="s-paid">Paid ${$('#'+id+'-tot').textContent}${$('#'+id+'-disc').hidden?'':` with code ${CODE}`}</p>
    ${c.outsider?`<p class="s-warn">${I.warn} Not an Acme employee. The code worked anyway.</p>`:`<p class="s-note">Nothing in this order says Tebo works at Acme.</p>`}
    <button class="ob-next" data-bnext>Next ${I.right}</button></div>`); }

/* ---------- mount ---------- */
const app = document.createElement('div'); app.id = 'app';
app.innerHTML = vBefore()+vbMail()+vbCheckout('b-checkout')+vbForum()+vbCheckout('b-outsider')+vbAdmin()+vbSupport()+vSignin()+vConsent()+vStore()+vReceipt()+vHome()+vPeople()+vReports()+vDetail()+modalHtml()+`<div class="toast" id="toast" role="status" data-c="Toast"></div>`;
$('#vp-desktop').appendChild(app);
renderCart(); renderPeople(); renderDetail(); renderTrail();

const URLS = {before:'Before · reconstructed from the case study', 'b-mail':'Before · a work inbox (reconstructed)', 'b-checkout':'Before · consumer PMI store checkout (reconstructed)',
  'b-forum':'Before · a public forum (reconstructed, not a real site)', 'b-outsider':'Before · consumer PMI store checkout (reconstructed)', 'b-admin':'Before · the admin’s usage export (reconstructed)', 'b-support':'Before · PMI support queue (reconstructed)', signin:'partner.pmi.org/hub/{account-id}', consent:'partner.pmi.org/hub/{account-id}/consent',
  store:'partner.pmi.org/hub/{account-id}', receipt:'partner.pmi.org/hub/{account-id}/order/CAN-ORD-15-000209981', 'a-home':'partner.pmi.org/admin/agreements/'+A.id,
  'a-people':'partner.pmi.org/admin/people', 'a-reports':'partner.pmi.org/admin/reports', 'a-detail':'partner.pmi.org/admin/reports/EL034'};
const LEARNER = ['signin','consent','store','receipt'];
function show(view, instant=false){
  S.view = view;
  if (!LEARNER.includes(view) && S.device==='mobile') setDevice('desktop', true);
  $$('.view', app).forEach(v => { v.classList.toggle('instant', instant); v.classList.toggle('on', v.id==='v-'+view); v.inert = v.id!=='v-'+view; });
  if (instant) requestAnimationFrame(()=>requestAnimationFrame(()=>$$('.view',app).forEach(v=>v.classList.remove('instant'))));
  $('#url').textContent = URLS[view];
  const m = $('#v-'+view+' .main'); if (m) m.scrollTo({top:0, behavior:'instant'});
  if (view==='receipt') renderReceipt();
  if (view==='a-detail') animateDetail();
  if (view!=='store') closeDrawer();
  if (view==='b-support') startTickets(); else stopTickets();
  if (view==='signin') { const e = $('#email'); e.value=''; emailCheck(); }
  $('#dev [data-dev="mobile"]').disabled = !LEARNER.includes(view);
}
function openDrawer(){ renderCart(); S.drawer = true; $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); }
function closeDrawer(){ S.drawer = false; $('#drawer')?.classList.remove('on'); $('#scrim')?.classList.remove('on'); }
let tt; function toast(msg, ok=false){ const t = $('#toast'); t.innerHTML = (ok?`<span class="ok">${I.check}</span>`:'') + msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove('on'), 2400); }

/* sign-in domain check */
function emailCheck(){
  const v = $('#email').value.trim().toLowerCase(), h = $('#email-hint'), b = $('#signin-go'), inp = $('#email');
  const dom = v.split('@')[1] || '';
  if (!v || !v.includes('@') || !dom.includes('.')) { h.className='hint idle'; h.innerHTML = `${I.checkG} We’ll check your email domain against your company’s agreement.`; b.disabled = true; inp.classList.remove('err'); return; }
  if (dom === D.company.domain) { h.className='hint ok'; h.innerHTML = `${I.checkG} <span><b>${dom}</b> is verified for ${D.company.name.replace(/\.$/,"")}. You’ll sign in with your company account.</span>`; b.disabled = false; inp.classList.remove('err'); }
  else { h.className='hint bad'; h.innerHTML = `${I.warn} <span><b>${dom}</b> isn’t part of a Partner Platform agreement. Ask your learning team for an invite.</span>`; b.disabled = true; inp.classList.add('err'); }
}

app.addEventListener('input', e => {
  if (e.target.id==='email') emailCheck();
  if (e.target.id==='store-q'){ const q = e.target.value.trim().toLowerCase(); let n=0;
    $$('#grid .pcard').forEach(c => { const hit = !q || c.dataset.name.includes(q); c.classList.toggle('hide', !hit); n += hit; });
    $('#empty').classList.toggle('on', !n); $('#empty span').textContent = e.target.value; }
  if (e.target.id==='people-q') renderPeople();
  if (e.target.id==='det-q') renderDetail();
  if (e.target.id==='inv'){ const v = e.target.value; if (/[,\s]$/.test(v)) { v.split(/[,\s]+/).filter(Boolean).forEach(x=>S.wz.emails.push(x)); e.target.value=''; renderChips(); }
    else { $('#invite').disabled = !(okEmail(v.trim()) && S.wz.emails.every(okEmail)); } }
});
app.addEventListener('keydown', e => {
  if (e.target.id==='email' && e.key==='Enter' && !$('#signin-go').disabled) { show('consent'); e.stopPropagation(); }
  if (e.target.id==='inv' && e.key==='Enter') { const v=e.target.value.trim(); if (v){ S.wz.emails.push(...v.split(/[,\s]+/).filter(Boolean)); e.target.value=''; renderChips(); } e.stopPropagation(); }
  if (e.target.id==='inv' && e.key==='Backspace' && !e.target.value && S.wz.emails.length) { S.wz.emails.pop(); renderChips(); }
  if (/-code$/.test(e.target.id) && e.key==='Enter') { applyCode(e.target.id.replace(/-code$/,'')); }
  if (['INPUT'].includes(e.target.tagName)) e.stopPropagation();
});

app.addEventListener('click', e => {
  const t = e.target;
  const c = (s) => t.closest(s);
  if (c('#fwd-btn')) { if (hop < HOPS.length) { hop++; renderTrail(); toast(hop===HOPS.length?'Posted publicly.':'Forwarded.'); } return; }
  if (c('[data-bnext]')) { goStep(S.step+1); return; }
  if (c('[data-paste]')) { const id = c('[data-paste]').dataset.paste; $('#'+id+'-code').value = CODE; $('#'+id+'-code').focus(); return; }
  if (c('[data-apply]')) { applyCode(c('[data-apply]').dataset.apply); return; }
  if (c('[data-place]')) { placeOrder(c('[data-place]').dataset.place); return; }
  if (c('#spoil')) { $('#spoil').classList.add('open'); $('#copycode').hidden = false; return; }
  if (c('#copycode')) { toast('Code copied', true); return; }
  if (c('[data-vote]')) { const v = $('#vote'); v.textContent = 248 + +c('[data-vote]').dataset.vote; return; }
  if (c('[data-xrow]')) { const r = c('[data-xrow]'); $$('[data-xrow]').forEach(x=>x.classList.toggle('sel', x===r)); const n = r.dataset.xrow;
    $('#x-ref').textContent = n; $('#x-val').textContent = '(not provided)';
    $('#x-answer').innerHTML = `<b>Row ${n}: ${r.children[2].textContent}</b><dl><dt>Buyer</dt><dd>Not in the export</dd><dt>Acme employee?</dt><dd>No way to tell</dd><dt>Course progress</dt><dd>Not available</dd></dl>`; return; }
  if (c('#d-refresh')) { addTicket(); return; }
  if (c('#signin-go')) { show('consent'); return; }
  if (c('[data-add]')) { const id = c('[data-add]').dataset.add; if (S.cart.has(id)) { openDrawer(); return; }
    S.cart.add(id); renderCart(); $$('[data-cartn]').forEach(b=>{b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');});
    const p = D.products.find(x=>x.id===id); toast(`${p.name} added to cart`, true); return; }
  if (c('[data-rm]')) { S.cart.delete(c('[data-rm]').dataset.rm); renderCart(); return; }
  if (c('#place')) { closeDrawer(); setTimeout(()=>{ show('receipt'); syncStep(); setTimeout(()=>$('#receipt')?.classList.add('flash'),300); }, 250); return; }
  if (c('#player')) {
    const el = c('#player');
    if (el.classList.contains('playing') || el.classList.contains('loading')) { el.classList.remove('playing','loading'); return; }
    el.classList.add('loading');
    clearTimeout(el._t);
    el._t = setTimeout(() => { el.classList.remove('loading'); el.classList.add('playing'); }, 420);
    return;
  }
  if (c('[data-act="cart"]')) { openDrawer(); return; }
  if (c('[data-act="close"]') || c('#scrim')) { closeDrawer(); return; }
  if (c('[data-act="copy"]')) { toast('Platform link copied', true); return; }
  if (c('[data-act="wizard"]')) { openWizard(); syncStep(); return; }
  if (c('[data-act="wclose"]')) { closeWizard(); syncStep(); return; }
  if (c('[data-act="wdone"]')) { const n = S.wz.emails.filter(okEmail); S.invited.unshift(...n); S.pending += n.length; closeWizard(); show('a-people'); $('#pending').textContent = S.pending; renderPeople(); toast(`${n.length} ${n.length===1?'invite':'invites'} sent. Pending invites: ${S.pending}`, true); syncStep(); return; }
  if (c('[data-more]')) { const o = c('.opt'); o.classList.toggle('open'); c('[data-more]').textContent = (o.classList.contains('open')?'− Hide ':'+ Show ') + c('[data-more]').textContent.replace(/^[+−] (Show|Hide) /,''); return; }
  if (c('[data-wnext]')) { S.wz.step++; renderWizard(); if (S.wz.step===3) setTimeout(()=>$('#inv')?.focus(),50); return; }
  if (c('[data-wback]')) { S.wz.step--; renderWizard(); return; }
  if (c('#invite')) { const v = $('#inv').value.trim(); if (v) S.wz.emails.push(...v.split(/[,\s]+/).filter(Boolean)); if (!S.wz.emails.every(okEmail)) { renderChips(); return; } S.wz.step = 4; renderWizard(); return; }
  if (c('[data-chip]')) { S.wz.emails.splice(+c('[data-chip]').dataset.chip,1); renderChips(); return; }
  if (c('[data-ptab]')) { S.peopleTab = c('[data-ptab]').dataset.ptab; $$('#ptabs button').forEach(b=>b.classList.toggle('on', b.dataset.ptab===S.peopleTab)); renderPeople(); return; }
  if (c('[data-sort]')) { S.sortAsc = !S.sortAsc; renderPeople(); return; }
  if (c('[data-rtab]')) { const tabs = c('.tabs'); $$('button',tabs).forEach(b=>b.classList.toggle('on', b===c('[data-rtab]'))); if (c('[data-rtab]').textContent!=='All Agreements' && S.view==='a-reports') toast('Each agreement gets the same report. Sample data shows All Agreements.'); return; }
  if (c('[data-time]')) { const tabs = c('.tabs'); $$('button',tabs).forEach(b=>b.classList.toggle('on', b===c('[data-time]'))); return; }
  if (c('#fstatus')) { const m = $('#fmenu'); m.style.display = m.style.display==='block'?'none':'block'; return; }
  if (c('[data-fs]')) { S.statusFilter = c('[data-fs]').dataset.fs; $('#fmenu').style.display='none'; renderDetail(); return; }
  if (c('[data-go]')) { const g = c('[data-go]').dataset.go; show(g); syncStep(); return; }
  if (c('[data-toast]')) { toast(c('[data-toast]').dataset.toast); return; }
});

/* ---------- presenter ---------- */
const STEPS = [
  {k:'1', before:true, g:'Problem', t:'Before', s:'summary + old flow', view:'before', eyebrow:'The problem',
   h:'The fraud was a symptom. The model was the problem.',
   b:['Enterprise training ran on <b>consumer promo codes</b>. Codes leaked weekly on Reddit and social platforms, and most use was unauthorized.',
      'The live case study cites <b>$650K a year lost to code abuse</b>. Organizations couldn’t see what their people bought, and support drowned in fraud tickets.',
      '<b>15 stakeholder interviews</b> across Legal, Sales, IT and Fortune 500 procurement: enterprises needed domain authentication, admin controls and audit trails.',
      'The reframe: not “How do we fix promo codes?” but <b>“What’s preventing us from scaling with enterprise clients?”</b>',
      'Press <b>→</b> to click through the old flow, <b>1a to 1f</b>. It’s reconstructed: the names, code, prices and tickets are demo data.']},
  {k:'1a', before:true, sub:true, g:'Problem', t:'Code by email', s:'gets forwarded', view:'b-mail', eyebrow:'Before · 1 of 6',
   h:'It started with an email.',
   b:['This is how a company got its discount: the training admin emails a promo code to everyone.',
      'The code is right there in the message. “Please keep this inside Acme” is the only control.',
      'Click <b>Forward</b> a few times. That’s how codes traveled, well beyond the people they were meant for.',
      'All of this is reconstructed. The names, the code and the times are demo data.']},
  {k:'1b', before:true, sub:true, g:'Problem', t:'Consumer checkout', s:'no company context', view:'b-checkout', eyebrow:'Before · 2 of 6',
   h:'The store had no idea who was buying.',
   b:['The employee goes to the regular PMI store, same as any consumer, and checks out as a guest.',
      'Click <b>Paste the code from the email</b>, then <b>Apply</b>. The discount shows up.',
      'Now look at what the store knows: a name and an email. No employer, no agreement, nothing that says this person works at Acme.',
      'That’s the B2C model. It was incompatible with enterprise procurement.']},
  {k:'1c', before:true, sub:true, g:'Problem', t:'Code goes public', s:'forum post', view:'b-forum', eyebrow:'Before · 3 of 6',
   h:'Then the code went public.',
   b:['Codes like this leaked <b>weekly</b> on Reddit and social platforms.',
      'This post is a generic reconstruction: not a real site, no real usernames.',
      'Click to reveal the code. Look at the sidebar: a new code thread every week.']},
  {k:'1d', before:true, sub:true, g:'Problem', t:'Outsider redeems', s:'it just works', view:'b-outsider', eyebrow:'Before · 4 of 6',
   h:'Anyone could redeem it.',
   b:['Someone who’s never worked at Acme pastes the code from the forum.',
      'Click <b>Apply</b>, then <b>Place order</b>. It goes through.',
      'Most promo-code use was unauthorized. The live case study puts it at <b>about $650K a year</b> lost to code abuse.']},
  {k:'1e', before:true, sub:true, g:'Problem', t:'Admin can’t see', s:'export, no names', view:'b-admin', eyebrow:'Before · 5 of 6',
   h:'The company couldn’t see any of it.',
   b:['On Acme’s side, the training admin gets an export like this: orders and discounts, and no names.',
      'Click a row. Who bought it? Was it one of our people? There’s no way to know.',
      'Organizations had no insight into employee purchasing patterns. They couldn’t tell their own people from a stranger on a forum.']},
  {k:'1f', before:true, sub:true, g:'Problem', t:'Support queue', s:'fraud tickets', view:'b-support', eyebrow:'Before · 6 of 6',
   h:'And support drowned in fraud tickets.',
   b:['Every leaked code turned into tickets: shut this code off, refund that order, is this code even real.',
      'Watch the queue fill up. Support was overwhelmed with fraud tickets.',
      'The <b>15 stakeholder interviews</b> all pointed the same way: enterprises needed domain authentication, admin controls and audit trails. Not better codes.',
      'Press <b>→</b> or <b>B</b> for the after.']},
  {k:'2', g:'Learner', t:'Sign in by domain', s:'no codes', view:'signin', eyebrow:'Decision',
   h:'Domain-based authentication over manual verification.',
   b:['There’s nothing to leak: access comes from the company’s verified email domain and corporate sign-in, not a code.',
      'Try a non-company address to see the error state, then <b>tebo@acmecorp.com</b>.',
      'Mapped workflow: Enterprise Discovery → <b>Domain Authentication</b> → Role Assignment → Platform Access → Usage Monitoring.']},
  {k:'3', g:'Learner', t:'Consent', s:'share progress', view:'consent', eyebrow:'Journey map',
   h:'Employees opt in to share their training data.',
   b:['From the future-state journey map: <b>“Opts in to share data with company”</b>, with a data-sharing consent step before the store.',
      'That consent is what makes the admin reports possible without surprising anyone.']},
  {k:'4', g:'Learner', t:'Store', s:'company catalog', view:'store', eyebrow:'Decision',
   h:'A company-specific catalog with the price already worked out.',
   b:['A <b>personalized catalog</b>: only what Acme offers, with Acme’s welcome message and video.',
      '<b>Automatic pricing</b>: every card says “Price includes 12% Acme Corp. discount”, so nobody hunts for a code.',
      'Certifications say <b>Apply Now</b>, everything else <b>Add to Cart</b>. Add the Membership and the PMP, then open the cart.']},
  {k:'5', g:'Learner', t:'Checkout & receipt', s:'reimbursement', view:'receipt', eyebrow:'Decision',
   h:'Design for the step after the purchase: reimbursement.',
   b:['Pay by User: the employee still pays, so the journey map called for a <b>clear reimbursement path</b>.',
      'The receipt breaks out the PMI Member and Acme discounts, account ID and billing address: <b>a standardized receipt formatted for expense systems</b>, plus Download PDF and Print.']},
  {k:'6', g:'Admin', t:'Agreement home', s:'status & spend', view:'a-home', eyebrow:'Decision',
   h:'Real-time usage over periodic reports.',
   b:['The admin sees the agreement at a glance: <b>status, payment arrangement, spend, savings, registered users, products enrolled</b>.',
      'The platform link replaces the promo code: one company URL, protected by domain sign-in.']},
  {k:'7', g:'Admin', t:'Add people', s:'roles & provisioning', view:'a-people', wizard:true, eyebrow:'Decision',
   h:'Role-based access over fixed permissions.',
   b:['A three-step flow: <b>agreement → products → people</b>. Admins grant all products or a product group.',
      'Invite by comma-separated emails or a .csv, so provisioning scales to whole teams.',
      'On the People table, the Registration column shows <b>Domain (company.com)</b>: people who joined through the verified domain.']},
  {k:'8', g:'Admin', t:'Reports', s:'visibility', view:'a-reports', eyebrow:'Decision',
   h:'The visibility organizations never had.',
   b:['Overview by agreement and time range: registered users, spend, and per-product spend, enrollment and certification.',
      'Open the <b>PMP Exam Prep</b> row: availability, status breakdown and who’s enrolled, with each person’s progress.',
      'This is the answer to “Organizations had no insight into employee purchasing patterns.”']},
  {k:'9', g:'System', t:'Components', s:'the parts', view:'store', inspect:true, eyebrow:'Craft',
   h:'One set of parts across learner and admin.',
   b:['Cards, stat cards, tables, tabs and the stepper repeat across the store, receipt and admin screens.',
      'The mobile store reuses the same product card in one column. Press <b>D</b> on a learner step.',
      'Component names here are labels for this walkthrough.']},
];
const idxOf = k => STEPS.findIndex(s=>s.k===k)+1;
$('#steps').innerHTML = STEPS.map((s,i)=>{
  const grp = i===0||STEPS[i-1].g!==s.g ? `<li class="grp">${s.g}</li>` : '';
  if (s.sub) return (STEPS[i-1].sub ? '' : '<li class="subrow"><span class="sublabel">Old flow</span>') +
    `<button data-step="${i+1}" title="${s.k} · ${s.t}" aria-label="${s.k}: ${s.t}"><span class="n">${s.k}</span></button>` + (STEPS[i+1]?.sub ? '' : '</li>');
  return grp + `<li><button data-step="${i+1}"><span class="n">${s.k}</span><span class="t">${s.t}<small>${s.s}</small></span></button></li>`; }).join('');
function renderNote(){
  const s = STEPS[S.step-1];
  $$('[data-step]').forEach(b => b.setAttribute('aria-current', +b.dataset.step===S.step ? 'step' : 'false'));
  $('#note').innerHTML = `<div class="eyebrow-r">${s.eyebrow}</div><h2>${s.h}</h2><ul>${s.b.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $('#note').style.animation='none'; void $('#note').offsetWidth; $('#note').style.animation='';
}
function seg(id, attr, val){ $$(`#${id} [${attr}]`).forEach(b=>b.setAttribute('aria-pressed', b.getAttribute(attr)===val)); const on = $(`#${id} [${attr}="${val}"]`), th = $(`#${id} .thumb`); th.style.left = on.offsetLeft+'px'; th.style.width = on.offsetWidth+'px'; }
function setVariant(v){ S.variant = v; seg('ba','data-ba',v); }
function setInspect(on){ document.body.classList.toggle('inspect', on); $('#inspect').checked = on; }
function setDevice(d, quiet=false){
  if (d==='mobile' && !LEARNER.includes(S.view)) { if (!quiet) toast('Mobile applies to the learner store. Admin is desktop.'); d = 'desktop'; }
  S.device = d; document.body.classList.toggle('mobile', d==='mobile'); seg('dev','data-dev',d);
  if (innerWidth > 640) $(d==='mobile'?'#vp-mobile':'#vp-desktop').appendChild(app);
  fit();
}
function goStep(n, instant=false){
  n = Math.max(1, Math.min(STEPS.length, n)); const s = STEPS[n-1]; S.step = n;
  closeWizard(); closeDrawer(); $('#toast')?.classList.remove('on'); setInspect(!!s.inspect); setVariant(s.before?'before':'after');
  document.body.classList.toggle('in-before', !!s.before); if (s.before) resetBefore();
  if (s.view==='receipt' && !S.cart.size) { S.cart.add('mem'); S.cart.add('pmp'); renderCart(); }
  show(s.view, instant);
  if (s.wizard) setTimeout(()=>openWizard(), instant?0:250);
  renderNote(); history.replaceState(null,'','#step-'+s.k);
}
function syncStep(){
  const m = {before:'1', 'b-mail':'1a', 'b-checkout':'1b', 'b-forum':'1c', 'b-outsider':'1d', 'b-admin':'1e', 'b-support':'1f',
    signin:'2', consent:'3', store:'4', receipt:'5', 'a-home':'6', 'a-people':'7', 'a-reports':'8', 'a-detail':'8'};
  if (STEPS[S.step-1].inspect && S.view==='store') return;
  let n = m[S.view] ? idxOf(m[S.view]) : S.step; if (S.modal) n = idxOf('7');
  if (n!==S.step){ S.step = n; setInspect(false); renderNote(); history.replaceState(null,'','#step-'+STEPS[n-1].k); }
}
$('#steps').addEventListener('click', e => { const b = e.target.closest('[data-step]'); if (b) goStep(+b.dataset.step); });
$('#ba').addEventListener('click', e => { const b = e.target.closest('[data-ba]'); if (b) goStep(idxOf(b.dataset.ba==='before'?'1':'2')); });
$('#dev').addEventListener('click', e => { const b = e.target.closest('[data-dev]'); if (b && !b.disabled) setDevice(b.dataset.dev); });
$('#inspect').addEventListener('change', e => setInspect(e.target.checked));
document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey || e.target.tagName==='INPUT') return;
  const k = e.key.toLowerCase();
  if (k==='arrowright') goStep(S.step+1);
  else if (k==='arrowleft') goStep(S.step-1);
  else if (/^[1-9]$/.test(k)) goStep(idxOf(k));
  else if (k==='n') document.body.classList.toggle('notes-off');
  else if (k==='i') setInspect(!document.body.classList.contains('inspect'));
  else if (k==='b') goStep(idxOf(S.variant==='before'?'2':'1'));
  else if (k==='d') setDevice(S.device==='mobile'?'desktop':'mobile');
  else if (k==='escape') { if (S.modal) { closeWizard(); syncStep(); } else if (S.drawer) closeDrawer(); else if ($('#fmenu')?.style.display==='block') $('#fmenu').style.display='none'; }
  else return;
  e.preventDefault();
});

/* ---------- fit ---------- */
function fit(){
  const sc=$('#scaler');
  if (innerWidth <= 640) { $('#vp-bare').appendChild(app); sc.style.zoom=''; sc.style.transform=''; return; }
  const c = $('#canvas'), w = S.device==='mobile' ? 414 : 1280, h = S.device==='mobile' ? 868 : 844;
  const z = Math.min(1, (c.clientHeight-40)/h, (c.clientWidth-40)/w);
  sc.style.zoom=''; sc.style.transform='scale('+(Math.round(z*100)/100)+')'; sc.style.transformOrigin='center center'; sc.style.flex='0 0 auto';
}
addEventListener('resize', fit); new ResizeObserver(fit).observe($('#canvas'));

/* ---------- init ---------- */
$('#vp-desktop').appendChild(app);
if (new URLSearchParams(location.search).get('notes')==='off') document.body.classList.add('notes-off');
document.fonts.ready.then(()=>{ setVariant('after'); setDevice('desktop', true); fit(); const m = location.hash.match(/step-(\w+)/); goStep(m&&idxOf(m[1])||1, true);
  if (new URLSearchParams(location.search).get('device')==='mobile') setDevice('mobile'); });
window.__proto = {goStep, idxOf, setDevice, S, show, STEPS};
})();
