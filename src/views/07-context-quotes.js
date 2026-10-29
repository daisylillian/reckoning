/* ================= VIEWS: context and quotations ================= */
const ERAS=[["1912","1912: the world of the play"],["1945","1945: the world of the audience"],["priestley","Priestley"],["form","Form and genre"],["after","After the first night"]];
/* a Did-you-know item is a string or {title, text, label}; the label says how well documented it is */
const dykItem=x=>typeof x==="string"?{title:"",text:x,label:"",sym:""}:{title:x&&x.title||"",text:pick(x,"t","text","fact")||"",label:x&&x.label||"",sym:x&&x.sym||""};
/* a fact's picture: the stamp its content names (sym), if the look has one */
const dykSym=d=>{const s=d.sym&&typeof ART!=="undefined"&&ART.symbol&&ART.symbol[d.sym];return s?`<span class="dyk-em" aria-hidden="true">${s}</span>`:""};
const dykText=x=>dykItem(x).text;
const dykHTML=x=>{const d=dykItem(x);return d.text?`<li class="dyk-item">${dykSym(d)}<span>${d.title?`<b>${esc(d.title)}.</b> `:""}${rich(d.text)}</span></li>`:""};
/* fun facts sprinkled through the guide: one slip at the foot of these pages, a different fact per page and per day */
const DYK_ON=["home","play","act","people","person","ideas","idea","quotes","glossary","games","exam","organiser","trace","write","soon","planner","book"];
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
VIEWS.context=()=>{
  const eras=ERAS.filter(([k])=>CTX.some(c=>c.era===k));const other=CTX.filter(c=>!ERAS.some(([k])=>k===c.era));
  const dyk=DYKS.filter(x=>dykText(x));
  return `${head("An Inspector Calls","Context","Context earns marks (AO3) only when it changes how you read a line. Use it as a reason, not as a decoration.")}
  ${eras.map(([k,l])=>panel("era-"+k,l,`${artOf("era",k)?`<div class="era-art" data-era="${esc(k)}" aria-hidden="true">${artOf("era",k)}</div>`:""}${k==="1945"&&artOf("poster")?`<figure class="poster-art" aria-hidden="true">${artOf("poster")}</figure>`:""}<div class="ctx-list">${CTX.filter(c=>c.era===k).map(ctxCard).join("")}</div>`)).join("")}
  ${other.length?panel("era-more","More context",`<div class="ctx-list">${other.map(ctxCard).join("")}</div>`):""}
  ${CTX.length?"":empty("No context cards written yet")}
  ${panel("fixes","Common mix-ups",FXS.length?`<p class="note">Things pupils often get wrong about the play, each with a better version. Say the better version before you tap to check it.</p><ul class="list fixes">${FXS.map(fixHTML).join("")}</ul>`:"")}
  ${panel("dyk","Did you know?",dyk.length?`<ul class="list dyk">${dyk.map(dykHTML).join("")}</ul>`:"")}
  ${nextStep([["Explode a line with its context","Context belongs in the Look closer box too.",`data-go="quotes"`],["Past questions","See which ones ask for context.",`data-go="pastq"`]])}`};

/* ---------- quotations: filter by character, act, idea ---------- */
function qfList(){const f=V.qf,s=(f.q||"").trim().toLowerCase();
  return QB.filter(q=>(!f.ch||q.who===f.ch)&&(!f.act||String(q.act)===String(f.act))&&(!f.th||arr(q.themes).includes(f.th))&&(!f.kept||isKept(q.id))&&(!s||(q.text+" "+whoName(q.who)+" "+(q.moment||"")).toLowerCase().includes(s)))}
