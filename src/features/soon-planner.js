/* ================= I HAVE A TEST SOON · REVISION PLANNER =================
   soon: SOON {intro, plans[{id,title,tag,steps[]}], sixSentences[], doNow[{q,a}], recall[{id,prompt,answer}], five[quote ids], checklist[], panic[]}.
   Every part is optional; the page makes its own Do Now and recall from the quotation bank and the people if they are missing.
   Ticks and the done-today mark live in U.notes.soon; the planner's ticks in U.notes.rp. */
const hold=html=>`<span class="cover force" role="button" tabindex="0" data-act="uncover" aria-label="Tap to show the answer"><span class="cover-in">${html}</span></span>`;
const qa=(x,qk,ak)=>typeof x==="string"?{q:x,a:""}:{q:pick(x,qk,"q","prompt","p","ask")||"",a:pick(x,ak,"a","answer","model")||""};
function soonDoNow(){
  const given=SOONC&&arr(SOONC.doNow||SOONC.donow).map(x=>qa(x,"q","a")).filter(x=>x.q);
  if(given&&given.length)return shuffle(given).slice(0,5);
  return shuffle(QB.filter(q=>!q.sd&&q.who!=="sd")).slice(0,3).map(q=>({q:`Who says “${q.text}”, and in which act?`,a:`${whoName(q.who)}, ${actLabel(q.act)}.`}))}
function soonRecall(){
  const given=SOONC&&arr(SOONC.recall).map(x=>qa(x,"prompt","answer")).filter(x=>x.q);
  if(given&&given.length)return given;
  return shuffle(PPL).slice(0,4).map(p=>({q:`What is the one thing to say about ${p.name}?`,a:p.tag||p.role||""}))}
