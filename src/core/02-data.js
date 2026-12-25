/* ================= DATA: what the views read ================= */
/* Content files declare plain consts (QUOTES, PEOPLE, …). A missing one is treated as empty, so the engine always builds.
   Everything the views read goes through these aliases and lookups, never straight at a content field name that might not exist. */
const QB=typeof QUOTES!=="undefined"?QUOTES:[];
const PPL=typeof PEOPLE!=="undefined"?PEOPLE:[];
const ACTL=typeof ACTS!=="undefined"?ACTS:[];
const CHN=typeof CHAIN!=="undefined"?CHAIN:[];
const IDL=typeof IDEAS!=="undefined"?IDEAS:[];
const CTX=typeof CONTEXT!=="undefined"?CONTEXT:[];
const DYKS=typeof DYK!=="undefined"?DYK:[];
const EXM=typeof EXAM!=="undefined"?EXAM:{};
const PQL=typeof PASTQ!=="undefined"?PASTQ:[];
const DEC=typeof DECODE!=="undefined"?DECODE:[];
const MOD=typeof MODELS!=="undefined"?MODELS:[];
const STP=typeof STEPS!=="undefined"?STEPS:[];
const TRM=typeof TERMS!=="undefined"?TERMS:{};
const WHO_L=typeof WHOSAID!=="undefined"?WHOSAID:[];
const ORD=typeof ORDER!=="undefined"?ORDER:null;
const LDG=typeof LEDGER!=="undefined"?LEDGER:null;
const INT_L=typeof INTERROGATE!=="undefined"?INTERROGATE:[];
const TF_L=typeof TRUEFALSE!=="undefined"?TRUEFALSE:[];
const SOONC=typeof SOON!=="undefined"?SOON:null;
const TCH=typeof TEACH!=="undefined"?TEACH:null;
const EDL=typeof EDNA!=="undefined"?EDNA:[];
const HLP=typeof HELP!=="undefined"?HELP:null;
const TLN=typeof TIMELINE!=="undefined"?TIMELINE:[];
const DBT=typeof DEBATES!=="undefined"?DEBATES:[];
const FXS=typeof FIXES!=="undefined"?FIXES:[];
const LVS=typeof LEVELS!=="undefined"?LEVELS:[];
const EXR=typeof EXAMINER!=="undefined"?EXAMINER:[];
const FRM=typeof FRAMES!=="undefined"?FRAMES:[];
const EXL=typeof EXPLODE!=="undefined"?EXPLODE:[];
const PRC=typeof PRACTICE!=="undefined"?PRACTICE:null;
const MODN=typeof MODEL_NOTE!=="undefined"?MODEL_NOTE:"";
const ESY=typeof ESSAY!=="undefined"?ESSAY:null;
const WHH=typeof WHOSAID_HINTS!=="undefined"?WHOSAID_HINTS:{};
const ABT=typeof ABOUT!=="undefined"?ABOUT:null;

const QPS=typeof QUIPS!=="undefined"?QUIPS:{};
const NWU=typeof NOWUSE!=="undefined"?NOWUSE:{};
const CNT=typeof CNOTES!=="undefined"?CNOTES:[];
const WGH=typeof WEIGH!=="undefined"?WEIGH:[];
const CLN=typeof CLINIC!=="undefined"?CLINIC:[];
const RVL=typeof RIVALS!=="undefined"?RIVALS:[];
const ARCS_L=typeof ARCS!=="undefined"?ARCS:[];
const ARC_ST=typeof ARC_STOPS!=="undefined"?ARC_STOPS:[];
const REL=typeof RELATIONS!=="undefined"?RELATIONS:[];
const THS=typeof THESIS!=="undefined"?THESIS:null;
const UPG=typeof UPGRADES!=="undefined"?UPGRADES:[];
const RVT=typeof REVISE_TASKS!=="undefined"?REVISE_TASKS:[];
const AOC=typeof AOCHECK!=="undefined"?AOCHECK:null;
const PNK=typeof PINKHARD!=="undefined"?PINKHARD:[];
const SET_L=typeof SEATING!=="undefined"?SEATING:null;
const DIR_L=typeof DIRECT!=="undefined"?DIRECT:null;
const WAI=typeof WHOAMI!=="undefined"?WHOAMI:null;
const HNG=typeof HINGES!=="undefined"?HINGES:[];
const CDB=typeof CLS_DEBATES!=="undefined"?CLS_DEBATES:[];
const GAPS=typeof GAPLINES!=="undefined"?GAPLINES:[];

