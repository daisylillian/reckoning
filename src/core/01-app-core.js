const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const R=document.documentElement;
const SHOWNAME=["","Must know","Useful","Stretch"];
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const DAY=864e5;
const arr=x=>Array.isArray(x)?x:x==null||x===""?[]:[x];
const pick=(o,...ks)=>{if(o&&typeof o==="object")for(const k of ks)if(o[k]!=null&&o[k]!=="")return o[k];return undefined};
const isObj=v=>!!v&&typeof v==="object"&&!Array.isArray(v);

/* ---------- storage ----------
   Everything a pupil keeps lives in localStorage under rk- keys, one key per kind of work, so saved work
   (src/features/savedwork.js) can export, import and merge them. Settings: rk-set (one JSON object).
   Work: rk-u-<field>, one JSON value each (U_FIELDS). rk-ver and rk-sw-… are reserved for saved work.
   New features store under U.notes (already covered by the saved-work rules), never in a new key. */
const U_FIELDS={saved:[],words:[],notes:{},ex:{},rc:{},studied:{},self:{},steps:{},plan:{},bookNotes:{},eggs:[]};
function lsJSON(k){const v=lsGet(k);if(v==null||v==="")return undefined;try{return JSON.parse(v)}catch(e){return undefined}}
function load(){
  const o={S:lsJSON("rk-set")||{},U:{}};
  Object.keys(U_FIELDS).forEach(f=>{const v=lsJSON("rk-u-"+f);if(v!==undefined&&Array.isArray(v)===Array.isArray(U_FIELDS[f]))o.U[f]=v});
  return o}
const STORED=load();
const S_DEFAULTS={show:1,size:"m",ov:"off",ovA:45,clear:false,ruler:false,calm:false,theme:"auto",chosen:false,present:false,recall:false,sound:false,morning:false,rung:false,lastAct:"1",rate:0.95};
const S=Object.assign({},S_DEFAULTS,STORED.S||{});
/* settings are only ever short words, numbers or true/false: anything else (say, from an edited file) falls back to its default */
Object.keys(S).forEach(k=>{const v=S[k];if(v!=null&&typeof v==="object"||typeof v==="string"&&!/^[\w.:-]{0,40}$/.test(v))S[k]=k in S_DEFAULTS?S_DEFAULTS[k]:null});
const U=Object.assign(JSON.parse(JSON.stringify(U_FIELDS)),STORED.U||{});
Object.keys(U_FIELDS).forEach(f=>{if(!U[f]||typeof U[f]!=="object")U[f]=JSON.parse(JSON.stringify(U_FIELDS[f]))});
const SAVED_AS={};   /* what each key last held, so only changed keys are written */
function save(){
  const w=(k,v)=>{const s=JSON.stringify(v);if(SAVED_AS[k]!==s){if(lsSet(k,s))SAVED_AS[k]=s}};
  w("rk-set",S);Object.keys(U_FIELDS).forEach(f=>w("rk-u-"+f,U[f]))}
let svT=0;function saveSoon(){clearTimeout(svT);svT=setTimeout(save,300)}
function getPath(path){return path.split(".").reduce((o,k)=>o==null?o:o[k],U)}
function setPath(path,val){const ks=path.split(".");let o=U;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=="object")o[ks[i]]={};o=o[ks[i]]}o[ks[ks.length-1]]=val;saveSoon()}
const fid=path=>"f-"+path.replace(/[^\w-]/g,"-");
const ta=(path,ph,rows,label)=>`<textarea class="ta" id="${fid(path)}" data-store="${esc(path)}" rows="${rows||3}" placeholder="${esc(ph||"")}" aria-label="${esc(label||ph||"Your notes")}">${esc(getPath(path)||"")}</textarea>`;
/* notes live under U.notes.<area>…: nb("play.who") reads, nbSet writes */
const nb=p=>getPath("notes."+p);
const nbSet=(p,v)=>setPath("notes."+p,v);