const SOON_MINS={ten:10,thirty:30};
const soonWk=()=>{const w=nb("soon");return isObj(w)?w:{}};
VIEWS.soon=()=>{
  if(!V.soon)V.soon={dn:soonDoNow(),rc:soonRecall(),m:null};
  const dn=V.soon.dn,rc=V.soon.rc;
  const ms=MOD.filter(m=>!isEssay(m)&&m.text);
  if(!V.soon.m&&ms.length)V.soon.m=ms[Math.floor(Math.random()*ms.length)];
  const m=V.soon.m,A=m&&annotate(m.text,m.ao),pq=m&&PQ(m.qid);
  const wk=soonWk(),ck=isObj(wk.ck)?wk.ck:{};
  const S_=SOONC||{},plans=arr(S_.plans),six=arr(S_.sixSentences),five=arr(S_.five).filter(q=>QUOTE(q)),checklist=arr(S_.checklist),panic=arr(S_.panic);
  const hasPlans=plans.length>0;
  return `${head("When time is short","I have a test soon",S_.intro||"You do not need to read the whole play again. Do these things in order, and start the timer if it helps.")}
  ${panel("plans","Choose how long you have",hasPlans?`<p class="advice-label"><span class="badge lab-note">Suggested routes, not rules</span> Pick the one that matches your time.</p>${plans.map((x,i)=>fold(`<b>${esc(x.title||"")}</b>${x.tag?` <i>${esc(x.tag)}</i>`:""}`,`<ol class="list plan-steps">${arr(x.steps).map(t=>`<li>${rich(t)}</li>`).join("")}</ol>${SOON_MINS[x.id]?clockHTML("soon-"+x.id,SOON_MINS[x.id],SOON_MINS[x.id]+" minutes"):""}`,{open:i===0})).join("")}`:`<div class="row">${clockHTML("soon",15,"Four jobs: 3, 5, 4 and 3 minutes.")}</div>`)}
  ${panel("six","The play in six sentences",six.length?spoilGate(`<p class="note">Read them aloud, then say them again without looking.</p><ol class="six">${six.map(t=>`<li>${rich(t)}</li>`).join("")}</ol>`,"This gives away the whole play. Open it when you have read it."):"")}
  ${panel("donow","Do Now",`<p class="note">Say each answer aloud first, then tap to check.</p><ol class="soon-q">${dn.map(x=>`<li><p>${rich(x.q)}</p>${x.a?`<p class="note">${hold(rich(x.a))}</p>`:""}</li>`).join("")}</ol><p class="row"><button type="button" class="btn sm" data-act="soonNew">Different questions</button></p>`)}
  ${panel("recall","Cover and recall",`<p class="note">Say each answer aloud first, then tap to check.</p><ol class="soon-q">${rc.map(x=>`<li><p>${rich(x.q)}</p>${x.a?`<p class="note">${hold(rich(x.a))}</p>`:""}</li>`).join("")}</ol>`)}
  ${panel("five","Keep these five",five.length?`<p class="note">Five lines that do the most work. For each: who says it, what it does to the audience, and one word to zoom in on.</p>${qcards(five)}`:"")}
  ${panel("model","One model",m?`${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}<article class="model"><span class="chip grade">Grade ${esc(m.grade)}</span><p class="model-text">${A.html}</p>${A.notes}${m.lift?`<p class="lift"><b>What would lift it:</b> ${rich(m.lift)}</p>`:""}</article><p class="note">A teaching illustration, not an AQA-marked script.</p><p class="row"><button type="button" class="btn sm" data-act="soonModel">Another model</button></p>`:`<p class="note">Models are not written yet.</p>`)}
  ${panel("checklist","Before you go in",checklist.length?`<p class="advice-label"><span class="badge lab-note">Checklist, not an exam rule</span> Tick what is true.</p><ul class="tasks soon-ck">${checklist.map((t,i)=>`<li><label><input type="checkbox" data-ch="soonTick" data-i="${i}"${ck[i]?" checked":""}> <span>${rich(t)}</span></label></li>`).join("")}</ul>`:"")}
  ${panel("panic","If you panic",panic.length?`<p class="advice-label"><span class="badge lab-note">Advice, not an exam rule</span></p>${plist(panic)}`:"")}
  ${panel("next","One next step",`<p>Choose one and do it now.</p><div class="cards tools"><button type="button" class="card" data-go="games.who"><b>Who said it?</b><span>Eight quick lines.</span></button><button type="button" class="card" data-go="steps"><b>Plan a question</b><span>Take one through Step by step.</span></button><button type="button" class="card" data-go="quotes"><b>Learn three lines</b><span>Look closer at each, keep them.</span></button></div><p class="row"><button type="button" class="btn sm" data-act="soonDone">${wk.last===new Date().toDateString()?"Done today":"I have done it"}</button> <button type="button" class="btn sm" data-go="planner">More than a week to go? Make a plan.</button></p>`)}`};
ACT.soonModel=()=>{V.soon.m=null;rerender()};
ACT.soonNew=()=>{V.soon.dn=soonDoNow();rerender()};
ACT.soonDone=()=>{const w=soonWk();w.last=new Date().toDateString();w.n=(w.n||0)+1;nbSet("soon",w);save();toast("Ticked. Tomorrow’s job is waiting.");rerender()};
CH.soonTick=t=>{const w=soonWk();w.ck=isObj(w.ck)?w.ck:{};if(t.checked)w.ck[t.dataset.i]=true;else delete w.ck[t.dataset.i];nbSet("soon",w);save()};
/* ---------- planner ---------- */
function rpTasks(){const T=[];
  ACTL.forEach(a=>T.push({id:"act."+a.n,t:"Read "+actLabel(a.n)+" and keep two lines",go:"act."+a.n}));
  PPL.forEach(p=>T.push({id:"p."+p.id,t:"Know "+p.name+": one line, one reading",go:"person."+p.id}));
  IDL.forEach(i=>T.push({id:"i."+i.id,t:"The idea of "+i.name.toLowerCase()+": three moments",go:"idea."+i.id}));
  if(CTX.length)T.push({id:"ctx",t:"Context: one fact per card, and why it matters",go:"context"});
  T.push({id:"g.who",t:"Play Who said it?",go:"games.who"});
  if(CHN.length)T.push({id:"g.order",t:"Order the chain, both ways",go:"games.order"});
  if(PQL.length)T.push({id:"decode",t:"Decode two past questions",go:"decode"});
  T.push({id:"g.ledger",t:"The Responsibility ledger, then argue the other side",go:"games.ledger"});
  if(MOD.length)T.push({id:"models",t:"Read two models and guess the grade",go:"models"});
  if(PQL.length)T.push({id:"plan1",t:"Plan a full question in Step by step",go:"steps"});
  if(INT_L.length)T.push({id:"g.int",t:"Interrogation: answer, then compare with the model",go:"games.interrogate"});
  T.push({id:"review",t:"Review queue and your notebook",go:"games.review"});
  return T}