function qfBody(){const l=qfList();return `<p class="note" id="qf-count" role="status">${l.length} of ${QB.length} quotation${QB.length===1?"":"s"}</p>${l.length?`<div class="quotes">${l.map(q=>qcard(q.id)).join("")}</div>`:empty("Nothing matches those filters","Try clearing one.")}`}
const qfSel=(id,label,cur,opts)=>`<label class="qf-f" for="${id}"><span class="lab">${label}</span><select id="${id}" data-ch="${id}"><option value="">All</option>${opts.map(([v,l])=>`<option value="${esc(v)}"${String(cur)===String(v)?" selected":""}>${esc(l)}</option>`).join("")}</select></label>`;
VIEWS.quotes=()=>{
  const whos=[...new Set(QB.map(q=>q.who))];const acts=[...new Set(QB.map(q=>String(q.act)))].sort();
  return `${head("An Inspector Calls","Quotations","Short lines from the play, in order. Press the lens to look closer, and the pin to keep a line in your notebook. Every line here is short enough to learn.")}
  ${panel("filters","Filter",`<div class="qf">${qfSel("qf-ch","Character",V.qf.ch,whos.map(w=>[w,whoName(w)]))}${qfSel("qf-act","Act",V.qf.act,acts.map(a=>[a,actLabel(a)]))}${qfSel("qf-th","Idea",V.qf.th,IDL.map(i=>[i.id,i.name]))}<label class="qf-f" for="qf-q"><span class="lab">Words</span><input class="inp" id="qf-q" type="search" data-in="qfQ" value="${esc(V.qf.q||"")}" placeholder="Search the lines"></label>
   <button type="button" class="tog" data-act="qfKept" aria-pressed="${!!V.qf.kept}">Kept only</button><button type="button" class="btn sm" data-act="qfClear">Clear filters</button></div>`)}
  ${panel("list","The lines",`<div id="qf-body">${qfBody()}</div>`)}`};
const qfRedraw=()=>{const b=$("#qf-body");if(b)b.innerHTML=qfBody()};
CH["qf-ch"]=t=>{V.qf.ch=t.value;qfRedraw()};CH["qf-act"]=t=>{V.qf.act=t.value;qfRedraw()};CH["qf-th"]=t=>{V.qf.th=t.value;qfRedraw()};
IN.qfQ=t=>{V.qf.q=t.value;qfRedraw()};
ACT.qfKept=b=>{V.qf.kept=!V.qf.kept;b.setAttribute("aria-pressed",String(V.qf.kept));qfRedraw()};
ACT.qfClear=()=>{V.qf={ch:"",act:"",th:"",kept:false,q:""};rerender()};

/* ---------- glossary: TERMS {id: {term, g (group), def, eg (a quotation id), use (a sentence showing it in an answer)}} ---------- */
const termList=()=>Object.keys(TRM).map(k=>Object.assign({id:k},TERM(k))).filter(t=>t&&t.term);
const termHTML=t=>`<div class="gl-item" id="gl-${esc(t.id)}" data-t="${esc((t.term+" "+(t.def||"")).toLowerCase())}"><dt>${esc(t.term)}</dt><dd>${rich(t.def||"")}${t.eg&&QUOTE(t.eg)?`<p class="gl-eg"><span class="lab">See it in:</span> ${qchip(t.eg)}</p>`:""}${t.use?`<p class="gl-use"><span class="lab">How you might use it:</span> ${cover(rich(t.use))}</p>`:""}<p class="row"><button type="button" class="link" data-act="addWord" data-w="${esc(t.term)}" data-m="${esc(t.def||"")}">Keep term</button></p></dd></div>`;
VIEWS.glossary=()=>{
  const ts=termList(),gs=[...new Set(ts.map(t=>t.g||"Terms"))];
  return `${head("Words for the exam","Glossary","Every term the guide uses, with a line from the play to see it in. Name a method only to explain what it does here.")}
  <p class="row"><label class="sr" for="gl-q">Filter terms</label><input class="inp" id="gl-q" type="search" data-in="glFilter" placeholder="Filter, for example irony"><span class="note" id="gl-count" role="status">${ts.length} terms</span></p>
  ${gs.map(g=>panel("g-"+pcls(g).toLowerCase(),g+" ("+ts.filter(t=>(t.g||"Terms")===g).length+")",`<dl class="glossary">${ts.filter(t=>(t.g||"Terms")===g).map(termHTML).join("")}</dl>`)).join("")||empty("No terms written yet")}
  ${nextStep([["Look closer at a line","Each quotation names its methods.",`data-go="quotes"`],["Sentence frames","Use a term to say what a choice does.",`data-go="exam..frames"`]])}`};
IN.glFilter=t=>{const q=t.value.trim().toLowerCase();let n=0;$$("#main .gl-item").forEach(d=>{const on=!q||d.dataset.t.includes(q);d.hidden=!on;if(on)n++});
  $$("#main details.panel").forEach(p=>{const any=!!$$(".gl-item",p).some(x=>!x.hidden);p.hidden=!any;if(q&&any)p.open=true});
  const c=$("#gl-count");if(c)c.textContent=n+" term"+(n===1?"":"s")};
