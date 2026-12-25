/* ================= VIEWS: context and quotations ================= */
const ERAS=[["1912","1912: the world of the play"],["1945","1945: the world of the audience"],["priestley","Priestley"],["form","Form and genre"],["after","After the first night"]];
/* a Did-you-know item is a string or {title, text, label}; the label says how well documented it is */
const dykItem=x=>typeof x==="string"?{title:"",text:x,label:"",sym:""}:{title:x&&x.title||"",text:pick(x,"t","text","fact")||"",label:x&&x.label||"",sym:x&&x.sym||""};
/* a fact's picture: the stamp its content names (sym), if the look has one */
const dykSym=d=>{const s=d.sym&&typeof ART!=="undefined"&&ART.symbol&&ART.symbol[d.sym];return s?`<span class="dyk-em" aria-hidden="true">${s}</span>`:""};
const dykText=x=>dykItem(x).text;
const dykHTML=x=>{const d=dykItem(x);return d.text?`<li class="dyk-item">${dykSym(d)}<span>${d.title?`<b>${esc(d.title)}.</b> `:""}${rich(d.text)}</span></li>`:""};
/* a fact slip at the foot of a page: no page has one now (6 Dec 2026). The facts live on Context, under Did you know?,
   as on the other sites. Add a route here to bring a slip back to that page. */
const DYK_ON=[];
function dykSlip(r){
  const m=$("#main .view");if(!m||!DYK_ON.includes(r.v)||(r.a&&SUBROUTES.includes(r.v))||$(".dyk-slip",m))return;
  const dyk=DYKS.filter(x=>dykText(x));if(!dyk.length)return;
  let h=0;for(const c of String(r.key))h=(h*31+c.charCodeAt(0))>>>0;
  const d=dykItem(dyk[(h+dayIndex())%dyk.length]);
  const html=`<aside class="dyk-slip" aria-label="Did you know?">${dykSym(d)}<div><p class="dyk-h">Did you know?</p><p>${d.title?`<b>${esc(d.title)}.</b> `:""}${rich(d.text)}</p></div></aside>`;
  const ns=$(".nextstep",m);if(ns)ns.insertAdjacentHTML("beforebegin",html);else m.insertAdjacentHTML("beforeend",html)}
/* common mix-ups: {wrong, right} */
const fixHTML=f=>`<li class="fix"><p class="fix-wrong"><span class="badge lab-note">Mix-up</span> ${rich(f.wrong||"")}</p><p class="fix-right"><b>Better:</b> ${cover(rich(f.right||""))}</p></li>`;
const ctxCard=c=>`<article class="ctx-card" data-era="${esc(c.era)}">${plateArt("ctx."+c.id,"ctx-plate")}<h4 class="lh">${esc(c.title)} <span class="ao-tag">AO3</span></h4><p class="fact">${rich(c.fact||"")}</p>${c.why?`<p class="why"><b>Why it matters in the play:</b> ${rich(c.why)}</p>`:""}</article>`;
/* ---------- Context, as Hereafter's (Daisy, 12 Dec 2026): tabs (Cards, Common mix-ups, Did you know?), a search and one-tap
   era filters, then a list of cards beside one open card (or All cards). Each card: its plate, the facts, “So what? How it
   changes the reading”, the lines it touches, a sentence to weave it in yourself, and Could you use it in an essay?
   Kept in U.notes: ctx.<id> (1 not yet, 2 shaky, 3 got it), ctxseen.<id>, ctxw.<id> (your woven sentence). ---------- */
