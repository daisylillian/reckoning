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
/* ---------- Context: across the top, the years between the evening in the play and the first audience (BETWEEN); below it a list of
   cards by kind beside one open card (or All cards). A card gives the fact, what it does in the play, a trap to avoid and a sentence with
   the fact worked in, then asks for one. Must know lists the core cards; a search or Useful shows them all.
   Kept in U.notes: ctx.<id> (1 not yet, 2 shaky, 3 got it), ctxseen.<id>, ctxw.<id> (your sentence). ---------- */
V.cx=V.cx||{tab:"cards",cur:"",mode:"one",q:""};
const cxEraLab=k=>{const e=ERAS.find(([x])=>x===k);return e?String(e[1]).split(":")[0]:"More"};
const cxText=c=>[c.title,c.fact,c.why,c.care,c.use].join(" ").toLowerCase();
const cxList=()=>{const s=(V.cx.q||"").trim().toLowerCase(),few=!s&&+S.show===1&&CTX.some(c=>c.core);return CTX.filter(c=>s?cxText(c).includes(s):!few||c.core||c.id===V.cx.cur)};
const cxMark=id=>+nb("ctx."+id)||0;
const cxTwo=c=>`<div class="cx-l"><p class="cx-sum">${rich(c.fact||"")}</p>${c.why?`<div class="cx-so"><p class="cx-lab">What it does in the play</p><p>${rich(c.why)}</p></div>`:""}${c.care?`<p class="cx-care" data-d="2"><b>Be careful.</b> ${rich(c.care)}</p>`:""}</div>`;
const cxUse=c=>c.use?`<div class="cx-eg"><p class="cx-lab">Worked into a sentence</p><p>${rich(c.use)}</p></div>`:"";
const ctxCard=c=>`<article class="ctx-card" data-era="${esc(c.era)}">${plateArt("ctx."+c.id,"ctx-plate")}<h4 class="lh">${esc(c.title)}</h4>${cxTwo(c)}${cxUse(c)}</article>`;
/* which other line does the fact help to explain? Three lines from CTX_LINES (content/ctxlines.js), one of them right; V.cxn remembers the tries for the visit */
const CXN=typeof CTX_LINES!=="undefined"?CTX_LINES:{};
function cxnHTML(id){const x=CXN[id];if(!x||![x.q].concat(arr(x.no)).every(QUOTE))return "";
  const st=(V.cxn||{})[id]||[],ok=st.includes(x.q),ids=[x.q].concat(x.no).sort((a,b)=>(a+id<b+id?-1:1)*((id.length+id.charCodeAt(3))%2?1:-1));
  return `<p class="cx-lab" id="cxn-l">Which other line does this fact help to explain?</p>
   <ul class="cxn-o" aria-labelledby="cxn-l">${ids.map(q=>{const on=st.includes(q),good=ok&&q===x.q;return `<li>${good?`<p class="cxn-b ok"><q>${esc(QUOTE(q).text)}</q><span>${esc(whoName(QUOTE(q).who))}</span></p>`:`<button type="button" class="cxn-b${on?" no":""}" data-act="cxn" data-q="${q}"${on||ok?" disabled":""}><q>${esc(QUOTE(q).text)}</q><span>${esc(whoName(QUOTE(q).who))}</span></button>`}</li>`}).join("")}</ul>
   <p class="cxn-say" role="status">${ok?rich(x.why):st.length?"Not that one. Would the line mean anything different to somebody who did not know the fact?":""}</p>`}
ACT.cxn=b=>{const box=b.closest(".cxn"),id=box.dataset.c,st=(V.cxn=V.cxn||{})[id]||(V.cxn[id]=[]);st.push(b.dataset.q);const ok=b.dataset.q===CXN[id].q;tone(ok?660:240,0,.14,.05);
  box.innerHTML=cxnHTML(id);const n=ok?$(".cxn-say",box):$(".cxn-b:not([disabled])",box);if(n){if(ok)n.tabIndex=-1;n.focus({preventScroll:true})}};
