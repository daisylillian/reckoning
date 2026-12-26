/* ================= VIEW: Knowledge organiser · Flashcards · Word hunt =================
   #organiser (two A4 sheets, built from the content, printable, and copyable as text) · organiser.cards (flashcards) · organiser.hunt (Word hunt)
   Nothing here holds play text of its own: it reads SOON, PEOPLE, IDEAS, CHAIN, CONTEXT, EXAM, TERMS and QUOTES. */
const orgCv=h=>V.orgCover?hold(h):h;
const orgFive=()=>arr(SOONC&&SOONC.five).filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act));
function organiserSheets(){
  const six=arr(SOONC&&SOONC.sixSentences),terms=termList().slice(0,10);
  const cx=CTX.filter(c=>c.era==="1912").slice(0,3).concat(CTX.filter(c=>c.era==="1945").slice(0,3));
  const s1=`<article class="org-sheet" data-sheet="1"><h3 class="lh">An Inspector Calls: the play</h3>
   <section class="org-box"><h4 class="lh">The play in six moments</h4>${six.length?`<ol class="six">${six.map(t=>`<li>${rich(t)}</li>`).join("")}</ol>`:`<p class="note">Not written yet.</p>`}</section>
   <section class="org-box"><h4 class="lh">The five themes</h4><ul class="list">${IDL.map(i=>`<li><b>${esc(i.name)}.</b> ${orgCv(rich(i.line||""))}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">The people</h4><ul class="list org-people">${PPL.map(p=>`<li><b>${esc(p.name)}.</b> ${orgCv(rich(p.tag||p.role||"",{plain:true}))}${arr(p.path).length?` <span class="note">${esc(arr(p.path).join(", "))}</span>`:""}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">Eva’s story, in the order it happened</h4><ol class="list">${chainSorted("happened").map(c=>`<li><b>${esc(c.when||"")}.</b> ${esc(whoName(c.who))}: ${rich(c.what||"",{plain:true})}</li>`).join("")}</ol></section></article>`;
  const s2=`<article class="org-sheet" data-sheet="2"><h3 class="lh">An Inspector Calls: lines, context and the exam</h3>
   <section class="org-box"><h4 class="lh">Five lines to know</h4><ul class="list org-lines">${orgFive().map(id=>{const q=QUOTE(id);return `<li>${qtext(q)} <span class="note">${orgCv(esc(whoName(q.who)+", "+actLabel(q.act)))}</span></li>`}).join("")||`<li class="note">Mark an act as read to see these.</li>`}</ul></section>
   <section class="org-box"><h4 class="lh">Context that changes a line</h4><ul class="list">${cx.map(c=>`<li><b>${esc(c.title)}.</b> ${rich(c.fact,{plain:true})}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">The exam</h4><ul class="list">${arr(EXM.paper&&EXM.paper.facts).slice(1,4).map(f=>`<li>${rich(f)}</li>`).join("")}${arr(EXM.aos).map(a=>`<li><b>${esc(a.ao)} (${a.marks}).</b> ${rich(a.means)}</li>`).join("")}</ul></section>
   <section class="org-box"><h4 class="lh">Ten terms</h4><ul class="list org-terms">${terms.map(t=>`<li><b>${esc(t.term)}.</b> ${orgCv(rich(t.def||"",{plain:true}))}</li>`).join("")}</ul></section></article>`;
  return s1+s2}
function organiserText(){
  const six=arr(SOONC&&SOONC.sixSentences),L=[];
  L.push("AN INSPECTOR CALLS: KNOWLEDGE ORGANISER","","The play in six moments");six.forEach((t,i)=>L.push((i+1)+". "+t));
  L.push("","The five themes");IDL.forEach(i=>L.push("- "+i.name+": "+(i.line||"")));
  L.push("","The people");PPL.forEach(p=>L.push("- "+p.name+": "+(p.tag||p.role||"")));
  L.push("","Five lines to know");orgFive().forEach(id=>{const q=QUOTE(id);L.push("- “"+q.text+"” ("+whoName(q.who)+", "+actLabel(q.act)+")")});
  L.push("","The exam");arr(EXM.aos).forEach(a=>L.push("- "+a.ao+" ("+a.marks+"): "+a.means));
  return L.join("\n").replace(/[«»]/g,"")}
const ORG_SUB=()=>[["organiser","Organiser"],["organiser.cards","Flashcards"],["organiser.hunt","Word hunt"]];
/* the organiser on screen, as Hereafter's (Daisy, 12 Dec 2026): the big question, a Revise it strip of the tools that test
   it, then each box of the sheets as a numbered fold. The two A4 sheets are still what prints (Print the organiser). */
const orgSecs=()=>organiserSheets().split('<section class="org-box">').slice(1).map((s,i)=>{const m=s.match(/^\s*<h4 class="lh">([\s\S]*?)<\/h4>([\s\S]*?)<\/section>/);return m?{n:i+1,t:m[1],body:m[2]}:null}).filter(Boolean);
/* on the screen the first four sections have their pictures beside them; the printed sheets stay words only, to fit two sides */
const orgRow=(pic,html)=>`<li><span class="og-pic" aria-hidden="true">${pic||""}</span><div>${html}</div></li>`;
const ORG_PICS={
 1:()=>{const six=arr(SOONC&&SOONC.sixSentences);return `<ol class="sn-six og-six">${six.map((t,i)=>`<li>${ART.beat&&ART.beat[SOON_SCENE[i]]?`<span class="sn-scn" aria-hidden="true">${ART.beat[SOON_SCENE[i]]}</span>`:""}<i aria-hidden="true">${i+1}</i><p>${rich(t)}</p></li>`).join("")}</ol>`},
 2:()=>`<ul class="og-l">${IDL.map(i=>orgRow(artOf("idea",i.id),`<b>${esc(i.name)}</b><p>${orgCv(rich(i.line||""))}</p>`)).join("")}</ul>`,
 3:()=>`<ul class="og-l og-who">${PPL.map(p=>orgRow(faceArt(p.id),`<b>${esc(p.name)}</b><p>${orgCv(rich(p.tag||p.role||"",{plain:true}))}</p>${arr(p.path).length?`<small>${esc(arr(p.path).join(" → "))}</small>`:""}`)).join("")}</ul>`,
 4:()=>`<ol class="og-l og-who">${chainSorted("happened").map(c=>orgRow(faceArt(c.who),`<b>${esc(c.when||"")}: ${esc(whoName(c.who))}</b><p>${rich(c.what||"",{plain:true})}</p>`)).join("")}</ol>`};
const orgTile=(go,act,t,sub)=>`<button type="button" class="og-tile"${go?` data-go="${go}"`:""}${act?` data-act="${act}"`:""}><b>${t}</b><small>${sub}</small></button>`;
VIEWS.organiser=a=>{
  if(a==="cards")return cardsView();if(a==="hunt")return huntView();
  const bq=SOONC&&SOONC.bigQ;
  const secs=orgSecs().map(x=>panel("org-"+x.n,x.t.replace(/<[^>]+>/g,""),`<div class="og-box">${ORG_PICS[x.n]&&typeof ART!=="undefined"?ORG_PICS[x.n]():x.body}</div>`)).join("");
  return `${head("Revise from one page","Knowledge organiser","Everything on one page. Open a section, cover the answers to test yourself, or print the two A4 sheets.")}
  ${bq?`<div class="og-bq"><p class="og-lab">The big question</p><p class="og-q">${rich(bq)}</p></div>`:""}
  <section class="og-rev no-print" aria-labelledby="og-rev-h"><div class="og-rev-top"><p class="og-lab" id="og-rev-h">Revise it · say it first, then check</p><span class="row"><button type="button" class="tog" data-act="orgCover" aria-pressed="${!!V.orgCover}">Cover the answers</button></span></div>
   <div class="og-tiles">${orgTile("organiser.cards","","Flashcards","Say it, turn it, sort it")}${orgTile("organiser.hunt","","Word hunt","The word a line turns on")}${orgTile("games","","Games","Review today, who said it")}${orgTile("soon","","Test soon","Ten minutes to the night before")}</div></section>
  <div class="og-secs">${spoilGate(secs,"This organiser tells the whole story. Open it when you have read the play.")}</div>
  <div class="row no-print og-print"><button type="button" class="btn pri" data-act="printPage" data-what="organiser">Print the organiser</button><button type="button" class="btn" data-act="orgCopy">Copy as text</button></div>
  <div class="org org-print" data-print="organiser">${spoilGate(organiserSheets(),"This organiser tells the whole story. Open it when you have read the play.")}</div>`};
ACT.orgCover=()=>{V.orgCover=!V.orgCover;rerender()};
ACT.orgCopy=()=>copyText(organiserText());

/* ---------- Flashcards: a deck, a card, turn it over, sort into “got it” and “not yet” ---------- */
/* "Who is the Ghost of Christmas Past", "Who are Ignorance and Want": the name as it stands inside a sentence */
const whoIs=n=>(/ and |collectors$/i.test(n)?"are ":"is ")+n.replace(/^The /,"the ");
const DECKS={
 people:{n:"The people",items:()=>PPL.map(p=>({id:"p."+p.id,f:`Who ${whoIs(p.name)}, in a sentence?`,b:p.role||p.tag||"",pic:faceArt(p.id)})) },
 lines:{n:"Who said it, and when",items:()=>QB.filter(q=>!q.sd&&qOK(q.id)).map(q=>({id:"l."+q.id,f:qtext(q),b:`${whoName(q.who)}, ${actLabel(q.act)}${q.moment?". "+q.moment:""}`,raw:1,back:q.who&&q.who!=="sd"?faceArt(q.who):""}))},
 terms:{n:"Terms",items:()=>termList().map(t=>({id:"t."+t.id,f:`What is ${t.term}?`,b:t.def||""}))},
 ideas:{n:"The five themes",items:()=>IDL.map(i=>({id:"i."+i.id,f:`${i.name}: what is the play asking?`,b:i.line||i.summary||"",pic:artOf("idea",i.id)}))},
 chain:{n:"Eva’s story",items:()=>chainSorted("happened").map(c=>({id:"c."+c.n,f:`${c.when||""}: who is involved?`,b:`${whoName(c.who)}. ${c.what||""}`}))}};
function deckState(){const d=V.fc||(V.fc={deck:"people",i:0,flip:false,seen:{}});const D=DECKS[d.deck],items=D.items();if(!d.order||d.order.deck!==d.deck){d.order={deck:d.deck,ids:shuffle(items.map(x=>x.id))}}return {d,items}}
function cardsView(){
  const {d,items}=deckState();const ids=d.order.ids.filter(id=>items.some(x=>x.id===id)&&d.seen[id]!=="got");const left=ids.length;
  const card=left?items.find(x=>x.id===ids[d.i%left]):null;
  const got=Object.keys(d.seen).filter(k=>d.seen[k]==="got"&&items.some(x=>x.id===k)).length;
  return `${head("Revise from cards","Flashcards","Say the answer first, then turn the card over. Sort each one into got it or not yet: the ones you miss come round again.")}
  <div class="row" role="group" aria-label="Deck">${Object.keys(DECKS).map(k=>`<button type="button" class="tog" data-act="fcDeck" data-v="${k}" aria-pressed="${d.deck===k}">${esc(DECKS[k].n)}</button>`).join("")}</div>
  <p class="note" role="status">${got} of ${items.length} got. ${left} still to go.</p>
  ${card?`<section class="panel flat fc"><div class="fc-card${d.flip?" flip":""}" data-deck="${d.deck}" data-left="${Math.min(3,left)}" data-act="fcFlip">${card.pic||(d.flip&&card.back)?`<span class="fc-pic" aria-hidden="true">${card.pic||card.back}</span>`:""}<p class="fc-front">${card.raw?card.f:esc(card.f)}</p>${d.flip?`<p class="fc-back">${rich(card.b)}</p>`:""}</div>
   <div class="row"><button type="button" class="btn pri" data-act="fcFlip">${d.flip?"Turn it back":"Turn it over"}</button>${d.flip?`<button type="button" class="btn" data-act="fcSort" data-v="got">Got it</button><button type="button" class="btn" data-act="fcSort" data-v="not">Not yet</button>`:""}</div></section>`
   :`<section class="panel flat gend"><p class="big">All ${items.length} got</p><div class="row"><button type="button" class="btn pri" data-act="fcReset">Shuffle the deck again</button></div></section>`}${nowUse("cards")}`}
ACT.fcDeck=b=>{V.fc={deck:b.dataset.v,i:0,flip:false,seen:{}};rerender()};
ACT.fcFlip=()=>{V.fc.flip=!V.fc.flip;rerender()};
ACT.fcSort=b=>{const {d,items}=deckState();const ids=d.order.ids.filter(id=>d.seen[id]!=="got"),id=ids[d.i%ids.length];
  if(b.dataset.v==="got"){d.seen[id]="got";toastQ("right")}else{d.i++}
  d.flip=false;rerender()};
ACT.fcReset=()=>{V.fc={deck:V.fc.deck,i:0,flip:false,seen:{}};rerender()};

/* ---------- Word hunt: tap the one word a line turns on. The tally is kept in U.notes.play.hunt ---------- */
const huntPool=()=>QB.filter(q=>q.ex&&q.ex.w&&q.ex.w.word&&q.text.toLowerCase().includes(String(q.ex.w.word).toLowerCase())&&frAllowed(q.act));
function huntView(){
  const pool=huntPool();if(pool.length<3)return `${head("Revise from cards","Word hunt","")}${empty("Not enough lines yet")}`;
  const st=gstate("hunt",()=>({list:shuffle(pool).slice(0,8).map(q=>q.id),i:0,score:0,ans:null}));
  if(st.i>=st.list.length){const t=nb("play.hunt")||{};return `${head("Revise from cards","Word hunt","")}<section class="panel flat rd-end gend"><div class="rd-res"><span class="rd-e" aria-hidden="true">${artOf("game","gap")}</span><p class="big">${st.score} of ${st.list.length}</p><p>All-time: ${t.right||0} of ${t.n||0}. Often more than one word is worth zooming in on. The game picks the one the guide chose.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="hunt">Hunt again</button>${goBtn("games","Games")}</div></div></section>${nowUse("gap")}`}
  const q=QUOTE(st.list[st.i]),w=q.ex.w.word;
  const parts=q.text.split(/(\s+)/);
  return `${head("Revise from cards","Word hunt",`Line ${st.i+1} of ${st.list.length}. Score ${st.score}. Tap the word you would zoom in on.`)}
  <section class="panel flat hunt"><p class="hunt-line" role="group" aria-label="The line, word by word">${q.sd?"<i>":"“"}${parts.map(x=>{if(/^\s+$/.test(x))return x;const clean=x.replace(/[^\p{L}’']/gu,"");const hit=st.ans!=null&&clean.toLowerCase()===w.toLowerCase();
    return `<button type="button" class="hw${hit?" right":st.ans===x?" wrong":""}" data-act="huntPick" data-w="${esc(x)}"${st.ans!=null?" disabled":""}>${esc(x)}</button>`}).join("")}${q.sd?"</i>":"”"}</p>
   ${st.ans!=null?`<div class="gfb" role="status"><p><b>${st.right?"Yes.":"Not quite."}</b> The guide zooms on <b>${esc(w)}</b>${q.ex.w.note?": "+rich(q.ex.w.note):"."}</p><div class="row">${lensBtn(q.id)}</div></div><div class="row"><button type="button" class="btn pri" data-act="huntNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`:""}</section>`}
ACT.huntPick=b=>{const st=GS.hunt;if(st.ans!=null)return;const q=QUOTE(st.list[st.i]),w=q.ex.w.word,clean=b.dataset.w.replace(/[^\p{L}’']/gu,"");st.ans=b.dataset.w;st.right=clean.toLowerCase()===w.toLowerCase();if(st.right)st.score++;
  const t=nb("play.hunt")||{n:0,right:0};nbSet("play.hunt",{n:(t.n||0)+1,right:(t.right||0)+(st.right?1:0)});toastQ(st.right?"right":"wrong");rerender()};
ACT.huntNext=()=>{GS.hunt.i++;GS.hunt.ans=null;rerender()};
