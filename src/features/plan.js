/* ================= ESSAY PLANNER =================
   write.plan: six parts of a plan down one side, tied together by the thread, and one part at a time to write on the other. The paragraphs
   offer lines from the play that fit the question (PACK, or the lines of whoever the question names); tapping one puts it in the plan.
   Kept under U.notes.plan2.<question id>.<part>, as before: the older saved plans open here unchanged. */
const PLAN_BOXES=[
 ["stance","Your answer","Answer the question in one sentence. Say what Priestley suggests, as well as what happens.","Priestley presents … as …, to suggest that …","Could anybody disagree with your sentence? If not, make it say more."],
 ["p1","First paragraph","Choose a moment near the start of the play and a short line from it. What do they show?","At the start of the play, …","What would an audience in 1945 already know at this point?"],
 ["p2","Second paragraph","Choose a moment from a different act. What has become clearer since the first one?","When the Inspector questions …, …","Name the method Priestley uses here. What does it let the audience see?"],
 ["p3","Third paragraph","Choose a later moment. What has changed, and what has stayed the same?","By the end of the play, …","Set this line beside the one in your first paragraph. What does the pair show?"],
 ["rival","Another view","How might someone else read the same evidence?","On the other hand, …","Which of your own lines could be used against you?"],
 ["end","Last sentence","Finish with something that your first sentence did not say.","In the end, Priestley wants his audience to …","What does the ending of the play leave for the audience to decide?"]];
const esPath=(q,k)=>"plan2."+q+"."+k,esText=(q,k)=>String(nb(esPath(q,k))||"").trim();
const esFirst=s=>{s=String(s||"").replace(/\s*“[^”]*” \(Act \d\)/g,"").trim();const m=s.match(/^[\s\S]*?[.!?](?=\s|$)/);return m?m[0]:s};
/* the lines for a question: the marked ones for a past question; otherwise the lines of whoever it names; otherwise the lines to know first */
function esLines(p){const at=q=>frAllowed(q.act);
  if(p&&PC_M[p.id])return PC_M[p.id].map(QUOTE).filter(q=>q&&at(q));
  const t=p?p.q:"",who=PPL.filter(x=>{const n=x.id==="sybil"?"Mrs Birling":x.id==="birling"?"Mr Birling|Arthur Birling":x.id==="inspector"?"Inspector (?!Calls)":String(x.name||"").split(" ")[0];return n&&new RegExp(n).test(t)}).map(x=>x.id);
  const own=QB.filter(q=>at(q)&&who.includes(q.who));return (own.length>2?own:QB.filter(q=>at(q)&&q.core)).slice(0,14)}
const esIn=t=>QB.filter(q=>t.includes(q.text));
const esCite=q=>`“${q.text}” (${actLabel(q.act)})`;
const esNow=()=>PLAN_BOXES.some(b=>b[0]===V.esAt)?V.esAt:"stance";
function esActs(qid){const got=[...new Set(["p1","p2","p3"].flatMap(k=>esIn(esText(qid,k)).map(q=>+q.act)))].sort();
  if(!got.length)return "";const miss=[1,2,3].filter(n=>!got.includes(n)&&frAllowed(n)),j=a=>a.length>1?"Acts "+a.join(" and "):"Act "+a[0];
  return miss.length?`Lines from ${j(got)}. Nothing from ${j(miss)} yet.`:"Lines from every act."}