const cxCard=(c,i,n)=>{const m=cxMark(c.id),nx=cxList()[i+1],d=DYKS.find(x=>x&&x.ctx===c.id),it=d&&dykItem(d);
  return `<article class="cx-card" aria-labelledby="cx-t-${esc(c.id)}">
   <div class="cx-top">${plateArt("ctx."+c.id,"cx-plate")}<div><p class="cx-kick">${esc(cxEraLab(c.era))}</p><h3 class="cx-title" id="cx-t-${esc(c.id)}">${esc(c.title)}</h3></div></div>
   <div class="cx-two">${cxTwo(c)}<div class="cx-r">${cxUse(c)}</div></div>
   <div class="cx-two cx-try"><div class="cxn" data-c="${esc(c.id)}">${cxnHTML(c.id)}</div><div class="cx-r"><label class="cx-lab" for="${fid("notes.ctxw."+c.id)}">Now write a sentence of your own</label>${ta("notes.ctxw."+c.id,"Name a line. Say what it shows. Then let this fact explain why.",4,"Your sentence using "+c.title)}</div></div>
   ${it?`<div class="cx-dyk">${dykSym(it)}<div><p class="cx-lab">Did you know?</p><p>${it.title?`<b>${esc(it.title)}.</b> `:""}${rich(it.text)}</p></div></div>`:""}
   <div class="cx-foot"><div class="cx-use" role="group" aria-label="Could you use it in an essay?"><span class="cx-lab">Could you use it in an essay?</span>${[[1,"Not yet"],[2,"Shaky"],[3,"Got it"]].map(([v,l])=>`<button type="button" class="tog cx-m cx-m${v}" data-act="cxMark" data-k="${esc(c.id)}" data-v="${v}" aria-pressed="${m===v}">${l}</button>`).join("")}</div>
   ${nx?`<button type="button" class="cx-nb" data-act="cxOpen" data-k="${esc(nx.id)}"><span>Next</span>${esc(nx.title)}</button>`:""}</div>
  </article>`};
/* the line of years: the dinner table at one end, the stalls at the other, and what happened in between */
const BTW=typeof BETWEEN!=="undefined"?BETWEEN:[];
const cxYears=cur=>{if(!BTW.length)return "";const at=y=>((y-1911.6)/(1947-1911.6)*100).toFixed(2),sym=k=>typeof ART!=="undefined"&&ART.symbol&&ART.symbol[k]||"",pts=BTW.filter(b=>!b.w);
  return `<div class="bw" role="group" aria-label="The years between the play and its audience"><div class="bw-end bw-a"><span aria-hidden="true">${sym("glass")}</span><p><b>1912</b>The family’s evening. They know none of this.</p></div>
  <div class="bw-line"><div class="bw-in"><i class="bw-cord" aria-hidden="true"></i>${BTW.filter(b=>b.w).map(b=>`<button type="button" class="bw-war" data-act="cxOpen" data-k="${b.c}" style="--x:${at(b.y)}%;--w:${(at(b.to)-at(b.y)).toFixed(2)}%"${b.c===cur?' aria-current="true"':""}><b>${Math.floor(b.y)} to ${Math.floor(b.to)}</b><span>${esc(b.t)}</span></button>`).join("")}${pts.map(b=>`<button type="button" class="bw-p ${b.dn?"dn":"up"}" data-act="cxOpen" data-k="${b.c}" style="--x:${at(b.y)}%"${b.c===cur?' aria-current="true"':""}><b>${Math.floor(b.y)}</b><span>${esc(b.t)}</span></button>`).join("")}</div></div>
  <div class="bw-end bw-b"><span aria-hidden="true">${sym("stage")}</span><p><b>1946</b>The London audience. They have lived through it.</p></div></div>`};