const QBY={};QB.forEach(q=>{QBY[q.id]=q});
const QUOTE=id=>QBY[id];
const PERSON=id=>PPL.find(p=>p.id===id);
/* a person's foil is {id, why} (a bare id is also accepted); this returns {id, person, why} or null */
const foilOf=p=>{const f=p&&p.foil;if(!f)return null;const id=typeof f==="string"?f:f.id,o=PERSON(id);return o?{id,person:o,why:typeof f==="string"?"":f.why||""}:null};
const ACTN=n=>ACTL.find(a=>String(a.n)===String(n));
const IDEA=id=>IDL.find(i=>i.id===id);
/* practice questions (PRACTICE.items) are made to look like past questions so Step by step, the decoder and the planner can take them: ids pr-01, pr-02 … */
const PRL=PRC?arr(PRC.items).filter(x=>x&&x.q).map((x,i)=>({id:"pr-"+String(i+1).padStart(2,"0"),year:"Practice",series:"Practice question "+(i+1),paper:"",n:"",q:x.q,focus:x.g||"",g:x.g||"",bullets:arr(x.bullets),practice:true,verified:true})):[];
const PQ=id=>PQL.find(p=>p.id===id)||PRL.find(p=>p.id===id);
const TERM=id=>{const t=TRM[id];return t?(typeof t==="string"?{term:id,def:t}:t):null};
/* who speaks: the people file gives names; this covers the rest */
const WHO_FALLBACK={birling:"Arthur Birling",sybil:"Sybil Birling",sheila:"Sheila Birling",gerald:"Gerald Croft",eric:"Eric Birling",inspector:"Inspector Goole",eva:"Eva Smith",edna:"Edna",sd:"Stage direction"};
const whoName=id=>{const p=PERSON(id);return p?p.name:WHO_FALLBACK[id]||id};
const SUSPECTS=["birling","sybil","sheila","gerald","eric"];   /* the five the Inspector questions (the photograph game) */
const actLabel=n=>n==="end"?"The end":"Act "+n;
const themeName=k=>{const i=IDEA(k);return i?i.name:k};
const themeChips=ks=>arr(ks).map(k=>`<span class="chip th th-${pcls(k)}" title="${esc(themeName(k))}">${esc(themeName(k))}</span>`).join("");
const lvl=(d,html,cls)=>`<div class="lv${cls?" "+cls:""}" data-d="${d}">${html}</div>`;
const lvlChip=d=>`<span class="lvl">${SHOWNAME[d]}</span>`;

/* ---------- art pieces from the look (ART.cover, ART.era, ART.loom, ART.poster, ART.idea): nothing is drawn when the look has none ---------- */
const artOf=(k,sub)=>{const A=typeof ART!=="undefined"&&ART[k];const v=sub==null?A:A&&A[sub];return typeof v==="string"?v:""};
const coverArt=k=>{const s=artOf("cover",k);return s?`<figure class="cover-art" data-cover="${esc(k)}" aria-hidden="true">${s}</figure>`:""};
/* a plate the look may have for this key (collage.<person>, person.<person>, idea.<id>, ctx.<id>, …); nothing when it has none */
const plateArt=(key,cls)=>{const s=artOf("plate",key);return s?`<figure class="plate${cls?" "+cls:""}" data-plate="${esc(key)}" aria-hidden="true">${s}</figure>`:""};
/* a lit scene and the line under it: a person’s id, or a theme’s letter (src/art/46-scenes.js, src/content/scenes.js) */
const sceneArt=(id,cls)=>{const s=artOf("scene",id),t=typeof SCENES!=="undefined"&&SCENES[id],a=typeof SCENE_ACT!=="undefined"&&SCENE_ACT[id];return s&&(!a||frAllowed(a))?`<figure class="plate scene${cls?" "+cls:""}" data-plate="scene.${esc(id)}">${s}${t?`<figcaption>${esc(t)}</figcaption>`:""}</figure>`:""};
const loomArt=who=>{const s=artOf("loom");return s?`<figure class="loom-art"${who?` data-hl="${esc(who)}"`:""} aria-hidden="true">${s}</figure>`:""};
/* ---------- rich text: quotations in « » or “ ” are marked, and tap through to Look closer when they are in the bank ---------- */
const NORMQ=s=>String(s).replace(/\s+/g," ").replace(/^[«“]+|[»”]+$/g,"").replace(/[.,;:!?…]+$/,"").trim();
const bankCache={};
function bankFind(seg){const n=NORMQ(seg);if(!n)return null;if(n in bankCache)return bankCache[n];
  return bankCache[n]=QB.find(q=>q.ex&&q.text.includes(n))||null}