/* view state kept in memory */
const V={disp:false,qf:{ch:"",act:"",th:"",kept:false,q:""},fold:{},chain:"happened",cls:"donow",game:{},exLvl:null,ring:false,photo:false,steps:{},era:"",pq:"",mg:"",mq:"",gs:{}};

/* ---------- art and icons (the look layer supplies ART, see src/art) ---------- */
const art=k=>(typeof ART!=="undefined"&&ART[k])||"";
const IC={lens:art("lens"),pin:art("pin"),pinned:art("pinned"),bell:art("bell")};
const pcls=id=>String(id).replace(/[^\w-]/g,"");

/* ---------- toasts: never confirm() or alert(), the artifact frame blocks them ---------- */
let toastT=0;
function toast(msg){const t=$("#toast");t.textContent=msg;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true},2600)}
/* undo for the removals pupils regret: a kept line, a cleared page (memory only, the last one) */
function toastUndo(msg,act){act=act||"undoKeep";const t=$("#toast");t.innerHTML=esc(msg)+` <button type="button" class="t-undo" data-act="${act}">Undo</button>`;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>{t.hidden=true;V.undoKeep=null;V.undoNote=null},6000)}
function copyText(txt){try{navigator.clipboard.writeText(txt).then(()=>toast("Copied"),()=>toast("Select the text and copy it"))}catch(e){toast("Select the text and copy it")}}
function openDlg(d){if(!d.open){try{d.showModal()}catch(e){d.setAttribute("open","")}}}

