/* ================= VIEWS: title page and How to use ================= */
const dayIndex=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/DAY);
/* the three doors: Learn the play, Practise, The exam */
const DOORS3=()=>{const due={due:typeof dueToday==="function"?dueToday():0};
 return [
 ["learn","Learn the play","Three acts, eight people, five themes and the world that made them.",[["play","The play"],["people","People"],["ideas","Themes"],["context","Context"],["quotes","Quotes"],["trace","Trace"]]],
 ["practise","Practise","Little and often, so the play is still with you in the exam.",[["games.review","Review today"+(due.due?" ("+due.due+" due)":"")],["games","Games"],["steps","Step by step"],["write","Write"],["soon","Test soon"],["planner","Planner"]]],
 ["exam","The exam","What the marks are for, and how a grade is built.",[["exam","Exam room"],["pastq","Past questions"],["decode","Question decoder"],["models","Model answers"],["day","The day itself"],["organiser","Organiser"]]]]};
const resumeTarget=()=>{const b=bookmark();if(b)return {key:b.key,title:b.title||b.key,ribbon:true};const l=trailRows()[0];return l?{key:l[0],title:l[1],ribbon:false}:null};
/* the catalogue of ways in, as in the sister books: an emblem, a name and a line for each */
const CATALOGUE=()=>{const due={due:typeof dueToday==="function"?dueToday():0},ng=typeof gameCards!=="undefined"?gameCards.length:0;
 return [["play","play","Begin the play","What happens in each act, and how it is staged"],["people","people","Meet the people","Eight people, one evening, and who changes"],
 ["ideas","ideas","The five themes","Responsibility, class, women, young and old, hypocrisy"],["context","context","Context","1912, 1945 and the man who wrote it"],
 ["quotes","quotes","Quotation bank",QB.length+" short lines, each one to look closer at"],["trace","trace","Follow a thread","One person or theme, all the way through"],
 ["glossary","glossary","Glossary","The terms, each with a sentence to borrow"],["steps","steps","Step by step","A calmer route, one small step at a time"],
 ["games.review","review","Review today",due.due?due.due+" due today, then something new":"What you are about to forget, brought back"],["games","games","Games",ng?ng+" ways to practise, from Who said it? to a 1945 poster":"Ways to practise"],
 ["write","write","Write","A thesis, a plan, a paragraph, then make it better"],["soon","soon","I have a test soon","Ten minutes, thirty, or the night before"],
 ["exam","exam","Exam room","Paper 2, Section A: what each mark is for"],["pastq","pastq","Past questions","Every question since 2017, and what comes up most"],
 ["decode","decode","Question decoder","Take a question apart before you answer it"],["models","models","Model answers","Paragraphs at different grades, explained"],["day","day","The day itself","Your start time, and when to leave each question"],
 ["organiser","organiser","Organiser","The whole play on one page"],["planner","planner","Planner","A calendar from today to the test"],
 ["book","book","My notebook","Everything you keep and write, pinned up"],["classroom","classroom","Classroom","Boards for the front of the room"]]};
/* Brumley at night: a window for every line in the bank, lit once you have looked closer at it (notes.seenEx, kept by Look closer) */
const townLines=()=>QB.filter(q=>q.ex);
function townHTML(){if(typeof ART==="undefined"||!ART.town)return "";
  const seen=nb("seenEx")||{},ls=townLines(),lit=ls.map(q=>!!seen[q.id]),n=lit.filter(Boolean).length,all=n===ls.length;
  return `<section class="town-sec" aria-label="Brumley at night"><div class="town-pic"><div class="town-w">${ART.town(lit)}</div><div class="town-p">${ART.town(lit,true)}</div></div>
   <div class="town-t"><p><b>${all?"Every window in Brumley is lit.":n?`${n} of ${ls.length} windows lit.`:"Brumley is dark."}</b> ${all?"You have looked closer at every line in the bank.":"Each window is a line from the play. Look closer at the line and its light comes on."}</p>${all?goBtn("games.gap","Keep them alight","sm"):`<button type="button" class="btn sm" data-act="townNext">${n?"Light another":"Light the first"}</button>`}</div></section>`}