function rich(s,o){s=String(s??"");let out="",i=0;const re=/«([^»]*)»|“([^”]*)”/g;let m;
  while((m=re.exec(s))){out+=esc(s.slice(i,m.index));const seg=m[1]!=null?m[1]:m[2],shown=m[1]!=null?"“"+seg+"”":m[0];
    const hit=o&&o.plain?null:bankFind(seg);
    out+=hit?`<span role="button" tabindex="0" class="iq" data-act="explode" data-q="${hit.id}" title="Look closer">${esc(shown)}</span>`:`<span class="iq">${esc(shown)}</span>`;
    i=m.index+m[0].length}
  return out+esc(s.slice(i))}
const para=(s,cls)=>s?`<p${cls?` class="${cls}"`:""}>${rich(s)}</p>`:"";
const plist=(a,cls)=>{a=arr(a).filter(Boolean);return a.length?`<ul class="list${cls?" "+cls:""}">${a.map(x=>`<li>${typeof x==="string"?rich(x):richBeat(x)}</li>`).join("")}</ul>`:""};
/* a beat, step or note may be a plain string or an object: text under t, text, beat, what or note, with a quotation reference under q or qid */
function richBeat(b){if(typeof b==="string")return rich(b);if(!isObj(b))return "";
  const t=pick(b,"t","text","beat","what","note","d");const q=pick(b,"q","qid");const qq=q&&QUOTE(q);
  return (b.label?`<span class="badge lab-note">${esc(b.label)}</span> `:"")+(t?rich(t):"")+(qq?` ${qchip(qq.id)}`:"")}
/* a fold inside a panel: sum is escaped HTML, body is HTML; both are needed. o: {open, cls, d} */
const fold=(sum,body,o)=>body?`<details class="fold${o&&o.cls?" "+o.cls:""}"${o&&o.open?" open":""}${o&&o.d?` data-d="${o.d}"`:""}><summary>${sum}</summary><div class="fold-body">${body}</div></details>`:"";
const badge=t=>t?`<span class="badge lab-note">${esc(t)}</span>`:"";
const readingsHTML=rs=>{rs=arr(rs).filter(Boolean);return rs.length?`<div class="readings">${rs.map(r=>typeof r==="string"?`<p class="reading">${rich(r)}</p>`:`<p class="reading"><b>${esc(r.label||"One reading")}:</b> ${rich(r.text||"")}</p>`).join("")}</div>`:""};

/* ---------- keep (My notebook) ---------- */
const isKept=id=>U.saved.some(s=>s.id===id);
function toggleKeep(id){const q=QUOTE(id);if(!q)return;const i=U.saved.findIndex(s=>s.id===id);
  if(i>=0){V.undoKeep={item:U.saved[i],i};U.saved.splice(i,1);toastUndo("Removed from your notebook")}
  else{U.saved.push({id,p:id,q:q.text,l:q.moment||"",t:Date.now()});toastQ("keep","Kept in your notebook")}save()}
