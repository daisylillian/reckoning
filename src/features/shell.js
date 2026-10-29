/* ================= SHELL =================
   The small things every page shares: breadcrumbs, the ribbon bookmark, focus and the live announcement when a page opens,
   a Next step at the foot of every page, keyboard shortcuts, First reading (later acts stay hidden), content notes,
   toast quips in character, and the “Now use it” task after a game. Content: QUIPS, NOWUSE, CNOTES (src/content/support.js). */

/* ---------- quips: a line in character for the small moments (never the only feedback) ---------- */
function quip(kind,fallback){const l=arr(QPS[kind]).filter(Boolean);return l.length?l[Math.floor(Math.random()*l.length)]:(fallback||"")}
const toastQ=(kind,fallback)=>toast(quip(kind,fallback));

/* ---------- breadcrumbs: Title page › group › section › this page ---------- */
function crumbs(r){
  const n=$("#crumbs");if(!n)return;
  if(r.v==="home"){n.hidden=true;n.innerHTML="";return}
  const tab=TABOF[r.v]||r.v;let gi=-1,ti=null;
  TABS.forEach((g,i)=>g.forEach(t=>{if(t[0]===tab){gi=i;ti=t}}));
  const about=ABOUT_LINKS.find(x=>x[0]===r.v);
  const title=routeTitle(r);const out=[`<li><button type="button" class="link" data-go="home">Title page</button></li>`];
  if(gi>=0)out.push(`<li><span class="crumb-g">${esc(GROUP_NAMES[gi])}</span></li>`);
  else if(about)out.push(`<li><span class="crumb-g">About the book</span></li>`);
  if(ti&&ti[1]!==title)out.push(`<li><button type="button" class="link" data-go="${ti[0]}">${esc(ti[1])}</button></li>`);
  out.push(`<li><span class="crumb-here" aria-current="page">${esc(title)}</span></li>`);
  n.hidden=false;n.innerHTML=`<ol>${out.join("")}</ol>`}

/* ---------- arriving on a page: focus goes to the heading, and a live region says where you are ---------- */
function arrive(r){
  if(!V.booted)return;
  const h=$("#main .h2")||$("#main .home-title");
  const live=$("#announce");if(live)live.textContent=routeTitle(r)+" page";
  document.title=(r.v==="home"?"Reckoning":routeTitle(r)+" · Reckoning");
  if(h){h.setAttribute("tabindex","-1");try{h.focus({preventScroll:true})}catch(e){}}
}

/* ---------- the ribbon bookmark: mark a page, and the title page offers it back ---------- */
const bookmark=()=>{const b=nb("bookmark");return isObj(b)&&b.key?b:null};
function ribbonHTML(r){
  if(r.v==="home")return "";
  const b=bookmark(),on=!!b&&b.key===r.key;
  return `<button type="button" class="ribbon-mark${on?" on":""}" data-act="ribbon" aria-pressed="${on}" title="${on?"Take the ribbon out of this page":"Put the ribbon in this page, to come back to it"}"><span class="sr">${on?"Ribbon is in this page":"Put the ribbon in this page"}</span>${art("ribbon")||""}</button>`}
ACT.ribbon=()=>{const b=bookmark(),r=ROUTE;
  if(b&&b.key===r.key){nbSet("bookmark",{});toast("Ribbon taken out")}
  else{nbSet("bookmark",{key:r.key,title:routeTitle(r),t:new Date().toISOString()});toast(quip("ribbon","The ribbon is in this page. The title page will offer it back."))}
  save();const rb=$(".ribbon-mark");if(rb){const on=bookmark()&&bookmark().key===r.key;rb.classList.toggle("on",!!on);rb.setAttribute("aria-pressed",String(!!on))}};