VIEWS.context=a=>{
  if(a&&CTX.some(c=>c.id===a)&&V.cxA!==a){V.cxA=a;V.cx.cur=a;V.cx.tab="cards";V.cx.mode="one"}
  const dyk=DYKS.filter(x=>dykText(x)),eras=ERAS.filter(([k])=>CTX.some(c=>c.era===k)),L=cxList(),cur=L.find(c=>c.id===V.cx.cur)||L[0],cards=V.cx.tab==="cards";
  if(cards&&V.cx.mode!=="all"&&cur&&!nb("ctxseen."+cur.id))nbSet("ctxseen."+cur.id,1);
  const got=CTX.filter(c=>cxMark(c.id)===3).length;
  const tab=(k,l)=>`<button type="button" class="cx-tab" role="tab" data-act="cxTab" data-k="${k}" aria-selected="${V.cx.tab===k}">${l}</button>`;
  let body="";
  if(V.cx.tab==="fixes")body=FXS.length?`<p class="note">Things people often get wrong about the play. Say a better version before you tap to check.</p><ul class="list fixes">${FXS.map(fixHTML).join("")}</ul>`:empty("No mix-ups written yet");
  else if(V.cx.tab==="dyk")body=dyk.length?`<ul class="list dyk">${dyk.map(dykHTML).join("")}</ul>`:empty("Nothing here yet");
  else if(!L.length)body=empty("No card matches","Try another word.");
  else if(V.cx.mode==="all")body=eras.filter(([k])=>L.some(c=>c.era===k)).map(([k,l])=>`<h3 class="lh cx-gh">${esc(l)}</h3><div class="ctx-list">${L.filter(c=>c.era===k).map(ctxCard).join("")}</div>`).join("");
  else body=`<div class="cx-wrap"><nav class="cx-list" aria-label="Context cards">${eras.map(([k,l])=>{const g=L.filter(c=>c.era===k);return g.length?`<section><h3>${esc(l)}</h3><ul>${g.map(c=>`<li><button type="button" class="cx-li" data-act="cxOpen" data-k="${esc(c.id)}" aria-current="${c===cur}"><span class="cx-li-e" aria-hidden="true">${artOf("plate","ctx."+c.id)||""}</span><span class="cx-li-t">${esc(c.title)}</span><i class="cx-li-m cx-m${cxMark(c.id)}" aria-hidden="true"></i></button></li>`).join("")}</ul></section>`:""}).join("")}${L.length<CTX.length&&!V.cx.q?`<p class="note">These are the core cards. Useful shows all ${CTX.length}.</p>`:""}</nav>
      <div class="cx-open" id="cx-open">${cxCard(cur,L.indexOf(cur),L.length)}</div></div>`;
  return `${head("An Inspector Calls","Context","A fact earns marks (AO3) only when it helps to explain a line. Choose a card, see the fact at work in a sentence, then write your own.")}
  ${cards?cxYears(V.cx.mode==="all"?"":cur&&cur.id):""}
  <div class="cx-bar"><div class="cx-tabs" role="tablist" aria-label="Context">${tab("cards","Cards")}${FXS.length?tab("fixes","Common mix-ups"):""}${dyk.length?tab("dyk","Did you know?"):""}</div>
   <p class="cx-prog"${got?"":" hidden"}>${got} got it</p>${cards?`<label class="sr" for="cx-q">Search the context cards</label><input class="inp cx-q" id="cx-q" type="search" data-in="cxQ" value="${esc(V.cx.q||"")}" placeholder="Search"><span class="seg cx-mode" role="group" aria-label="How many cards"><button type="button" data-act="cxMode" data-k="one" aria-pressed="${V.cx.mode!=="all"}">One card</button><button type="button" data-act="cxMode" data-k="all" aria-pressed="${V.cx.mode==="all"}">All cards</button></span>`:""}</div>
  <div class="cx-body" role="tabpanel">${body}</div>
  ${nextStep([["Heard twice","One line, as it sounded in 1912 and in 1946.",`data-go="games.heard"`],["Quotes","Look closer at a line, and find its context there.",`data-go="quotes"`]])}`};