ACT.undoKeep=()=>{const u=V.undoKeep;if(!u)return;V.undoKeep=null;if(!U.saved.some(s=>s.id===u.item.id))U.saved.splice(Math.min(u.i,U.saved.length),0,u.item);save();toast("Put back");rerender();syncKeep(u.item.id)};
function syncKeep(id){$$(`[data-act="keep"][data-q="${id}"]`).forEach(b=>{const on=isKept(id);b.setAttribute("aria-pressed",String(on));const s=$("span",b);if(s)s.textContent=on?"Kept":"Keep";const ic=$(".ic",b);if(ic)ic.outerHTML=on?IC.pinned:IC.pin;const f=b.closest(".quote");f&&f.classList.toggle("kept",on)})}
ACT.keep=b=>{toggleKeep(b.dataset.q);syncKeep(b.dataset.q)};
const keepBtn=id=>`<button type="button" class="btn keep" data-act="keep" data-q="${id}" aria-pressed="${isKept(id)}">${isKept(id)?IC.pinned:IC.pin}<span>${isKept(id)?"Kept":"Keep"}</span></button>`;
/* Copy with reference: the line, then who says it and where, ready to paste into notes */
const qRef=q=>`${q.sd?q.text:"“"+q.text+"”"} (${q.sd?"stage direction":whoName(q.who)}, ${actLabel(q.act)}${q.moment?", "+q.moment:""})`;
const copyBtn=id=>`<button type="button" class="btn copyq" data-act="copyQ" data-q="${id}" title="Copy the line with who says it and where"><span>Copy</span></button>`;
ACT.copyQ=b=>{const q=QUOTE(b.dataset.q);if(q)copyText(qRef(q))};
ACT.copyInto=b=>{const q=QUOTE(b.dataset.q);if(q&&q.ex&&q.ex.into)copyText(q.ex.into)};
const lensBtn=id=>{const q=QUOTE(id);return q&&q.ex?`<button type="button" class="btn lens" data-act="explode" data-q="${id}">${IC.lens}<span>Look closer</span></button>`:""};

/* ---------- quotation cards ---------- */
function qtext(q){return q.sd?`<i>${esc(q.text)}</i>`:`“${esc(q.text)}”`}
function qcard(id,o){o=o||{};const q=QUOTE(id);if(!q)return "";
  if(!frAllowed(q.act))return `<figure class="quote locked-q" data-act-n="${esc(q.act)}"><p class="note">A line from ${esc(actLabel(q.act))}, under wraps while First reading is on.</p></figure>`;
  return `<figure class="quote${q.sd?" sd":""}${q.core?" core":""}${isKept(id)?" kept":""}${o.cls?" "+o.cls:""}" data-q="${id}" data-who="${esc(q.who)}" data-act-n="${esc(q.act)}">
   <blockquote class="q-text" data-egg="q.${id}"><p>${qtext(q)}</p></blockquote>
   <figcaption class="q-meta">${q.core?`<span class="q-core" title="Core line: it answers the most questions">◆<span class="sr"> Core line</span></span>`:""}<span class="q-who">${esc(whoName(q.who))}</span><span class="q-where">${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</span>${o.themes===false?"":themeChips(q.themes)}</figcaption>
   <div class="q-actions">${lensBtn(id)}${keepBtn(id)}${copyBtn(id)}${o.extra||""}</div></figure>`}
const qchip=id=>{const q=QUOTE(id);if(!q)return "";if(!frAllowed(q.act))return `<span class="qchip locked-chip">A line from ${esc(actLabel(q.act))}</span>`;const t=q.text.length>70?q.text.slice(0,68)+"…":q.text;return `<button type="button" class="qchip" data-act="explode" data-q="${id}" title="Look closer">${q.sd?`<i>${esc(t)}</i>`:`“${esc(t)}”`}</button>`};
/* a list of quotation cards, in a grid; a long list shows its first few, then the rest on request (Hereafter's way).
   o.limit: how many to show first (default 8, two rows of four; 0 shows them all). Lists only two or three longer than the limit show whole. */