V.cx=V.cx||{tab:"cards",cur:"",era:"",mode:"one",q:""};
const cxEraLab=k=>{const e=ERAS.find(([x])=>x===k);return e?String(e[1]).split(":")[0]:"More"};
const cxList=()=>{const s=(V.cx.q||"").trim().toLowerCase();return CTX.filter(c=>(!V.cx.era||c.era===V.cx.era)&&(!s||(c.title+" "+c.fact+" "+(c.why||"")).toLowerCase().includes(s)))};
/* the bank lines a card quotes, in its facts or its So what */
const cxLines=c=>{const out=[],t=(c.fact||"")+" "+(c.why||"");(t.match(/[“«]([^”»]{3,})[”»]/g)||[]).forEach(m=>{const s=m.slice(1,-1).trim();const q=QB.find(q=>q.text.includes(s)||s.includes(q.text));if(q&&!out.includes(q.id))out.push(q.id)});return out};
const cxMark=id=>+nb("ctx."+id)||0;
const cxCard=(c,i,n)=>{const m=cxMark(c.id),ls=cxLines(c),nx=cxList()[i+1];
  return `<article class="cx-card" aria-labelledby="cx-t-${esc(c.id)}">
   <div class="cx-top">${plateArt("ctx."+c.id,"cx-plate")}<div><p class="cx-kick">${esc(cxEraLab(c.era))} · ${i+1} of ${n} <span class="ao-tag">AO3</span></p><h3 class="cx-title" id="cx-t-${esc(c.id)}">${esc(c.title)}</h3></div></div>
   ${(()=>{const t=String(c.fact||""),i=t.search(/(?<=[.!?])\s+(?=[A-Z“‘])/);return i>0?`<p class="cx-sum">${rich(t.slice(0,i))}</p><details class="cx-facts" open><summary>The facts</summary><p>${rich(t.slice(i).trim())}</p></details>`:`<p class="cx-sum">${rich(t)}</p>`})()}
   ${c.why?`<div class="cx-so"><p class="cx-lab">So what? How it changes the reading</p><p>${rich(c.why)}</p></div>`:""}
   <details class="cx-weave"><summary><span class="cx-lab">Have a go</span> Weave it into a sentence about a line</summary>${ta("notes.ctxw."+c.id,"Name the line, say what it shows, then let this context explain why.",3,"Your sentence weaving in "+c.title)}</details>
   ${(()=>{const d=DYKS.find(x=>x&&x.ctx===c.id);if(!d)return "";const it=dykItem(d);return `<div class="cx-dyk">${dykSym(it)}<div><p class="cx-lab">Did you know?</p><p>${it.title?`<b>${esc(it.title)}.</b> `:""}${rich(it.text)}</p></div></div>`})()}
   ${ls.length?`<div class="cx-see"><p class="cx-lab">See it in the play</p><div class="row">${ls.map(qchip).join("")}</div></div>`:""}
   <div class="cx-use" role="group" aria-label="Could you use it in an essay?"><span class="cx-lab">Could you use it in an essay?</span>${[[1,"Not yet"],[2,"Shaky"],[3,"Got it"]].map(([v,l])=>`<button type="button" class="tog cx-m cx-m${v}" data-act="cxMark" data-k="${esc(c.id)}" data-v="${v}" aria-pressed="${m===v}">${l}</button>`).join("")}</div>
   ${nx?`<p class="cx-next"><button type="button" class="cx-nb" data-act="cxOpen" data-k="${esc(nx.id)}"><span>Next</span>${esc(nx.title)}</button></p>`:""}
  </article>`};
