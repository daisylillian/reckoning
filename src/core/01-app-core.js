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
const S_DEFAULTS={show:1,size:"m",ov:"off",ovA:45,clear:false,ruler:false,calm:false,theme:"auto",chosen:false,present:false,recall:false,sound:false,words:true,morning:false,rung:false,lastAct:"1",rate:0.95,year:"11",timed:"auto",first:false,cnotes:false,big:false,spacing:"normal",contrast:false,curtainCall:false,exl:1};
const S=Object.assign({},S_DEFAULTS,STORED.S||{});
/* settings are only ever short words, numbers or true/false: anything else (say, from an edited file) falls back to its default */
Object.keys(S).forEach(k=>{const v=S[k];if(v!=null&&typeof v==="object"||typeof v==="string"&&!/^[\w.:-]{0,40}$/.test(v))S[k]=k in S_DEFAULTS?S_DEFAULTS[k]:null});
const U=Object.assign(JSON.parse(JSON.stringify(U_FIELDS)),STORED.U||{});
Object.keys(U_FIELDS).forEach(f=>{if(!U[f]||typeof U[f]!=="object")U[f]=JSON.parse(JSON.stringify(U_FIELDS[f]))});
const SAVED_AS={};   /* what each key last held, so only changed keys are written */
function save(){
  const w=(k,v)=>{const s=JSON.stringify(v);if(SAVED_AS[k]!==s){if(lsSet(k,s))SAVED_AS[k]=s}};
  w("rk-set",S);Object.keys(U_FIELDS).forEach(f=>w("rk-u-"+f,U[f]))}
/* typing is saved 0.3 seconds after the last key, and at once if the page is closed or hidden first. svOff: work has just been brought in or undone,
   and this page's old copy must never be written over it (swReload, src/features/savedwork.js) */
let svT=0,svOff=false;
function saveSoon(){if(svOff)return;clearTimeout(svT);svT=setTimeout(saveWaiting,300)}
function saveStop(){clearTimeout(svT);svT=0}
function saveWaiting(){if(!svT||svOff)return;saveStop();save()}
addEventListener("pagehide",saveWaiting);
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden")saveWaiting()});
function getPath(path){return path.split(".").reduce((o,k)=>o==null?o:o[k],U)}
function setPath(path,val){const ks=path.split(".");let o=U;for(let i=0;i<ks.length-1;i++){if(!o[ks[i]]||typeof o[ks[i]]!=="object")o[ks[i]]={};o=o[ks[i]]}o[ks[ks.length-1]]=val;saveSoon()}
const fid=path=>"f-"+path.replace(/[^\w-]/g,"-");
const ta=(path,ph,rows,label)=>`<textarea class="ta" id="${fid(path)}" data-store="${esc(path)}" rows="${rows||3}" placeholder="${esc(ph||"")}" aria-label="${esc(label||ph||"Your notes")}">${esc(getPath(path)||"")}</textarea>`;
/* notes live under U.notes.<area>…: nb("play.who") reads, nbSet writes */
const nb=p=>getPath("notes."+p);
const nbSet=(p,v)=>setPath("notes."+p,v);

/* view state kept in memory */
const V={disp:false,qf:{ch:"",act:"",th:"",kept:false,core:null,q:""},fold:{},chain:"happened",cls:"donow",game:{},exLvl:null,ring:false,photo:false,steps:{},era:"",pq:"",mg:"",mq:"",gs:{},crumbs:null};