/* ---------- Next step: every page ends with one (pages that make their own keep theirs) ---------- */
const go_=(v)=>`data-go="${v}"`;
const NEXT_DEFAULT={
 chain:[["Trace a person through the play","See who carries the weight, act by act.",go_("trace")],["Order the chain","Put Eva’s story in order, both ways.",go_("games.order")]],
 trace:[["Plan an essay on it","Turn what you traced into a plan.",go_("write.plan")],["Weigh the evidence","Test a claim against the lines.",go_("quotes.weigh")]],
 arcs:[["Trace one person","Follow them line by line.",go_("trace")],["Responsibility ledger","Share out the blame, then argue the other side.",go_("games.ledger")]],
 write:[["Build a thesis","One sentence that answers the question.",go_("write.thesis")],["Step by step","A calmer route, one small step at a time.",go_("steps")]],
 organiser:[["Test yourself","Review today, a few questions at a time.",go_("games.review")],["Past questions","Pick one and plan it.",go_("pastq")]],
 steps:[["See worked examples","Watch an essay get built, then try it yourself.",go_("write.worked")],["Visit the Exam room","What the marks are for.",go_("exam")]],
 games:[["Review today","Questions due, then something new.",go_("games.review")],["Write something","Use what you know in a sentence.",go_("write")]],
 book:[["Review today","Questions due now, then new ones.",go_("games.review")],["Plan an essay","Build a thesis, then plan your paragraphs.",go_("write.thesis")]],
 classroom:[["Teaching with Step by step","Notes for each step and a plan for six sessions.",go_("steps.teachers")],["Past questions","Pick a question for the board.",go_("pastq")]],
 help:[["Start with the play","Three acts and the chain of events.",go_("play")],["Settings","Quick set-ups, Recall, text size and more.",`data-act="toggleDisp"`]],
 edna:[["Back to the play","Some secrets are tied to particular pages.",go_("play")],["Games","Some secrets hide in the games.",go_("games")]],
 soon:[["Review today","A few questions, then done.",go_("games.review")],["Make a plan","More than a week to go?",go_("planner")]],
 "games.review":[["Fill the gap","Finish the line from memory.",go_("games.gap")],["Write a sentence","Use one of the lines in your own words.",go_("write.upgrade")]],
 "quotes.weigh":[["Interpretation clinic","Repair a sentence that says too much.",go_("quotes.clinic")],["Rival readings","Two readings, and the lines for each.",go_("ideas..rivals")]],
 "quotes.clinic":[["Sentence upgrade","Turn a weak sentence into a strong one.",go_("write.upgrade")],["AO check","Check your own paragraph.",go_("write.check")]],
 "write.worked":[["Plan the essay","Three paragraphs, a quotation each.",go_("write.plan")],["Step by step","The calmer route, one small step at a time.",go_("steps")]],
 "write.thesis":[["Plan the essay","Three paragraphs, a quotation each.",go_("write.plan")],["Sentence upgrade","Sharpen the verbs.",go_("write.upgrade")]],
 "write.plan":[["Draft, revise, compare","Write one paragraph, then improve it.",go_("write.drc")],["45-minute practice","Plan, write, check.",go_("write.timed")]],
 "write.upgrade":[["AO check","Check a paragraph of your own.",go_("write.check")],["Draft, revise, compare","One paragraph, three goes.",go_("write.drc")]],
 "write.check":[["Draft, revise, compare","Improve what is missing.",go_("write.drc")],["Model answers","See the same moves in a model.",go_("models")]],
 "write.drc":[["AO check","Count what your paragraph does.",go_("write.check")],["45-minute practice","Try the whole thing against the clock.",go_("write.timed")]],
 "write.timed":[["AO check","Check the paragraph you wrote.",go_("write.check")],["Model answers","Compare with a model.",go_("models")]]};
function autoNext(r){
  const m=$("#main .view");if(!m||r.v==="home"||$(".nextstep",m))return;
  const key=r.v+(r.a&&SUBROUTES.includes(r.v)?"."+r.a:"");
  const o=NEXT_DEFAULT[key]||NEXT_DEFAULT[r.v];if(!o)return;
  m.insertAdjacentHTML("beforeend",nextStep(o))}

/* ---------- First reading: later acts stay hidden until the one before is marked as read ---------- */
const actNo=n=>n==="end"?4:+n||0;
const frReach=()=>{let n=0;ACTL.forEach(a=>{if(U.studied["act."+a.n])n=Math.max(n,actNo(a.n))});return n};
const frAllowed=n=>!S.first||actNo(n)<=frReach()+1;
const frAllRead=()=>ACTL.every(a=>U.studied["act."+a.n]);
const frPrevLabel=n=>{const k=actNo(n)-1;return k<=0?"":k===3?"Act 3":actLabel(k)};
function frLocked(n){const p=frPrevLabel(n);return `<div class="locked" data-act-n="${esc(n)}"><p><b>${esc(actLabel(n))}</b> is under wraps. First reading is on.</p><p class="note">${p?`Mark ${esc(p)} as read to open it`:"Open it"}, or turn First reading off in Settings.</p><p class="row">${p?goBtn("act."+(actNo(n)-1===3?3:actNo(n)-1),"Go to "+p,"sm pri"):""}<button type="button" class="btn sm" data-act="toggleDisp">Settings</button></p></div>`}
/* a block that may give away the ending: closed behind a button until the play has been read, or until the pupil chooses to look */
function spoilGate(html,label){if(!S.first||frAllRead()||!html)return html;
  return `<details class="spoil fold"><summary>${esc(label||"This may give away what happens later")}</summary><div class="fold-body">${html}</div></details>`}

