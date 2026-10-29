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
/* the catalogue of ways in, as in the sister books: an emblem, a name and a line for each */
const CATALOGUE=()=>{const due=(typeof dueToday==="function"?dueToday():{due:0,fresh:0}),ng=typeof gameCards!=="undefined"?gameCards.length:0;
 return [["play","play","Begin the play","Act by act: what happens onstage, the staging and the lines to know"],["people","people","Meet the people","Eight people, one evening, and who changes"],
 ["ideas","ideas","The five ideas","Responsibility, class, women, young and old, hypocrisy"],["context","context","Context","1912, 1945 and the man who wrote it"],
 ["quotes","quotes","Quotation bank",QB.length+" short lines, each one to look closer at"],["trace","trace","Follow a thread","One person or idea, all the way through"],
 ["glossary","glossary","Glossary","The words for the method"],["steps","steps","Step by step","A calmer route, one small step at a time"],
 ["games.review","review","Review today",due.due?due.due+" due today, then something new":"What you are about to forget, brought back"],["games","games","Games",ng?ng+" ways to practise, from Who said it? to a 1945 poster":"Ways to practise"],
 ["write","write","Write","A thesis, a plan, a paragraph, then make it better"],["soon","soon","I have a test soon","Ten minutes, thirty, or the night before"],
 ["exam","exam","Exam room","Paper 2, Section A: what each mark is for"],["pastq","pastq","Past questions","Every question since 2017, and practice ones"],
 ["decode","decode","Question decoder","Take a question apart before you answer it"],["models","models","Model answers","Paragraphs at different grades, explained"],
 ["organiser","organiser","Organiser","The whole play on one page"],["planner","planner","Planner","Your weeks between now and the exam"],
 ["book","book","My notebook","Kept lines, notes, seals and your trail"],["classroom","classroom","Classroom","Boards for the front of the room"],
 ["edna","edna","Edna’s list",(EGGS.length||0)+" small secrets hidden in the guide"],["help","help","How to use","Every tool, in a few lines"]]};