const rpState=()=>{const r=nb("rp");return r&&typeof r==="object"?r:{}};
const isoDay=d=>{const p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())};
VIEWS.planner=()=>{
  const st=rpState(),done=st.done||{};
  const today=new Date();today.setHours(0,0,0,0);
  const to=st.date?new Date(st.date+"T00:00:00"):null;const left=to&&!isNaN(to)?Math.round((to-today)/DAY):null;
  let body="";
  if(left==null)body=`<p class="note">Pick the date of your test or exam to see a plan.</p>`;
  else if(left<0)body=`<p class="note">That date has passed. Pick another.</p>`;
  else{
    const T=rpTasks(),D=Math.max(1,Math.min(left+1,42)),per=T.length/D;const days=[];
    for(let d=0;d<D;d++){days.push(T.slice(Math.round(d*per),Math.round((d+1)*per)))}
    const n=T.filter(t=>done[t.id]).length;
    body=`<p role="status"><b>${left===0?"Today is the day.":left===1?"One day to go.":left+" days to go."}</b> ${n} of ${T.length} jobs ticked.</p><div class="meter"><span class="meter-bar"><i style="width:${Math.round(n/T.length*100)}%"></i></span></div>
    <ol class="plan">${days.map((ts,d)=>{const dt=new Date(today.getTime()+d*DAY);return `<li class="plan-day${d===0?" today":""}"><h4 class="lh">Day ${d+1} <span class="note">${dt.toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short"})}</span></h4>${ts.length?`<ul class="tasks">${ts.map(t=>`<li><label><input type="checkbox" data-ch="rpTick" data-id="${esc(t.id)}"${done[t.id]?" checked":""}> <span>${esc(t.t)}</span></label> <button type="button" class="link" data-go="${t.go}">Open</button></li>`).join("")}</ul>`:`<p class="note">Rest, or play a game.</p>`}</li>`}).join("")}</ol>
    <p class="note">The plan is a suggestion built from this guide, not an exam rule. If you miss a day, carry on from the next unticked job.</p>`}
  return `${head("Before the test","Revision planner","Choose a date and get a day-by-day plan. Short jobs, one thing at a time.")}
  ${panel("date","When is it?",`<label class="qf-f" for="rp-date"><span class="lab">Test or exam date</span><input class="inp" type="date" id="rp-date" data-ch="rpDate" value="${esc(st.date||"")}" min="${isoDay(today)}"></label>`)}
  ${panel("plan","Your plan",body)}
  ${nextStep([["I have a test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`],["Past questions","Plan one.",`data-go="pastq"`]])}`};
CH.rpDate=t=>{const r=rpState();r.date=t.value;nbSet("rp",r);save();rerender()};
CH.rpTick=t=>{const r=rpState();r.done=r.done||{};if(t.checked)r.done[t.dataset.id]=true;else delete r.done[t.dataset.id];nbSet("rp",r);save();const m=$(".plan-day");rerender()};
