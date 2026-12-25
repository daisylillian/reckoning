/* ================= THINGS TO PRINT =================
   #classroom.print[.<sheet>]: ten A4 sheets made from what is already in the guide, each with three amounts of help, a choice of what it
   covers, another version whenever you want one (the version letter is printed on the sheet and on its answers) and an answers page.
   A sheet is PS[k]: {t: name, d: one line, n: how many pages of work, help: [three labels] or null, foc: may it follow a person, act or theme,
   make(o): [page HTML…], ans(o): answers HTML}. o = {h: 0 most help … 2 none, q: the lines, r: a shuffle that a version repeats, v: its letter}.
   Pages are 186 by 268 mm inside the printer's margins; on screen they are the same pages, made smaller. Styles: zz-74-press.css.
   Nothing is stored: the choices last for the visit. */
V.ps=V.ps||{k:"cards",h:1,f:"all",v:0,ans:true};
const psRnd=seed=>{let a=seed*7919+13;const n=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296};return l=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(n()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l}};
const psUp=q=>upOk(q)&&frAllowed(q.act);
function psLines(){const f=V.ps.f,l=QB.filter(psUp),[k,id]=f.split(":");
  return f==="all"?l:f==="core"?l.filter(q=>q.core):k==="who"?l.filter(q=>q.who===id):k==="act"?l.filter(q=>String(q.act)===id):k==="th"?l.filter(q=>arr(q.themes).includes(id)):l}
const psFoci=()=>[["all","The whole play"],["core","The core lines"]].concat(ACTL.filter(a=>QB.some(q=>String(q.act)===String(a.n))&&psUp({act:a.n})).map(a=>["act:"+a.n,actLabel(a.n)]),PPL.filter(p=>QB.filter(q=>q.who===p.id&&psUp(q)).length>2).map(p=>["who:"+p.id,p.name]),IDL.map(i=>["th:"+i.id,i.name]));
const psFocName=()=>(psFoci().find(x=>x[0]===V.ps.f)||psFoci()[0])[1];
const psRule=n=>`<span class="ps-rules">${"<i></i>".repeat(n)}</span>`;
const psQ=q=>q.sd?`<i>${esc(q.text)}</i>`:"“"+esc(q.text)+"”";
const psBy=q=>(q.sd?"Stage direction":esc(whoName(q.who)))+", "+esc(actLabel(q.act));
const psFit=(l,n)=>l.filter(q=>q.text.length<=n);
const psChunk=(l,n)=>{const o=[];for(let i=0;i<l.length;i+=n)o.push(l.slice(i,i+n));return o};
/* a line with words taken out: a rule as long as the word, or its first letter and a rule */
/* the first letter of each word, as it is printed in the line; a dash stays a dash */
const psFl=t=>t.split(/\s+/).map(w=>{const m=w.match(/[\p{L}\p{N}]/u);return m?`<b class="ps-fl">${esc(m[0])}</b>`:esc(w)}).join(" ");
const psGap=(q,h)=>{if(h===2)return {html:psFl(q.text),words:[]};const g=h===0?[q.text.split(/\s+/).findIndex(w=>{const x=(PS_GAPS.find(x=>x.qid===q.id)||{}).word;return x&&pcWords(w)[0]===x.toLowerCase()})].filter(i=>i>=0):lnGaps(q);const use=g.length?g:lnGaps(q).slice(0,1);
  return {html:q.text.split(/\s+/).map((w,i)=>use.includes(i)?`<span class="ps-gap" style="--w:${Math.max(5,w.length+2)}"></span>`:esc(w)).join(" "),words:use.map(i=>pcWords(q.text.split(/\s+/)[i])[0]).filter(Boolean)}};
