/* ================= VIEWS: title page and How to use ================= */
const DOORS=[["play","The play","Three acts onstage, and the chain of events behind them."],["people","People","Eight people, and who changes."],["ideas","Ideas","The big ideas that run through the play."],["quotes","Quotations","Short lines, to take apart and keep."],["context","Context","1912, 1945 and Priestley."],["steps","Step by step","From a past question to an essay."],["exam","Exam room","What the marks are for, and models."],["games","Games","Who said it, the chain, the ledger."]];
const greeting=()=>{const h=new Date().getHours();return h<5?"Late, then.":h<12?"Good morning.":h<18?"Good afternoon.":"Good evening."};
const dayIndex=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY);
VIEWS.home=()=>{
  const pool=QB.filter(q=>q.ex&&!q.sd);const lot=pool.length?pool[dayIndex()%pool.length]:null;
  const last=trailRows()[0];const dyk=DYKS.filter(x=>dykText(x));const fact=dyk.length?dykItem(dyk[dayIndex()%dyk.length]):null;
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length;
  return `<section class="home-hero"><p class="greet">${greeting()}</p><h1 class="home-title" data-egg="title">Reckoning</h1><p class="home-sub">A revision guide to <i>An Inspector Calls</i> by J. B. Priestley</p><p class="home-meta">AQA GCSE English Literature, Paper 2, Section A</p>
   <p class="row home-start"><button type="button" class="btn pri" data-go="play">Start with the play</button><button type="button" class="btn" data-go="soon">I have a test soon</button><button type="button" class="btn" data-go="steps">Plan an essay</button></p>
   <button type="button" class="lamp" data-egg="lamp" aria-label="A lamp on the sideboard" tabindex="-1"></button></section>
  ${last?`<p class="resume">Pick up where you left off: <button type="button" class="link" data-go="${esc(last[0])}">${esc(last[1])}</button></p>`:""}
  <section class="home-sec"><h2 class="h3">Where to go</h2><div class="cards doors">${DOORS.map(([v,t,d])=>`<button type="button" class="card door" data-go="${v}"><b>${t}</b><span>${d}</span></button>`).join("")}</div></section>
  ${lot?`<section class="home-sec lot"><h2 class="h3">Line of the day</h2>${qcard(lot.id)}</section>`:""}
  ${fact?`<section class="home-sec dyk-sec"><h2 class="h3">Did you know?</h2><p>${fact.title?`<b>${esc(fact.title)}.</b> `:""}${rich(fact.text)}${fact.label?` ${badge(fact.label)}`:""}</p></section>`:""}
  <section class="home-sec"><h2 class="h3">Edna’s list</h2><p>${EGGS.length?`Edna has hidden ${EGGS.length} small secrets in the guide. You have found ${n}.`:"Edna has not written her list yet."} ${goBtn("edna","Open her list","sm")}</p></section>
  <section class="home-sec"><h2 class="h3">How the guide works</h2><ul class="list"><li><b>Show</b> in the bar picks how much you see: Must know, Useful or Stretch.</li><li><b>Look closer</b> takes a quotation apart. <b>Keep</b> pins it in your notebook.</li><li><b>Recall</b> covers answers so you can test yourself.</li></ul><p class="row">${goBtn("help","How to use","sm")}${goBtn("book","My notebook","sm")}</p></section>`};

/* ---------- How to use ----------
   HELP[] {id, title, body[]}: each is a heading that opens. ABOUT {title, body[]} closes the page. */
const KEYS_HELP=[{id:"keys",title:"Shortcuts",body:["/ opens Search, and Enter in Search opens the first result.","? opens this page.","Escape closes Look closer, Search and Settings.","In Look closer, the left and right arrow keys move to the previous or next quotation."]}];
const helpHTML=(x,i)=>{const title=pick(x,"title","h","name")||"Help "+(i+1);return `<details class="hp" id="hp-${esc(x.id||i)}"${i<2?" open":""}><summary>${esc(title)}</summary>${arr(x.body).map(t=>para(t)).join("")||loose(x)}</details>`};
VIEWS.help=()=>{
  const list=Array.isArray(HLP)?HLP:HLP?[HLP]:[];
  const all=list.concat(KEYS_HELP);
  return `${head("A short guide","How to use","Tap a heading to open it, or filter the list.")}
  <p class="row"><label class="sr" for="hp-q">Filter help</label><input class="inp" id="hp-q" type="search" data-in="hpFilter" placeholder="Filter, for example Recall"></p>
  <div id="hp-list">${all.map(helpHTML).join("")||empty("Help is not written yet")}</div>
  ${ABT&&(ABT.title||arr(ABT.body).length)?`<section class="panel flat about"><h3 class="ph3">${esc(ABT.title||"About")}</h3>${arr(ABT.body).map(t=>para(t)).join("")}</section>`:""}`};
IN.hpFilter=t=>{const q=t.value.trim().toLowerCase();$$("#hp-list details").forEach(d=>{const on=!q||d.textContent.toLowerCase().includes(q);d.hidden=!on;if(q&&on)d.open=true})};
document.addEventListener("keydown",e=>{if(e.key==="?"&&!/input|textarea|select/i.test(document.activeElement.tagName)){e.preventDefault();go("help")}});
