/* ================= VIEWS: exam room, past questions, decoder, model answers ================= */
const aoClass=ao=>"ao-"+String(ao||"").replace(/[^\w]/g,"");
const aoRows=()=>arr(EXM.aos);
/* a decoder part is {part, means, ask, slip} (or a plain string): h is its heading, t what it means */
const decItem=(d,i)=>typeof d==="string"?{h:"Step "+((i||0)+1),t:d,ask:"",slip:""}:{h:pick(d,"part","h","title","step","name")||"Step "+((d&&d.n)||(i||0)+1),t:pick(d,"means","t","text","what","d")||"",ask:pick(d,"ask")||"",slip:pick(d,"slip")||""};
/* past questions: year is a number or "Specimen"; a series already says the year ("June 2017"), so it is not repeated */
const isNumYear=y=>/^\d+$/.test(String(y));
const yearsOf=list=>[...new Set(list.map(p=>String(p.year)))].sort((a,b)=>(isNumYear(b)?+b:-1)-(isNumYear(a)?+a:-1));
const pqLine=p=>p.made?"Practice question":p.practice?"Practice question"+(p.g?" · "+p.g:""):[p.series,p.series&&String(p.series).includes(String(p.year))?"":p.year,p.paper,p.n&&p.n!=="?"?"Question "+p.n:""].filter(Boolean).join(" · ");
const pqName=p=>p.made?"One you made":p.practice?"Practice "+p.id.slice(3)+" ("+p.g+")":String(p.year)+" "+(p.n&&p.n!=="?"?"Q"+(+p.n||p.n):"("+String(p.id).split("-").pop()+")");
const pqBadge=p=>p.practice?`<span class="badge pend" title="Written for this guide">Practice, not an AQA past question</span>`:p.verified===false?`<span class="badge pend" title="This question was reported but has not been checked against the paper">Reported, not checked against the paper</span>`:"";
const pqText=(p,len)=>p.q.length>len?p.q.slice(0,len).replace(/[\s,]+\S*$/,"")+"…":p.q;
/* the question as a block: its line, its words, any "write about" bullets and any note */
const pqBlock=p=>`<blockquote class="pq-focus"><p class="pq-meta">${esc(pqLine(p))} ${pqBadge(p)}</p><p class="pq-q">${rich(p.q)}</p>${arr(p.bullets).length?`<p class="pq-wa">Write about:</p>${plist(p.bullets,"pq-bullets")}`:""}${p.note?`<p class="note">${esc(p.note)}</p>`:""}</blockquote>`;
const pqOpt=(p,cur)=>`<option value="${esc(p.id)}"${cur===p.id?" selected":""}>${esc(pqName(p)+": "+pqText(p,84))}</option>`;
/* the practice questions, and the made one if it is the question in use */
const pqPractice=cur=>{const p=PQ(cur);return p&&p.made?[p].concat(PRL):PRL};
function pqSelect(id,cur,all,withPractice){return `<label class="qf-f" for="${id}"><span class="lab">Question</span><select id="${id}" data-ch="${id}">${all?`<option value="">All questions</option>`:""}${withPractice&&PRL.length?`<optgroup label="Past papers">${PQL.map(p=>pqOpt(p,cur)).join("")}</optgroup><optgroup label="Practice questions (not AQA)">${pqPractice(cur).map(p=>pqOpt(p,cur)).join("")}</optgroup>`:PQL.map(p=>pqOpt(p,cur)).join("")}</select></label>`}
const pqCard=(p,btns)=>`<li class="pastq" data-id="${esc(p.id)}"><p class="pq-meta">${esc(pqLine(p))} ${pqBadge(p)}</p><p class="pq-q">${rich(p.q)}</p>${arr(p.bullets).length?`<p class="pq-wa">Write about:</p>${plist(p.bullets,"pq-bullets")}`:""}${p.focus&&!p.practice?`<p class="note">Focus: ${esc(p.focus)}</p>`:""}${p.note?`<p class="note">${esc(p.note)}</p>`:""}<div class="row">${btns}</div></li>`;
const frameHTML=t=>rich(t).replace(/\[([^\]]+)\]/g,'<span class="slot">[$1]</span>');
const pracGroups=()=>[...new Set(PRL.map(p=>p.g))].map(g=>({g,list:PRL.filter(p=>p.g===g)}));
/* every mark is a ticket: the paper as a row of them, and the four objectives as their share of the thirty-four */
const tix=(n,cls)=>`<span class="tix ${cls||""}" aria-hidden="true">${"<i></i>".repeat(n)}</span>`;
const AO_VERB={AO1:"Answer",AO2:"Analyse",AO3:"Connect",AO4:"Check"};
const paperHTML=rows=>`<div class="pap"><section class="pap-s on"><p class="pap-n">Section A</p><h4>An Inspector Calls</h4>${rows.map(r=>tix(+r.marks,aoClass(r.ao))).join("")}<p><b>34 marks</b> One essay. You choose from two questions, and there is no extract.</p></section>
  <section class="pap-s"><p class="pap-n">Section B</p><h4>The poetry anthology</h4>${tix(30)}<p><b>30 marks</b> One comparison of two poems.</p></section>
  <section class="pap-s"><p class="pap-n">Section C</p><h4>Unseen poetry</h4>${tix(24)}${tix(8)}<p><b>24 marks and 8 marks</b> One poem, then a short comparison.</p></section></div>
  <p class="pap-f"><span><b>2 hours 15 minutes</b> for the whole paper</span><span><b>96 marks</b> in all</span><span><b>60%</b> of the GCSE</span><span><b>Closed book:</b> no copy of the play</span></p>`;