const qcards=(ids,o)=>{o=o||{};ids=arr(ids).filter(i=>QUOTE(i));if(!ids.length)return "";const lim=o.limit==null?8:o.limit,cut=lim>0&&ids.length>lim+2;
  return `<div class="quotes${cut?" q-few":""}">${ids.map((i,k)=>cut&&k>=lim?qcard(i,Object.assign({},o,{cls:((o.cls||"")+" q-x").trim()})):qcard(i,o)).join("")}</div>${cut?qMoreBtn(ids.length):""}`};
const qMoreBtn=n=>`<button type="button" class="btn sm q-more" data-act="qMore">Show all ${n} lines</button>`;

/* ---------- pages and panels ---------- */
/* a page's title; the look may set a small spot picture beside it (ART.page, by route key, or by view on a view's own page) */
const pageArt=()=>{const r=typeof ROUTE!=="undefined"&&ROUTE;if(!r)return "";const s=artOf("page",r.key)||(!r.a?artOf("page",r.v):"");return s?`<figure class="page-art" aria-hidden="true">${s}</figure>`:""};
/* the ring of words that once went round the emblem at the head of a page (not drawn since 6 Dec 2026: the emblem stands alone, as on the other sites) */
const STAMP_RING=`<svg class="stamp-ring" viewBox="0 0 120 120" focusable="false"><defs><path id="stamp-arc" d="M60 60m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0"/></defs><circle cx="60" cy="60" r="57"/><circle cx="60" cy="60" r="41"/><text><textPath href="#stamp-arc" textLength="300">Brumley · case file · spring 1912 · Brumley · case file ·</textPath></text></svg>`;
const PHR=typeof PHRASES!=="undefined"?PHRASES:{};
/* the stage direction (content/directions.js) stands beside the page name, in its brackets, above a plain heading */
const SDIR=typeof DIRECTIONS!=="undefined"?DIRECTIONS:{};
const head=(kick,title,lede)=>{const pa=pageArt();const ph=PHR[title],sd=SDIR[title];if(ph){kick=title;title=ph}return `<header class="head${pa?" has-art":""}${ph?" has-ph":""}">${pa}${kick&&kick!=="An Inspector Calls"?`<p class="kick">${esc(kick)}${sd?` <span class="sdir">(${esc(sd)})</span>`:""}</p>`:""}<h2 class="h2">${esc(title)}</h2>${lede?`<p class="lede">${rich(lede)}</p>`:""}</header>`};
const panel=(id,title,body,o)=>body?`<section class="panel${o&&o.cls?" "+o.cls:""}"${o&&o.d?` data-d="${o.d}"`:""}><h3 class="ph3" id="pn-${id}">${esc(title)}${o&&o.d?` ${lvlChip(o.d)}`:""}</h3>${body}</section>`:"";
const empty=(t,b)=>`<div class="empty"><b>${esc(t)}</b>${b?esc(b):""}</div>`;
const goBtn=(go,label,cls)=>`<button type="button" class="btn${cls?" "+cls:""}" data-go="${go}">${esc(label)}</button>`;
const personArt=(id,cls)=>{const p=PERSON(id),name=p?p.name:whoName(id);const P=typeof ART!=="undefined"&&ART.person||{};const s=(P[id]||P._||"").replace(/\{\{i\}\}/g,esc((name||"?")[0])).replace(/\{\{name\}\}/g,esc(name));const hold=id==='eva'&&/\bbig\b/.test(cls||"")&&typeof eggHas==="function"&&eggHas("hold");return `<span class="mount mount-${pcls(id)}${cls?" "+cls:""}" data-egg="mount.${pcls(id)}"${hold?` data-hold="1500" tabindex="0" role="button" aria-label="${esc(name)}: an empty frame"`:""}>${s}</span>`};
const arcLabel={changes:"Changes",unchanged:"Does not change",between:"Somewhere between"};
/* a generic renderer for text whose shape the content may vary (Teachers, How to use): strings, lists of strings, {h,items}, {key:[…]} */
const HEADKEYS=["h","title","name","head","heading","label","q"];
const niceKey=k=>{k=String(k).replace(/[_-]+/g," ");return k.charAt(0).toUpperCase()+k.slice(1)};
function loose(v,lv){lv=lv||4;if(v==null||v==="")return "";
  if(typeof v==="string"||typeof v==="number")return para(String(v));
  if(Array.isArray(v)){if(v.every(x=>typeof x==="string"))return plist(v);return v.map(x=>loose(x,lv)).join("")}
  if(isObj(v)){const hk=HEADKEYS.find(k=>typeof v[k]==="string");let out=hk?`<h${lv} class="lh">${rich(v[hk])}</h${lv}>`:"";
    Object.keys(v).forEach(k=>{if(k===hk||k==="n"||k==="id")return;const x=v[k];if(x==null||x==="")return;
      if(typeof x==="string"&&["t","text","body","d","p","a"].includes(k))out+=para(x);
      else if(typeof x==="string")out+=`<p><b>${esc(niceKey(k))}:</b> ${rich(x)}</p>`;
      else out+=(hk||["items","list","points","steps","body"].includes(k)?"":`<h${lv} class="lh">${esc(niceKey(k))}</h${lv}>`)+loose(x,Math.min(6,lv+1))});
    return out}
  return ""}