/* the scenes a paragraph draws on: up to two, from the lines in it. An empty frame waits for the first */
const esPics=t=>{const ks=[...new Set(esIn(t).map(q=>gpOf(q.id)))].filter(k=>k&&ART.beat[k]).slice(0,2);return ks.length?ks.map(k=>`<i>${ART.beat[k]}</i>`).join(""):"<i></i>"};
WRITE_VIEWS.plan=()=>{
  const qid=wqid(),p=PQ(qid),at=esNow(),n=PLAN_BOXES.findIndex(b=>b[0]===at),[k,h,ask,start,push]=PLAN_BOXES[n],para=/^p\d$/.test(k),text=esText(qid,k);
  const list=para?esLines(p):[],show=S.show<2&&!V.esAll?list.filter(q=>q.core).concat(list.filter(q=>!q.core)).slice(0,4).sort((a,b)=>QB.indexOf(a)-QB.indexOf(b)):list;
  const row=([bk,bh],i)=>{const t=esText(qid,bk);return `<li class="es-i${t?" done":""}"><button type="button" class="es-b" data-act="esGo" data-k="${bk}"${bk===at?' aria-current="true"':""}>${/^p\d$/.test(bk)?`<span class="es-th" aria-hidden="true">${esPics(t)}</span>`:""}<b>${esc(bh)}</b><span class="es-pre">${esc(t)}</span></button></li>`};
  return `${labHead("Essay planner","Plan one answer in six short parts. Five minutes is enough in the exam.")}
  <section class="es" data-print="plan">${qBar("pl-q")}
   <div class="es-two"><div class="es-l"><ol class="es-list" aria-label="Your plan">${PLAN_BOXES.map(row).join("")}</ol><p class="es-acts" role="status">${esActs(qid)}</p></div>
   <div class="es-desk no-print"><h3 class="lh">${esc(h)}</h3><p class="es-ask">${esc(ask)}</p>
    ${ta("notes."+esPath(qid,k),S.show<3?"You could begin: "+start:"Notes will do.",k==="stance"||k==="end"?3:4,h)}
    ${para&&show.length?`<div class="es-lines"><p class="lab">${PC_M[qid]?"Lines that fit this question":"Lines you could use"}. Tap one to put it in your plan.</p><ul>${show.map(q=>{const on=text.includes(q.text),else_=!on&&PLAN_BOXES.find(b=>b[0]!==k&&esText(qid,b[0]).includes(q.text));return `<li><button type="button" class="es-q" data-act="esLine" data-q="${q.id}" aria-pressed="${on}"${else_?` title="Already in: ${esc(else_[1].toLowerCase())}"`:""}><i>${esc(actLabel(q.act))}</i> ${qtext(q)}${else_?` <small>used</small>`:""}</button></li>`}).join("")}</ul>${list.length>show.length?`<button type="button" class="link" data-act="esAll">Show all ${list.length}</button>`:""}</div>`:""}
    <p class="es-push" data-d="3"><b>Push further:</b> ${esc(push)}</p>
    <div class="row">${n?`<button type="button" class="btn" data-act="esGo" data-k="${PLAN_BOXES[n-1][0]}">Back</button>`:""}${n<PLAN_BOXES.length-1?`<button type="button" class="btn pri" data-act="esGo" data-k="${PLAN_BOXES[n+1][0]}">Next: ${esc(PLAN_BOXES[n+1][1].toLowerCase())}</button>`:`<button type="button" class="btn pri" data-act="esRead" aria-pressed="${!!V.esRead}">Read the argument through</button>`}</div></div></div>
   ${V.esRead?esArgument(qid):""}
   <div class="row es-foot no-print">${n<PLAN_BOXES.length-1?`<button type="button" class="btn sm" data-act="esRead" aria-pressed="${!!V.esRead}">Read the argument through</button>`:""}<button type="button" class="btn sm" data-act="planCopy">Copy my plan</button><button type="button" class="btn sm" data-act="printPage" data-what="plan">Print</button>${goBtn("write.thesis","Build a first sentence","sm")}</div>
   <p class="note no-print">This shape is advice, not an AQA rule.</p></section>`};
/* the first sentence of each part, read as one paragraph */
function esArgument(qid){const b=PLAN_BOXES.map(([k,h])=>[h,esFirst(esText(qid,k))]),any=b.some(x=>x[1]);
  return `<div class="es-arg no-print" role="status"><h3 class="lh">Your argument, without the evidence</h3>${any?`<p class="es-say">${b.map(([h,t])=>t?esc(t):`<i>[${esc(h.toLowerCase())}]</i>`).join(" ")}</p>
   <p class="note">This is the first sentence of each part. Does each one answer the question? Does the argument move forward? If a sentence only retells the story, change it.</p>`:`<p class="note">Write something in the plan first.</p>`}</div>`}
ACT.esGo=b=>{V.esAt=b.dataset.k;rerender();const t=$(".es-desk .ta");if(t&&!b.closest(".es-list"))t.focus({preventScroll:true})};
ACT.esAll=()=>{V.esAll=true;rerender()};
ACT.esRead=()=>{V.esRead=!V.esRead;rerender();if(V.esRead){const a=$(".es-arg");if(a)a.scrollIntoView({block:"nearest",behavior:R.dataset.calm!=null||matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}};
ACT.esLine=b=>{const q=QUOTE(b.dataset.q),at=esPath(wqid(),esNow()),t=String(nb(at)||""),c=esCite(q);
  nbSet(at,t.includes(c)?t.replace(c,"").replace(/ {2,}/g," ").trim():t.includes(q.text)?t:(t.trimEnd()+" "+c).trim());save();rerender()};
ACT.planCopy=()=>{const q=wqid(),p=PQ(q);copyText((p?p.q+"\n\n":"")+PLAN_BOXES.map(([k,h])=>h+"\n"+esText(q,k)).join("\n\n"))};
/* the plan on the left follows the writing on the right */
document.addEventListener("input",e=>{const t=e.target;if(!t.closest||!t.closest(".es-desk"))return;const b=$('.es-list [aria-current]');if(!b)return;
  b.querySelector(".es-pre").textContent=t.value.trim();b.closest("li").classList.toggle("done",!!t.value.trim());const th=b.querySelector(".es-th"),pi=th&&esPics(t.value);if(th&&pi.length!==(th.dataset.n|0)){th.dataset.n=pi.length;th.innerHTML=pi}const a=$(".es-acts"),s=esActs(wqid());if(a&&a.textContent!==s)a.textContent=s});