ACT.cxTab=b=>{V.cx.tab=b.dataset.k;rerender()};
ACT.cxMode=b=>{V.cx.mode=b.dataset.k;rerender()};
ACT.cxOpen=b=>{V.cx.cur=b.dataset.k;V.cx.mode="one";if(!cxList().some(c=>c.id===V.cx.cur))V.cx.q="";rerender();const li=$('.cx-li[aria-current="true"]');if(li&&li.parentElement.parentElement.scrollWidth>li.parentElement.parentElement.clientWidth){const ul=li.closest("ul");ul.scrollLeft=li.offsetLeft-ul.offsetLeft-8}const o=$("#cx-open");if(o){const r=o.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.6)o.scrollIntoView({block:"start"});const h=$(".cx-title",o);if(h){h.tabIndex=-1;try{h.focus({preventScroll:true})}catch(e){}}}};
ACT.cxMark=b=>{const id=b.dataset.k,v=+b.dataset.v;nbSet("ctx."+id,cxMark(id)===v?0:v);saveSoon();rerender()};
IN.cxQ=t=>{V.cx.q=t.value;clearTimeout(IN.cxQ.t);IN.cxQ.t=setTimeout(()=>{const pos=t.selectionStart;rerender();const n=$("#cx-q");if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(e){}}},250)};

/* ---------- quotations: filter by character, act, idea ---------- */
/* at Must know the page opens on the core lines, until a filter is chosen or Core lines only is switched off */
const qfCoreOn=()=>{const f=V.qf;return f.core==null?S.show===1&&QB.some(q=>q.core)&&!f.ch&&!f.act&&!f.th&&!f.kept&&!(f.q||"").trim():!!f.core};
function qfList(){const f=V.qf,s=(f.q||"").trim().toLowerCase(),core=qfCoreOn();
  return QB.filter(q=>(!f.ch||q.who===f.ch)&&(!f.act||String(q.act)===String(f.act))&&(!f.th||arr(q.themes).includes(f.th))&&(!f.kept||isKept(q.id))&&(!core||q.core)&&(!s||(q.text+" "+whoName(q.who)+" "+(q.moment||"")).toLowerCase().includes(s)))}
/* By scene: the lines under the picture of the moment they come from (SCENE_LINES in content/tableaux.js), two scenes to a row.
   Cover the lines leaves the first letter of each word; tap a line to see it. */
const QSC=typeof SCENE_LINES!=="undefined"&&typeof ART!=="undefined"&&ART.beat&&QB.every(q=>Object.values(SCENE_LINES).some(l=>l.includes(q.id)))?SCENE_LINES:null;
const qsOn=()=>QSC&&V.qsView!=="cards";
function qsRow(id){const q=QUOTE(id),hid=V.qsCover&&!(V.qsSeen||{})[id];
  return hid?`<div class="quote qs-r qs-hid" data-q="${id}"><button type="button" class="qs-h" data-act="qsShow" data-k="${id}" aria-label="A line by ${esc(whoName(q.who))}, covered. Show it">${pcHint(q.text)}</button><span class="q-meta"><span class="q-who">${esc(whoName(q.who))}</span></span></div>`:qcard(id,{themes:false,cls:"qs-r"})}
function qsBody(l){const has=new Set(l.map(q=>q.id)),keys=Object.keys(QSC).filter(k=>QSC[k].some(id=>has.has(id)));
  const one=innerWidth<=640&&l.length>20;/* on a phone a long list opens one scene at a time */
  return `<div class="qs">${keys.map(k=>{const [n,b]=k.split("."),m=arr(((typeof MOMENTS!=="undefined"?MOMENTS:{})[n]||{}).moments).find(m=>m.beat===b-1)||{},ids=QSC[k].filter(id=>has.has(id));
   const open=!one||(V.qsOpen||keys[0])===k,h=`<small>${esc(actLabel(n))}${one?`, ${ids.length} line${ids.length===1?"":"s"}`:""}</small> ${esc(m.t||"")}`;
   return `<section class="qs-s" aria-labelledby="qs-${n}-${b}"><div class="qs-p"><span aria-hidden="true">${ART.beat[k]}</span><h3 id="qs-${n}-${b}">${one?`<button type="button" data-act="qsTog" data-k="${k}" aria-expanded="${open}">${h}</button>`:h}</h3></div><div class="qs-l"${open?"":" hidden"}>${ids.map(qsRow).join("")}</div></section>`}).join("")}</div>`}