const PS_GAPS=typeof GAPLINES!=="undefined"?arr(GAPLINES):[],PS_PK=typeof PICKS!=="undefined"?arr(PICKS):[];
const psPQ=()=>PQ(V.ps.pq)||PQ((PS_PK[0]||{}).pq)||PRL[0];
const psBul=p=>arr(p&&p.bullets).length?`<p class="ps-wa">Write about:</p><ul class="ps-ul">${p.bullets.map(b=>`<li>${esc(b)}</li>`).join("")}</ul>`:"";
const PS={
 cards:{t:"Cue cards",d:"Fold down the middle and cut along the lines. One side asks, the other answers.",foc:1,help:["First letters","What it says","Only the point"],
  make:o=>psChunk(o.q,6).slice(0,4).map(l=>`<div class="ps-cards">${l.map(q=>`<div class="ps-card"><div>${o.h===0?`<p class="ps-lab">${psBy(q)}</p><p class="ps-big">${psFl(q.text)}</p>`:o.h===1?`<p class="ps-lab">${psBy(q)}</p><p>${rich((q.ex||{}).says||"",{plain:true})}</p>`:`<p class="ps-lab">Which line proves this?</p><p>${rich((q.ex||{}).arg||"",{plain:true})}</p>`}</div><div><p class="ps-big">${psQ(q)}</p><p class="ps-lab">${psBy(q)}</p></div></div>`).join("")}</div>`)},
 gaps:{t:"Fill in the lines",d:"Twelve quotations with words missing.",foc:1,help:["One gap and a word bank","A few gaps","First letters only"],
  make:o=>{const l=psFit(o.q,120).slice(0,12),g=l.map(q=>psGap(q,o.h));return [`${o.h===0?`<p class="ps-bank"><b>Word bank</b> ${o.r(g.flatMap(x=>x.words)).map(w=>`<span>${esc(w)}</span>`).join("")}</p>`:""}<ol class="ps-ol ps-gaps">${l.map((q,i)=>`<li><p class="ps-big">${q.sd?`<i>${g[i].html}</i>`:"“"+g[i].html+"”"}</p><p class="ps-lab">${o.h===2?"Who says it, and when?":psBy(q)}</p></li>`).join("")}</ol>`]},
  ans:o=>`<ol class="ps-ol">${psFit(o.q,120).slice(0,12).map(q=>`<li>${psQ(q)} <span class="ps-lab">${psBy(q)}</span></li>`).join("")}</ol>`},
 quiz:{t:"Quick quiz",d:"Ten questions for the start of a lesson.",foc:1,help:["With choices","Short answers","Explain each answer"],
  qs:o=>{const who=o.q.filter(q=>!q.sd&&q.text.length<110).slice(0,4).map((q,i)=>({q:`Who says ${psQ(q)}?`,a:`${esc(whoName(q.who))}, ${esc(actLabel(q.act))}`,c:o.r([q.who].concat(o.r(["birling","sybil","sheila","gerald","eric","inspector"].filter(w=>w!==q.who)).slice(0,2))).map(w=>esc(whoName(w)))}));
    const tf=o.r(TF_L.map((x,i)=>tfOf(x))).slice(0,3).map(t=>({q:`${rich(t.s,{plain:true})} True or false?`,a:`${t.a?"True":"False"}. ${rich(t.why,{plain:true})}`,c:["True","False"]}));
    const T=termList().filter(t=>t.def),tm=o.r(T).slice(0,3).map(t=>({q:`Which term means this? ${esc(t.def.split(/(?<=[.!?])\s/)[0])}`,a:esc(t.term),c:o.r([t].concat(o.r(T.filter(x=>x!==t&&x.g===t.g)).slice(0,2))).map(x=>esc(x.term))}));return who.concat(tf,tm)},
  make:o=>[`<ol class="ps-ol ps-quiz">${PS.quiz.qs(o).map(x=>`<li><p>${x.q}</p>${o.h===0?`<p class="ps-ch">${x.c.map(c=>`<span><i></i>${c}</span>`).join("")}</p>`:psRule(o.h===1?1:2)}</li>`).join("")}</ol>`],
  ans:o=>`<ol class="ps-ol">${PS.quiz.qs(o).map(x=>`<li>${x.a}</li>`).join("")}</ol>`},
 look:{t:"Look closer at a line",d:"One quotation in the middle and five questions round it.",line:1,help:["With a start to each answer","Questions","Headings only"],
  make:o=>{const q=o.line,L=[["m","What it means"],["i","What we picture"],["f","How it makes us feel"],["a","What Priestley is doing"],["l","Links to the rest of the play"]];
   return [`<div class="ps-look">${L.map(([k,t],i)=>`<section class="ps-l${i}"><h3>${t}</h3>${o.h<2&&q.ask?`<p>${rich(q.ask[k],{plain:true})}</p>`:""}${o.h===0&&q.lens?`<p class="ps-st">${esc(String(q.lens[k]).replace(/[«»]/g,"").split(/\s+/).slice(0,6).join(" "))} …</p>`:""}</section>`).join("")}<div class="ps-mid"><p class="ps-huge">${psQ(q)}</p><p class="ps-lab">${psBy(q)}${q.moment?". "+esc(q.moment):""}</p></div></div>`]},
  ans:o=>{const q=o.line;return `<p>Other answers can be just as good.</p><dl class="ps-dl">${[["m","What it means"],["i","What we picture"],["f","How it makes us feel"],["a","What Priestley is doing"],["l","Links to the rest of the play"]].map(([k,t])=>`<dt>${t}</dt><dd>${rich((q.lens||{})[k]||"",{plain:true})}</dd>`).join("")}</dl>`}},
 plan:{t:"Plan an answer",d:"A thesis and three paragraphs for one question.",pq:1,help:["Three lines given","Prompts","Blank plan"],
  make:o=>{const p=o.pq,b=arr((PS_PK.find(x=>x.pq===p.id)||{}).best).filter(x=>QUOTE(x.id)).slice(0,3);
   return [`<p class="ps-ques">${esc(p.q)}</p>${psBul(p)}<section class="ps-box"><h3>My answer in one sentence</h3>${o.h<2?`<p class="ps-st">Priestley presents … as … because he wants his audience to …</p>`:""}${psRule(2)}</section>
    ${[0,1,2].map(i=>`<section class="ps-box ps-para"><h3>Paragraph ${i+1}</h3><div><p class="ps-lab">Point</p>${psRule(2)}</div><div><p class="ps-lab">Line${o.h===0&&b[i]?"":" from the play"}</p>${o.h===0&&b[i]?`<p>${psQ(QUOTE(b[i].id))}</p><p class="ps-lab">${psBy(QUOTE(b[i].id))}</p>`:psRule(2)}</div><div><p class="ps-lab">${o.h<2?"A word to look at, and what it does":"Method"}</p>${psRule(2)}</div><div><p class="ps-lab">${o.h<2?"Why it matters in 1912, or to an audience in 1945":"Context"}</p>${psRule(2)}</div></section>`).join("")}
    <section class="ps-box"><h3>Ending</h3>${o.h<2?`<p class="ps-st">By the end of the play …</p>`:""}${psRule(1)}</section>`]}},
 paper:{t:"A 45-minute paper",d:"Two practice questions, laid out like the exam, with space to plan.",help:null,
  pick:o=>{const l=o.r(PRL),a=l.find(p=>/character/i.test(p.focus))||l[0],b=l.find(p=>p!==a&&!/character/i.test(p.focus))||l[1];return [a,b]},
  make:o=>{const [a,b]=PS.paper.pick(o),one=(p,n)=>`<div class="ps-exq"><span class="ps-no"><i>0</i><i>${n}</i></span><div><p class="ps-ques">${esc(p.q)}</p>${psBul(p)}<p class="ps-mk">[30 marks]<br>AO4 [4 marks]</p></div></div>`;
   return [`<p class="ps-inst">Answer <b>one</b> question. You may not use a copy of the play. You have 45 minutes.</p><p class="ps-inst">These are practice questions. They are not from an AQA paper.</p><p class="ps-or">Either</p>${one(a,1)}<p class="ps-or">or</p>${one(b,2)}<section class="ps-box ps-planbox"><h3>Plan</h3></section>`,`<p class="ps-lab">Question number</p><span class="ps-no"><i>0</i><i></i></span>${psRule(27)}`]},
  ans:o=>`<h3>What the marks are for</h3><table class="ps-tab"><tbody>${arr(EXM.aos).map(a=>`<tr><th>${esc(a.ao)}</th><td>${a.marks} marks</td><td>${rich(a.means,{plain:true})}</td></tr>`).join("")}</tbody></table><h3>Advice on time</h3><p>Five minutes to choose and plan, thirty-five to write, five to check names, apostrophes and full stops.</p><h3>After marking</h3><p>One thing that worked:</p>${psRule(2)}<p>One thing to change next time:</p>${psRule(2)}`},
 board:{t:"Case board",d:"What each person did to Eva, a line that shows it, and who changes.",help:["With a line for each","Prompts","Names only"],
  one:1,who:["birling","sheila","gerald","sybil","eric"],lines:{birling:"q22",sheila:"q32",gerald:"q34",sybil:"q42",eric:"q45"},
  make:o=>[`<div class="ps-board">${PS.board.who.map(w=>{const q=QUOTE(PS.board.lines[w]);return `<section><span class="ps-face">${faceArt(w)}</span><h3>${esc(whoName(w))}</h3><div><p class="ps-lab">${o.h===2?"":"What they did, and when"}</p>${psRule(2)}</div><div><p class="ps-lab">${o.h===2?"":"A line"}</p>${o.h===0&&q?`<p>${psQ(q)}</p>`:psRule(2)}</div><div><p class="ps-lab">${o.h===2?"":"How they are by the end"}</p>${psRule(2)}</div></section>`}).join("")}</div><section class="ps-box"><h3>Who is most responsible, and why?</h3>${psRule(3)}</section>`],
  ans:()=>`<p>The order it happened, with what each person did. The last question has no single right answer.</p><ol class="ps-ol">${chainSorted("happened").map(c=>`<li><b>${esc(c.when||"")}.</b> ${esc(whoName(c.who))}: ${rich(c.what||"",{plain:true})}</li>`).join("")}</ol>`},
 stairs:{t:"Five questions",d:"One part of the play. Each question is harder than the last.",help:["With hints","Questions","More space to write"],
  part:()=>{const l=SR.filter(s=>upOk({act:s.act}));return l.length?l[V.ps.v%l.length]:null},
  make:o=>{const s=PS.stairs.part();return s?[`<p class="ps-sub">${esc(actLabel(s.act))}</p><ol class="ps-ol ps-stairs">${s.q.map((x,i)=>`<li><p class="ps-lab">${SR_STEP[i]}</p><p class="ps-big">${rich(x.q,{plain:true})}</p>${o.h===0?`<p class="ps-st">${rich(x.h,{plain:true})}</p>`:""}${psRule((i<2?1:i<4?3:4)+(o.h===2?1:0))}</li>`).join("")}</ol>`]:[empty("Nothing here yet")]},
  ans:()=>{const s=PS.stairs.part();return s?`<p>${esc(actLabel(s.act))}. From the third question on, this is one good answer among several.</p><ol class="ps-ol">${s.q.map(x=>`<li>${rich(x.a,{plain:true})}</li>`).join("")}</ol>`:""}},
 frames:{t:"Storyboard",d:"One act in pictures. Pupils write what happens under each scene.",help:["With the first words","Pictures and space","Out of order"],
  part:()=>{const l=ACTL.filter(a=>+a.n&&upOk({act:a.n})&&frAllowed(a.n));return l.length?l[V.ps.v%l.length]:null},
  /* the scenes of the act as [place, picture, what happens]; for Out of order the same version always gives the same shuffle */
  set:o=>{const x=PS.frames.part(),l=x?arr(x.onstage).map((t,i)=>[i+1,(ART.beat||{})[x.n+"."+(i+1)]||"",t]):[];return o.h===2?o.r(l):l},
  make:o=>{const x=PS.frames.part();return x?[`<p class="ps-sub">${esc(actLabel(x.n))}. ${o.h===2?"Number the scenes in the order they happen, then write what happens in each.":"Write what happens in each scene."}</p><div class="ps-frames">${PS.frames.set(o).map(([n,pic,t])=>`<section>${pic}<div class="ps-fr"><span class="ps-fn">${o.h===2?"":n}</span><div>${o.h===0?`<p class="ps-st">${esc(String(t).split(/\s+/).slice(0,5).join(" "))} …</p>`:""}${psRule(o.h===0?2:3)}</div></div></section>`).join("")}</div>`]:[empty("Nothing here yet")]},
  ans:o=>{const x=PS.frames.part();return x?`<p>${esc(actLabel(x.n))}${o.h===2?`. On the sheet, reading across, the scenes are numbered ${PS.frames.set(o).map(s=>s[0]).join(", ")}.`:""}</p><ol class="ps-ol">${arr(x.onstage).map(t=>`<li>${rich(t,{plain:true})}</li>`).join("")}</ol>`:""}},
 post:{t:"The Evening Post",d:"A newspaper that gets the play wrong. Pupils find four errors and correct them.",help:["Facts underlined","Told there are four","Told nothing"],
  story:o=>{const l=epOpen().filter(p=>upOk({act:p.a}));return l.length?l[V.ps.v%l.length]:null},
  make:o=>{const p=PS.post.story(o);if(!p)return [empty("No paper yet")];return [`<article class="ps-news"><p class="ps-mast">Brumley Evening Post</p><p class="ps-dl2"><span>No. ${EP_L.indexOf(p)+1}</span><span>${esc(p.sec)}</span><span>One halfpenny</span></p><h3>${esc(p.h)}</h3><p>${epParts(p).map(x=>typeof x==="string"?esc(x):o.h===0?`<u>${esc(x.t)}</u>`:esc(x.t)).join("")}</p></article>
    <p>${o.h===0?"Four of the underlined facts are wrong. Cross them out and write in what really happens in the play.":o.h===1?"This paper has got four things about the play wrong. Find them and correct them.":"The editor suspects that this story is not accurate. Correct it."}</p><ol class="ps-ol ps-fix">${[1,2,3,4].map(()=>`<li>${psRule(4)}</li>`).join("")}</ol><section class="ps-box"><h3>What has the paper left out that Priestley would want us to notice?</h3>${psRule(3)}</section>`]},
  ans:o=>{const p=PS.post.story(o);return p?`<ol class="ps-ol">${epFacts(p).filter(x=>x.fix).map(x=>`<li><b>${esc(upFirst(x.fix))}</b>, not ${esc(x.t)}. ${esc(x.why||"")}</li>`).join("")}</ol><p><b>What it left out.</b> ${esc(p.left)}</p>`:""}}
};
const psOpt=()=>{const s=V.ps,r=psRnd(s.v+1),all=psLines(),l=r(all);return {h:PS[s.k].help?s.h:1,r,v:String.fromCharCode(65+s.v%26),q:l,line:QUOTE(s.line)&&psUp(QUOTE(s.line))?QUOTE(s.line):QB.find(q=>q.core&&q.ex&&psUp(q)),pq:psPQ()}};
/* the sheet and its answers each start from a fresh shuffle, so that the same version always deals the same questions to both */
function psPages(k){const d=PS[k],o=psOpt(),one=d.line||d.pq||d.one,foot=i=>`<p class="ps-foot"><span>An Inspector Calls</span><span>${one?"":"Version "+o.v}</span></p>`;
  const top=(t,name)=>`<header class="ps-top"><h2>${t}</h2>${name?`<p>Name <i></i></p>`:`<p>${one?"":"Version "+o.v}</p>`}</header>`,sub=d.foc?`<p class="ps-sub">${esc(psFocName())}</p>`:"";
  const L=d.make(o).map((h,i)=>`<article class="ps-page ps-k-${k}">${k==="cards"?`<p class="ps-sub">${esc(psFocName())}. Fold down the dotted line, then cut along the rest.</p>`:i?"":top(k==="paper"?"An Inspector Calls":esc(d.t),true)+(k==="paper"?"":sub)}<div class="ps-in">${h}</div>${k==="cards"?"":foot(i)}</article>`);
  if(d.ans&&V.ps.ans)L.push(`<article class="ps-page ps-answers">${top(k==="paper"?"For the marker":"Answers: "+esc(d.t).replace(/^The /,"the "),false)}<div class="ps-in">${d.ans(psOpt())}</div>${foot()}</article>`);
  return L}