ACT.townNext=b=>{const seen=nb("seenEx")||{},q=townLines().find(q=>!seen[q.id]&&frAllowed(q.act));if(!q){toast("The next windows are in acts you have not read yet.");return}
  openExplode(q.id,b)};
/* back from Look closer on the title page: the town is drawn again with the new window lit */
{const d=$("#dlg");if(d)d.addEventListener("close",()=>{const s=$("#main .town-sec");if(!s)return;const had=document.activeElement&&s.contains(document.activeElement);s.outerHTML=townHTML();const b=$("#main .town-t .btn");if(had&&b)b.focus({preventScroll:true})})}
VIEWS.home=()=>{
  const pool=QB.filter(q=>q.ex&&!q.sd&&frAllowed(q.act));const lot=pool.length?pool[(dayIndex()+(V.lotN||0))%pool.length]:null;
  const res=resumeTarget();
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length;
  const P=typeof progressStats==="function"?progressStats():null;
  const due={due:typeof dueToday==="function"?dueToday():0};
  const CAST=["birling","gerald","sheila","sybil","edna","eric","inspector","eva"].map(PERSON).filter(Boolean);
  const cast=(CAST.length?CAST:PPL).map(p=>`<li><button type="button" class="pg-c" data-go="person.${p.id}">${personArt(p.id,"pg-mount")}<span class="pg-cn">${esc(p.name)}</span>${p.nick?`<span class="pg-cr">${esc(p.nick)}</span>`:""}</button></li>`).join("");
  const run=[res?["Continue",res.key,"Back to "+esc(res.title),true]:null,["Begin the play","play","Three acts, and the chain of events behind them",!res],
   due.due?["Review today","games.review",due.due+" due today, then something new"]:null,
   ["I have a test soon","soon","Ten minutes, thirty, or the night before"],["Step by step","steps","A calmer route: one job at a time"]].filter(Boolean);
  const nActs=ACTL.filter(x=>/^\d$/.test(String(x.n))).length||3;
  const stats=[[nActs,"acts, one evening"],[(CAST.length||PPL.length),"people"],[QB.length,"lines to look closer at"],[EGGS.length,"secrets to find","edna"]];
  return `<section class="book${V.progSeen?" seen":""}" aria-label="Title page">
 <div class="bk-cover">
  <p class="bk-spine" aria-hidden="true"><span>Reckoning</span><i>◆</i><span>An Inspector Calls</span></p>
  <div class="bk-card">
   <span class="bk-emb" aria-hidden="true">${artOf("emblem","home")}</span>
   <p class="bk-ex"><span>The programme</span></p>
   <p class="bk-sh">Start here</p>
   <div class="bk-run">${run.map(([t,go,d,pri])=>`<button type="button" class="bk-btn exl-btn${pri?" pri":""}" data-go="${go}"><b>${t}</b><span>${d}</span></button>`).join("")}</div>
   <ol class="bk-acts" aria-label="The acts">${ACTL.filter(x=>/^\d$/.test(String(x.n))).map(x=>`<li><button type="button" data-go="act.${x.n}"><b>Act ${x.n}</b><i aria-hidden="true"></i><span>${esc(frAllowed(x.n)?x.title||"":"")}</span></button></li>`).join("")}</ol>
${threeHTML(lot)}
   <p class="bk-sh2" id="exl-who">Who’s reading?</p><span class="seg" role="group" aria-labelledby="exl-who">${segBtns("setYear",S.year,[["10","Year 10"],["11","Year 11"]])}</span>
   <p class="bk-sh2">How much to show</p><span class="seg" role="group" aria-label="How much to show">${showBtns()}</span>
   <p class="note exl-note">${SHOWTIP[S.show]}.</p>
   ${P?`<p class="bk-prog">You have opened ${P.acts} of ${P.tot} parts of the play</p>`:""}
   <button type="button" class="btn sm" data-sw-open>Save or move my work</button>
  </div>
 </div>
 <div class="bk-title prog-leaf">
  ${res?`<button type="button" class="ribbon" data-go="${esc(res.key)}" aria-label="Ribbon: continue reading at ${esc(res.title)}"></button>`:`<i class="ribbon" aria-hidden="true"></i>`}
  <p class="pg-pres">J. B. Priestley’s</p>
  <h1 class="home-title" data-egg="title">An Inspector Calls</h1>
  <p class="pg-play">A play in three acts, first staged in 1945. This is the English Department’s guide to it.</p>
  <figure class="bk-hero">${coverArt("home")}<figcaption>An evening in spring, 1912, seen from 1945. <span>A house on the hill in Brumley, a lamp in the street, and a visitor on his way.</span></figcaption></figure>
  <ul class="bk-stats">${stats.map(([v,l,go])=>go?`<li><button type="button" data-go="${go}"><b>${v}</b><span>${l}</span></button></li>`:`<li><b>${v}</b><span>${l}</span></li>`).join("")}</ul>
  <p class="tp-meta">AQA GCSE English Literature · Paper 2, Section A</p>
  <button type="button" class="lamp" data-egg="lamp" aria-label="A lamp on the sideboard" tabindex="-1">${art("lamp")}</button>
 </div>
</section>
${townHTML()}
<section class="cat-sec" aria-labelledby="cat-h">
 <div class="cat-head"><h2 class="cat-h" id="cat-h">The ways in</h2><p class="cat-sub">Choose where to start.</p></div>
 <ul class="cat">${CATALOGUE().map(([go,e,t,d])=>`<li><button type="button" class="cat-e" data-go="${go}">${artOf("emblem",e)?`<span class="cat-em" aria-hidden="true">${artOf("emblem",e)}</span>`:""}<span class="cat-t"><b>${t}</b><span>${d}</span></span></button></li>`).join("")}</ul>
</section>
  ${lot?panel("lot","Line of the day",`<div class="tp-lot" data-who="${esc(lot.who)}"><div class="tk-body"><p class="lot-strips">${lot.text.split(/\s+/).map(w=>`<span class="lot-w">${esc(w)}</span>`).join(" ")}</p><div class="lot-who" id="lot-who">${lotWhoHTML(lot)}</div><p class="row">${lensBtn(lot.id).replace('class="btn lens"','class="btn sm lens"')}${keepBtn(lot.id).replace('class="btn keep"','class="btn sm keep"')}<button type="button" class="btn sm" data-act="lotNext">Another line</button></p></div></div>`):""}
  ${panel("cast","The cast, in order of appearance",`<ul class="pg-cast">${cast}</ul>`)}`};