VIEWS.context=()=>{
  const dyk=DYKS.filter(x=>dykText(x)),eras=ERAS.filter(([k])=>CTX.some(c=>c.era===k));
  if(V.cx.tab==="cards"&&V.cx.mode!=="all"){const L0=cxList(),c0=L0.find(c=>c.id===V.cx.cur)||L0[0];if(c0&&!nb("ctxseen."+c0.id))nbSet("ctxseen."+c0.id,1)}
  const seen=CTX.filter(c=>nb("ctxseen."+c.id)).length,got=CTX.filter(c=>cxMark(c.id)===3).length;
  const tab=(k,l,sub)=>`<button type="button" class="cx-tab" role="tab" data-act="cxTab" data-k="${k}" aria-selected="${V.cx.tab===k}">${l}<small>${sub}</small></button>`;
  let body="";
  if(V.cx.tab==="fixes")body=FXS.length?`<p class="note">Things pupils often get wrong about the play, each with a better version. Say the better version before you tap to check it.</p><ul class="list fixes">${FXS.map(fixHTML).join("")}</ul>`:empty("No mix-ups written yet");
  else if(V.cx.tab==="dyk")body=dyk.length?`<ul class="list dyk">${dyk.map(dykHTML).join("")}</ul>`:empty("Nothing here yet");
  else{const L=cxList();let cur=L.find(c=>c.id===V.cx.cur)||L[0];
    const chips=`<div class="cx-filt"><label class="sr" for="cx-q">Search the context cards</label><input class="inp cx-q" id="cx-q" type="search" data-in="cxQ" value="${esc(V.cx.q||"")}" placeholder="Search the cards"><span class="cx-chips" role="group" aria-label="Which context">${[["","All"]].concat(eras.map(([k])=>[k,cxEraLab(k)])).map(([k,l])=>`<button type="button" class="qchipf" data-act="cxEra" data-k="${esc(k)}" aria-pressed="${V.cx.era===k}">${esc(l)}</button>`).join("")}</span>
     <span class="seg cx-mode" role="group" aria-label="How many cards"><button type="button" data-act="cxMode" data-k="one" aria-pressed="${V.cx.mode!=="all"}">One card</button><button type="button" data-act="cxMode" data-k="all" aria-pressed="${V.cx.mode==="all"}">All cards</button></span></div>`;
    if(!L.length)body=chips+empty("No card matches","Try another word or All.");
    else if(V.cx.mode==="all")body=chips+`<div class="ctx-list">${L.map(ctxCard).join("")}</div>`;
    else body=chips+`<div class="cx-wrap"><nav class="cx-list" aria-label="Context cards"><p class="cx-lab">${L.length} card${L.length===1?"":"s"}</p><ul>${L.map(c=>`<li><button type="button" class="cx-li" data-act="cxOpen" data-k="${esc(c.id)}" aria-current="${c===cur}"><span class="cx-li-e" aria-hidden="true">${artOf("plate","ctx."+c.id)||""}</span><span class="cx-li-t">${esc(c.title)}<small>${esc(cxEraLab(c.era))}</small></span><i class="cx-li-m cx-m${cxMark(c.id)}" aria-hidden="true"></i></button></li>`).join("")}</ul></nav>
      <div class="cx-open" id="cx-open">${cxCard(cur,L.indexOf(cur),L.length)}</div></div>`}
  return `${head("An Inspector Calls","Context","Context earns marks (AO3) only when it changes how you read a line. Every card gives a fact, what it changes, and how to weave it into a sentence.")}
  <div class="cx-prog" aria-label="${seen} of ${CTX.length} explored, ${got} got it"><span class="cx-dots" aria-hidden="true">${CTX.map(c=>`<i class="cx-m${cxMark(c.id)}${nb("ctxseen."+c.id)?" seen":""}"></i>`).join("")}</span><span>${seen} of ${CTX.length} explored · ${got} got it</span></div>
  <div class="cx-tabs" role="tablist" aria-label="Context">${tab("cards","Cards",CTX.length+" cards")}${FXS.length?tab("fixes","Common mix-ups",FXS.length+" to fix"):""}${dyk.length?tab("dyk","Did you know?",dyk.length+" facts"):""}</div>
  <div class="cx-body" role="tabpanel">${body}</div>
  ${nextStep([["Explode a line with its context","Context belongs in the Look closer box too.",`data-go="quotes"`],["Past questions","See which ones ask for context.",`data-go="pastq"`]])}`};
ACT.cxTab=b=>{V.cx.tab=b.dataset.k;rerender()};
ACT.cxEra=b=>{V.cx.era=b.dataset.k;rerender()};
ACT.cxMode=b=>{V.cx.mode=b.dataset.k;rerender()};
ACT.cxOpen=b=>{V.cx.cur=b.dataset.k;V.cx.mode="one";rerender();const li=$('.cx-li[aria-current="true"]');if(li&&li.parentElement.parentElement.scrollWidth>li.parentElement.parentElement.clientWidth){const ul=li.closest("ul");ul.scrollLeft=li.offsetLeft-ul.offsetLeft-8}const o=$("#cx-open");if(o){const r=o.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)o.scrollIntoView({block:"start"});const h=$(".cx-title",o);if(h){h.tabIndex=-1;try{h.focus({preventScroll:true})}catch(e){}}}};
ACT.cxMark=b=>{const id=b.dataset.k,v=+b.dataset.v;nbSet("ctx."+id,cxMark(id)===v?0:v);saveSoon();rerender()};
IN.cxQ=t=>{V.cx.q=t.value;clearTimeout(IN.cxQ.t);IN.cxQ.t=setTimeout(()=>{const pos=t.selectionStart;rerender();const n=$("#cx-q");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}},250)};