function psView(k){
  if(PS[k])V.ps.k=k;const s=V.ps,d=PS[s.k];if(!psFoci().some(x=>x[0]===s.f))s.f="all";const pages=psPages(s.k);
  const opt=(l,cur)=>l.map(([v,t])=>`<option value="${esc(v)}"${String(v)===String(cur)?" selected":""}>${esc(t)}</option>`).join("");
  const sel=(id,lab,list,cur)=>`<label class="ps-f" for="${id}"><span class="lab">${lab}</span><select class="inp" id="${id}" data-ch="psSet" data-k="${id.slice(3)}">${opt(list,cur)}</select></label>`;
  return `${head("Classroom","Things to print","Choose a sheet and how much help it gives. Every sheet is made from the lines and questions in this guide.")}
  <div class="ps-two"><nav class="ps-list" aria-label="Sheets">${Object.keys(PS).map(x=>`<button type="button" class="ps-b" data-act="psPick" data-k="${x}" aria-current="${x===s.k}">${ART.press?ART.press(x):""}<span><b>${esc(PS[x].t)}</b><small>${esc(PS[x].d)}</small></span></button>`).join("")}</nav>
   <section class="ps-main" aria-label="${esc(d.t)}"><div class="ps-bar">
     ${d.help?`<div class="ps-f"><span class="lab">How much help</span><span class="seg" role="group" aria-label="How much help">${segBtns("psHelp",s.h,d.help.map((t,i)=>[i,t]))}</span></div>`:""}
     ${d.foc?sel("ps-f","About",psFoci(),s.f):""}${d.line?sel("ps-line","Line",QB.filter(q=>q.ex&&psUp(q)).map(q=>[q.id,(q.sd?"Stage direction":whoFirst(q.who))+": "+(q.text.length>46?q.text.slice(0,45)+"…":q.text)]),psOpt().line.id):""}${d.pq?sel("ps-pq","Question",PS_PK.map(x=>PQ(x.pq)).filter(Boolean).concat(PRL).map(p=>[p.id,p.q.length>62?p.q.slice(0,61)+"…":p.q]),psPQ().id):""}
     <div class="ps-go">${d.line||d.pq||d.one?"":`<button type="button" class="btn" data-act="psNew">Another version</button>`}${d.ans?`<label class="ps-an"><input type="checkbox" data-ch="psAns"${s.ans?" checked":""}> Answers page</label>`:""}<button type="button" class="btn pri" data-act="printPage" data-what="sheet">Print ${pages.length} page${pages.length===1?"":"s"}</button></div></div>
    <p class="sr" role="status">${esc(d.t)}, ${pages.length} pages</p></section></div>
  <div class="ps-sheet" data-print="sheet" tabindex="0" role="group" aria-label="The pages as they will print">${pages.map(p=>`<div class="ps-zoom">${p}</div>`).join("")}</div>
  <p class="note no-print ps-also">Also made for paper: the <button type="button" class="link" data-go="organiser">Knowledge organiser</button> and <button type="button" class="link" data-go="games.cards">Postcards</button>.</p>`}
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>a==="print"?psView(b):_c(a,b)}
SUBROUTES.push("classroom");
SUB.classroom=()=>[["classroom","Boards"],["classroom.print","Things to print"]];
const psKeep=()=>{const y=scrollY,x=$(".ps-list"),l=x?x.scrollLeft:0;rerender();scrollTo(0,y);const n=$(".ps-list");if(n)n.scrollLeft=l};
ACT.psPick=b=>{V.ps.k=b.dataset.k;V.ps.v=0;psKeep()};
ACT.psHelp=b=>{V.ps.h=+b.dataset.v;psKeep()};
ACT.psNew=()=>{V.ps.v=(V.ps.v+1)%26;psKeep()};
CH.psSet=t=>{V.ps[t.dataset.k]=t.value;psKeep();const e=document.getElementById(t.id);if(e)e.focus({preventScroll:true})};
CH.psAns=t=>{V.ps.ans=t.checked;psKeep()};