/* ---------- Three for today, on the programme ----------
   The day's paper, the day's line and one short exam job, the same for everybody. A line is ticked when you open it (the paper when it is
   corrected). Kept under U.notes.three {d: day, k: [opened], n: evenings finished}. */
const THREE_JOBS=[["games.heard","Hear one line twice, in 1912 and 1946"],["games.pick","Pick three lines for a past question"],["decode","Take a question apart"],["games.grade","Say what grade a paragraph is"],["games.scales","Weigh up a “how far” question"],["games.pack","Pack eight lines for the exam"],["games.link","Join two lines from different acts"],["games.interrogate","Answer the Inspector"]];
const threeState=()=>{const t=nb("three")||{};return t.d===dayIndex()?t:{d:dayIndex(),k:[],n:t.n||0}};
function threeTick(k){const t=threeState();if(t.k.includes(k))return;const x=t.k.concat(k);nbSet("three",{d:t.d,k:x,n:(t.n||0)+(x.length===3?1:0)});save()}
function threeHTML(lot){const p=epToday(),job=THREE_JOBS[dayIndex()%THREE_JOBS.length];if(p&&epEnd(p))threeTick("paper");
  const t=threeState(),rows=[p&&["paper","Correct the evening paper",p.h],lnAllDue().length?["line","Say a line from memory",lnAllDue().length+" due today"]:lot&&["line","Look closer at one line","From "+actLabel(lot.act)+". Can you say who speaks it?"],["job","Five minutes for the exam",job[1]]].filter(Boolean);
  return `<div class="three"><p class="bk-sh2">Three for today</p><ul>${rows.map(([k,h,d])=>{const on=t.k.includes(k);return `<li><button type="button" class="three-b${on?" on":""}" data-act="threeGo" data-k="${k}"><i aria-hidden="true">${on?"✓":""}</i><span><b>${esc(h)}</b><span>${esc(d)}${on?`<span class="sr"> (done today)</span>`:""}</span></span></button></li>`}).join("")}</ul>${t.k.length>=3?`<p class="three-end">That is today done. ${t.n>1?`You have finished ${t.n} evenings.`:"Come back tomorrow for three more."}</p>`:""}</div>`}
