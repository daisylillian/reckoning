/* ================= I HAVE A TEST SOON · REVISION PLANNER =================
   soon: SOON {intro, plans[{id,title,tag,run[[minutes,heading,what to do,part]]}], calm[], sixSentences[], doNow[{q,a}], recall[{id,prompt,answer}], five[quote ids], checklist[], panic[]}.
   #soon chooses a route; #soon.<route>.<step> is one step of it, so the browser's Back goes back a step. A route's parts are drawn by
   SOON_PART. Ticks, the done-today mark and what is typed live in U.notes.soon; the planner's ticks in U.notes.rp. */
const hold=html=>`<span class="cover force" role="button" tabindex="0" data-act="uncover" aria-label="Tap to show the answer"><span class="cover-in">${html}</span></span>`;
const qa=(x,qk,ak)=>typeof x==="string"?{q:x,a:""}:{q:pick(x,qk,"q","prompt","p","ask")||"",a:pick(x,ak,"a","answer","model")||""};
function soonDoNow(n){
  const given=SOONC&&arr(SOONC.doNow||SOONC.donow).map(x=>qa(x,"q","a")).filter(x=>x.q);
  if(given&&given.length)return shuffle(given).slice(0,n||5);
  return shuffle(QB.filter(q=>!q.sd&&q.who!=="sd")).slice(0,n||3).map(q=>({q:`Who says “${q.text}”, and in which act?`,a:`${whoName(q.who)}, ${actLabel(q.act)}.`}))}
