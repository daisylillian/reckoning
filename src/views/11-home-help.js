/* ================= VIEWS: title page and How to use ================= */
const greeting=()=>{const h=new Date().getHours();return h<5?"Late, then.":h<12?"Good morning.":h<18?"Good afternoon.":"Good evening."};
const dayIndex=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY);
/* the three doors: Learn the play, Practise, The exam */
const DOORS3=()=>{const due=(typeof dueToday==="function"?dueToday():{due:0,fresh:0});
 return [
 ["learn","Learn the play","Three acts, eight people, five ideas and the world that made them.",[["play","The play"],["people","People"],["ideas","Ideas"],["context","Context"],["quotes","Quotations"],["trace","Trace"]]],
 ["practise","Practise","A little each day beats a lot the night before.",[["games.review","Review today"+(due.due?" ("+due.due+" due)":"")],["games","Games"],["steps","Step by step"],["write","Write"],["soon","Test soon"],["planner","Planner"]]],
 ["exam","The exam","What the marks are for, and how a grade is built.",[["exam","Exam room"],["pastq","Past questions"],["decode","Question decoder"],["models","Model answers"],["organiser","Organiser"]]]]};
const resumeTarget=()=>{const b=bookmark();if(b)return {key:b.key,title:b.title||b.key,ribbon:true};const l=trailRows()[0];return l?{key:l[0],title:l[1],ribbon:false}:null};
VIEWS.home=()=>{
  const pool=QB.filter(q=>q.ex&&!q.sd&&frAllowed(q.act));const lot=pool.length?pool[(dayIndex()+(V.lotN||0))%pool.length]:null;
  const res=resumeTarget();const dyk=DYKS.filter(x=>dykText(x));const fact=dyk.length?dykItem(dyk[dayIndex()%dyk.length]):null;
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length;
  const P=typeof progressStats==="function"?progressStats():null;
  const due=typeof dueToday==="function"?dueToday():{due:0,fresh:0};
  const exBtn=(go,t,d,pri)=>`<button type="button" class="exl-btn${pri?" pri":""}" data-go="${go}"><b>${t}</b><span>${d}</span></button>`;
  const CAST=["birling","gerald","sheila","sybil","edna","eric","inspector","eva"].map(PERSON).filter(Boolean);
  const cast=(CAST.length?CAST:PPL).map(p=>`<li><button type="button" class="pg-c" data-go="person.${p.id}">${personArt(p.id,"pg-mount")}<span class="pg-cn">${esc(p.name)}</span>${p.nick?`<span class="pg-cr">${esc(p.nick)}</span>`:""}</button></li>`).join("");
  const run=[res?["Continue",res.key,"Back to "+esc(res.title),true]:null,["Begin the play","play","Three acts, and the chain of events behind them",!res],
   due.due||due.fresh?["Review today","games.review",(due.due?due.due+" due, ":"")+due.fresh+" to meet"]:null,
   ["I have a test soon","soon","Ten minutes, thirty, or the night before"],["Step by step","steps","A calmer route: the play, the people, the ideas, the quotations, then one paragraph"]].filter(Boolean);
  const ROMAN=["I","II","III","IV","V","VI"];
  return `<section class="prog${V.progSeen?" seen":""}" aria-label="Title page">
 <div class="prog-cover">${coverArt("home")}<p class="pg-price" aria-hidden="true">Price<b>6d.</b></p></div>
 <div class="prog-leaf">
  ${res?`<button type="button" class="ribbon" data-go="${esc(res.key)}" aria-label="Ribbon: continue reading at ${esc(res.title)}"></button>`:`<i class="ribbon" aria-hidden="true"></i>`}
  <p class="tp-top"><span class="tp-greet">${greeting()}</span><span class="tp-ed">Programme</span></p>
  <p class="pg-pres">J. B. Priestley’s</p>
  <h1 class="home-title" data-egg="title">An Inspector Calls</h1>
  <p class="pg-play">A play in three acts, first staged in 1945. Revised with <i>Reckoning</i>, a guide from the English Department.</p>
  <p class="tp-line">An evening in spring, 1912, seen from 1945.</p>
  <p class="tp-meta">AQA GCSE English Literature · Paper 2, Section A</p>
  <h2 class="pg-h">Tonight’s performance</h2>
  <ol class="pg-run">${run.map(([t,go,d,pri],i)=>`<li><button type="button" class="pg-item exl-btn${pri?" pri":""}" data-go="${go}"><span class="pg-n" aria-hidden="true">${ROMAN[i]}</span><span class="pg-t"><b>${t}</b><span>${d}</span></span></button></li>`).join("")}</ol>
  <div class="pg-seat">
   <p class="pg-sh" id="exl-who">Who’s reading?</p><span class="seg" role="group" aria-labelledby="exl-who">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span>
   <p class="pg-sh">How much to show</p><span class="seg" role="group" aria-label="How much to show">${showBtns()}</span>
   <p class="note exl-note">${SHOWTIP[S.show]}.</p>
   <button type="button" class="btn sm" data-sw-open>Save or move my work</button>
  </div>
  <button type="button" class="lamp" data-egg="lamp" aria-label="A lamp on the sideboard" tabindex="-1">${art("lamp")}</button>
 </div>
 <div class="prog-cast"><h2 class="pg-h">The cast, in order of appearance</h2><ul class="pg-cast">${cast}</ul></div>
</section>
  ${lot?`<section class="home-sec lot-sec"><div class="tp-lot ticket" data-who="${esc(lot.who)}"><p class="tk-stub" aria-hidden="true"><span>Admit one</span><b>No. ${String(dayIndex()%1000).padStart(3,"0")}</b></p><div class="tk-body"><p class="tp-lab">Line of the day</p><p class="lot-strips">${lot.text.split(/\s+/).map(w=>`<span class="lot-w">${esc(w)}</span>`).join(" ")}</p><p class="tp-src">${esc(whoName(lot.who))} · ${esc(actLabel(lot.act))}</p><p class="row">${lensBtn(lot.id).replace('class="btn lens"','class="btn sm lens"')}${keepBtn(lot.id).replace('class="btn keep"','class="btn sm keep"')}<button type="button" class="btn sm" data-act="lotNext">Another line</button></p></div></div></section>`:""}
  <section class="home-sec doors3"><h2 class="h3">Where to go</h2><div class="cards doors">${DOORS3().map(([k,t,d,ls])=>`<article class="card door" data-door="${k}">${artOf("door",k)?`<span class="door-art" aria-hidden="true">${artOf("door",k)}</span>`:""}<button type="button" class="door-main" data-go="${ls[0][0]}"><b>${t}</b><span>${d}</span></button><ul class="door-links">${ls.map(([v,l])=>`<li><button type="button" class="link" data-go="${v}">${l}</button></li>`).join("")}</ul></article>`).join("")}</div></section>
  ${P?`<section class="home-sec progress-sec"><h2 class="h3">Where you are</h2>${portLevel(P)}<ul class="tally">${P.lines.map(x=>{const m=String(x).match(/^(.*?):\s*(.*)$/);return m?`<li><b>${m[2]}</b><span>${m[1]}</span></li>`:`<li>${x}</li>`}).join("")}</ul><p class="row">${goBtn("book","My notebook","sm")}</p></section>`:""}
  ${fact?`<section class="home-sec dyk-sec"><h2 class="h3">Did you know?</h2><p>${fact.title?`<b>${esc(fact.title)}.</b> `:""}${rich(fact.text)}${fact.label?` ${badge(fact.label)}`:""}</p></section>`:""}
  <section class="home-sec"><h2 class="h3">Edna’s list</h2><p>${EGGS.length?`Edna has hidden ${EGGS.length} small secrets in the guide. You have found ${n}.`:"Edna has not written her list yet."} ${goBtn("edna","Open her list","sm")}</p></section>
  <section class="home-sec"><h2 class="h3">How the guide works</h2><ul class="list"><li><b>Show</b> in the bar picks how much you see: Must know, Useful or Stretch.</li><li><b>Look closer</b> takes a quotation apart. <b>Keep</b> pins it in your notebook.</li><li><b>Recall</b> covers answers so you can test yourself. <b>Review today</b> brings back what you are about to forget.</li></ul><p class="row">${goBtn("help","How to use","sm")}${goBtn("book","My notebook","sm")}</p></section>`};
