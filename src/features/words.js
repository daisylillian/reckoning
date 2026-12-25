/* ================= THE GLOSSARY, AND NAME THE METHOD =================
   #glossary[.<term>]: every word on the left, grouped by what it helps you to notice, and one of them open on a card at the side. On a
   narrow screen the card opens under the group you tapped. Must know shows TERMS_CORE and Useful shows the rest (the filter finds them all).
   #games.terms: the meaning or the sentence, and the word to choose; Harder asks you to type it. Both read TERMS and need nothing else. */
const GL_SYM={"On stage":"stage","Word choices":"nib","Sentences and patterns":"chain","Images and symbols":"masks","Structure and form":"stairs","Ideas":"scales","Precise words":"book"};
const glCore=typeof TERMS_CORE!=="undefined"?TERMS_CORE:[];
const glIn=t=>!glCore.length||glCore.includes(t.id);
const glGroups=()=>[...new Set(termList().map(t=>t.g||"Words"))];
const glSym=g=>{const s=typeof ART!=="undefined"&&ART.symbol&&ART.symbol[GL_SYM[g]||"book"];return s?`<span class="gl-sym" aria-hidden="true">${s}</span>`:""};
/* the word on the card when nobody has chosen one: a different one each day, from the words to know first */
const glToday=()=>{const l=termList().filter(glIn),d=new Date();return l.length?l[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%l.length].id:""};
const glShown=()=>termList().filter(t=>glIn(t)||+S.show>1);
function glCard(id){
  const t=termList().find(x=>x.id===id);if(!t)return "";
  const q=t.eg&&QUOTE(t.eg)&&frAllowed(QUOTE(t.eg).act)?QUOTE(t.eg):null,more=glLines(id).filter(i=>i!==t.eg),l=glShown(),at=l.findIndex(x=>x.id===id),
    nx=l[(at+1)%l.length],pv=l[(at-1+l.length)%l.length],has=U.words.some(x=>x.w.toLowerCase()===t.term.toLowerCase());
  return `<header class="gl-h">${glSym(t.g)}<div><p class="gl-g">${esc(t.g||"")}${!V.glA&&!ROUTE.a?": today’s word":""}</p><h3 class="gl-w" id="gl-w" tabindex="-1">${esc(t.term)}</h3></div></header>
   <p class="gl-def">${rich(t.def||"")}</p>
   ${q?`<h4 class="gl-l">In the play</h4><button type="button" class="gl-q" data-act="explode" data-q="${q.id}"><span class="gl-qt">${qtext(q)}</span><small>${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</small></button>`:""}
   ${t.use?`<h4 class="gl-l">In an answer</h4><p class="gl-use">${cover(rich(t.use))}</p>`:""}
   ${more.length?`<details class="gl-more" data-d="2"><summary>${more.length} more line${more.length>1?"s":""} that use${more.length>1?"":"s"} it</summary><p class="gl-lines">${more.map(qchip).join("")}</p></details>`:""}
   <p class="row gl-b">${sbSay(t.term)}<button type="button" class="btn sm" data-act="glKeep" data-w="${esc(t.term)}" data-m="${esc(t.def||"")}">${has?"In your notebook":"Keep it"}</button>${nx&&nx.id!==id?`<span class="gl-pn"><button type="button" class="btn sm" data-act="glOpen" data-k="${esc(pv.id)}" aria-label="Previous word: ${esc(pv.term)}">←</button><button type="button" class="btn sm" data-act="glOpen" data-k="${esc(nx.id)}" aria-label="Next word: ${esc(nx.term)}">→</button></span>`:""}</p>`}
const glPick=()=>V.glA&&TERM(V.glA)?V.glA:ROUTE.a&&TERM(ROUTE.a)?ROUTE.a:glToday();
VIEWS.glossary=a=>{
  if(a&&V.glR!==a){V.glR=a;V.glA=""}
  const ts=termList(),id=glPick(),rest=ts.filter(t=>!glIn(t)).length;
  if(!ts.length)return `${head("Words for the exam","Glossary","")}${empty("No terms written yet")}`;
  return `${head("Words for the exam","Glossary","Words that help you to say what Priestley is doing. Name one only when you can say what it does.")}
  <div class="gl"><div class="gl-wall">
   <div class="row gl-top"><label class="sr" for="gl-q">Find a word</label><input class="inp" id="gl-q" type="search" autocomplete="off" data-in="glFilter" placeholder="Find a word, for example irony"><span class="note" id="gl-count" role="status">${glShown().length} words</span>${goBtn("games.terms","Play Name the method","sm")}</div>
   ${glGroups().map(g=>`<section class="gl-s"${ts.some(t=>t.g===g&&glIn(t))?"":` data-d="2"`}><h3 class="gl-sh">${glSym(g)}${esc(g)}</h3><div class="gl-ws">${ts.filter(t=>(t.g||"Words")===g).map(t=>`<button type="button" class="gl-item" data-act="glOpen" data-k="${esc(t.id)}" data-t="${esc((t.term+" "+(t.def||"")).toLowerCase())}"${glIn(t)?"":` data-d="2"`} aria-pressed="${t.id===id}">${esc(t.term)}</button>`).join("")}</div></section>`).join("")}
   ${rest?`<p class="note gl-rest">${+S.show>1?"The words in lighter ink come up less often.":`There are ${rest} more words at Useful. Choose it beside Show, at the top of the page.`}</p>`:""}
  </div><aside class="gl-card" id="gl-card" aria-label="The word you chose">${glCard(id)}</aside></div>
  ${nextStep([["Look closer at a line","Each quotation names its methods.",`data-go="quotes"`],["Sentence frames","Use a term to say what a choice does.",`data-go="exam..frames"`]])}`};
/* the card changes in place, so the page never jumps; on a phone it moves under the group you tapped */
ACT.glOpen=(b,e)=>{const c=$("#gl-card");if(!c){go("glossary."+b.dataset.k);return}
  V.glA=b.dataset.k;c.innerHTML=glCard(V.glA);
  $$("#main .gl-item").forEach(x=>x.setAttribute("aria-pressed",x.dataset.k===V.glA));
  const at=$(`#main .gl-item[data-k="${CSS.escape(V.glA)}"]`),wide=matchMedia("(min-width:861px)").matches;
  if(!wide&&at){at.closest(".gl-s").append(c);c.scrollIntoView({block:"nearest",behavior:"smooth"})}
  else if(wide&&c.parentElement.className!=="gl")$("#main .gl").append(c);
  c.classList.remove("in");void c.offsetWidth;c.classList.add("in");
  if(!e||e.detail===0)$("#gl-w").focus({preventScroll:wide})};
ACT.glKeep=b=>{ACT.addWord(b);b.textContent="In your notebook"};
IN.glFilter=t=>{const q=t.value.trim().toLowerCase(),b=$$("#main .gl-item");let n=0,first=null;
  $("#main .gl").classList.toggle("finding",!!q);
  b.forEach(d=>{const on=!q||d.dataset.t.includes(q);d.hidden=!on;if(on&&(q||!d.dataset.d||+S.show>1)){n++;if(q&&!first||q&&d.textContent.toLowerCase().startsWith(q)&&!first.textContent.toLowerCase().startsWith(q))first=d}});
  $$("#main .gl-s").forEach(s=>{s.hidden=!$$(".gl-item",s).some(x=>!x.hidden)});
  if(first&&first.dataset.k!==V.glA){V.glA=first.dataset.k;$("#gl-card").innerHTML=glCard(V.glA);b.forEach(x=>x.setAttribute("aria-pressed",x===first))}
  $("#gl-count").textContent=n?n+" word"+(n===1?"":"s"):"No word like that here"};

/* ---------- Name the method ---------- */
const TMG=t=>{const forms=t.term.split(" ").filter(w=>w.length>3).map(w=>w.replace(/(y|e|ion|ing|al)$/i,"").replace(/[.*+?^${}()|[\]\\]/g,"\\$&"));return forms.length?new RegExp("(?<!\\p{L})("+forms.join("|")+")\\p{L}*","giu"):null};
/* the sentence with the word itself taken out, so the answer is never printed in the question */
const tmBlank=(t,x)=>{const r=TMG(t);return r?String(x).replace(r,"____"):String(x)};
const tmNorm=x=>String(x||"").toLowerCase().replace(/[^a-z ]/g," ").replace(/\b(an?|the)\b/g," ").replace(/\s+/g," ").trim();
const tmPool=()=>glShown().filter(t=>t.def&&t.term);
if(termList().length>7)rdDef("terms",{title:"Name the method",each:"Word",say:()=>"Read what it means and choose the word.",hard:"No words to choose from: type the word yourself.",use:"gap",
  list:()=>shuffle(tmPool()).slice(0,8).map(t=>t.id),right:id=>id,
  q:(id,st)=>{const t=Object.assign({id},TERM(id)),done=st.log.length>st.i,q=t.eg&&QUOTE(t.eg)&&frAllowed(QUOTE(t.eg).act)?QUOTE(t.eg):null;
    if(!st.opts[id]){const p=tmPool().filter(x=>x.id!==id),same=shuffle(p.filter(x=>x.g===t.g));st.opts[id]=shuffle([t].concat(same.concat(shuffle(p)).slice(0,3))).map(x=>x.id)}
    const first=String(t.def).split(/(?<=[.!?])\s/).slice(0,2).join(" ");
    return `<div class="tmq"><span class="tmq-s">${glSym(t.g)}</span><div><p class="tmq-g">${esc(t.g)}</p><p class="tmq-d">${esc(tmBlank(t,first))}</p>${q?`<p class="tmq-e"><span class="lab">For example:</span> ${qtext(q)}</p>`:""}</div></div>
    ${st.hard?`<div class="row rd-type"><label class="sr" for="rd-type">The word</label><input class="inp" id="rd-type" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="The word" data-in="rdType" value="${esc(st.typed||"")}"${done?" disabled":""}><button type="button" class="btn pri" data-act="tmTyped"${done?" disabled":""}>Check</button></div>`:choices(st.opts[id].map(x=>[x,TERM(x).term]),st.ans,id,"rdAns")}
    ${done?rdFb(st,`<b>${esc(t.term.replace(/^./,c=>c.toUpperCase()))}.</b> ${rich(t.use||t.def)}`,`<button type="button" class="btn sm" data-go="glossary.${esc(id)}">Open its card</button>`):""}`},
  miss:id=>`<button type="button" class="link" data-go="glossary.${esc(id)}">${esc(TERM(id).term)}</button>: ${esc(String(TERM(id).def).split(/(?<=[.!?])\s/)[0])}`,
  end:(st,all)=>all?"Every one. Now use two of them in a paragraph, and say what each one does.":"Open the ones you missed and read the sentence that uses them.",more:goBtn("glossary","Glossary"),onEnd:st=>{if(st.score===st.list.length&&st.list.length>=8)eggDo("perfect-terms")}});
ACT.tmTyped=()=>{const st=GS.terms,id=st.list[st.i],a=tmNorm(st.typed),w=tmNorm(TERM(id).term);if(!a||st.ans!=null)return;
  const near=(x,y)=>{if(x===y)return true;if(Math.abs(x.length-y.length)>1||y.length<6)return false;let i=0;while(i<x.length&&x[i]===y[i])i++;return x.slice(i+1)===y.slice(i+1)||x.slice(i)===y.slice(i+1)||x.slice(i+1)===y.slice(i)};
  const ok=near(a.replace(/s$/,""),w.replace(/s$/,""))||w.split(" and ").includes(a);st.ans=ok?id:"no";rdFinish(ok,true)};
if(RD.terms){gameCards.push(["terms","Name the method","Read what a word means, and choose the word.",()=>tmPool().length>7,()=>{const b=best("terms","best");return b?`Best: ${b}`:""}])}