ACT.qsTog=b=>{const was=b.getAttribute("aria-expanded")==="true";V.qsOpen=was?"none":b.dataset.k;
  $$("#qf-body .qs-p button").forEach(x=>{const on=!was&&x===b;x.setAttribute("aria-expanded",String(on));$(".qs-l",x.closest(".qs-s")).hidden=!on});
  if(!was)b.closest(".qs-s").scrollIntoView({block:"nearest"})};
const qsBar=()=>QSC?`<span class="seg" role="group" aria-label="How to see them"><button type="button" data-act="qsView" data-k="scene" aria-pressed="${qsOn()}">By scene</button><button type="button" data-act="qsView" data-k="cards" aria-pressed="${!qsOn()}">On cards</button></span>${qsOn()?`<button type="button" class="btn sm" data-act="qsCover" aria-pressed="${!!V.qsCover}">${V.qsCover?"Show the lines":"Cover the lines"}</button>`:""}`:"";
ACT.qsView=b=>{V.qsView=b.dataset.k;qfRedraw();const n=$(`#qf-body [data-act="qsView"][data-k="${b.dataset.k}"]`);if(n)n.focus({preventScroll:true})};
ACT.qsCover=()=>{V.qsCover=!V.qsCover;V.qsSeen={};qfRedraw();const n=$('#qf-body [data-act="qsCover"]');if(n)n.focus({preventScroll:true})};
ACT.qsShow=b=>{const id=b.dataset.k;(V.qsSeen=V.qsSeen||{})[id]=1;const r=b.closest(".qs-r");r.outerHTML=qsRow(id);const n=$(`#qf-body .qs-r[data-q="${id}"] button`);if(n)n.focus({preventScroll:true})};
function qfBody(){const l=qfList();return `<div class="qs-bar"><p class="qf-count" id="qf-count" role="status">Showing ${qfCoreOn()?`the ${l.length} core lines`:`${l.length} of ${QB.length} quotations`}${qfCoreOn()&&l.length?` <button type="button" class="link" data-act="qfAll">Show all ${QB.length}</button>`:""}</p>${qsBar()}</div>${!l.length?empty("Nothing matches those filters","Try clearing one."):qsOn()?qsBody(l):qcards(l.map(q=>q.id),{limit:V.qfAll?0:12})}`}
/* Show all: the rest of a long list of quotation cards; the first card it shows takes the focus. The bank remembers it while you filter. */
ACT.qMore=b=>{const g=b.previousElementSibling;if(!g)return;if(b.closest("#qf-body"))V.qfAll=true;g.classList.remove("q-few");const f=g.querySelector(".q-x button");b.remove();if(f)try{f.focus()}catch(e){}};
/* One-tap filters, Hereafter's way: a row of chips for who, act and idea, then words and Kept only. */
const qfRow=(f,label,all,cur,opts)=>`<div class="qfc-r" role="group" aria-label="${esc(label)}"><span class="qfc-l">${esc(label)}</span><span class="qfc-o">${[["",all]].concat(opts).map(([v,l])=>`<button type="button" class="qchipf" data-act="qfSet" data-f="${f}" data-k="${esc(v)}" aria-pressed="${String(cur)===String(v)}">${esc(l)}</button>`).join("")}</span></div>`;
/* on a phone the three rows wait behind one button, which names what is chosen */
const qfSays=()=>[V.qf.ch&&whoName(V.qf.ch),V.qf.act&&actLabel(V.qf.act),V.qf.th&&themeName(V.qf.th)].filter(Boolean).join(", ")||"Person, act or theme";
ACT.qfOpen=b=>{V.qfOpen=!V.qfOpen;b.setAttribute("aria-expanded",String(V.qfOpen));b.closest(".qfc").classList.toggle("open",V.qfOpen)};
VIEWS.quotes=()=>{
  const WO=["inspector","birling","sybil","sheila","gerald","eric","eva","edna"],whos=[...new Set(QB.map(q=>q.who))].sort((a,b)=>(WO.indexOf(a)+1||50)-(WO.indexOf(b)+1||50));const acts=[...new Set(QB.map(q=>String(q.act)))].sort();
  return `${head("","Quotes","Short lines from the play, in order. Tap the lens to look closer, and the pin to keep a line in your notebook. ◆ marks the core lines: they answer the most questions.")}
  <div class="qfc qfc-q${V.qfOpen?" open":""}" role="search" aria-label="Filter the quotations">
   <button type="button" class="btn qfc-t" data-act="qfOpen" aria-expanded="${!!V.qfOpen}"><span>${esc(qfSays())}</span><i aria-hidden="true"></i></button>
   ${qfRow("ch","Who says it","Everyone",V.qf.ch,whos.map(w=>[w,whoName(w)]))}
   ${qfRow("act","Act","Whole play",V.qf.act,acts.map(a=>[a,actLabel(a)]))}
   ${qfRow("th","Theme","Any theme",V.qf.th,IDL.map(i=>[i.id,i.name]))}
   <div class="qfc-r qfc-w"><label class="qfc-l" for="qf-q">Words</label><span class="qfc-o"><input class="inp" id="qf-q" type="search" data-in="qfQ" value="${esc(V.qf.q||"")}" placeholder="Search the lines"><button type="button" class="qchipf" data-act="qfCore" aria-pressed="${qfCoreOn()}" title="The lines that work for the most questions">◆ Core lines only</button><button type="button" class="qchipf" data-act="qfKept" aria-pressed="${!!V.qf.kept}">Kept only</button><button type="button" class="link" data-act="qfClear">Clear filters</button></span></div>
  </div>
  <div id="qf-body">${qfBody()}</div>`};