/* ---------- quotations: filter by character, act, idea ---------- */
function qfList(){const f=V.qf,s=(f.q||"").trim().toLowerCase();
  return QB.filter(q=>(!f.ch||q.who===f.ch)&&(!f.act||String(q.act)===String(f.act))&&(!f.th||arr(q.themes).includes(f.th))&&(!f.kept||isKept(q.id))&&(!f.core||q.core)&&(!s||(q.text+" "+whoName(q.who)+" "+(q.moment||"")).toLowerCase().includes(s)))}
function qfBody(){const l=qfList();return `<p class="qf-count" id="qf-count" role="status">Showing ${l.length} of ${QB.length} quotation${QB.length===1?"":"s"}</p>${l.length?qcards(l.map(q=>q.id),{limit:V.qfAll?0:12}):empty("Nothing matches those filters","Try clearing one.")}`}
/* Show all: the rest of a long list of quotation cards; the first card it shows takes the focus. The bank remembers it while you filter. */
ACT.qMore=b=>{const g=b.previousElementSibling;if(!g)return;if(b.closest("#qf-body"))V.qfAll=true;g.classList.remove("q-few");const f=g.querySelector(".q-x button");b.remove();if(f)try{f.focus()}catch(e){}};
/* One-tap filters, Hereafter's way: a row of chips for who, act and idea, then words and Kept only. */
const qfRow=(f,label,all,cur,opts)=>`<div class="qfc-r" role="group" aria-label="${esc(label)}"><span class="qfc-l">${esc(label)}</span><span class="qfc-o">${[["",all]].concat(opts).map(([v,l])=>`<button type="button" class="qchipf" data-act="qfSet" data-f="${f}" data-k="${esc(v)}" aria-pressed="${String(cur)===String(v)}">${esc(l)}</button>`).join("")}</span></div>`;
VIEWS.quotes=()=>{
  const WO=["inspector","birling","sybil","sheila","gerald","eric","eva","edna"],whos=[...new Set(QB.map(q=>q.who))].sort((a,b)=>(WO.indexOf(a)+1||50)-(WO.indexOf(b)+1||50));const acts=[...new Set(QB.map(q=>String(q.act)))].sort();
  return `${head("","Quotes","Short lines from the play, in order. Tap the lens to look closer, and the pin to keep a line in your notebook. ◆ marks the core lines: they answer the most questions.")}
  <div class="qfc" role="search" aria-label="Filter the quotations">
   ${qfRow("ch","Who says it","Everyone",V.qf.ch,whos.map(w=>[w,whoName(w)]))}
   ${qfRow("act","Act","Whole play",V.qf.act,acts.map(a=>[a,actLabel(a)]))}
   ${qfRow("th","Theme","Any theme",V.qf.th,IDL.map(i=>[i.id,i.name]))}
   <div class="qfc-r qfc-w"><label class="qfc-l" for="qf-q">Words</label><span class="qfc-o"><input class="inp" id="qf-q" type="search" data-in="qfQ" value="${esc(V.qf.q||"")}" placeholder="Search the lines"><button type="button" class="qchipf" data-act="qfCore" aria-pressed="${!!V.qf.core}" title="The lines that work for the most questions">◆ Core lines only</button><button type="button" class="qchipf" data-act="qfKept" aria-pressed="${!!V.qf.kept}">Kept only</button><button type="button" class="link" data-act="qfClear">Clear filters</button></span></div>
  </div>
  <div id="qf-body">${qfBody()}</div>`};
const qfRedraw=()=>{const b=$("#qf-body");if(b)b.innerHTML=qfBody()};
ACT.qfSet=b=>{const f=b.dataset.f;if(!(f in V.qf))return;V.qf[f]=b.dataset.k;$$(`#main [data-act="qfSet"][data-f="${f}"]`).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));qfRedraw()};
IN.qfQ=t=>{V.qf.q=t.value;qfRedraw()};
ACT.qfKept=b=>{V.qf.kept=!V.qf.kept;b.setAttribute("aria-pressed",String(V.qf.kept));qfRedraw()};
ACT.qfCore=b=>{V.qf.core=!V.qf.core;b.setAttribute("aria-pressed",String(V.qf.core));qfRedraw()};
ACT.qfClear=()=>{V.qf={ch:"",act:"",th:"",kept:false,core:false,q:""};V.qfAll=false;rerender()};