const soonWk=()=>{const w=nb("soon");return isObj(w)?w:{}};
/* what a visit has drawn: the same questions stay while a pupil moves between steps */
const soonKeep=(k,f)=>{const s=V.soon||(V.soon={});return s[k]||(s[k]=f())};
const soonAsk=l=>`<ol class="sn-ask">${l.map(x=>`<li><p>${rich(x.q)}</p>${x.a?`<p class="sn-a">${hold(rich(x.a))}</p>`:""}</li>`).join("")}</ol>`;
const soonPQ=()=>PQ(soonKeep("pq",()=>shuffle(PQL.length?PQL:PRL)[0].id));
const SOON_MOMENTS=["First moment, and what it shows","Second moment, from another act","Third moment, and what has changed"];
const soonQ=id=>`<div class="sn-q"><blockquote class="pq-focus"><p class="pq-q">${rich(PQ(id).q)}</p></blockquote><button type="button" class="btn sm no-print" data-act="soonPQ">Another question</button></div>`;
/* the scene drawn for each of the six sentences (65-beats.js): it stays when the words are covered, as the cue */
const SOON_SCENE=["1.1","1.3","1.4","3.3","3.5","3.6"];
const SOON_PART={
  six(){const six=arr(SOONC.sixSentences),shut=!!(V.soon&&V.soon.shut);
    return spoilGate(`<ol class="sn-six">${six.map((t,i)=>`<li>${ART.beat&&ART.beat[SOON_SCENE[i]]?`<span class="sn-scn" aria-hidden="true">${ART.beat[SOON_SCENE[i]]}</span>`:""}<i aria-hidden="true">${i+1}</i><p>${shut?`${esc(t.split(" ").slice(0,3).join(" "))}… ${hold(rich(t))}`:rich(t)}</p></li>`).join("")}</ol><p class="row"><button type="button" class="btn" data-act="soonShut" aria-pressed="${shut}">${shut?"Show them all":"Cover them, and say them"}</button></p>`,"This gives away the whole play. Open it when you have read it.")},
  donow(n){n=+n||5;return soonAsk(soonKeep("dn"+n,()=>soonDoNow(n)))+`<p class="row"><button type="button" class="btn sm" data-act="soonNew">Different questions</button></p>`},
  five(){return `<ul class="sn-five">${arr(SOONC.five).map(QUOTE).filter(q=>q&&frAllowed(q.act)).map(q=>`<li><blockquote><p>${qtext(q)}</p></blockquote><p class="sn-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</p><p class="sn-a">${hold(rich(q.ex&&q.ex.lens&&q.ex.lens.f||q.moment||""))}</p></li>`).join("")}</ul>`},
  lines(){return qcards(soonKeep("ln",()=>shuffle(QB.filter(q=>q.ex&&q.core&&frAllowed(q.act))).slice(0,2).map(q=>q.id)))+`<p class="row"><button type="button" class="btn sm" data-act="soonLines">Two more</button></p>`},
  chain(){const by=k=>CHN.slice().sort((a,b)=>a[k]-b[k]).map(x=>x.who);
    return spoilGate(`<div class="sn-chain"><p class="lab">What happened, 1910 to 1912</p>${ART.twoOrders?ART.twoOrders(by("n"),by("revealOrder"),w=>esc(whoFirst(w))):""}<p class="lab">What we are told, in one evening</p></div><p class="sn-a big">${hold("Eric and Sybil change places. We hear Sybil blame the father before we learn that the father is her own son.")}</p>`,"This gives away who did what. Open it when you have read the play.")},
  words(){const L=PPL.filter(p=>["birling","sybil","sheila","eric","gerald"].includes(p.id)&&arr(p.path).length===3);
    return spoilGate(`<table class="sn-words"><thead><tr><th scope="col">Person</th>${[1,2,3].map(n=>`<th scope="col">Act ${n}</th>`).join("")}</tr></thead><tbody>${L.map(p=>`<tr><th scope="row">${personArt(p.id,"sm")}<span>${esc(whoFirst(p.id))}</span></th>${p.path.map(w=>`<td>${hold(esc(w))}</td>`).join("")}</tr>`).join("")}</tbody></table><p class="note">Your word may be as good as ours, if you can point to a moment that proves it.</p>`,"This gives away how each person changes. Open it when you have read the play.")},
  who(){return `<ol class="sn-ask">${soonKeep("who",()=>shuffle(QB.filter(q=>!q.sd&&q.core&&frAllowed(q.act)&&q.who!=="sd")).slice(0,6).map(q=>q.id)).map(QUOTE).map(q=>`<li><p>${qtext(q)}</p><p class="sn-a">${hold(esc(whoName(q.who)+", "+actLabel(q.act)))}</p></li>`).join("")}</ol><p class="row"><button type="button" class="btn sm" data-act="soonWho">Six more</button></p>`},
  plan(n){const q=soonPQ();if(!q)return "";const k="notes.soon.plan."+q.id+".";
    return `${soonQ(q.id)}<div class="sn-plan"><label><span class="lab">What you think, in one sentence</span>${ta(k+"v","Priestley shows that …",2,"What you think, in one sentence")}</label>${+n>1?`<div class="sn-three">${SOON_MOMENTS.map((t,i)=>`<label><span class="lab">${t}</span>${ta(k+"m"+i,"",3,t)}</label>`).join("")}</div>`:""}</div>`},
  draft(){const q=soonPQ();if(!q)return "";const pl=nb("soon.plan."+q.id)||{},had=[pl.v,pl.m0,pl.m1,pl.m2].filter(x=>x&&x.trim());
    return `${soonQ(q.id)}<div class="sn-draft"><div>${had.length?`<p class="lab">Your plan</p><ul class="list">${had.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:`<p class="lab">A shape to borrow</p><ul class="list"><li>Say what you think.</li><li>Quote a few words.</li><li>Pick out one word or choice, and say what it does to the audience.</li><li>Say why Priestley wanted that in 1945.</li></ul>`}</div><label><span class="lab">Your paragraph</span>${ta("notes.soon.plan."+q.id+".p","",9,"Your paragraph")}</label></div>`},
  calm(){return `<ol class="sn-calm">${arr(SOONC.calm).map((t,i)=>`<li>${artOf("write",["choose","thesis","proof"][i])?`<span aria-hidden="true">${artOf("write",["choose","thesis","proof"][i])}</span>`:""}<p>${rich(t)}</p></li>`).join("")}</ol>`},
  sleep(){return `<div class="sn-sleep">${artOf("soon","night")}</div>`}
};
const soonHere=(a,b)=>{const P=arr(SOONC&&SOONC.plans).find(x=>x.id===a);if(!P)return null;const i=Math.min(Math.max(1,+b||1),P.run.length)-1;return {P,i,step:P.run[i]}};
const soonUsed=(id,m)=>T&&T.id===id&&m?1-T.left/(m*60):0;
function soonRun({P,i,step}){
  const [m,h,what,part]=step,n=P.run.length,[k,arg]=String(part).split("."),mins=P.run.map(x=>x[0]),id="soon-"+P.id+"-"+(i+1),last=i===n-1,go=x=>`data-go="soon.${P.id}.${x}"`;
  return `<div class="sn-run"><aside class="sn-side"><div class="sn-clock" data-soon="${id}">${ART.soonRing?ART.soonRing(mins,i,soonUsed(id,m)):""}<p>${m?`<b>${m}</b> minute${m>1?"s":""}`:`<b>Done</b>`}</p></div>${m?clockHTML(id,m,""):""}
    <ol class="sn-steps">${P.run.map((x,j)=>`<li><button type="button" ${go(j+1)}${j===i?' aria-current="step"':""}${j<i?' class="done"':""}><i aria-hidden="true">${j<i?"✓":j+1}</i><span>${esc(x[1])}</span>${x[0]?`<small>${x[0]} min</small>`:""}</button></li>`).join("")}</ol></aside>
  <div class="sn-main"><header class="sn-t"><p class="sn-where"><button type="button" class="link" data-go="soon">${esc(P.title)}</button>, step ${i+1} of ${n}</p><h2 tabindex="-1">${esc(h)}</h2><p class="lede">${rich(what)}</p></header>
  <section class="sn-body">${SOON_PART[k]?SOON_PART[k](arg):""}</section>
  <nav class="sn-nav" aria-label="Steps">${i?`<button type="button" class="btn" ${go(i)}>Back</button>`:`<button type="button" class="btn" data-go="soon">Choose another</button>`}${last?`<button type="button" class="btn pri" data-act="soonDone">Finish</button>`:`<button type="button" class="btn pri" ${go(i+2)}>Next: ${esc(P.run[i+1][1])}</button>`}</nav></div></div>`};
VIEWS.soon=(a,b)=>{
  if(!V.soon)V.soon={};
  const here=soonHere(a,b);if(here)return soonRun(here);
  const wk=soonWk(),ck=isObj(wk.ck)?wk.ck:{},S_=SOONC||{},plans=arr(S_.plans),checklist=arr(S_.checklist),panic=arr(S_.panic),today=wk.last===new Date().toDateString();
  return `${head("When time is short","I have a test soon",S_.intro)}
  ${today?`<p class="sn-today" role="status">You have done one today. Doing another tomorrow will help you more than doing two now.</p>`:""}
  <div class="sn-routes">${plans.map(P=>{const all=P.run.reduce((n,x)=>n+x[0],0);return `<button type="button" class="sn-card" data-go="soon.${P.id}.1">${artOf("soon",P.id)}<span class="sn-ct"><b>${esc(P.title)}</b><small>${esc(P.tag)}${/minutes/.test(P.title)?"":`, ${all} minutes`}</small></span><span class="sn-cl">${P.run.map(x=>`<span><i>${x[0]||""}</i>${esc(x[1])}</span>`).join("")}</span></button>`}).join("")}</div>
  <div class="sn-more">
  ${panel("checklist","Am I ready?",checklist.length?`<p class="note">Tick what is true. Whatever is left is your next job.</p><ul class="tasks soon-ck">${checklist.map((t,i)=>`<li><label><input type="checkbox" data-ch="soonTick" data-i="${i}"${ck[i]?" checked":""}> <span>${rich(t)}</span></label></li>`).join("")}</ul>`:"")}
  ${panel("recall","Eight harder questions",`<p class="note">Say each answer aloud first, then tap to check.</p>${soonAsk(arr(S_.recall).map(x=>qa(x,"prompt","answer")).filter(x=>x.q))}`)}
  ${panel("panic","If you panic",panic.length?`<p class="advice-label"><span class="badge lab-note">Advice, not an exam rule</span></p>${plist(panic)}`:"")}
  </div>
  ${nextStep([["Revision planner","More than a week to go? Get a job for each day.",`data-go="planner"`],["Review today","The questions you missed come back when you are about to forget them.",`data-go="games.review"`]])}`};
ACT.soonShut=()=>{V.soon.shut=!V.soon.shut;rerender()};
ACT.soonNew=()=>{Object.keys(V.soon).filter(k=>/^dn/.test(k)).forEach(k=>delete V.soon[k]);rerender()};
ACT.soonLines=()=>{delete V.soon.ln;rerender()};
ACT.soonWho=()=>{delete V.soon.who;rerender()};
ACT.soonPQ=()=>{const was=V.soon.pq,l=(PQL.length?PQL:PRL).filter(p=>p.id!==was);if(l.length)V.soon.pq=shuffle(l)[0].id;rerender()};
ACT.soonDone=()=>{const w=soonWk();w.last=new Date().toDateString();w.n=(w.n||0)+1;nbSet("soon",w);save();toast("Done for today.");go("soon")};
CH.soonTick=t=>{const w=soonWk();w.ck=isObj(w.ck)?w.ck:{};if(t.checked)w.ck[t.dataset.i]=true;else delete w.ck[t.dataset.i];nbSet("soon",w);save()};
/* the ring fills with the timer */
setInterval(()=>{if(!T||!T.running||!/^soon-/.test(T.id)||!ART.soonRing)return;const e=document.querySelector(`[data-soon="${T.id}"]`),[,a,b]=T.id.split("-"),x=e&&soonHere(a,b);if(!x)return;const o=e.querySelector("svg");if(o)o.outerHTML=ART.soonRing(x.P.run.map(y=>y[0]),x.i,soonUsed(T.id,x.step[0]))},1000);
/* ---------- planner ----------
   A calendar from today to the test. Reading the acts comes first; then people, themes, writing and games take turns, so that no week
   is all one thing. Unticked jobs are shared out again each day, so a missed day costs nothing. Today's own jobs are fixed when the day
   is first opened (rp.day), so ticking one does not bring in another. */
const RP_MAX=42;
function rpTasks(){const has=(c,t)=>c?[t]:[],acts=ACTL.map(a=>({id:"act."+a.n,t:"Read "+actLabel(a.n)+" and keep two lines",s:actLabel(a.n),go:"act."+a.n}));
  const people=PPL.map(p=>({id:"p."+p.id,t:"Know "+p.name+": one line, and one reading",s:whoFirst(p.id),go:"person."+p.id}));
  const ideas=IDL.map(i=>({id:"i."+i.id,t:i.name+": three moments",s:i.name,go:"idea."+i.id}));
  const work=[].concat(has(CTX.length,{id:"ctx",t:"Context: three cards, and why each matters",s:"Context",go:"context"}),has(PQL.length,{id:"decode",t:"Decode two past questions",s:"Decode two",go:"decode"}),{id:"w.thesis",t:"Write a thesis for one question",s:"A thesis",go:"write.thesis"},has(MOD.length,{id:"models",t:"Read two models and guess the grade",s:"Models",go:"models"}),{id:"w.slips",t:"Put a paragraph in order",s:"In order",go:"write.slips"},has(PQL.length,{id:"plan1",t:"Plan a full question in Step by step",s:"Plan one",go:"steps"}),{id:"w.check",t:"Write a paragraph and check it",s:"A paragraph",go:"write.check"});
  const play=[].concat({id:"g.who",t:"Play Who said it?",s:"Who said it?",go:"games.who"},has(CHN.length,{id:"g.order",t:"Order the chain, both ways",s:"The chain",go:"games.order"}),{id:"g.ledger",t:"The Responsibility ledger, then argue the other side",s:"The ledger",go:"games.ledger"},has(INT_L.length,{id:"g.int",t:"Interrogation: answer, then compare",s:"Interrogation",go:"games.interrogate"}),{id:"learn",t:"Learn three core lines by heart",s:"Learn lines",go:"quotes.learn"},{id:"review",t:"Review today, and your notebook",s:"Review",go:"games.review"});
  const rows=[people,work,ideas,play],mix=[];for(let i=0;rows.some(r=>r[i]);i++)rows.forEach(r=>r[i]&&mix.push(r[i]));
  return acts.concat(mix)}
const rpState=()=>{const r=nb("rp");return r&&typeof r==="object"?r:{}};
const isoDay=d=>{const p=n=>String(n).padStart(2,"0");return d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())};
const rpDay=n=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+n);return d};
/* the days of the plan: [{d:date, jobs, test}] */
function rpPlan(st,left){
  const T=rpTasks(),done=st.done||{},span=Math.min(left,RP_MAX),iso=isoDay(rpDay(0)),by=id=>T.find(t=>t.id===id);
  if(left===0)return [{d:rpDay(0),jobs:[],test:true}];
  let today;const to=T.filter(t=>!done[t.id]);
  if(st.day&&st.day.d===iso&&st.day.to===st.date)today=arr(st.day.ids).map(by).filter(Boolean);
  else{today=to.slice(0,Math.max(1,Math.ceil(to.length/span)));st.day={d:iso,to:st.date,ids:today.map(t=>t.id)};nbSet("rp",st);saveSoon()}
  const rest=to.filter(t=>!today.includes(t)),n=span-1,out=[{d:rpDay(0),jobs:today}];
  for(let k=0;k<n;k++)out.push({d:rpDay(k+1),jobs:rest.slice(Math.round(k*rest.length/n),Math.round((k+1)*rest.length/n))});
  if(left<=RP_MAX)out.push({d:rpDay(left),jobs:[],test:true});
  if(left>1&&left<=RP_MAX)out[left-1].eve=true;
  return out}
/* two weeks as they might look, before a date is chosen (nothing is saved) */
const rpSample=()=>{const T=rpTasks(),n=13;return Array.from({length:14},(_,i)=>`<span class="pl-d${i===13?" test":""}">${i===13?`${artOf("soon","bell")}<span>The test</span>`:`<span class="pl-js">${T.slice(Math.round(i*T.length/n),Math.round((i+1)*T.length/n)).map(j=>`<i>${esc(j.s)}</i>`).join("")}${i===12?"<i>The night before</i>":""}</span>`}</span>`).join("")};
const rpLong=d=>d.toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
VIEWS.planner=()=>{
  const st=rpState(),done=st.done||{},t0=rpDay(0),to=st.date?new Date(st.date+"T00:00:00"):null,left=to&&!isNaN(to)?Math.round((to-t0)/DAY):null;
  const when=`<div class="pl-when"><label for="rp-date"><span class="lab">When is it?</span><input class="inp" type="date" id="rp-date" data-ch="rpDate" value="${esc(st.date||"")}" min="${isoDay(t0)}"></label><span class="pl-or">or</span>${[[7,"A week away"],[14,"Two weeks"],[28,"Four weeks"]].map(([n,l])=>`<button type="button" class="btn sm" data-act="rpIn" data-n="${n}"${left===n?' aria-pressed="true"':""}>${l}</button>`).join("")}</div>`;
  let body="";
  if(left==null||left<0)body=`${left<0?`<p role="status">That date has passed. Choose the next one.</p>`:""}<p class="pl-eg note">For example, with two weeks to go:</p><div class="pl-cal ghost" aria-hidden="true">${rpSample()}</div>`;
  else{
    const days=rpPlan(st,left),T=rpTasks(),n=T.filter(t=>done[t.id]).length,sel=Math.min(V.rpSel||0,days.length-1),x=days[sel],off=(days[0].d.getDay()+6)%7;
    const cell=(y,i)=>`<button type="button" class="pl-d${y.test?" test":""}${i===0?" today":""}" data-act="rpSel" data-i="${i}" aria-pressed="${i===sel}" aria-label="${esc(rpLong(y.d))}: ${y.test?"the test":y.jobs.length+(y.jobs.length===1?" job":" jobs")}"><b>${y.d.getDate()}${i===0||y.d.getDate()===1?` <small>${y.d.toLocaleDateString("en-GB",{month:"short"})}</small>`:""}</b>${y.test?`${artOf("soon","bell")}<span>The test</span>`:`<span class="pl-js">${y.jobs.map(j=>`<i${done[j.id]?' class="done"':""}>${esc(j.s)}</i>`).join("")}${y.eve?`<i>The night before</i>`:""}</span>`}</button>`;
    const job=j=>`<li><label><input type="checkbox" data-ch="rpTick" data-id="${esc(j.id)}"${done[j.id]?" checked":""}> <span>${esc(j.t)}</span></label> <button type="button" class="btn sm" data-go="${j.go}">Open</button></li>`;
    const extra=y=>y.test?`<p>Six minutes over breakfast, and then trust what you know.</p><button type="button" class="btn pri" data-go="soon.morning.1">The morning of</button>`:y.eve?`<p>Then one calm run, and an early night.</p><button type="button" class="btn pri" data-go="soon.night.1">The night before</button>`:"";
    body=`<div class="pl-two"><div><p class="pl-left" role="status"><b>${left===0?"Today is the day.":left===1?"One day to go.":left+" days to go."}</b> ${n} of ${T.length} jobs done.</p><div class="pl-wk" aria-hidden="true">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map(w=>`<span>${w}</span>`).join("")}</div><div class="pl-cal">${`<span></span>`.repeat(off)}${days.map(cell).join("")}</div>${left>RP_MAX?`<p class="note">This shows the first six weeks. More days appear as the test gets closer.</p>`:""}</div>
    <section class="pl-day" aria-live="polite"><p class="lab">${sel===0?"Today":sel===1?"Tomorrow":"In "+sel+" days"}</p><h3>${esc(rpLong(x.d))}</h3>${x.jobs.length?`<ul class="tasks">${x.jobs.map(job).join("")}</ul>`:x.test||x.eve?"":`<p>Nothing new today. Play a game, or have the day off.</p>`}${extra(x)}<p class="note">If you miss a day, its jobs move along by themselves.</p></section></div>`}
  return `${head("Before the test","Revision planner","Choose a date. You get a calendar with one or two short jobs a day.")}
  ${when}${body}
  ${nextStep([["I have a test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`],["Past questions","Plan one.",`data-go="pastq"`]])}`};
const rpSet=v=>{const r=rpState();r.date=v;delete r.day;V.rpSel=0;nbSet("rp",r);save();rerender()};
CH.rpDate=t=>rpSet(t.value);
ACT.rpIn=b=>rpSet(isoDay(rpDay(+b.dataset.n)));
ACT.rpSel=b=>{V.rpSel=+b.dataset.i;rerender();const e=$(`#main .pl-d[data-i="${V.rpSel}"]`);if(e)e.focus({preventScroll:true})};
CH.rpTick=t=>{const r=rpState();r.done=r.done||{};if(t.checked)r.done[t.dataset.id]=true;else delete r.done[t.dataset.id];nbSet("rp",r);save();rerender()};