const qfRedraw=()=>{const b=$("#qf-body"),c=$('#main [data-act="qfCore"]');if(b)b.innerHTML=qfBody();if(c)c.setAttribute("aria-pressed",String(qfCoreOn()))};
ACT.qfSet=b=>{const f=b.dataset.f;if(!(f in V.qf))return;V.qf[f]=b.dataset.k;$$(`#main [data-act="qfSet"][data-f="${f}"]`).forEach(x=>x.setAttribute("aria-pressed",String(x===b)));const t=$(".qfc-t span");if(t)t.textContent=qfSays();qfRedraw()};
IN.qfQ=t=>{V.qf.q=t.value;qfRedraw()};
ACT.qfKept=b=>{V.qf.kept=!V.qf.kept;b.setAttribute("aria-pressed",String(V.qf.kept));qfRedraw()};
ACT.qfCore=()=>{V.qf.core=!qfCoreOn();qfRedraw()};
ACT.qfAll=()=>{V.qf.core=false;qfRedraw();const n=$(".qs-bar .seg button");if(n)n.focus({preventScroll:true})};
ACT.qfClear=()=>{V.qf={ch:"",act:"",th:"",kept:false,core:null,q:""};V.qfAll=false;rerender()};

/* ---------- glossary: TERMS {id: {term, g (group), def, eg (a quotation id), use (a sentence showing it in an answer)}} ---------- */
const termList=()=>Object.keys(TRM).map(k=>Object.assign({id:k},TERM(k))).filter(t=>t&&t.term);
/* the bank lines whose Look closer names this method (QUOTES[].ex.method holds TERMS keys) */
const glLines=k=>QB.filter(q=>q.ex&&arr(q.ex.method).includes(k)&&frAllowed(q.act)).map(q=>q.id);
/* the page itself, and the game made from it, are in src/features/words.js */