ACT.lotNext=()=>{V.lotN=(V.lotN||0)+1;rerender()};

/* ---------- How to use ----------
   HELP[] {id, title, body[]}: each is a heading that opens. ABOUT {title, body[]} closes the page. */
const KEYS_HELP=[{id:"keys",title:"Shortcuts",body:["/ opens Search, and Enter in Search opens the first result.","? opens this page.","Escape closes Look closer, Search and Settings.","In Look closer, the left and right arrow keys move to the previous or next quotation.","[ and ] go to the previous or next page in the same part of the site.","Hold Alt and press H for the title page, S for Step by step, G for Games, W for Write, Q for Quotations, P for the play, T for Trace, R for Review today, O for the Organiser and B for My notebook. Alt and C turns Recall on or off, and Alt and M opens the Menu."]}];
const helpHTML=(x,i)=>{const title=pick(x,"title","h","name")||"Help "+(i+1);return `<details class="hp" id="hp-${esc(x.id||i)}"${i<2?" open":""}><summary>${esc(title)}</summary>${arr(x.body).map(t=>para(t)).join("")||loose(x)}</details>`};
VIEWS.help=()=>{
  const list=Array.isArray(HLP)?HLP:HLP?[HLP]:[];
  const all=list.concat(KEYS_HELP);
  return `${head("A short guide","How to use","Tap a heading to open it, or filter the list.")}
  <p class="row"><label class="sr" for="hp-q">Filter help</label><input class="inp" id="hp-q" type="search" data-in="hpFilter" placeholder="Filter, for example Recall"></p>
  <div id="hp-list">${all.map(helpHTML).join("")||empty("Help is not written yet")}</div>
  ${ABT&&(ABT.title||arr(ABT.body).length)?`<section class="panel flat about"><h3 class="ph3">${esc(ABT.title||"About")}</h3>${arr(ABT.body).map(t=>para(t)).join("")}</section>`:""}`};
IN.hpFilter=t=>{const q=t.value.trim().toLowerCase();$$("#hp-list details").forEach(d=>{const on=!q||d.textContent.toLowerCase().includes(q);d.hidden=!on;if(q&&on)d.open=true})};

AFTER.home=()=>{setTimeout(()=>{V.progSeen=true},1600)};