/* ---------- art and icons (the look layer supplies ART, see src/art) ---------- */
const art=k=>(typeof ART!=="undefined"&&ART[k])||"";
const IC={lens:String((typeof ART!=="undefined"&&(ART.lensIcon||(typeof ART.lens==="string"||ART.lens instanceof String?ART.lens:"")))||""),pin:art("pin"),pinned:art("pinned"),bell:art("bell")};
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
setInterval(()=>{if(!T||!T.running)return;T.left--;$$(`[data-clock="${T.id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.toggle("low",T.left<60)});if(T.left<=0){T.running=false;try{clockStrike();toast(quip("strike","Time"));if(T.id==="timed45")bump("timed")}catch(e){toast("Time")}$$(`[data-act="tStart"][data-id="${T.id}"]`).forEach(b=>b.textContent="Start timer")}},1000);

/* ---------- recall (the cover) ----------
   Recall hides answers and key words until tapped. cover(html) wraps an answer; kw(word) a key word. Both do nothing when Recall is off. */
const RECALL_BAN=`<p class="recall-ban"><b>Recall is on.</b> Key words are hidden and answers are covered: say it first, then tap to check. <button type="button" data-act="setRecall">Turn it off</button></p>`;
function cover(html,label){return S.recall?`<span class="cover" role="button" tabindex="0" data-act="uncover" aria-label="${esc(label||"Tap to show the answer")}"><span class="cover-in">${html}</span></span>`:html}
function kw(w){return S.recall?`<b class="kw" role="button" tabindex="0" data-act="uncover" aria-label="Hidden key word: tap to show">${esc(w)}</b>`:`<b class="kw">${esc(w)}</b>`}
/* spaced review (used by the games): items carry their own id; U.rc[id]={b:box,d:due,w:wrong,n:tries}. An item is due from the start of a day,
   so five o'clock on Monday is ready by breakfast on Tuesday. It moves up a box only when it was due: getting it right six times in one
   evening is not the same as remembering it on six different days. */
const ITEMS={};
function mark(id,ok){const r=U.rc[id]||{b:0,d:0,w:0,n:0};const early=ok&&r.n>0&&r.d>Date.now();r.n++;if(!early){if(ok)r.b=Math.min(r.b+1,4);else{r.b=0;r.w++}r.d=new Date().setHours(0,0,0,0)+[1,1,3,7,14][r.b]*DAY}U.rc[id]=r;saveSoon()}
const dueItems=()=>Object.keys(U.rc).filter(id=>ITEMS[id]&&U.rc[id].d<=Date.now()).map(id=>ITEMS[id]);

/* ---------- settings ---------- */
const HOST_THEME=R.getAttribute("data-theme");
const OVC={off:"transparent",cream:"#FFF1BF",peach:"#FFD2AE",rose:"#FFC3D0",mint:"#C4EFD2",blue:"#BCDDF7",lavender:"#DCCAF5",grey:"#CFCFCF"};
const THEME_BASE=[["auto","Auto"],["pink","Pink and intimate"],["hard","Brighter and harder"],["black","Black-out"]];
/* Curtain call: the lighting Edna’s list gives once every secret is found (html[data-theme="curtain"]) */
const themeNames=()=>THEME_BASE.concat(S.curtainCall?[["curtain","Curtain call"]]:[]);
/* Year 10 meets timed tasks later: they stay behind a switch until Timed tasks is turned on (Year 11 has it on) */
const timedOn=()=>S.timed==="on"||(S.timed!=="off"&&S.year==="11");
function applySettings(){
  R.dataset.show=S.show;R.dataset.size=S.size;R.dataset.year=S.year;R.dataset.timed=timedOn()?"on":"off";
  if(S.first)R.dataset.first="";else delete R.dataset.first;
  if(S.big)R.dataset.tap="large";else delete R.dataset.tap;
  if(S.spacing==="wide"||S.spacing==="wider")R.dataset.spacing=S.spacing;else delete R.dataset.spacing;
  if(S.contrast)R.dataset.contrast="high";else delete R.dataset.contrast;
  if(S.theme==="curtain"&&!S.curtainCall)S.theme="auto";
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
/* the Step by step stairs: the same drawing as in the sister books */
const STAIRS_IC=`<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M2 21H18V6H14V10H10V14H6V18H2Z"/><path fill="currentColor" opacity=".55" d="M18 2H22V21H18Z"/></svg>`;
/* the bar: on a phone (640px and under) only Show, Step by step, Search and Settings stay (.ph-hide); Year, Present and Recall live in Settings there */
/* redrawing the toolbar keeps your place in an open Settings panel (on a phone it used to jump to the top; Daisy, 12 Dec 2026) */
function drawTools(){const dp=$("#disp-panel"),sy=dp?dp.scrollTop:0;drawToolsNow();const d2=$("#disp-panel");if(d2&&sy)d2.scrollTop=sy}
function drawToolsNow(){
  const t=$("#tools"),onSteps=ROUTE.v==="steps";
  const ae=document.activeElement,fk=ae&&t.contains(ae)?{id:ae.id,a:ae.dataset.act,k:ae.dataset.k,v:ae.dataset.v}:null;
  t.innerHTML=`
  <span class="grp grp-show"><span class="lab" id="lab-show">Show</span><span class="seg" role="group" aria-labelledby="lab-show">${showBtns()}</span><span class="showhint ph-hide">${SHOWHINT[S.show]}</span></span>
  <button type="button" class="tog tool-steps" id="t-steps" data-act="stepsBtn" aria-pressed="${onSteps}" title="${onSteps?"Back to the full guide, where you were":"A calmer route: one thing at a time"}">${STAIRS_IC}<span>${onSteps?"Full site":"Step by step"}</span></button>
  <span class="sp"></span>
  <span class="grp grp-year ph-hide"><span class="lab" id="lab-yr">Class</span><span class="seg" role="group" aria-labelledby="lab-yr">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span></span>
  <button type="button" class="tog ph-hide" id="t-present" data-act="tglS" data-k="present" aria-pressed="${!!S.present}" title="Larger text for the board"><i class="dot" aria-hidden="true"></i>Present</button>
  <button type="button" class="tog ph-hide" id="t-recall" data-act="setRecall" aria-pressed="${!!S.recall}" title="Hide key words and answers so you can test yourself"><i class="dot" aria-hidden="true"></i>Recall</button>
  <button type="button" class="tog srch" data-act="openSearch" title="Search quotations, people, ideas and terms" aria-keyshortcuts="/">${SRCH_IC}<span>Search</span><kbd aria-hidden="true">/</kbd></button>
  <span class="disp"><button type="button" class="tog" id="t-settings" data-act="toggleDisp" aria-expanded="${V.disp}" aria-controls="disp-panel"><span>Settings</span></button>${V.disp?dispPanel():""}</span>
  <button type="button" class="tog tool-help ph-hide" id="t-help" data-go="help" aria-keyshortcuts="?" title="Every tool, explained (press ?)"><span>How to use</span></button>
`;
  fitHint();fitPanel();
  if(fk){let el=fk.id?document.getElementById(fk.id):null;if(!el&&fk.a)el=$$(`#tools [data-act="${fk.a}"]`).find(x=>x.dataset.k===fk.k&&x.dataset.v===fk.v);if(el)try{el.focus({preventScroll:true})}catch(e){}}
}
/* the hint after Show shows only while the whole strip fits on one row without spilling, as in the sister books */
function fitHint(){const t=$("#tools"),h=t&&$(".showhint",t);if(!h)return;h.classList.remove("hint-off");if(!h.offsetWidth)return;
  const rs=[...t.children].filter(e=>e.offsetWidth&&e.offsetHeight>4).map(e=>e.getBoundingClientRect()),tops=rs.map(r=>r.top),end=t.getBoundingClientRect().right-parseFloat(getComputedStyle(t).paddingRight);
  if(Math.max(...tops)-Math.min(...tops)>16||Math.max(...rs.map(r=>r.right))>end+1)h.classList.add("hint-off")}
/* the Settings panel hangs from the right of its button; when the toolbar wraps and the button sits near the left edge, it lines up with the button's left instead of running off the page, and it is never taller than the space below it */
function fitPanel(){const p=$("#disp-panel");if(!p)return;p.style.left=p.style.right=p.style.maxHeight="";if(getComputedStyle(p).position==="fixed")return;
  const r=p.getBoundingClientRect(),w=document.documentElement.clientWidth;
  if(r.left<8){const b=p.parentElement.getBoundingClientRect().left;p.style.right="auto";p.style.left=Math.max(8,Math.min(b,w-r.width-8))-b+"px"}
  const room=innerHeight-r.top-12;if(r.top>0&&r.height>room)p.style.maxHeight=Math.max(240,room)+"px"}
addEventListener("resize",()=>{fitHint();fitPanel()},{passive:true});
try{document.fonts&&document.fonts.ready.then(()=>{fitHint();fitPanel()})}catch(e){}
const TABS=[
 [["play","The play","Acts, stagecraft and the chain of events"],["people","People","Who they are, how they change and who is tied to whom"],["ideas","Themes","The big ideas, and the readings that compete"],["context","Context","1912, 1945 and Priestley"],["quotes","Quotes","Every quotation to look closer at, keep and weigh"],["trace","Trace","Follow a person or a theme through the whole play"],["glossary","Glossary","Every term, with a line to show it"]],
 [["write","Write","Thesis, plan, upgrade, check, draft and time it"],["games","Games","Review today, who said it, fill the gap and more"],["soon","Test soon","Ten minutes, thirty, or the night before, and a planner to a date"]],
 [["exam","Exam room","Marks, past questions, decoder and models"],["organiser","Organiser","One printable page to revise from"]],
 [["book","My notebook","Kept lines, notes, seals and your trail"],["classroom","Classroom","Boards for the front of the room"]]];
const GROUP_NAMES=["Learn the play","Practise","The exam","Yours"];
const TABOF={act:"play",chain:"play",person:"people",arcs:"people",idea:"ideas",pastq:"exam",decode:"exam",models:"exam",day:"exam",planner:"soon",askme:"soon"};
const ABOUT_LINKS=[["edna","Edna’s list","Secrets you have found, and riddles for the rest"],["help","How to use","Every tool, in a few lines"]];
/* the tabs come in their groups (Learn the play, Practise, The exam, Yours), divided by a fine rule as in the sister books */
const tabsHTML=menu=>TABS.map((g,i)=>{const b=g.map(([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}"${menu?"":` title="${t}"`}>${l}${menu?`<small>${t}</small>`:""}</button>`).join("");return menu?b:`<span class="tgrp" role="group" aria-label="${GROUP_NAMES[i]}"><span class="tg-b">${b}</span></span>`}).join("");
const mItem=([v,l,t])=>`<button type="button" class="ntab" data-tab="${v}" data-go="${v}">${artOf("emblem",v)?`<span class="nt-e" aria-hidden="true">${artOf("emblem",v)}</span>`:""}<span>${l}<small>${t}</small></span></button>`;
/* the Menu (Hereafter's): Title page, then one folding group per tab group; each time it opens, the group holding the current page is open and the rest are shut */
const mGroup=(i,name,items)=>`<div class="mg"><button type="button" class="mg-h" id="mg-h-${i}" data-act="mgTog" aria-expanded="false" aria-controls="mg-l-${i}">${name}</button><div class="mg-l" id="mg-l-${i}" role="group" aria-labelledby="mg-h-${i}" hidden>${items.map(mItem).join("")}</div></div>`;
const menuHTML=()=>`<button type="button" class="ntab m-top" data-tab="home" data-go="home">Title page</button>`+TABS.map((g,i)=>mGroup(i,GROUP_NAMES[i],g)).join("")+mGroup(TABS.length,"About the book",ABOUT_LINKS);
function mgSet(g,on){const h=g&&g.querySelector(".mg-h"),l=g&&g.querySelector(".mg-l");if(!h||!l)return;h.setAttribute("aria-expanded",String(on));l.hidden=!on}
function mgOpenCurrent(){const m=$("#menu");if(!m)return;const cur=m.querySelector('.mg [aria-current="true"]'),gc=cur&&cur.closest(".mg");m.querySelectorAll(".mg").forEach((g,i)=>mgSet(g,gc?g===gc:i===0))}
function syncTabs(r){const cur=TABOF[r.v]||r.v;$$("[data-tab]").forEach(b=>b.setAttribute("aria-current",String(b.dataset.tab===cur)));const mb=$("#menu-btn");if(mb){const t=$(`#tabs [data-tab="${cur}"]`);$(".mb-now",mb).textContent=t?t.textContent:r.v==="home"?"Title page":""}}
function closeMenu(){const m=$("#menu");if(m&&!m.hidden){m.hidden=true;$$('[data-act="menu"]').forEach(x=>x.setAttribute("aria-expanded","false"))}}
const tgBtn=(act,k,label,on,title)=>`<button type="button" class="tog" data-act="${act}"${k?` data-k="${k}"`:""} aria-pressed="${!!on}" title="${esc(title||"")}">${label}</button>`;
function dispPanel(){
  return `<div class="disp-panel" id="disp-panel" role="group" aria-label="Settings">
   <div class="dp-top"><span class="dp-t">Settings</span><button type="button" class="btn sm" data-act="toggleDisp">Done</button></div>
   <div class="dp-g"><span class="dp-h">Quick set-ups</span><div class="row">${[["first","First time through","Must know, Recall off"],["revise","Revising","Useful, Recall on"],["plain","Plain and steady","Clear reading, calmer motion"]].map(([k,l,t])=>`<button type="button" class="btn sm" data-act="preset" data-k="${k}" title="${t}">${l}</button>`).join("")}</div><p class="note">Each one changes only what it says. You can change anything afterwards.</p></div>
   <div class="dp-g"><span class="dp-h">Who’s reading</span><span class="seg" role="group" aria-label="Year group">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span><p class="note">${S.year==="10"?"Year 10: timed tasks wait until you switch them on below.":"Year 11: timed tasks are on."}</p></div>
   <div class="dp-g"><span class="dp-h">How much help</span><div class="dp-tg">
     ${tgBtn("setRecall","","Recall",S.recall,"Hide key words and answers so you can test yourself")}
     ${tgBtn("tglS","first","First reading",S.first,"Hide what happens later until you have marked each act as read")}${tgBtn("tglS","cnotes","Content notes",S.cnotes,"A short note before pages that deal with death, abuse of power or pregnancy")}
     ${tgBtn("tglTimed","","Timed tasks",timedOn(),"Show the 45-minute practice and timers")}</div>
     <p class="note">Recall hides key words and covers answers: say it first, then tap to check. First reading keeps later acts under wraps.</p></div>
   <div class="dp-g"><span class="dp-h">How it looks</span>
   <div class="disp-row"><span class="lab">Text size</span><span class="seg" role="group" aria-label="Text size">${segBtns("setSize",S.size,[["s","A−"],["m","A"],["l","A+"],["xl","A++"]])}</span></div>
   <div class="disp-row"><span class="lab">Line and letter spacing</span><span class="seg" role="group" aria-label="Line and letter spacing">${segBtns("setSpacing",S.spacing||"normal",[["normal","Normal"],["wide","Wide"],["wider","Wider"]])}</span></div>
   <div class="disp-row"><span class="lab" id="lab-ov">Colour overlay</span><span class="ov-sw" role="group" aria-labelledby="lab-ov">${Object.keys(OVC).map(k=>`<button type="button" data-act="setOv" data-v="${k}" aria-pressed="${S.ov===k}" aria-label="${k} overlay" title="${k}" style="--sw:${OVC[k]}"></button>`).join("")}</span>
     <label class="row" for="ov-str"><span class="lab">Strength</span><input type="range" id="ov-str" data-in="ovStr" min="10" max="100" step="5" value="${S.ovA}" ${S.ov==="off"?"disabled":""}><output class="mono">${S.ovA}%</output></label></div>
   <div class="disp-row"><span class="lab">Lighting</span><span class="seg" role="group" aria-label="Lighting">${segBtns("setTheme",S.theme,themeNames())}</span></div>
   <div class="dp-tg">
     ${tgBtn("tglS","present","Present",S.present,"Larger text for the board")}${tgBtn("tglS","big","Bigger buttons",S.big,"Larger tap targets")}${tgBtn("tglS","contrast","High contrast",S.contrast,"Black and white, stronger colours, no paper texture")}
     ${tgBtn("tglS","clear","Clear reading",S.clear,"Plainer font, larger text")}${tgBtn("tglS","ruler","Reading ruler",S.ruler,"A band that follows your pointer")}
     ${tgBtn("tglS","calm","Calmer motion",S.calm,"Turn off animation")}${tgBtn("tglS","words","Word help",S.words!==false,"A dotted line under hard words. Press one for its meaning")}${tgBtn("tglS","sound","Sound",S.sound,"The doorbell, the telephone and the clock make a sound")}
     ${tgBtn("tglS","morning","Morning",S.morning,"Morning light, for a page that is not an evening")}</div>
   </div>
   <div class="dp-g"><span class="dp-h">Your work</span><div class="row"><button type="button" class="btn sm" data-sw-open>Save or move my work</button></div><p class="note">Your work stays in this browser. Save it to a file to take it to another computer.</p></div>
   <div class="dp-g"><span class="dp-h">About the book</span><div class="row">${ABOUT_LINKS.map(([v,l])=>`<button type="button" class="btn sm" data-go="${v}">${l}</button>`).join("")}</div></div>
  </div>`;
}

/* ---------- routes ----------
   VIEWS.name=(a,b)=>html draws #name.a.b. Add every new name to SECTION (and SUB). Clicks are data-act → ACT, navigation data-go,
   inputs data-in / data-ch, and data-store saves a textarea into U by dotted path. */
const VIEWS={},AFTER={};
const SECTION={home:"",play:"play",act:"play",chain:"play",people:"",person:"",arcs:"",ideas:"",idea:"",context:"",quotes:"quotes",trace:"",steps:"",write:"write",exam:"exam",pastq:"exam",decode:"exam",models:"exam",day:"exam",organiser:"organiser",glossary:"",soon:"soon",planner:"soon",askme:"soon",games:"games",book:"",classroom:"classroom",edna:"",help:""};
const SUB_LABEL={soon:"Test soon",play:"The play",quotes:"Quotes",write:"Write",exam:"Exam room",games:"Games",organiser:"Organiser",classroom:"Classroom"};
const SUBROUTES=["games","quotes","write","organiser"];
const SUB={
 play:()=>[["play","The play"]].concat((typeof ACTS!=="undefined"?ACTS:[]).map(a=>["act."+a.n,a.n==="end"?"The end":"Act "+a.n])).concat([["chain","Chain of events"]]),
 quotes:()=>[["quotes","The bank"],["quotes.weigh","Weigh the evidence"],["quotes.clinic","Interpretation clinic"]],
 /* write: set in src/views/13-write.js, from its own groups */
 exam:()=>[["exam","Exam room"],["pastq","Past questions"],["decode","Question decoder"],["models","Model answers"],["day","The day itself"]],
 soon:()=>[["soon","Test soon"],["planner","Planner"]],
 organiser:()=>ORG_SUB(),
 games:()=>[["games","All games"],["games.review","Review today"],["games.word","Class word"],["games.who","Who said it?"],["games.gap","Fill the gap"],["games.pink","Pink or hard?"],["games.order","Order the chain"],["games.ledger","Responsibility ledger"],["games.interrogate","Interrogation"],["games.tf","True or false"],["games.terms","Name the method"],["games.seat","Seating plan"],["games.direct","Direct it"],["games.grade","Guess the grade"],["games.quiz","Which character are you?"],["games.cards","Postcards"]]
};
let LASTKEY="",ROUTE={v:"home",a:"",b:"",key:"home"};
function parse(){let h="";try{h=decodeURIComponent((location.hash||"").replace(/^#/,""))}catch(e){h=""}h=h||"home";const [v,a,b]=h.split(".");return {v:VIEWS[v]?v:"home",a:a||"",b:b||"",key:VIEWS[v]?h:"home"}}
function go(h){if(h==="help"){openHelp();return}if((location.hash||"").replace(/^#/,"")===h)render(false);else location.hash=h}
const PAGE_TITLES={home:"Title page",play:"The play",chain:"Chain of events",people:"People",arcs:"Arcs and the map",trace:"Trace",write:"Write",organiser:"Knowledge organiser",ideas:"Themes",context:"Context",quotes:"Quotes",steps:"Step by step",exam:"Exam room",pastq:"Past questions",decode:"Question decoder",models:"Model answers",day:"The day itself",glossary:"Glossary",soon:"Test soon",planner:"Revision planner",askme:"Ask me about it",games:"Games",book:"My notebook",classroom:"Classroom",edna:"Edna’s list",help:"How to use"};
function routeTitle(r){
  if(r.v==="act")return actLabel(r.a);
  if(r.v==="person"){const p=PERSON(r.a);return p?p.name:"People"}
  if(r.v==="idea"){const i=IDEA(r.a);return i?i.name:"Themes"}
  if(r.v==="steps"&&r.a){const s=(typeof SBS_STEPS!=="undefined"?SBS_STEPS:[]).find(x=>x.id===r.a);if(s)return "Step "+s.n+": "+s.t;if(r.a==="teachers")return "Teaching with Step by step"}
  if(r.v==="trace"&&r.b){const t=r.a==="person"?whoName(r.b):r.a==="idea"&&IDEA(r.b)?IDEA(r.b).name:"";if(t)return "Trace: "+t}
  const sec=SECTION[r.v];
  if(r.a&&sec&&SUB[sec]&&SUBROUTES.includes(r.v)){const g=(SUB[sec]().find(x=>x[0]===r.v+"."+r.a)||[])[1];if(g)return g.replace(/ \(\d+\)$/,"")}
  return PAGE_TITLES[r.v]||r.v}
/* Your trail: the last 30 pages opened (key, title, time), newest first, kept in U.notes.trail */
function trailAdd(r){if(r.v==="home"||r.v==="book")return;const t=U.notes.trail=Array.isArray(U.notes.trail)?U.notes.trail:[];const key=r.key;if(t[0]&&t[0].split("\t")[0]===key)return;
  U.notes.trail=[key+"\t"+routeTitle(r)+"\t"+new Date().toISOString()].concat(t.filter(x=>{const [k,n]=x.split("\t");return k!==key&&n!==routeTitle(r)})).slice(0,30);saveSoon()}
/* the running foot, as at the bottom of a programme's pages: the play, the part of the guide, the page */
function runFoot(r){const f=$("#runfoot");if(!f)return;f.hidden=r.v==="home";const tab=TABOF[r.v]||r.v,g=TABS.findIndex(x=>x.some(t=>t[0]===tab)),t=routeTitle(r),part=g>=0?GROUP_NAMES[g]:"";
  f.innerHTML=`<i>An Inspector Calls</i>${part?`<span>${esc(part)}</span>`:""}${t&&t!==part&&t.toLowerCase()!==part.toLowerCase()?`<span>${esc(t)}</span>`:""}`}
/* A redraw replaces the page, so somebody using the keyboard would be sent back to the top. focusWas notes which control had the focus
   (its data attributes, and which of several alike) and focusBack finds it again; if it has gone, the control now nearest to its place. */
const FOCUSABLE="button,summary,input,textarea,select,a[href],[tabindex='0']";
const focusSig=el=>el.tagName+(el.id?"#"+el.id:"")+[...el.attributes].filter(x=>x.name.startsWith("data-")).map(x=>x.name+"="+x.value).join(" ");
function focusWas(){const m=$("#main"),el=document.activeElement;if(!el||el===m||!m.contains(el))return null;
  if(!el.matches(FOCUSABLE))return {head:true};
  const all=$$(FOCUSABLE,m),name=focusSig(el),typed=el.tagName==="TEXTAREA"||(el.tagName==="INPUT"&&["text","search"].includes(el.type));
  return {name,at:all.indexOf(el),nth:all.filter(x=>focusSig(x)===name).indexOf(el),sel:typed?[el.selectionStart,el.selectionEnd]:null}}
function focusBack(w){if(!w)return;const m=$("#main"),cur=document.activeElement;if(cur&&cur!==document.body&&m.contains(cur))return;
  if(w.head){const h=$(".h2",m)||$(".home-title",m);if(h){h.setAttribute("tabindex","-1");h.focus({preventScroll:true})}return}
  const all=$$(FOCUSABLE,m),ok=x=>x&&!x.disabled&&x.offsetParent!==null,same=all.filter(x=>focusSig(x)===w.name);
  const el=[same[w.nth],same[0]].find(ok)||all.slice(Math.max(0,w.at)).find(ok)||all.filter(ok).pop();if(!el)return;
  try{el.focus({preventScroll:true});if(w.sel&&el.setSelectionRange)el.setSelectionRange(w.sel[0],w.sel[1])}catch(e){}}
let RENDERS=0;
function render(keep){
  if(location.hash==="#help"){try{history.replaceState(null,"","#"+(LASTKEY||"home"))}catch(e){}setTimeout(openHelp,0);if(LASTKEY)return}
  const r=parse();const same=r.key===LASTKEY,within=!same&&ROUTE&&ROUTE.v===r.v;const y=window.scrollY;
  if(!same&&T&&!keep&&ROUTE.v!==r.v){T.running=false}
  ROUTE=r;LASTKEY=r.key;R.dataset.view=r.v;
  if(r.v!=="steps")V.fullKey=r.key;
  let html="";try{html=VIEWS[r.v](r.a,r.b)}catch(e){console.error(e);html='<div class="empty"><b>Something went wrong</b>This page could not be drawn. Try the title page.</div>'}
  try{html=cnoteInto(r,html)}catch(e){console.error(e)}
  if(S.recall&&!["classroom","help"].includes(r.v))html=RECALL_BAN+html;
  let rib="";try{rib=ribbonHTML(r)}catch(e){console.error(e)}
  const was=keep||same?focusWas():null;
  $("#main").innerHTML=`<div class="view${keep||same?" still":within?" within":""}" id="v-${r.v}" data-view="${esc(r.v)}"${r.a?` data-sub="${esc(r.a)}"`:""}>${rib}${html}</div>`;
  if(r.v==="act"&&r.a&&S.lastAct!==String(r.a)){S.lastAct=String(r.a);saveSoon()}
  R.dataset.act=r.v==="act"&&r.a?String(r.a):r.v==="play"&&V.tl?String(V.tl.n):(S.lastAct||"1");   /* the banner is lit for the act in front of you */
  try{roomSet(r)}catch(e){console.error(e)}
  subnav(r);syncTabs(r);closeMenu();
  try{crumbs(r)}catch(e){console.error(e)}
  try{foldPanels(r)}catch(e){console.error(e)}
  try{AFTER[r.v]&&AFTER[r.v](r.a,r.b)}catch(e){console.error(e)}
  try{autoNext(r)}catch(e){console.error(e)}
  try{runFoot(r)}catch(e){console.error(e)}
  try{dykSlip(r)}catch(e){console.error(e)}
  try{whClose();wordHelp($("#main"))}catch(e){console.error(e)}
  try{eggTag()}catch(e){console.error(e)}
  try{cameoPlay()}catch(e){console.error(e)}
  if(!same){RENDERS++;try{if(Date.now()-EGGAT>1200)ACT.closeE();trailAdd(r);eggVisit(r)}catch(e){console.error(e)}}
  try{setTimeout(checkSeals,80)}catch(e){}
  const st=$("#t-steps");if(st){const on=r.v==="steps";st.setAttribute("aria-pressed",String(on));st.title=on?"Back to the full guide, where you were":"A calmer route: one thing at a time";const sl=$("span",st);if(sl)sl.textContent=on?"Full site":"Step by step"}
  setStick();
  if(keep||same)window.scrollTo(0,y);
  else if(r.b&&document.getElementById("pn-"+r.b)){const el=document.getElementById("pn-"+r.b),d=el.closest("details");if(d)d.open=true;el.scrollIntoView()}
  else window.scrollTo(0,0);
  if(TRAIL_Y!==null&&!keep&&!same){const ty=TRAIL_Y;requestAnimationFrame(()=>window.scrollTo(0,ty))}TRAIL_Y=null;
  if(!keep&&!same){try{arrive(r)}catch(e){console.error(e)}}
  else focusBack(was);
}
const rerender=()=>render(true);
function subnav(r){
  const sec=SECTION[r.v],n=$("#subnav");
  if(!SUB[sec]){n.hidden=true;n.innerHTML="";return}
  n.hidden=false;
  const cur=r.v+(r.a&&SUBROUTES.concat(["act"]).includes(r.v)?"."+r.a:"");
  n.innerHTML=`<span class="sr">${esc(SUB_LABEL[sec]||"Views")}: views</span>`+SUB[sec]().map(([v,l])=>`<button type="button" data-go="${v}" aria-current="${v===cur||(v==="play"&&r.v==="play")}">${l}</button>`).join("");
  subStrip(n,true);
}
/* on a phone five or more views run on one line that slides sideways (look: .subnav in the shared styles); the current one
   starts in the middle, and data-more says which edge has more to come, so that edge fades */
function subStrip(n,centre){
  const c=centre&&n.querySelector('[aria-current="true"]'),mark=()=>{const most=n.scrollWidth-n.clientWidth;n.dataset.more=most<3?"":(n.scrollLeft>2?"l":"")+(n.scrollLeft<most-2?"r":"")};
  if(c)n.scrollLeft=c.offsetLeft-n.offsetLeft-(n.clientWidth-c.offsetWidth)/2;
  n.onscroll=mark;mark();
}
addEventListener("resize",()=>{const n=$("#subnav");if(n&&!n.hidden)subStrip(n)},{passive:true});
/* --mast-h: the masthead's height above the tabs, so the look can stick the masthead with the tabs and tools showing (--mast-v is what stays)
   (html[data-stick] .mast{position:sticky;top:calc(var(--mast-h) * -1)}). Kept up to date by a ResizeObserver, resize and setting changes. */
/* a tab group that wraps to a new row drops its dividing rule (.row-start) */
function tabRows(){let top=null;$$("#tabs .tgrp").forEach(g=>{g.classList.toggle("row-start",top!==null&&g.offsetTop>top+4);top=g.offsetTop})}
function setMastH(){try{tabRows()}catch(e){}const m=$("#mast");if(!m)return;const h=headPin(m),st=getComputedStyle(m).position==="sticky";R.style.setProperty("--mast-h",h+"px");R.style.setProperty("--mast-v",(st?m.offsetHeight-h:46)+"px");R.dataset.stick=""}
try{const m=document.getElementById("mast");if(m&&window.ResizeObserver)new ResizeObserver(()=>setMastH()).observe(m)}catch(e){}
try{document.fonts&&document.fonts.ready.then(()=>tabRows());addEventListener("resize",()=>tabRows(),{passive:true})}catch(e){}
function setStick(){setMastH();const b=$(".bar");if(!b)return;const st=getComputedStyle(b).position==="sticky";R.style.setProperty("--stick",(st?b.offsetHeight+14:14)+"px")}
window.addEventListener("resize",setStick);
window.addEventListener("hashchange",()=>render(false));

/* ---------- events ---------- */
const ACT={},IN={},CH={};
document.addEventListener("click",e=>{
  const eg=e.target.closest("[data-egg]");if(eg)try{eggTap(eg.dataset.egg,eg)}catch(x){console.error(x)}
  const g=e.target.closest("[data-go]");
  if(g){e.preventDefault();if($("#sdlg").open)$("#sdlg").close();if($("#dlg").open)$("#dlg").close();if(g.dataset.go!=="help"&&$("#hdlg").open)$("#hdlg").close();go(g.dataset.go);return}
  const a=e.target.closest("[data-act]");
  if(a&&ACT[a.dataset.act]){ACT[a.dataset.act](a,e);return}
  if(V.disp&&!e.target.closest(".disp")){V.disp=false;drawTools()}
  if(!e.target.closest("#menu,#menu-btn"))closeMenu();
});
document.addEventListener("keydown",e=>{
  if(e.key==="/"&&!/input|textarea|select/i.test(document.activeElement.tagName)&&!e.ctrlKey&&!e.metaKey){e.preventDefault();ACT.openSearch()}
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches('[role="button"][data-act],[role="link"][data-go]')&&e.target.click){e.preventDefault();e.target.click()}
  if(e.key==="Escape"&&V.disp){V.disp=false;drawTools();const sb=$("#t-settings");if(sb)sb.focus()}
  if(e.key==="Escape"){const m=$("#menu"),inside=m&&!m.hidden&&m.contains(document.activeElement);closeMenu();if(inside)$("#menu-btn").focus()}
});
document.addEventListener("input",e=>{const t=e.target;if(t.dataset.store){setPath(t.dataset.store,t.value)}if(t.dataset.in&&IN[t.dataset.in])IN[t.dataset.in](t,e)});
document.addEventListener("change",e=>{const t=e.target;if(t.dataset.ch&&CH[t.dataset.ch])CH[t.dataset.ch](t,e)});

ACT.setShow=b=>{S.show=+b.dataset.v;S.chosen=true;V.exLvl=null;applySettings();rerender();if($("#dlg").open)exRedraw()};
ACT.mgTog=b=>mgSet(b.closest(".mg"),b.getAttribute("aria-expanded")!=="true");
ACT.menu=b=>{const m=$("#menu"),open=m.hidden;if(open)mgOpenCurrent();m.hidden=!open;$$('[data-act="menu"]').forEach(x=>x.setAttribute("aria-expanded",String(open)));if(open){const f=m.querySelector("button");f&&f.focus()}};
ACT.preset=b=>{const k=b.dataset.k;
  if(k==="first")Object.assign(S,{show:1,recall:false});
  else if(k==="revise")Object.assign(S,{show:2,recall:true});
  else Object.assign(S,{clear:true,calm:true});
  S.chosen=true;V.disp=false;applySettings();rerender();toast({first:"Set up for a first time through",revise:"Set up for revising",plain:"Plain and steady: clear reading, calmer motion"}[k])};
ACT.toggleDisp=()=>{V.disp=!V.disp;drawTools();if(V.disp){const f=$("#disp-panel button");f&&f.focus()}};
ACT.setSize=b=>{S.size=b.dataset.v;applySettings();setStick()};
ACT.setSpacing=b=>{S.spacing=b.dataset.v;applySettings();setStick()};
ACT.setOv=b=>{S.ov=b.dataset.v;applySettings()};
IN.ovStr=t=>{S.ovA=+t.value;const o=$("#overlay");o.style.setProperty("--ov-a",String(S.ovA/100));t.nextElementSibling.textContent=S.ovA+"%";saveSoon()};
ACT.setTheme=b=>{S.theme=b.dataset.v;applySettings();if(S.theme==="curtain")try{curtainRise()}catch(e){}};
ACT.tglS=b=>{S[b.dataset.k]=!S[b.dataset.k];applySettings();setStick();if(["recall","first","cnotes","big","words"].includes(b.dataset.k))rerender();if(b.dataset.k==="morning")try{eggMorning(S.morning)}catch(e){console.error(e)}};
ACT.tglTimed=()=>{S.timed=timedOn()?"off":"on";applySettings();rerender()};
ACT.setYear=b=>{S.year=b.dataset.v;S.timed="auto";S.chosen=true;applySettings();rerender()};
ACT.stepsBtn=()=>{if(ROUTE.v==="steps")go(V.fullKey&&V.fullKey!=="steps"?V.fullKey:"home");else go("steps")};
ACT.setRecall=()=>{S.recall=!S.recall;applySettings();rerender();if($("#dlg").open)exRedraw()};
ACT.uncover=b=>{b.classList.toggle("shown")};
ACT.tStart=b=>{const id=b.dataset.id,m=+b.dataset.m;if(T&&T.id===id){T.running=!T.running}else{T={id,left:m*60,running:true}}$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent=(T.running?"Pause":"Resume")+" timer")};
ACT.tReset=b=>{const id=b.dataset.id,m=+b.dataset.m;T={id,left:m*60,running:false};$$(`[data-clock="${id}"]`).forEach(c=>{c.textContent=fmt(T.left);c.classList.remove("low")});$$(`[data-act="tStart"][data-id="${id}"]`).forEach(x=>x.textContent="Start timer")};
ACT.closeDlg=()=>{$("#dlg").close()};
ACT.copy=b=>{copyText(b.dataset.t||b.textContent.trim())};
ACT.markStudied=b=>{const id=b.dataset.p;U.studied[id]=!U.studied[id];save();if(U.studied[id])toastQ("read");rerender()};
ACT.jump=b=>{const el=document.getElementById("pn-"+b.dataset.k);if(el){const d=el.closest("details");if(d)d.open=true;el.scrollIntoView({behavior:S.calm?"auto":"smooth"})}};