/* ---------- timers (one at a time) ---------- */
let T=null;
const fmt=s=>{s=Math.max(0,s|0);return String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0")};
function clockHTML(id,mins,label){
  const run=T&&T.id===id;const left=run?T.left:mins*60;
  return `<div class="row clockrow"><span class="clock${left<60&&run?" low":""}" data-clock="${id}">${fmt(left)}</span><button type="button" class="btn sm" data-act="tStart" data-id="${id}" data-m="${mins}">${run&&T.running?"Pause":(run?"Resume":"Start")} timer</button><button type="button" class="btn sm" data-act="tReset" data-id="${id}" data-m="${mins}">Reset</button>${label?`<span class="note">${esc(label)}</span>`:""}</div>`;
}
setInterval(()=>{if(!T||!T.running)return;T.left--;$$(`[data-clock="${T.id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.toggle("low",T.left<60)});if(T.left<=0){T.running=false;toast("Time");$$(`[data-act="tStart"][data-id="${T.id}"]`).forEach(b=>b.textContent="Start timer")}},1000);

/* ---------- recall (the cover) ----------
   Recall hides answers and key words until tapped. cover(html) wraps an answer; kw(word) a key word. Both do nothing when Recall is off. */
const RECALL_BAN=`<p class="recall-ban"><b>Recall is on.</b> Key words are hidden and answers are covered: say it first, then tap to check. <button type="button" data-act="setRecall">Turn it off</button></p>`;
function cover(html,label){return S.recall?`<span class="cover" role="button" tabindex="0" data-act="uncover" aria-label="${esc(label||"Tap to show the answer")}"><span class="cover-in">${html}</span></span>`:html}
function kw(w){return S.recall?`<b class="kw" role="button" tabindex="0" data-act="uncover" aria-label="Hidden key word: tap to show">${esc(w)}</b>`:`<b class="kw">${esc(w)}</b>`}
/* spaced review (used by the games): items carry their own id; U.rc[id]={b:box,d:due,w:wrong,n:tries} */
const ITEMS={};
function mark(id,ok){const r=U.rc[id]||{b:0,d:0,w:0,n:0};r.n++;if(ok){r.b=Math.min(r.b+1,4)}else{r.b=0;r.w++}r.d=Date.now()+[0,1,3,7,14][r.b]*DAY;U.rc[id]=r;saveSoon()}
const dueItems=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].d<=Date.now()).map(id=>ITEMS[id]);
const notYet=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].w>0&&U.rc[id].b<=1).map(id=>ITEMS[id]);

/* ---------- settings ---------- */
const HOST_THEME=R.getAttribute("data-theme");
const OVC={off:"transparent",cream:"#FFF1BF",peach:"#FFD2AE",rose:"#FFC3D0",mint:"#C4EFD2",blue:"#BCDDF7",lavender:"#DCCAF5",grey:"#CFCFCF"};
const THEME_NAMES=[["auto","Auto"],["pink","Pink and intimate"],["hard","Brighter and harder"],["black","Black-out"]];
function applySettings(){
  R.dataset.show=S.show;R.dataset.size=S.size;
  if(S.clear)R.dataset.read="clear";else delete R.dataset.read;
  if(S.calm)R.dataset.calm="";else delete R.dataset.calm;
  if(S.present)R.dataset.present="";else delete R.dataset.present;
  if(S.recall)R.dataset.recall="";else delete R.dataset.recall;
  if(S.morning)R.dataset.morning="";else delete R.dataset.morning;
  if(S.theme==="auto"){if(HOST_THEME)R.setAttribute("data-theme",HOST_THEME);else R.removeAttribute("data-theme")}else R.setAttribute("data-theme",S.theme);
  const o=$("#overlay"),on=S.ov!=="off"&&OVC[S.ov];o.hidden=!on;if(on){o.style.setProperty("--ov",OVC[S.ov]);o.style.setProperty("--ov-a",String(S.ovA/100))}
  $("#ruler").hidden=!S.ruler;
  drawTools();save();
}
document.addEventListener("pointermove",e=>{if(S.ruler){$("#ruler").style.top=(e.clientY-23)+"px"}},{passive:true});

/* ---------- bar ---------- */
const SHOWTIP=["","The core: the lines, the plain meaning, the main method","Adds context, links between lines and models","Everything: rival readings, a word to zoom on, a question to argue"];
const showBtns=()=>[[1,"Must know"],[2,"+ Useful"],[3,"+ Stretch"]].map(([v,l])=>`<button type="button" data-act="setShow" data-v="${v}" aria-pressed="${S.show===v}" title="${SHOWTIP[v]}">${l}</button>`).join("");
const segBtns=(act,cur,opts)=>opts.map(([v,l])=>`<button type="button" data-act="${act}" data-v="${v}" aria-pressed="${String(cur)===String(v)}">${l}</button>`).join("");
const SHOWHINT={1:"The core first.",2:"More notes, more models.",3:"Argue about it."};
const SRCH_IC=`<svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.8 12.8 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
function drawTools(){
  const t=$("#tools");
  t.innerHTML=`
  <span class="grp"><span class="lab" id="lab-show">Show</span><span class="seg" role="group" aria-labelledby="lab-show">${showBtns()}</span><span class="showhint">${SHOWHINT[S.show]}</span></span>
  <span class="sp"></span>
  <button type="button" class="tog" id="t-present" data-act="tglS" data-k="present" aria-pressed="${!!S.present}" title="Larger text for the board">Present</button>
  <button type="button" class="tog" id="t-recall" data-act="setRecall" aria-pressed="${!!S.recall}" title="Hide key words and answers so you can test yourself">Recall</button>
  <button type="button" class="tog srch" data-act="openSearch" title="Search quotations, people, ideas and terms" aria-keyshortcuts="/">${SRCH_IC}<span>Search</span><kbd aria-hidden="true">/</kbd></button>
  <span class="disp"><button type="button" class="tog" data-act="toggleDisp" aria-expanded="${V.disp}" aria-controls="disp-panel">Settings</button>${V.disp?dispPanel():""}</span>
`;
}
const TABS=[
 [["play","The play","Acts, stagecraft and the chain of events"],["people","People","Who they are and how they change"],["ideas","Ideas","The big ideas that run through the play"],["context","Context","1912, 1945 and Priestley"],["quotes","Quotations","Every quotation, to look closer at and keep"]],
 [["steps","Step by step","Six steps from question to essay"],["exam","Exam room","Marks, past questions, decoder and models"],["glossary","Glossary","Every term, with a line to show it"],["soon","Test soon","Ten minutes, thirty, or the night before"],["planner","Planner","A revision plan to a date"]],
 [["games","Games","Who said it, the chain, the ledger and more"],["book","My notebook","Kept lines, notes and your trail"],["classroom","Classroom","Boards for the front of the room"]]];
const GROUP_NAMES=["The play","Writing and the exam","Yours"];
const TABOF={act:"play",chain:"play",person:"people",idea:"ideas",pastq:"exam",decode:"exam",models:"exam"};
const ABOUT_LINKS=[["edna","Edna’s list","Secrets you have found, and riddles for the rest"],["help","How to use","Every tool, in a few lines"],["teachers","For teachers","Lesson ideas and adaptations"]];
const tabsHTML=menu=>TABS.map(g=>g.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}"${menu?"":` title="${t}"`}>${l}${menu?`<small>${t}</small>`:""}</button>`).join("")).join(menu?"":`<span class="tsep" aria-hidden="true"></span>`)+(menu?"":`<span class="tsep" aria-hidden="true"></span><button type="button" class="ntab nt-help" data-tab="help" data-go="help" title="Every tool, explained">How to use</button>`);
const menuHTML=()=>TABS.map((g,i)=>`<div class="mg"><p class="mg-h">${GROUP_NAMES[i]}</p>${g.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${l}<small>${t}</small></button>`).join("")}</div>`).join("")+`<div class="mg"><p class="mg-h">About the book</p>${ABOUT_LINKS.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${l}<small>${t}</small></button>`).join("")}</div>`;
function syncTabs(r){const cur=TABOF[r.v]||r.v;$$("[data-tab]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.tab===cur)));const mb=$("#menu-btn");if(mb){const t=$(`#tabs [data-tab="${cur}"]`);$(".mb-now",mb).textContent=t?t.textContent:r.v==="home"?"Title page":""}}
function closeMenu(){const m=$("#menu");if(m&&!m.hidden){m.hidden=true;$("#menu-btn").setAttribute("aria-expanded","false")}}
function dispPanel(){
  return `<div class="disp-panel" id="disp-panel">
   <div class="dp-top"><span class="dp-t">Settings</span><button type="button" class="btn sm" data-act="toggleDisp">Done</button></div>
   <div class="dp-g"><span class="dp-h">Quick set-ups</span><div class="row">${[["first","First time through","Must know, Recall off"],["revise","Revising","Useful, Recall on"],["plain","Plain and steady","Clear reading, calmer motion"]].map(([k,l,t])=>`<button type="button" class="btn sm" data-act="preset" data-k="${k}" title="${t}">${l}</button>`).join("")}</div><p class="note">Each one changes only what it says. You can change anything afterwards.</p></div>
   <div class="dp-g"><span class="dp-h">How much help</span><div class="row dp-tg">
     <button type="button" class="tog" data-act="setRecall" aria-pressed="${!!S.recall}" title="Hide key words and answers so you can test yourself">Recall</button>
     <button type="button" class="tog" data-act="tglS" data-k="present" aria-pressed="${!!S.present}" title="Larger text for the board">Present</button></div>
     <p class="note">Recall hides key words and covers answers: say it first, then tap to check.</p></div>
   <div class="dp-g"><span class="dp-h">How it looks</span>
   <div class="disp-row"><span class="lab">Lighting</span><span class="seg" role="group" aria-label="Lighting">${segBtns("setTheme",S.theme,THEME_NAMES)}</span></div>
   <div class="disp-row"><span class="lab">Text size</span><span class="seg" role="group" aria-label="Text size">${segBtns("setSize",S.size,[["s","A−"],["m","A"],["l","A+"],["xl","A++"]])}</span></div>
   <div class="disp-row"><span class="lab" id="lab-ov">Colour overlay</span><span class="ov-sw" role="group" aria-labelledby="lab-ov">${Object.keys(OVC).map(k=>`<button type="button" data-act="setOv" data-v="${k}" aria-pressed="${S.ov===k}" aria-label="${k} overlay" title="${k}" style="--sw:${OVC[k]}"></button>`).join("")}</span>
     <label class="row" for="ov-str"><span class="lab">Strength</span><input type="range" id="ov-str" data-in="ovStr" min="10" max="100" step="5" value="${S.ovA}" ${S.ov==="off"?"disabled":""}><output class="mono">${S.ovA}%</output></label></div>
   <div class="row dp-tg">
     <button type="button" class="tog" data-act="tglS" data-k="clear" aria-pressed="${S.clear}" title="Plainer font, larger text">Clear reading</button>
     <button type="button" class="tog" data-act="tglS" data-k="ruler" aria-pressed="${S.ruler}" title="A band that follows your pointer">Reading ruler</button>
     <button type="button" class="tog" data-act="tglS" data-k="calm" aria-pressed="${S.calm}" title="Turn off animation">Calmer motion</button>
     <button type="button" class="tog" data-act="tglS" data-k="sound" aria-pressed="${S.sound}" title="The doorbell and the telephone make a sound">Sound</button>
     <button type="button" class="tog" data-act="tglS" data-k="morning" aria-pressed="${!!S.morning}" title="Morning light, for a page that is not an evening">Morning</button>
   </div></div>
   <div class="dp-g"><span class="dp-h">About the book</span><div class="row">${ABOUT_LINKS.map(([v,l])=>`<button type="button" class="btn sm" data-go="${v}">${l}</button>`).join("")}</div></div>
   <div class="dp-g"><span class="dp-h">Your work</span><div class="row"><button type="button" class="btn sm" data-sw-open>Save or move my work</button></div><p class="note">Your work stays in this browser. Save it to a file to take it to another computer.</p></div>
  </div>`;
}

/* ---------- routes ----------
   VIEWS.name=(a,b)=>html draws #name.a.b. Add every new name to SECTION (and SUB). Clicks are data-act → ACT, navigation data-go,
   inputs data-in / data-ch, and data-store saves a textarea into U by dotted path. */
const VIEWS={},AFTER={};
const SECTION={home:"",play:"play",act:"play",chain:"play",people:"",person:"",ideas:"",idea:"",context:"",quotes:"",steps:"",exam:"exam",pastq:"exam",decode:"exam",models:"exam",glossary:"",soon:"",planner:"",games:"games",book:"",classroom:"",teachers:"",edna:"",help:""};
const SUB={
 play:()=>[["play","The play"]].concat((typeof ACTS!=="undefined"?ACTS:[]).map(a=>["act."+a.n,a.n==="end"?"The end":"Act "+a.n])).concat([["chain","Chain of events"]]),
 exam:()=>[["exam","Exam room"],["pastq","Past questions"],["decode","Question decoder"],["models","Model answers"]],
 games:()=>[["games","All games"],["games.who","Who said it?"],["games.order","Order the chain"],["games.ledger","Responsibility ledger"],["games.interrogate","Interrogation"],["games.tf","True or false"],["games.review","Review queue"]]
};
let LASTKEY="",ROUTE={v:"home",a:"",b:"",key:"home"};
function parse(){let h="";try{h=decodeURIComponent((location.hash||"").replace(/^#/,""))}catch(e){h=""}h=h||"home";const [v,a,b]=h.split(".");return {v:VIEWS[v]?v:"home",a:a||"",b:b||"",key:VIEWS[v]?h:"home"}}
function go(h){if((location.hash||"").replace(/^#/,"")===h)render(false);else location.hash=h}
const PAGE_TITLES={home:"Title page",play:"The play",chain:"Chain of events",people:"People",ideas:"Ideas",context:"Context",quotes:"Quotations",steps:"Step by step",exam:"Exam room",pastq:"Past questions",decode:"Question decoder",models:"Model answers",glossary:"Glossary",soon:"Test soon",planner:"Revision planner",games:"Games",book:"My notebook",classroom:"Classroom",teachers:"For teachers",edna:"Edna’s list",help:"How to use"};
function routeTitle(r){
  if(r.v==="act"){const a=ACTN(r.a);return a?a.title||"Act "+r.a:"Act "+r.a}
  if(r.v==="person"){const p=PERSON(r.a);return p?p.name:"People"}
  if(r.v==="idea"){const i=IDEA(r.a);return i?i.name:"Ideas"}
  if(r.v==="games"&&r.a){const g=(SUB.games().find(x=>x[0]==="games."+r.a)||[])[1];return g||"Games"}
  return PAGE_TITLES[r.v]||r.v}
/* Your trail: the last 30 pages opened (key, title, time), newest first, kept in U.notes.trail */
function trailAdd(r){if(r.v==="home"||r.v==="book")return;const t=U.notes.trail=Array.isArray(U.notes.trail)?U.notes.trail:[];const key=r.key;if(t[0]&&t[0].split("\t")[0]===key)return;
  U.notes.trail=[key+"\t"+routeTitle(r)+"\t"+new Date().toISOString()].concat(t.filter(x=>x.split("\t")[0]!==key)).slice(0,30);saveSoon()}
let RENDERS=0;
function render(keep){
  const r=parse();const same=r.key===LASTKEY;const y=window.scrollY;
  if(!same&&T&&!keep&&ROUTE.v!==r.v){T.running=false}
  ROUTE=r;LASTKEY=r.key;
  let html="";try{html=VIEWS[r.v](r.a,r.b)}catch(e){console.error(e);html='<div class="empty"><b>Something went wrong</b>This page could not be drawn. Try the title page.</div>'}
  if(S.recall&&!["classroom","help","teachers"].includes(r.v))html=RECALL_BAN+html;
  $("#main").innerHTML=`<div class="view${keep||same?" still":""}" id="v-${r.v}">${html}</div>`;
  if(r.v==="act"&&r.a&&S.lastAct!==String(r.a)){S.lastAct=String(r.a);saveSoon()}
  R.dataset.act=r.v==="act"&&r.a?String(r.a):(S.lastAct||"1");
  subnav(r);syncTabs(r);closeMenu();
  try{foldPanels(r)}catch(e){console.error(e)}
  try{AFTER[r.v]&&AFTER[r.v](r.a,r.b)}catch(e){console.error(e)}
  try{eggTag()}catch(e){console.error(e)}
  if(!same){RENDERS++;try{trailAdd(r);eggVisit(r)}catch(e){console.error(e)}}
  setStick();
  if(keep||same)window.scrollTo(0,y);
  else if(r.b&&document.getElementById("pn-"+r.b)){const el=document.getElementById("pn-"+r.b),d=el.closest("details");if(d)d.open=true;el.scrollIntoView()}
  else window.scrollTo(0,0);
}
const rerender=()=>render(true);
function subnav(r){
  const sec=SECTION[r.v],n=$("#subnav");
  if(!SUB[sec]){n.hidden=true;n.innerHTML="";return}
  n.hidden=false;
  const cur=r.v==="games"&&!r.a?"games":r.v+(r.a?"."+r.a:"");
  n.innerHTML=`<span class="sr">${esc(sec==="play"?"The play":sec==="exam"?"Exam room":"Games")}: views</span>`+SUB[sec]().map(([v,l])=>`<button type="button" data-go="${v}" aria-current="${v===cur||(v==="play"&&r.v==="play")}">${l}</button>`).join("");
}
function setStick(){const b=$(".bar");const st=getComputedStyle(b).position==="sticky";R.style.setProperty("--stick",(st?b.offsetHeight+14:14)+"px")}
window.addEventListener("resize",setStick);
window.addEventListener("hashchange",()=>render(false));

/* ---------- events ---------- */
const ACT={},IN={},CH={};
document.addEventListener("click",e=>{
  const eg=e.target.closest("[data-egg]");if(eg)try{eggTap(eg.dataset.egg,eg)}catch(x){console.error(x)}
  const g=e.target.closest("[data-go]");
  if(g){e.preventDefault();if($("#sdlg").open)$("#sdlg").close();if($("#dlg").open)$("#dlg").close();go(g.dataset.go);return}
  const a=e.target.closest("[data-act]");
  if(a&&ACT[a.dataset.act]){ACT[a.dataset.act](a,e);return}
  if(V.disp&&!e.target.closest(".disp")){V.disp=false;drawTools()}
  if(!e.target.closest("#menu,#menu-btn"))closeMenu();
});
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();ACT.openSearch()}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('[role="button"][data-act],[role="link"][data-go]')){e.preventDefault();e.target.click()}
  if(e.key==="Escape"&&V.disp){V.disp=false;drawTools()}
  if(e.key==="Escape")closeMenu();
});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.store){setPath(t.dataset.store,t.value)}if(t.dataset.in&&IN[t.dataset.in])IN[t.dataset.in](t,e)});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ch&&CH[t.dataset.ch])CH[t.dataset.ch](t,e)});

ACT.setShow=b=>{S.show=+b.dataset.v;S.chosen=true;V.exLvl=null;applySettings();rerender();if($("#dlg").open)exRedraw()};
ACT.menu=b=>{const m=$("#menu"),open=m.hidden;m.hidden=!open;b.setAttribute("aria-expanded",String(open));if(open){const f=m.querySelector("button");f&&f.focus()}};
ACT.preset=b=>{const k=b.dataset.k;
  if(k==="first")Object.assign(S,{show:1,recall:false});
  else if(k==="revise")Object.assign(S,{show:2,recall:true});
  else Object.assign(S,{clear:true,calm:true});
  S.chosen=true;V.disp=false;applySettings();rerender();toast({first:"Set up for a first time through",revise:"Set up for revising",plain:"Plain and steady: clear reading, calmer motion"}[k])};
ACT.toggleDisp=()=>{V.disp=!V.disp;drawTools();if(V.disp){const f=$("#disp-panel button");f&&f.focus()}};
ACT.setSize=b=>{S.size=b.dataset.v;applySettings();setStick()};
ACT.setOv=b=>{S.ov=b.dataset.v;applySettings()};
IN.ovStr=t=>{S.ovA=+t.value;const o=$("#overlay");o.style.setProperty("--ov-a",String(S.ovA/100));t.nextElementSibling.textContent=S.ovA+"%";saveSoon()};
ACT.setTheme=b=>{S.theme=b.dataset.v;applySettings()};
ACT.tglS=b=>{S[b.dataset.k]=!S[b.dataset.k];applySettings();setStick();if(b.dataset.k==="recall")rerender();if(b.dataset.k==="morning")try{eggMorning(S.morning)}catch(e){console.error(e)}};
ACT.setRecall=()=>{S.recall=!S.recall;applySettings();rerender();if($("#dlg").open)exRedraw()};
ACT.uncover=b=>{b.classList.toggle("shown")};
ACT.tStart=b=>{const id=b.dataset.id,m=+b.dataset.m;if(T&&T.id===id){T.running=!T.running}else{T={id,left:m*60,running:true}}$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent=(T.running?"Pause":"Resume")+" timer")};
ACT.tReset=b=>{const id=b.dataset.id,m=+b.dataset.m;T={id,left:m*60,running:false};$$(`[data-clock="${id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.remove("low")});$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent="Start timer")};
ACT.closeDlg=()=>{$("#dlg").close()};
ACT.copy=b=>{copyText(b.dataset.t||b.textContent.trim())};
ACT.markStudied=b=>{const id=b.dataset.p;U.studied[id]=!U.studied[id];save();rerender()};
ACT.jump=b=>{const el=document.getElementById("pn-"+b.dataset.k);if(el){const d=el.closest("details");if(d)d.open=true;el.scrollIntoView({behavior:S.calm?"auto":"smooth"})}};