/* ---------- glossary: TERMS {id: {term, g (group), def, eg (a quotation id), use (a sentence showing it in an answer)}} ---------- */
const termList=()=>Object.keys(TRM).map(k=>Object.assign({id:k},TERM(k))).filter(t=>t&&t.term);
/* the bank lines whose Look closer names this method (QUOTES[].ex.method holds TERMS keys) */
const glLines=k=>QB.filter(q=>q.ex&&arr(q.ex.method).includes(k)&&frAllowed(q.act)).map(q=>q.id);
/* each word is a line that opens; one open at a time in a group, so the page stays a list you can see the shape of */
const termHTML=t=>`<details class="gl-item" name="gl" id="gl-${esc(t.id)}" data-t="${esc((t.term+" "+(t.def||"")).toLowerCase())}"><summary>${esc(t.term)}</summary><div class="gl-body"><p class="gl-def">${rich(t.def||"")}</p>${t.eg&&QUOTE(t.eg)?`<p class="gl-eg"><span class="lab">See it in:</span> ${qchip(t.eg)}</p>`:""}${(()=>{const ls=glLines(t.id).filter(i=>i!==t.eg);return ls.length?`<details class="gl-more" data-d="2"><summary>Every line it is named in (${ls.length})</summary><p class="gl-lines">${ls.map(qchip).join("")}</p></details>`:""})()}${t.use?`<p class="gl-use" data-d="2"><span class="lab">How you might use it:</span> ${cover(rich(t.use))}</p>`:""}<p class="row"><button type="button" class="link" data-act="addWord" data-w="${esc(t.term)}" data-m="${esc(t.def||"")}">Keep term</button></p></div></details>`;
VIEWS.glossary=()=>{
  const ts=termList(),gs=[...new Set(ts.map(t=>t.g||"Terms"))];
  return `${head("Words for the exam","Glossary","Every term the guide uses, with a line from the play to see it in. Name a method only to explain what it does here.")}
  <div class="qfc gl-chips" role="group" aria-label="Show one group"><div class="qfc-r"><span class="qfc-l">Group</span><span class="qfc-o">${[["","All"]].concat(gs.map(g=>[g,g])).map(([v,l])=>`<button type="button" class="qchipf" data-act="glGroup" data-k="${esc(v)}" aria-pressed="${(V.glG||"")===v}">${esc(l)}</button>`).join("")}</span></div></div>
  <p class="row"><label class="sr" for="gl-q">Filter terms</label><input class="inp" id="gl-q" type="search" data-in="glFilter" placeholder="Filter, for example irony"><span class="note" id="gl-count" role="status">${ts.filter(t=>!V.glG||(t.g||"Terms")===V.glG).length} terms</span></p>
  ${gs.filter(g=>!V.glG||V.glG===g).map(g=>panel("g-"+pcls(g).toLowerCase(),g+" ("+ts.filter(t=>(t.g||"Terms")===g).length+")",`<div class="glossary">${ts.filter(t=>(t.g||"Terms")===g).map(termHTML).join("")}</div>`)).join("")||empty("No terms written yet")}
  ${nextStep([["Look closer at a line","Each quotation names its methods.",`data-go="quotes"`],["Sentence frames","Use a term to say what a choice does.",`data-go="exam..frames"`]])}`};
ACT.glGroup=b=>{V.glG=b.dataset.k||"";rerender()};
IN.glFilter=t=>{const q=t.value.trim().toLowerCase();let n=0;$$("#main .gl-item").forEach(d=>{const on=!q||d.dataset.t.includes(q);d.hidden=!on;if(on)n++});
  $$("#main details.panel").forEach(p=>{const any=!!$$(".gl-item",p).some(x=>!x.hidden);p.hidden=!any;if(q&&any)p.open=true});
  const shown=$$("#main .gl-item:not([hidden])");if(q&&shown.length&&shown.length<4)shown[0].open=true;
  const c=$("#gl-count");if(c)c.textContent=n+" term"+(n===1?"":"s")};