VIEWS.home=()=>{
  const pool=QB.filter(q=>q.ex&&!q.sd&&frAllowed(q.act));const lot=pool.length?pool[(dayIndex()+(V.lotN||0))%pool.length]:null;
  const res=resumeTarget();const dyk=DYKS.filter(x=>dykText(x));const fact=dyk.length?dykItem(dyk[dayIndex()%dyk.length]):null;
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length;
  const P=typeof progressStats==="function"?progressStats():null;
  const due=typeof dueToday==="function"?dueToday():{due:0,fresh:0};
  const CAST=["birling","gerald","sheila","sybil","edna","eric","inspector","eva"].map(PERSON).filter(Boolean);
  const cast=(CAST.length?CAST:PPL).map(p=>`<li><button type="button" class="pg-c" data-go="person.${p.id}">${personArt(p.id,"pg-mount")}<span class="pg-cn">${esc(p.name)}</span>${p.nick?`<span class="pg-cr">${esc(p.nick)}</span>`:""}</button></li>`).join("");
  const run=[res?["Continue",res.key,"Back to "+esc(res.title),true]:null,["Begin the play","play","Three acts, and the chain of events behind them",!res],
   due.due||due.fresh?["Review today","games.review",(due.due?due.due+" due, ":"")+due.fresh+" to meet"]:null,
   ["I have a test soon","soon","Ten minutes, thirty, or the night before"],["Step by step","steps","A calmer route: one job at a time"]].filter(Boolean);
  const nActs=ACTL.filter(x=>/^\d$/.test(String(x.n))).length||3;
  const stats=[[nActs,"acts, one evening"],[(CAST.length||PPL.length),"people"],[QB.length,"lines to look closer at"],[EGGS.length,"secrets to find"]];
  const jumps=[lot&&["lot","Line of the day"],["cast","The cast"],P&&["where","Where you are"],fact&&["dyk","Did you know?"],["edna","Edna’s list"],["how","How the guide works"]].filter(Boolean);
  return `<section class="book${V.progSeen?" seen":""}" aria-label="Title page">
 <div class="bk-cover">
  <p class="bk-spine" aria-hidden="true"><span>Reckoning</span><i>◆</i><span>An Inspector Calls</span></p>
  <div class="bk-card">
   <span class="bk-emb" aria-hidden="true">${artOf("emblem","home")}</span>
   <p class="bk-ex"><span>The programme</span></p>
   <p class="bk-sh">Start here</p>
   <div class="bk-run">${run.map(([t,go,d,pri])=>`<button type="button" class="bk-btn exl-btn${pri?" pri":""}" data-go="${go}"><b>${t}</b><span>${d}</span></button>`).join("")}</div>
   <p class="bk-sh2" id="exl-who">Who’s reading?</p><span class="seg" role="group" aria-labelledby="exl-who">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span>
   <p class="bk-sh2">How much to show</p><span class="seg" role="group" aria-label="How much to show">${showBtns()}</span>
   <p class="note exl-note">${SHOWTIP[S.show]}.</p>
   ${P?`<p class="bk-prog">${P.pct}% of the port poured · ${n} of ${EGGS.length} secrets found</p>`:""}
   <button type="button" class="btn sm" data-sw-open>Save or move my work</button>
  </div>
 </div>
 <div class="bk-title prog-leaf">
  ${res?`<button type="button" class="ribbon" data-go="${esc(res.key)}" aria-label="Ribbon: continue reading at ${esc(res.title)}"></button>`:`<i class="ribbon" aria-hidden="true"></i>`}
  <p class="tp-top"><span class="tp-greet">${greeting()}</span><span class="tp-ed">Tonight, at eight</span></p>
  <p class="pg-pres">J. B. Priestley’s</p>
  <h1 class="home-title" data-egg="title">An Inspector Calls</h1>
  <p class="pg-play">A play in three acts, first staged in 1945. Revised with <i>Reckoning</i>, a guide from the English Department.</p>
  <figure class="bk-hero">${coverArt("home")}<figcaption>An evening in spring, 1912, seen from 1945. <span>A house on the hill in Brumley, a lamp in the street, and a visitor on his way.</span></figcaption></figure>
  <ul class="bk-stats">${stats.map(([v,l])=>`<li><b>${v}</b><span>${l}</span></li>`).join("")}</ul>
  <p class="tp-meta">AQA GCSE English Literature · Paper 2, Section A</p>
  <button type="button" class="lamp" data-egg="lamp" aria-label="A lamp on the sideboard" tabindex="-1">${art("lamp")}</button>
 </div>
</section>
<section class="cat-sec" aria-labelledby="cat-h">
 <div class="cat-head">${art("headpiece")}<h2 class="cat-h" id="cat-h"><span class="cat-init">T</span>he ways in</h2><p class="cat-sub">Every door into the play, the exam and your own work.</p></div>
 <ul class="cat">${CATALOGUE().map(([go,e,t,d])=>`<li><button type="button" class="cat-e" data-go="${go}">${artOf("emblem",e)?`<span class="cat-em" aria-hidden="true">${artOf("emblem",e)}</span>`:""}<span class="cat-t"><b>${t}</b><span>${d}</span></span></button></li>`).join("")}</ul>
</section>
<nav class="otp" aria-label="On this page"><span class="otp-l">On this page</span>${jumps.map(([k,t])=>`<button type="button" class="link" data-act="jump" data-k="pn-${k}">${t}</button>`).join("")}</nav>
  ${lot?panel("lot","Line of the day",`<div class="tp-lot ticket" data-who="${esc(lot.who)}"><p class="tk-stub" aria-hidden="true"><span>Admit one</span><b>No. ${String(dayIndex()%1000).padStart(3,"0")}</b></p><div class="tk-body"><p class="lot-strips">${lot.text.split(/\s+/).map(w=>`<span class="lot-w">${esc(w)}</span>`).join(" ")}</p><p class="tp-src">${esc(whoName(lot.who))} · ${esc(actLabel(lot.act))}</p><p class="row">${lensBtn(lot.id).replace('class="btn lens"','class="btn sm lens"')}${keepBtn(lot.id).replace('class="btn keep"','class="btn sm keep"')}<button type="button" class="btn sm" data-act="lotNext">Another line</button></p></div></div>`):""}
  ${panel("cast","The cast, in order of appearance",`<ul class="pg-cast">${cast}</ul>`)}
  ${P?panel("where","Where you are",`${portLevel(P)}<ul class="tally">${P.lines.map(x=>{const m=String(x).match(/^(.*?):\s*(.*)$/);return m?`<li><b>${m[2]}</b><span>${m[1]}</span></li>`:`<li>${x}</li>`}).join("")}</ul><p class="row">${goBtn("book","My notebook","sm")}</p>`):""}
  ${fact?panel("dyk","Did you know?",`<p>${fact.title?`<b>${esc(fact.title)}.</b> `:""}${rich(fact.text)}${fact.label?` ${badge(fact.label)}`:""}</p>`):""}
  ${panel("edna","Edna’s list",`<p>${EGGS.length?`Edna has hidden ${EGGS.length} small secrets in the guide. You have found ${n}.`:"Edna has not written her list yet."}</p><p class="egg-dots" aria-hidden="true">${EGGS.map(e=>`<i${eggFound(e.id)?' class="on"':""}></i>`).join("")}</p><p class="row">${goBtn("edna","Open her list","sm")}</p>`)}
  ${panel("how","How the guide works",`<ul class="list"><li><b>Show</b> in the bar picks how much you see: Must know, Useful or Stretch.</li><li><b>Look closer</b> takes a quotation apart. <b>Keep</b> pins it in your notebook.</li><li><b>Recall</b> covers answers so you can test yourself. <b>Review today</b> brings back what you are about to forget.</li><li>The ribbon on the title page takes you back to where you left off.</li></ul><p class="row">${goBtn("help","How to use","sm")}${goBtn("book","My notebook","sm")}</p>`)}`};
ACT.jump=b=>{const h=document.getElementById(b.dataset.k);if(!h)return;const d=h.closest("details");if(d)d.open=true;(d||h).scrollIntoView({behavior:R.dataset.calm!=null||matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};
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