VIEWS.exam=()=>{
  const rows=aoRows(),total=rows.filter(r=>String(r.ao).toUpperCase()!=="AO4").reduce((n,r)=>n+(+r.marks||0),0);
  const adv=arr(EXM.advice).filter(Boolean),advLabels=[...new Set(adv.map(a=>a&&a.label).filter(Boolean))];
  const lv=LVS.slice().sort((a,b)=>a.lvl-b.lvl);
  return `${head("Paper 2, Section A","Exam room","Every ticket below is one mark. Thirty-four of them are for this play.")}
  ${panel("paper","The paper",paperHTML(rows))}
  ${panel("aos","What the marks are for",rows.length?`<ul class="aoc">${rows.map(r=>`<li class="${aoClass(r.ao)}">${tix(+r.marks,aoClass(r.ao))}<p class="aoc-h"><span class="ao-tag">${esc(r.ao)}</span> <b>${AO_VERB[r.ao]||""}</b> <span>${esc(r.marks)} marks</span></p><p>${rich(String(r.means||"").replace(/^[A-Z][a-z ]+: (.)/,(_,c)=>c.toUpperCase()))}</p></li>`).join("")}</ul>${EXM.note?`<p>${rich(EXM.note)}</p>`:""}`:"")}
  ${panel("levels","Levels of response",lv.length||EXM.levels?`${EXM.levels?`<p>${rich(EXM.levels)}</p>`:""}${lv.length?`<ol class="lvst">${lv.map((l,i)=>`<li class="lvl-${esc(l.lvl)}" style="--h:${i}"><div><p class="lvst-k">${kw(l.key||"")}</p><p class="lvst-m">${esc(l.marks)} marks</p><p>${rich(l.desc||"")}</p></div><b aria-label="Level ${esc(l.lvl)}">${esc(l.lvl)}</b></li>`).join("")}</ol><p class="note">These are the levels in plain words. The exam board’s mark scheme has its own wording.</p>`:""}`:"")}
  ${panel("advice","Advice (not an exam rule)",adv.length?`<p class="advice-label">${advLabels.length===1?badge(advLabels[0])+" ":`<span class="badge lab-note">Advice</span> `}These are teaching suggestions. The exam board does not require any of them.</p>${advLabels.length===1?plist(adv.map(a=>isObj(a)?pick(a,"text","t")||"":a),"advice"):plist(adv,"advice")}`:"")}
  ${arr(EXM.check).length?panel("check","Before you finish",`<p class="note">Six questions for the last few minutes. If the answer to one is no, fix that one first.</p><ol class="list">${arr(EXM.check).map(c=>`<li>${rich(c)}</li>`).join("")}</ol>`):""}
  ${panel("lenses","Five lenses for any line",`<p class="note">Five questions to ask about any line. You will meet the same five in Step by step and in Look closer.</p>${lensStrip()}<p class="row">${goBtn("quotes","Try one on a quotation","sm")}</p>`)}
  ${panel("frames","Sentence frames",FRM.length?`<p class="advice-label"><span class="badge lab-note">Support, not a formula</span> Frames to start from. Replace every [slot] with something about this question, and drop any part that does not help.</p>${FRM.map(f=>fold(esc(f.label||"A frame"),`<p class="frame">${frameHTML(f.text||"")}</p>`)).join("")}`:"")}
  ${panel("examiner","What examiners have said",EXR.length?`<p class="advice-label"><span class="badge lab-note">Summary, not a quotation</span> What the examiners’ reports said, in our words. Read the full reports for their exact wording.</p>${EXR.map((x,i)=>fold(`<b>${esc(x.year)}</b>${x.asked?` <span class="exr-a">${esc(x.asked)}</span>`:""}`,`<div class="exr"><div class="y"><h4>What worked</h4>${plist(x.worked,"")}</div><div class="n"><h4>What held answers back</h4>${plist(x.slipped,"")}</div></div>${x.use?`<p><b>How to use it:</b> ${cover(rich(x.use))}</p>`:""}`,{open:i===0})).join("")}`:"")}
  ${panel("practice","Practice questions",PRL.length?`<p class="advice-label"><span class="badge pend">Practice, not AQA past questions</span> ${esc((PRC&&PRC.note)||"Written for this guide to practise on.")}</p><p class="row">${goBtn("pastq.make","Make a question from parts","sm")}</p>${pracGroups().map(g=>fold(`<b>${esc(g.g)}</b> (${g.list.length})`,`<ul class="pastqs">${g.list.map(p=>pqCard(p,goBtn("steps.essay."+p.id,"Plan it","sm pri")+goBtn("decode."+p.id,"Decode it","sm"))).join("")}</ul>`)).join("")}`:"")}
  ${panel("tools","Tools for the exam",`<div class="cards tools"><button type="button" class="card" data-go="pastq"><b>Past questions</b><span>Every question to choose from, with a plan button.</span></button><button type="button" class="card" data-go="decode"><b>Question decoder</b><span>Take the question apart, a phrase at a time.</span></button><button type="button" class="card" data-go="models"><b>Model answers</b><span>The same question at four grades, and a full essay.</span></button><button type="button" class="card" data-go="write.thesis"><b>Plan an essay</b><span>Build a thesis, then plan three paragraphs.</span></button><button type="button" class="card" data-go="steps"><b>Step by step</b><span>One small step at a time.</span></button></div>`)}
  ${nextStep([["Pick a past question","Then plan it in Step by step.",`data-go="pastq"`],["I have a test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`]])}`};
/* every past question in one list, newest first: the year stands once beside its questions, and one row of chips narrows the
   list to a theme. A question you have begun says so. */
const pqBegun=id=>{const e=nb("sbs.essay."+id);return !!e&&typeof e==="object"&&Object.values(e).some(Boolean)};
const pqRow=p=>`<li class="pqr" data-id="${esc(p.id)}"><div><p class="pq-q">${rich(p.q)}</p><p class="pqr-m">${esc([p.n&&p.n!=="?"?"Question "+(+p.n||p.n):"",p.focus?"Focus: "+String(p.focus).replace(/ \/ /g,", "):""].filter(Boolean).join(" · "))} ${pqBadge(p)}</p></div>
   <div class="row">${goBtn("steps.essay."+p.id,pqBegun(p.id)?"Carry on":"Plan it","sm pq-go")}${goBtn("decode."+p.id,"Decode it","sm pq-lk")}${pkOf(p.id)?goBtn("games.pick."+p.id,"Pick evidence","sm pq-lk"):""}${MOD.some(m=>m.qid===p.id)?goBtn("models."+p.id,"See models","sm pq-lk"):""}</div></li>`;
VIEWS.pastq=a=>{
  if(V.pqA!==a){V.pqA=a;if(a)V.pqV=a==="make"?"make":a==="grid"?"grid":"list"}
  const ths=IDL.filter(i=>arr(i.pastq).some(id=>PQL.some(p=>p.id===id))),th=ths.find(i=>i.id===V.pqT),list=th?PQL.filter(p=>th.pastq.includes(p.id)):PQL;
  const year=y=>{const ps=list.filter(p=>String(p.year)===y),f=ps[0],notes=[...new Set(ps.map(p=>p.note).filter(Boolean))];
    return `<section class="pqy" aria-labelledby="pn-y${esc(y)}"><div class="pqy-h"><h3 id="pn-y${esc(y)}">${esc(y)}</h3><p>${[String(f.series||"").replace(y,"").trim(),f.paper].filter(Boolean).map(t=>`<span>${esc(t)}</span>`).join(" ")}</p></div><div><ul class="pqy-l">${ps.map(pqRow).join("")}</ul>${notes.map(n=>`<p class="pqy-n">${esc(n)}</p>`).join("")}</div></section>`};
  const grid=V.pqV==="grid"&&typeof PQ_ABOUT!=="undefined",make=V.pqV==="make";
  return `${head("Paper 2, Section A",make?"Make a question":"Past questions",make?"Tap a part of the question to change it, then plan an answer.":"Each paper gives you two. Choose one and plan it.")}
  ${PQL.length?`<div class="row"><span class="seg" role="group" aria-label="How to look at them">${segBtns("pqView",make?"make":grid?"grid":"list",[["list","Year by year"],["grid","What has come up"],["make","Make a question"]])}</span></div>`:""}
  ${make?qmHTML():PQL.length&&grid?pqGrid():PQL.length?`<div class="qfc">${qfcRow("Theme",[["","Any theme"]].concat(ths.map(i=>[i.id,i.name||i.title||themeName(i.id)])),th?th.id:"","pqTheme")}</div><p class="qf-count" role="status">Showing ${list.length} of ${PQL.length} questions</p><div class="pqyl">${yearsOf(list).map(year).join("")}</div>`:empty("No past questions written yet")}
  ${PRL.length?nextStep([["Practice questions","More questions written for this guide, not set by the exam board.",`data-go="exam.x.practice"`],["Plan one","Take a question through Step by step.",`data-go="steps"`]]):""}`};
/* what has come up: a row for each paper, a column for each person and theme, and a red thread through whatever that year asked about */
const PG_COLS=["birling","sybil","sheila","eric","gerald","inspector","R","C","W","Y","H"];
function pqGrid(){const yrs=yearsOf(PQL),name=k=>IDEA(k)?IDEA(k).name:{birling:"Mr Birling",sybil:"Mrs Birling"}[k]||whoName(k).replace(/ (Birling|Croft|Goole)$/,""),at=(y,k)=>PQL.filter(p=>String(p.year)===y&&arr(PQ_ABOUT[p.id]).includes(k)),n=k=>PQL.filter(p=>arr(PQ_ABOUT[p.id]).includes(k)).length,cur=PQ(V.pqG);
  return `<div class="pg-w"><table class="pg"><caption class="sr">Which people and themes each paper has asked about</caption><thead><tr><th scope="col"><span class="sr">Paper</span></th>${PG_COLS.map(k=>`<th scope="col"><span class="pg-f" aria-hidden="true">${IDEA(k)?artOf("plate","idea."+k)||"":faceArt(k)}</span>${esc(name(k))}</th>`).join("")}</tr></thead>
   <tbody>${yrs.map(y=>{const hit=PG_COLS.map((k,i)=>at(y,k).length?i:-1).filter(i=>i>=0),a=hit[0],b=hit[hit.length-1];return `<tr><th scope="row">${esc(y)}</th>${PG_COLS.map((k,i)=>{const ps=at(y,k);return `<td class="${i>a&&i<=b?"l":""} ${i>=a&&i<b?"r":""}">${ps.length?`<button type="button" class="pg-d" data-act="pqDot" data-k="${esc(ps[0].id)}" data-ks="${esc(ps.map(p=>p.id).join(" "))}" aria-pressed="${!!cur&&ps.some(p=>p.id===cur.id)}" aria-label="${esc(y+", "+name(k)+": "+ps.map(p=>p.q).join(" / "))}"></button>`:""}</td>`}).join("")}</tr>`}).join("")}</tbody>
   <tfoot><tr><th scope="row">Times</th>${PG_COLS.map(k=>`<td>${n(k)}</td>`).join("")}</tr></tfoot></table></div>
   <div class="pg-say" role="status">${cur?`<p class="pq-meta">${esc(pqLine(cur))} ${pqBadge(cur)}</p><p class="pq-q">${rich(cur.q)}</p><div class="row">${goBtn("steps.essay."+cur.id,"Plan it","sm pri")}${goBtn("decode."+cur.id,"Decode it","sm")}</div>`:`<p>Tap a knot on the thread to read the question.</p>`}</div>
   <p class="note">This shows what has been asked. It cannot tell you what will be: anyone and anything in the play could come up next. The sorting is ours.</p>`}
ACT.pqView=b=>{V.pqV=b.dataset.v;rerender()};
ACT.pqDot=b=>{const ks=b.dataset.ks.split(" "),i=ks.indexOf(V.pqG);V.pqG=ks[(i+1)%ks.length];rerender();const f=$$("#main .pg-d").find(x=>x.dataset.ks===b.dataset.ks&&x.getAttribute("aria-label")===b.getAttribute("aria-label"));if(f)f.focus({preventScroll:true})};
const qfcRow=(label,opts,cur,act)=>`<div class="qfc-r" role="group" aria-label="${esc(label)}"><span class="qfc-l">${esc(label)}</span><span class="qfc-o">${opts.map(([v,l])=>`<button type="button" class="qchipf" data-act="${act}" data-k="${esc(v)}" aria-pressed="${cur===v}">${esc(l)}</button>`).join("")}</span></div>`;
ACT.pqTheme=b=>{V.pqT=b.dataset.k;rerender();const x=$$('[data-act="pqTheme"]').find(e=>e.dataset.k===V.pqT);if(x)x.focus({preventScroll:true})};
/* a word or two for each part of the decoder, in the order of DECODE */
const DEC_SHORT=["Priestley","The person","The idea","How far","The method words","The bullets","The whole play"];
VIEWS.decode=a=>{
  const p=PQ(a)||PQL[0];const steps=DEC;
  return `${head("Paper 2, Section A","Question decoder","Take the question apart before you write a word, so that you answer the one on the paper.")}
  ${p?`<div class="q-bar">${pqBlock(p)}<div class="no-print">${pqSelect("dec-q",p.id,false,true)}</div></div>`:""}
  ${steps.length?oneAt("decode",steps.map((d,i)=>{const x=decItem(d,i);return {t:DEC_SHORT[i]||"Step "+(i+1),h:`<div class="decode-step"><h4 class="lh">${esc(x.h)}</h4><p>${rich(x.t)}</p>${x.ask?`<p class="note"><b>Ask:</b> ${rich(x.ask)}</p>`:""}${p?ta("notes.decode."+p.id+"."+((d&&d.n)||i+1),"Your answer for this question",2):""}${x.slip?`<p class="note"><b>A common slip:</b> ${cover(rich(x.slip))}</p>`:""}</div>`}}),{num:true,label:"Parts of the question"}):empty("The decoder is not written yet")}
  ${p?nextStep([["Plan this question","Take it through Step by step.",`data-go="steps.essay.${p.id}"`],["See the models","How a question is answered at different grades.",`data-go="models${MOD.some(m=>m.qid===p.id)?"."+p.id:""}"`]]):""}`};
CH["dec-q"]=t=>go("decode."+t.value);

/* ---------- model answers, annotated by objective ---------- */
function annotate(text,aos){text=String(text||"");const spans=[];
  arr(aos).forEach(x=>{if(!x||!x.span)return;const i=text.indexOf(x.span);if(i>=0&&!spans.some(s=>i<s.e&&i+x.span.length>s.i))spans.push({i,e:i+x.span.length,ao:x.ao,note:x.note,k:spans.length+1})});
  spans.sort((a,b)=>a.i-b.i).forEach((s,n)=>{s.k=n+1});let out="",at=0;   /* numbered in reading order */
  spans.forEach(s=>{out+=esc(text.slice(at,s.i))+`<mark class="ao ${aoClass(s.ao)}" tabindex="0" title="${esc((s.ao||"")+": "+(s.note||""))}"><sup>${s.k}</sup>${esc(text.slice(s.i,s.e))}</mark>`;at=s.e});
  out+=esc(text.slice(at));
  const notes=spans.map(s=>`<li class="${aoClass(s.ao)}"><span class="ao-tag">${esc(s.ao||"")}</span> <b>${s.k}</b> ${rich(s.note||"")}</li>`).join("");
  const loose_=arr(aos).filter(x=>x&&x.span&&!spans.some(s=>s.ao===x.ao&&s.note===x.note)).map(x=>`<li class="${aoClass(x.ao)}"><span class="ao-tag">${esc(x.ao||"")}</span> ${rich(x.note||"")}</li>`).join("");
  return {html:out,notes:(notes||loose_)?`<ol class="ao-notes">${notes}${loose_}</ol>`:""}}
const GRADES=[4,6,8,9];
/* in Guess the grade the paragraphs come in a shuffled order that stays the same for the visit, so the place in the row gives nothing away */
const guessOrder=(qid,ms)=>{const o=V.mgo||(V.mgo={});if(!o[qid]||o[qid].length!==ms.length)o[qid]=shuffle(ms.map((_,i)=>i));return o[qid].map(i=>ms[i])};
const isEssay=m=>m&&(m.essay||m.full||Array.isArray(m.paras));
function modelCard(m,guess,below){const A=annotate(m.text,m.ao);
  const gk="g."+m.qid+"."+m.grade+"."+(m.text||"").length;const done=V.gs[gk];
  return `<article class="model${guess?" guess":""}" data-grade="${esc(m.grade)}">
   <div class="model-top">${guess?`<span class="chip">Which grade?</span>`:`<span class="chip grade">Grade ${esc(m.grade)}</span>`}</div>
   ${below&&below.lift?`<p class="model-from"><b>What the grade ${esc(below.grade)} paragraph still needed:</b> ${rich(below.lift)}</p>`:""}<div class="model-two"><p class="model-text">${A.html}</p>
   ${guess?`<div class="guess-row" role="group" aria-label="Guess the grade">${GRADES.map(g=>`<button type="button" class="btn sm${done&&+done.pick===g?(done.ok?" right":" wrong"):""}" data-act="guessGrade" data-k="${esc(gk)}" data-g="${g}" data-t="${esc(m.grade)}" ${done?"disabled":""}>${g}</button>`).join("")}</div><div class="guess-out" aria-live="polite">${done?`<p><b>${done.ok?"Yes":"Not quite"}: this is grade ${esc(m.grade)}.</b> ${m.lift?rich(m.lift):""}</p>${A.notes}`:""}</div>`
        :A.notes}</div>${guess?"":`${m.lift?`<p class="lift"><b>What would lift it:</b> ${rich(m.lift)}</p>`:""}`}
  </article>`}
/* the one full model essay: ESSAY {qid, label, note, q, plan[], paras[{kind, text, ao[]}], why} */
function essayHTML(){const e=ESY;if(!e||!arr(e.paras).length)return "";const pq=PQ(e.qid);
  const paras=arr(e.paras).map((x,i)=>{const A=annotate(x.text,x.ao);
    return {t:String(x.kind||"Paragraph "+(i+1)).replace(/^Body paragraph \d+:\s*/,"").replace(/^./,c=>c.toUpperCase()),h:`<article class="essay-para"><h4 class="lh">${esc(x.kind||"Paragraph "+(i+1))}</h4><div class="model-two"><p class="model-text">${A.html}</p>${A.notes}</div></article>`}});
  return `<p class="advice-label">${badge("Teaching illustration")} ${rich(e.note||"")}</p>
  <blockquote class="pq-focus"><p class="pq-meta">${pq?esc(pqLine(pq)):"Model question"}</p><p class="pq-q">${rich(e.q||(pq&&pq.q)||"")}</p></blockquote>
  ${arr(e.plan).length?fold("The plan behind it",`<ol class="list plan-list">${arr(e.plan).map(x=>`<li>${rich(x)}</li>`).join("")}</ol>`):""}
  <div class="essay">${oneAt("essay",paras,{label:"Paragraphs of the essay"})}</div>
  ${e.why?`<h4 class="lh">Why it works</h4><p>${cover(rich(e.why))}</p>`:""}
  ${pq?`<p class="row">${goBtn("steps.essay."+pq.id,"Plan this question yourself","sm")}</p>`:""}`}
VIEWS.models=a=>{
  const qid=a||V.mq||(MOD[0]&&MOD[0].qid)||"";V.mq=qid;
  const ms=MOD.filter(m=>m.qid===qid&&!isEssay(m)).sort((x,y)=>x.grade-y.grade);
  const p=PQ(qid);const guess=V.mg==="guess";const sc=nb("play.grade")||{right:0,total:0,best:0};
  const withModels=[...new Set(MOD.map(m=>m.qid).concat(ESY&&ESY.qid?[ESY.qid]:[]))].map(PQ).filter(Boolean);
  const essay=essayHTML();
  return `${head("Paper 2, Section A","Model answers","Paragraphs at different grades, marked up by objective. They are models to learn from, not the only way to write.")}
  ${MODN?`<p class="advice-label"><span class="badge lab-note">Teaching illustrations</span> ${rich(MODN)}</p>`:""}
  <div class="q-bar">${p?pqBlock(p):""}<div class="no-print">${withModels.length?`<label class="qf-f" for="mod-q"><span class="lab">Question</span><select id="mod-q" data-ch="mod-q">${withModels.map(x=>pqOpt(x,qid)).join("")}</select></label>`:""}</div></div>
  <div class="row"><span class="seg" role="group" aria-label="Mode">${segBtns("setMg",V.mg||"read",[["read","Read the models"],["guess","Guess the grade"]])}</span></div>
  <p class="note aokey">${[["AO1","response and quotation"],["AO2","language, form and structure"],["AO3","context"],["AO4","accuracy"]].map(([a,t])=>`<span><span class="ao-tag ao-${a}">${a}</span> ${t}</span>`).join("")}<span>Tap an underlined phrase to see its note.</span></p>
  ${guess?`<p class="note" role="status">Your guesses: ${sc.right} right of ${sc.total}${sc.best?`, best run ${sc.best}`:""}.</p>`:""}
  ${panel("paras",guess?"Guess the grade":"Paragraphs by grade",ms.length?oneAt("mod."+(guess?"g.":"")+qid,(guess?guessOrder(qid,ms):ms).map((m,i)=>({t:guess?"Paragraph "+(i+1):"Grade "+m.grade,h:modelCard(m,guess,guess?null:ms[i-1])})),{label:guess?"Paragraphs":"Grades"}):empty("No graded paragraphs for this question yet",essay&&ESY.qid===qid?" The full model essay for it is below.":" Pick another question from the list."))}
  ${panel("essay",(ESY&&ESY.label)||"A full model essay",essay)}
  ${nextStep([p?["Plan this question","Take it through Step by step.",`data-go="steps.essay.${qid}"`]:null,["Question decoder","Take a question apart first.",`data-go="decode${qid?"."+qid:""}"`]])}`};
CH["mod-q"]=t=>go("models."+t.value);
ACT.setMg=b=>{V.mg=b.dataset.v;rerender()};
ACT.guessGrade=b=>{const k=b.dataset.k,g=+b.dataset.g,t=+b.dataset.t,ok=g===t;V.gs[k]={pick:g,ok};
  const s=nb("play.grade")||{right:0,total:0,best:0,run:0};s.total++;if(ok){s.right++;s.run=(s.run||0)+1;s.best=Math.max(s.best||0,s.run)}else s.run=0;nbSet("play.grade",s);save();rerender()};