/* ---------- content notes: a short note before a page that deals with hard material (Settings: Content notes) ---------- */
function cnoteInto(r,html){
  if(!S.cnotes||!CNT.length)return html;
  const key=r.key,keyA=r.v+(r.a?"."+r.a:"");
  const notes=CNT.filter(c=>arr(c.where).some(w=>w===key||w===keyA||w===r.v));
  if(!notes.length)return html;
  const box=`<aside class="content-note" role="note">${notes.map(c=>`<p><b>${esc(c.h||"A note")}.</b> ${rich(c.text)}</p>`).join("")}</aside>`;
  return html.includes("</header>")?html.replace("</header>","</header>"+box):box+html}

/* ---------- “Now use it”: one small task after a game, so a score becomes a sentence ---------- */
function nowUse(game){const p=NWU[game];if(!p)return "";
  const path="notes.nowuse."+game;
  return `<section class="now-use panel flat" data-game="${esc(game)}"><h3 class="lh">Now use it</h3><p>${rich(p)}</p>${ta(path,"Write it here. It saves as you type.",3,"Your sentence")}</section>`}

/* ---------- keyboard ---------- */
const typing=t=>!!t&&(/input|textarea|select/i.test(t.tagName||"")||t.isContentEditable);
function siblings(r){
  const f=(list,pre)=>({list:list.map(x=>pre+x),cur:pre+r.a});
  if(r.v==="act")return f(ACTL.map(a=>a.n),"act.");
  if(r.v==="person")return f(PPL.map(p=>p.id),"person.");
  if(r.v==="idea")return f(IDL.map(i=>i.id),"idea.");
  if(r.v==="steps"&&SBST.some(s=>s.id===r.a))return {list:SBST.map(s=>"steps."+s.id),cur:"steps."+r.a};
  const sec=SECTION[r.v];if(sec&&SUB[sec]){const l=SUB[sec]().map(x=>x[0]);return {list:l,cur:r.v+(r.a&&SUBROUTES.concat(["act"]).includes(r.v)?"."+r.a:"")}}
  return null}
function stepPage(d){const s=siblings(ROUTE);if(!s)return;const i=s.list.indexOf(s.cur);if(i<0)return;const j=i+d;if(j<0||j>=s.list.length){toast(d>0?"That is the last one here":"That is the first one here");return}go(s.list[j])}
const ALT_GO={KeyH:"home",KeyS:"steps",KeyG:"games",KeyW:"write",KeyQ:"quotes",KeyP:"play",KeyT:"trace",KeyR:"games.review",KeyO:"organiser",KeyB:"book"};
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey)return;
  const t=e.target;
  if(e.altKey&&!e.shiftKey&&!typing(t)){
    if(ALT_GO[e.code]){e.preventDefault();go(ALT_GO[e.code]);return}
    if(e.code==="KeyC"){e.preventDefault();ACT.setRecall();return}
    if(e.code==="KeyM"){e.preventDefault();ACT.menu($("#menu-btn"));return}
    return}
  if(typing(t)||e.altKey)return;
  if($("#dlg").open||$("#sdlg").open||$("#edlg").open||$("#dlg-sw").open)return;
  if(e.key==="?"){e.preventDefault();go("help");return}
  if(e.key==="["){stepPage(-1);return}
  if(e.key==="]"){stepPage(1);return}
});

/* ---------- the clock strikes (the end of a timer) ---------- */
function clockStrike(){R.dataset.clock="strike";setTimeout(()=>{delete R.dataset.clock},2200);try{playStrike()}catch(e){}}

/* ---------- the school crest turns Fisher More purple when pressed, and the school name with it (html .col-crest.lit; a secret on Edna’s list) ---------- */
document.addEventListener("click",e=>{const c=e.target.closest&&e.target.closest(".col-crest, .crest");if(c&&c.classList.contains("col-crest"))c.classList.add("lit")});

/* ---------- on a touch screen there is no hover, so each cameo plays its little movement once as it comes into view (.mount.play; off under Calmer motion by the motion rules) ---------- */
let CAMEO_IO=null;
function cameoPlay(){
 if(!window.IntersectionObserver||!matchMedia("(hover:none)").matches)return;
 if(!CAMEO_IO)CAMEO_IO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const m=e.target;CAMEO_IO.unobserve(m);setTimeout(()=>m.classList.add("play"),300)}}),{threshold:.6});
 document.querySelectorAll("#main .mount:not(.play)").forEach(m=>CAMEO_IO.observe(m));
}