ACT.threeGo=b=>{const k=b.dataset.k,pool=QB.filter(q=>q.ex&&!q.sd&&frAllowed(q.act));if(k==="paper")return go("games.post");threeTick(k);
  if(k==="line"&&lnAllDue().length)return go("quotes.learn");
  if(k==="job")return go(THREE_JOBS[dayIndex()%THREE_JOBS.length][0]);
  const lot=pool[dayIndex()%pool.length];rerender();if(lot)ACT.explode({dataset:{q:lot.id}})};
ACT.jump=b=>{const h=document.getElementById(b.dataset.k);if(!h)return;const d=h.closest("details");if(d)d.open=true;(d||h).scrollIntoView({behavior:R.dataset.calm!=null||matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"})};
ACT.lotNext=()=>{V.lotN=(V.lotN||0)+1;rerender()};
/* Whose line is it? The line of the day keeps its speaker back until you name one; the answer is written in on the ticket */
const lotWhoHTML=lot=>{const a=(V.lotAns||{})[lot.id];
  if(a==null)return `<p class="lot-ask" id="lot-ask">Whose line is it?</p><div class="lot-opts" role="group" aria-labelledby="lot-ask">${whoOptions(lot.id).filter(([w])=>w!=="sd").map(([w,l])=>`<button type="button" class="qchipf" data-act="lotWho" data-q="${esc(lot.id)}" data-k="${esc(w)}">${esc(whoFirst(w))}</button>`).join("")}</div>`;
  return `<p class="tp-src lot-said"><b>${a===lot.who?"Yes.":"Not this time."}</b> ${esc(whoName(lot.who))} · ${esc(actLabel(lot.act))}${lot.moment?" · "+esc(lot.moment):""}</p>`};
ACT.lotWho=b=>{const id=b.dataset.q,q=QUOTE(id);if(!q)return;const ok=b.dataset.k===q.who;(V.lotAns||(V.lotAns={}))[id]=b.dataset.k;
  if(typeof ITEMS!=="undefined"&&ITEMS["who."+id])mark("who."+id,ok);const w=$("#lot-who");if(w){w.innerHTML=lotWhoHTML(q);w.classList.add("said")}};

/* ---------- How to use ----------
   HELP[] {id, title, body[]}: each is a heading that opens. ABOUT {title, body[]} closes the page. */
const KEYS_HELP=[{id:"keys",g:"Shortcuts",title:"Shortcuts",body:["/ opens Search, and Enter in Search opens the first result.","? opens this page.","Escape closes Look closer, Search and Settings.","In Look closer, the left and right arrow keys move to the previous or next quotation.","[ and ] go to the previous or next page in the same part of the site.","Hold Alt and press H for the title page, S for Step by step, G for Games, W for Write, Q for Quotations, P for the play, T for Trace, R for Review today, O for the Organiser and B for My notebook. Alt and C turns Recall on or off, and Alt and M opens the Menu."]}];
/* Each item reads as one numbered line, as in Hereafter's guide: its title in bold, then its text. go opens a page ("@settings" opens Settings). */
const helpEnd=t=>/[.?!:]$/.test(t)?t:t+".";
const helpHTML=(x,i)=>{const title=pick(x,"title","h","name")||"Help "+(i+1);const b=arr(x.body);
  const go=x.go?(x.go==="@settings"?` <button type="button" class="hp-go" data-act="helpSettings">Open</button>`:` <button type="button" class="hp-go" data-go="${esc(x.go)}">Open</button>`):"";
  return `<li id="hp-${esc(x.id||i)}"><p><b>${esc(helpEnd(title))}</b> ${b.length?rich(b[0]):""}${b.length<2?go:""}</p>${b.slice(1).map((t,k)=>`<p>${rich(t)}${k===b.length-2?go:""}</p>`).join("")}${b.length?"":loose(x)}</li>`};
/* How to use opens over the page you are on (as Hereafter's does): from the bar, the Menu, Search or the ? key; old #help links open it too.
   Items with the same g fold under one heading with a count, in Hereafter's order; any other group follows in the order it first appears. */
const HELP_ORDER=["Start here","Quotations","The play and its people","The novella and its people","Revision and the exam","Teaching with it","Finding your way, and comfort","Shortcuts"];
const helpGroups=all=>{const out=[];all.forEach(x=>{const g=x.g||"More";let e=out.find(o=>o[0]===g);if(!e)out.push(e=[g,[]]);e[1].push(x)});
  const at=g=>{const k=HELP_ORDER.indexOf(g);return k<0?HELP_ORDER.length:k};return out.map((e,i)=>[e,i]).sort((x,y)=>at(x[0][0])-at(y[0][0])||x[1]-y[1]).map(x=>x[0])};
const helpBody=()=>{
  const list=Array.isArray(HLP)?HLP:HLP?[HLP]:[];
  const all=list.concat(KEYS_HELP);let n=0;
  return `<div class="dlg-top"><div><p class="mono">A short guide</p><h2 class="h2s" id="hp-title">How to use</h2><p class="note">Three things to do first, then everything else, folded away. Tap a heading to open it.</p></div><button type="button" class="x" data-act="closeHelp">Close</button></div>
  ${helpStart()}
  <p class="hp-search"><label class="sr" for="hp-q">Find a feature</label><input class="inp" id="hp-q" type="search" data-in="hpFilter" placeholder="Find a feature, for example Recall, overlay, timer" autocomplete="off"></p><p class="note hp-none" hidden>Nothing matches. Try a shorter word.</p>
  <div id="hp-list">${helpGroups(all).map(([g,xs],gi)=>{const one=xs.length===1&&xs[0].title===g;
    return `<details class="hp-g"${gi===0?" open":""}><summary><span class="hp-gn">${esc(g)}</span>${one?"":` <span class="hp-c">${xs.length}</span>`}</summary>${one?`<div class="hp-one">${arr(xs[0].body).map(t=>para(t)).join("")}</div>`:`<ol class="hp-items">${xs.map(x=>helpHTML(x,n++)).join("")}</ol>`}</details>`}).join("")||empty("Help is not written yet")}</div>
  ${ABT&&(ABT.title||arr(ABT.body).length)?`<section class="panel flat about"><h3 class="ph3">${esc(ABT.title||"About")}</h3>${arr(ABT.body).map(t=>para(t)).join("")}</section>`:""}`};
function openHelp(){const d=$("#hdlg");if(!d||d.open)return;d.innerHTML=helpBody();try{d.showModal()}catch(e){d.setAttribute("open","")}}
ACT.closeHelp=()=>{const d=$("#hdlg");if(d&&d.open)d.close()};
ACT.helpSettings=b=>{ACT.closeHelp();ACT.toggleDisp(b)};
const helpStart=()=>`<ol class="hp-start">${[
  ["Choose your year and how much to show.","Year 10 or 11, then <i>Must know</i>, <i>+ Useful</i> or <i>+ Stretch</i>, in the bar at the top (on a phone, your year is in <i>Settings</i>). <i>Must know</i> is the core; the others add more.",""],
  ["Pick a way in.","Each line of the programme on the title page opens one part of the guide. The tabs along the top (on a phone, <i>Menu</i>) do the same.",`<button type="button" class="btn sm" data-go="home">Title page</button>`],
  ["Make it comfortable.","<i>Settings</i> has quick set-ups, text size, a colour overlay, spacing, high contrast and calmer motion.",`<button type="button" class="btn sm" data-act="helpSettings">Open Settings</button>`]
 ].map(([h,t,b],i)=>`<li><span class="hp-n" aria-hidden="true">${i+1}</span><b>${h}</b><span>${t}</span>${b}</li>`).join("")}</ol>`;
IN.hpFilter=t=>{const q=t.value.trim().toLowerCase();let any=false;
  $$("#hp-list .hp-g").forEach((d,i)=>{const gm=!!q&&d.querySelector("summary").textContent.toLowerCase().includes(q);let n=0;
    $$(".hp-items > li, .hp-one",d).forEach(li=>{const m=!q||gm||li.textContent.toLowerCase().includes(q);li.hidden=!m;if(m)n++});
    d.hidden=!n;d.open=q?n>0:i===0;if(n)any=true});
  const no=$("#hdlg .hp-none");if(no)no.hidden=any};

AFTER.home=()=>{setTimeout(()=>{V.progSeen=true},1600)};