/* chain of events, in the order it happened or in the order Priestley reveals it */
const chainSorted=mode=>CHN.slice().sort((a,b)=>mode==="revealed"?(+(a.revealOrder??a.n)-+(b.revealOrder??b.n)):(+a.n-+b.n));
function chainItem(c,i,mode){const who=PERSON(c.who),nm=who?who.name:(WHO_FALLBACK[c.who]||c.who||"");
  const rv=c.revealed!=null?` <span class="when">Revealed in ${esc(actLabel(c.revealed))}</span>`:"";
  return `<li class="chain-item" data-n="${esc(c.n)}" data-who="${esc(c.who||"")}"><span class="chain-no">${mode==="revealed"?esc(c.revealOrder??c.n):esc(c.n)}</span><div class="chain-card"><p class="chain-when">${esc(c.when||"")}</p><p class="chain-who">${who?`<button type="button" class="link" data-go="person.${c.who}">${esc(nm)}</button>`:esc(nm)}</p><p>${rich(c.what||"")}</p>${c.qid&&QUOTE(c.qid)?`<p class="chain-q">${qchip(c.qid)}</p>`:""}${rv}</div></li>`}
function chainHTML(mode,filterAct){mode=mode||V.chain;let list=chainSorted(mode).filter(c=>c.revealed==null||frAllowed(c.revealed));if(filterAct!=null)list=list.filter(c=>String(c.revealed)===String(filterAct));
  if(!list.length)return empty("The chain is not written yet");
  return `<ol class="chain ${mode}">${list.map((c,i)=>chainItem(c,i,mode)).join("")}</ol>`}
const chainToggle=()=>`<div class="chain-toggle" role="group" aria-label="Order of the chain"><span class="lab">Show it in the order it</span><span class="seg">${segBtns("setChain",V.chain,[["happened","Happened"],["revealed","Priestley reveals it"]])}</span></div>`;
ACT.setChain=b=>{V.chain=b.dataset.v;$$(".chain-wrap").forEach(w=>{w.innerHTML=chainToggle()+`<div class="chain-body">${chainHTML(V.chain,w.dataset.for)}</div>`});};
const chainWrap=act=>`<div class="chain-wrap"${act!=null?` data-for="${act}"`:""}>${chainToggle()}<div class="chain-body">${chainHTML(V.chain,act)}</div></div>`;
/* Next step: one suggested move at the foot of a page. opts: [title, text, attrs] */
function nextStep(opts){opts=opts.filter(Boolean);const [a,b]=opts;if(!a)return "";
  return `<section class="nextstep"><p class="ns-h">Next step</p><div class="ns-row"><button type="button" class="ns-go" ${a[2]}><b>${esc(a[0])}</b><span>${esc(a[1])}</span></button>${b?`<button type="button" class="ns-go ns-2" ${b[2]}><b>Or: ${esc(b[0])}</b><span>${esc(b[1])}</span></button>`:""}</div></section>`}
