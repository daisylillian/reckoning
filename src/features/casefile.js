/* ================= THE CASE FILE =================
   #knows (Who knows what?) · #quotes.echoes · #quotes.newq (Old line, new question) · the plan check under #write.plan
   games.ransom (Anonymous note) · games.board (Case board) · games.blackout · games.poster · games.prints (Fingerprint hunt) · #shelf (Resources)
   The games hub is grouped in three. Content: KNOWS, ECHOES, NEWQ, CASEBOARD, BLACKOUT, POSTER, PRINTS, RESOURCES (src/content/casefile.js).
   Everything kept lives under U.notes (knows, echo, newq, blackout, poster, fp, play.ransom, play.board), so saved work covers it. */
const KN_L=typeof KNOWS!=="undefined"?KNOWS:[],ECH_L=typeof ECHOES!=="undefined"?ECHOES:[],NQ_L=typeof NEWQ!=="undefined"?NEWQ:[];
const CB_L=typeof CASEBOARD!=="undefined"?CASEBOARD:[],BO_L=typeof BLACKOUT!=="undefined"?BLACKOUT:[],PST=typeof POSTER!=="undefined"?POSTER:null;
const FP_L=typeof PRINTS!=="undefined"?PRINTS:[],RES_L=typeof RESOURCES!=="undefined"?RESOURCES:[];
const cfRnd=(n,s)=>{const x=Math.sin(n*12.9898+(s||0)*78.233)*43758.5453;return x-Math.floor(x)};   /* deterministic 0–1 */

/* ---------- routes ---------- */
TABOF.knows="play";TABOF.shelf="book";
SECTION.knows="play";SECTION.shelf="";
PAGE_TITLES.knows="Who knows what?";PAGE_TITLES.shelf="Resources";
{const _p=SUB.play;SUB.play=()=>_p().concat(KN_L.length?[["knows","Who knows what?"]]:[])}
{const _q=SUB.quotes;SUB.quotes=()=>_q().concat(ECH_L.length?[["quotes.echoes","Echoes"]]:[],NQ_L.length?[["quotes.newq","Old line, new question"]]:[])}
ABOUT_LINKS.push(["shelf","Resources","Videos and links your teacher recommends"]);

/* ---------- Who knows what? ---------- */
VIEWS.knows=()=>{
  if(!KN_L.length)return head("The play","Who knows what?","")+empty("Nothing here yet");
  return `${head("The play","Who knows what?","Four moments when the people on stage know different things, and the audience know more than any of them. That gap is dramatic irony, and Priestley uses it to persuade.")}
  ${KN_L.map(k=>panel("kn-"+k.id,`${actLabel(k.act)}: ${k.title}`,knowsHTML(k),{cls:"kn"})).join("")}`};
function knowsHTML(k){
  if(!frAllowed(k.act))return `<p class="note">This moment is in ${esc(actLabel(k.act))}, under wraps while First reading is on.</p>`;
  return `<p class="kn-set">${rich(k.set)}</p>${qcard(k.qid,{themes:false})}
   <ul class="kn-rows">${arr(k.rows).map(r=>`<li class="kn-row" data-who="${esc(r.who)}">${personArt(r.who,"kn-mount")}<div><p class="kn-who">${esc(whoName(r.who))}</p>
    <p class="kn-k"><span class="kn-tag yes">Knows</span> ${rich(r.knows)}</p><p class="kn-k"><span class="kn-tag no">Does not know</span> ${rich(r.not)}</p></div></li>`).join("")}</ul>
   <div class="kn-aud"><p class="lab">What do the audience know that the people on stage do not? Decide, then look.</p>
   <details class="fold kn-reveal"><summary>The audience</summary><div class="fold-body"><p>${rich(k.audience)}</p></div></details></div>
   <p class="lh kn-ask">${rich(k.ask)}</p>${ta("notes.knows."+k.id,"Two or three sentences. Use one short quotation.",3,"Your answer")}`}

/* ---------- Echoes ---------- */
function echoesView(){
  if(!ECH_L.length)return head("Quotes","Echoes","")+empty("Nothing here yet");
  return `${head("Quotes","Echoes","Priestley makes lines answer each other across the play. Read the pair, answer the question, then compare with one reading. A pair of echoes makes a strong paragraph, because it covers the whole play.")}
  ${ECH_L.map(e=>{const A=QUOTE(e.a),B=QUOTE(e.b);if(!A||!B)return "";
   const locked=!frAllowed(A.act)||!frAllowed(B.act);
   return panel("ec-"+e.id,e.title,locked?`<p class="note">This pair reaches ${esc(actLabel(Math.max(+A.act||0,+B.act||0)||3))}, under wraps while First reading is on.</p>`:
    `<div class="echo-pair"><div class="echo-a">${qcard(e.a,{themes:false})}</div><div class="echo-thread" aria-hidden="true"><svg viewBox="0 0 60 40" preserveAspectRatio="none"><path d="M2 20C18 4 42 36 58 20"/></svg></div><div class="echo-b">${qcard(e.b,{themes:false})}</div></div>
    <p class="lh">${rich(e.ask)}</p>${ta("notes.echo."+e.id,"Your answer, in a sentence or two.",2,"Your answer")}
    <details class="fold echo-what"><summary>One reading</summary><div class="fold-body"><p>${rich(e.what)}</p></div></details>`,{cls:"echo"})}).join("")}`}

/* ---------- Old line, new question ---------- */
function nqWords(t){const out=[];let i=0;t.split(/(\s+)/).forEach(p=>{if(p&&!/^\s+$/.test(p))out.push({w:p,s:i,e:i+p.length});i+=p.length});return out}
function nqSugg(n,words){const t=QUOTE(n.qid).text,R=[];arr(n.pick).forEach(p=>{const s=t.indexOf(p);if(s>=0)R.push([s,s+p.length])});return words.map(w=>R.some(([s,e])=>w.s<e&&w.e>s))}
function newqView(){
  const pool=NQ_L.filter(n=>QUOTE(n.qid)&&frAllowed(QUOTE(n.qid).act));
  if(!pool.length)return head("Quotes","Old line, new question","")+empty("Nothing here yet");
  const i=Math.min(+V.nqI||0,pool.length-1),n=pool[i],q=QUOTE(n.qid),words=nqWords(q.text),mine=arr(nb("newq."+n.qid+".w")),shown=!!V.nqShow,sug=nqSugg(n,words);
  return `${head("Quotes","Old line, new question","You know this line. The exam may ask about it in a way you have not practised. Tap the words that answer the new question, then compare.")}
  <section class="panel flat nq"><p class="count">Line ${i+1} of ${pool.length}</p><p class="nq-ask">${rich(n.ask)}</p>
   <figure class="quote nq-q"><blockquote class="q-text"><p>${q.sd?"":"“"}${words.map((w,j)=>`<button type="button" class="nq-w${mine.includes(j)?" on":""}${shown&&sug[j]?" sug":""}" data-act="nqTap" data-j="${j}" aria-pressed="${mine.includes(j)}">${esc(w.w)}</button>`).join(" ")}${q.sd?"":"”"}</p></blockquote>
   <figcaption class="q-meta"><span class="q-who">${esc(whoName(q.who))}</span><span class="q-where">${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</span></figcaption></figure>
   <p class="note">${mine.length?`You picked ${mine.length} word${mine.length===1?"":"s"}.`:"Pick at least one word first."}</p>
   <div class="row"><button type="button" class="btn" data-act="nqShow"${mine.length?"":" disabled"}>${shown?"Hide":"Compare with"} one answer</button>${lensBtn(n.qid)}</div>
   ${shown?`<div class="gfb nq-why" role="status"><p>${rich(n.why)}</p><p class="note">Underlined words are one choice. If you picked others, can you defend them?</p></div>`:""}
   <label class="lab" for="${fid("notes.newq."+n.qid+".s")}">Now answer the new question in one sentence, quoting only the words you picked.</label>${ta("notes.newq."+n.qid+".s","Priestley’s choice of …",2,"Your sentence")}
   <div class="row"><button type="button" class="btn" data-act="nqGo" data-d="-1"${i?"":" disabled"}>Previous</button><button type="button" class="btn pri" data-act="nqGo" data-d="1"${i<pool.length-1?"":" disabled"}>Next line</button></div></section>`}
ACT.nqTap=b=>{const pool=NQ_L.filter(n=>QUOTE(n.qid)&&frAllowed(QUOTE(n.qid).act)),n=pool[Math.min(+V.nqI||0,pool.length-1)];const k="newq."+n.qid+".w",j=+b.dataset.j,m=arr(nb(k)).slice();
  const at=m.indexOf(j);if(at<0)m.push(j);else m.splice(at,1);nbSet(k,m);save();rerender()};
ACT.nqShow=()=>{V.nqShow=!V.nqShow;rerender()};
ACT.nqGo=b=>{V.nqI=Math.max(0,(+V.nqI||0)+(+b.dataset.d));V.nqShow=false;render(false)};
{const _q=VIEWS.quotes;VIEWS.quotes=(a,b)=>a==="echoes"?echoesView():a==="newq"?newqView():_q(a,b)}

/* ---------- Does the plan hold together? (under the essay planner) ---------- */
{const _p=WRITE_VIEWS.plan;WRITE_VIEWS.plan=()=>{
  const qid=wqid(),o=nb("plan2."+qid)||{},first=s=>{s=String(s||"").trim();const m=s.match(/^[\s\S]*?[.!?](\s|$)/);return m?m[0].trim():s};
  const bones=[["stance","Your stance"],["p1","Claim 1"],["p2","Claim 2"],["p3","Claim 3"],["rival","The rival reading"],["end","Where it ends"]].map(([k,h])=>[h,first(o[k])]);
  const any=bones.some(b=>b[1]);
  return _p()+panel("bones","Does the plan hold together?",`<p>Read only your stance and the first sentence of each box. If the argument makes sense without the evidence, the essay will too.</p>
   <div class="row"><button type="button" class="btn" data-act="planBones" aria-pressed="${!!V.planBones}">${V.planBones?"Hide":"Read"} my argument</button></div>
   ${V.planBones?(any?`<ol class="bones">${bones.map(([h,t])=>`<li${t?"":" class=\"gap\""}><span class="lab">${esc(h)}</span> ${t?esc(t):"<i>Nothing yet</i>"}</li>`).join("")}</ol>
    <ul class="list bones-ask"><li>Does every claim answer the question, not just retell the play?</li><li>Do the claims move forward, from one part of the play to another?</li><li>Does the last sentence say something the stance did not?</li></ul>`:`<p class="note">Fill in the boxes above first. This reads what you have saved.</p>`):""}`,{cls:"bones-panel"})}}
ACT.planBones=()=>{V.planBones=!V.planBones;rerender()};

/* ---------- the games hub, grouped ---------- */
const CF_GAMES=[
 ["ransom","Anonymous note","Someone has cut a line out of the newspapers. Who said it?",()=>gamePool().length>3,()=>{const b=best("ransom","best");return b?`Best: ${b}`:""}],
 ["board","Case board","Pin each member of the family to their part in Eva’s story.",()=>CB_L.length>1,()=>{const o=nb("play.board");return o&&o.done?`Closed ${o.done} time${o.done===1?"":"s"}`:""}],
 ["blackout","Blackout","Black out a character’s words until a hidden message is left.",()=>BO_L.length>0,()=>{const n=BO_L.filter(b=>arr(nb("blackout."+b.who)).length).length;return n?n+" on the go":""}],
 ["poster","Make a 1945 poster","A line, a headline and a cut-paper figure. Print it.",()=>!!PST,()=>nb("poster.line")?"Your poster is saved":""],
 ["prints","Fingerprint hunt","Seven prints are hidden around the guide. Find them all for a warrant card.",()=>FP_L.length>0,()=>{const n=fpFound();return n?n+" of "+FP_L.length+" found":""}]];
CF_GAMES.forEach(g=>gameCards.push(g));
const GAME_GROUPS=[
 ["remember","Remember it","Quick recall: the lines, the facts, the order.",["review","word","post","who","gap","prompt","tf","pink","ransom"]],
 ["exam","Get ready for the exam","Choose lines, weigh them up and join them together.",["pack","pick","link","scales","heard","grade"]],
 ["detect","Detective work","Follow the evidence and share out the blame.",["week","board","order","ledger","interrogate","seat","prints"]],
 ["make","Make something","Stage it, design it, black it out, post it.",["direct","poster","blackout","cards","quiz"]]];
/* The hub, Hereafter's way: every game on one screen, in its four groups, as small ticket stubs with the best score. */
{const _g=VIEWS.games;VIEWS.games=(a,b)=>{if(a&&VIEW_GAMES[a])return _g(a,b);
  const stub=k=>{const c=gameCards.find(x=>x[0]===k);if(!c)return "";const [,t,d,ok,stat]=c,on=ok(),s=on?stat():"Needs more content";
   const due=k==="review"&&on&&dueToday()>0,fresh=k==="post"&&epToday()&&!epEnd(epToday());
   return `<button type="button" class="game-card gstub${due?" due":""}" data-go="games.${k}" data-game="${k}" title="${esc(d)}"${on?"":" disabled"}>${artOf("game",k)?`<span class="gc-e" aria-hidden="true">${artOf("game",k)}</span>`:""}<b>${esc(t)}</b><span class="gc-d">${esc(d)}</span>${fresh?`<span class="chip">New today</span>`:s?`<span class="chip">${esc(s)}</span>`:""}</button>`};
  const placed=new Set(GAME_GROUPS.flatMap(g=>g[3])),rest=gameCards.map(c=>c[0]).filter(k=>!placed.has(k));
  const groups=GAME_GROUPS.concat(rest.length?[["more","More","",rest]]:[]);
  return `${head("","Games","Short games, each training something the exam asks for. Wrong answers come back in Review today.")}
  <div class="ghub">${groups.map(([id,t,d,ks])=>`<section class="ghub-g" aria-labelledby="gh-${id}"><h3 class="ghub-h" id="gh-${id}">${esc(t)}</h3>${d?`<p class="ghub-d">${esc(d)}</p>`:""}<div class="ghub-l">${ks.map(stub).join("")}</div></section>`).join("")}</div>${trophyShelf()}`}}
/* The trophy shelf, under the hub: each game you have a score or a saved piece for is pressed here as a stamp, with the seals beside it */
function trophyShelf(){
  const got=gameCards.filter(c=>{try{return c[0]!=="review"&&c[3]()&&c[4]()}catch(e){return false}});
  const sl=typeof sealsEarned==="function"?sealsEarned():[],tot=typeof SEALS!=="undefined"?SEALS.length:0;
  return `<section class="tshelf" aria-labelledby="ts-h"><h3 class="ghub-h" id="ts-h">Your shelf</h3>
   ${got.length?`<ul class="ts-row">${got.map(c=>`<li><button type="button" class="ts-item" data-go="games.${c[0]}"><span class="ts-stamp" aria-hidden="true">${artOf("game",c[0])||""}</span><b>${esc(c[1])}</b><span>${esc(c[4]())}</span></button></li>`).join("")}</ul>`:`<p class="note">Play a game and your best score is pressed here.</p>`}
   ${tot?`<p class="ts-seals"><span>${sl.length} of ${tot} seals${sl.length?": "+sl.slice(-3).map(id=>esc((SEALS.find(x=>x[0]===id)||[])[1]||"")).join(", "):""}.</span> ${goBtn("book","See them all in My notebook","sm")}</p>`:""}</section>`}
SUB.games=()=>{const base=[["games","All games"],["games.review","Review today"]];
  const c=ROUTE.v==="games"&&ROUTE.a&&ROUTE.a!=="review"&&gameCards.find(x=>x[0]===ROUTE.a);return c?base.concat([["games."+c[0],c[1]]]):base};

/* ---------- Anonymous note: a line in cut-out letters ---------- */
const RN_N=8;
function ransomHTML(t,seed){let k=0;
  return `<p class="rn" role="img" aria-label="${esc(t)}">${t.split(/(\s+)/).map(w=>/^\s+$/.test(w)||!w?`<span class="rn-sp"> </span>`:`<span class="rn-w">${[...w].map(ch=>{k++;const r=cfRnd(k,seed),r2=cfRnd(k+40,seed),r3=cfRnd(k+90,seed);
    return `<span class="rn-l rn-f${Math.floor(r*5)} rn-b${Math.floor(r2*5)}" style="--rot:${((r3-.5)*14).toFixed(1)}deg">${esc(ch)}</span>`}).join("")}</span>`).join("")}</p>`}
VIEW_GAMES.ransom=()=>{
  const pool=gamePool().filter(id=>{const q=QUOTE(id);return q&&!q.sd&&q.text.length<=72});
  if(pool.length<4)return `${gameHead("Anonymous note","")}${empty("Not enough lines yet")}`;
  const st=gstate("ransom",()=>({list:shuffle(pool).slice(0,Math.min(RN_N,pool.length)),i:0,score:0,ans:null,seed:Math.floor(Math.random()*999)}));
  if(st.i>=st.list.length){const P=nb("play.ransom")||{};
    return `${gameHead("Anonymous note","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>${st.score===st.list.length?"Every sender found. The Inspector would be proud.":"The ones you missed will come back in Review today."}</p>${P.best?`<p class="note">Your best: ${P.best}.</p>`:""}
    <div class="row"><button type="button" class="btn pri" data-act="rnAgain">Another set of notes</button>${goBtn("games","All games")}</div></section>${nowUse("who")}`}
  const id=st.list[st.i],q=QUOTE(id);
  return `${gameHead("Anonymous note",`Note ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}
  <section class="panel flat rn-game"><div class="rn-paper">${ransomHTML(q.text,st.seed+st.i)}</div>
   ${choices(whoOptions(id).filter(([w])=>w!=="sd"),st.ans,q.who,"rnAns")}
   ${st.ans!=null?`<div class="gfb" role="status"><p><b>${st.ans===q.who?"Yes.":"Not quite."}</b> ${esc(whoName(q.who))}, ${esc(actLabel(q.act))}${q.moment?", "+esc(q.moment):""}.</p><div class="row">${lensBtn(id)}${keepBtn(id)}<button type="button" class="btn pri" data-act="rnNext">${st.i+1>=st.list.length?"See how it went":"Next note"}</button></div></div>`:""}</section>`};
ACT.rnAns=b=>{const st=GS.ransom;if(!st||st.ans!=null)return;const id=st.list[st.i],ok=b.dataset.k===QUOTE(id).who;st.ans=b.dataset.k;if(ok)st.score++;if(ITEMS["who."+id])mark("who."+id,ok);toastQ(ok?"right":"wrong");rerender()};
ACT.rnNext=()=>{const st=GS.ransom;st.i++;st.ans=null;if(st.i>=st.list.length){const P=nb("play.ransom")||{};if(st.score>(+P.best||0))nbSet("play.ransom",{best:st.score});bump("ransom");save()}rerender()};
ACT.rnAgain=()=>{delete GS.ransom;rerender()};

/* ---------- Case board: pin a person to a clue, and the red thread draws itself ---------- */
VIEW_GAMES.board=()=>{
  if(CB_L.length<2)return `${gameHead("Case board","")}${empty("Not enough clues yet")}`;
  const st=gstate("board",()=>({order:shuffle(CB_L.map((c,i)=>i)),pins:{},sel:null,miss:0}));
  const who=[...new Set(CB_L.map(c=>c.who))],done=Object.keys(st.pins).length===CB_L.length;
  return `${gameHead("Case board",done?"Case closed.":"Tap a photograph, then the clue it belongs to. Each pin draws a thread.")}
  <section class="panel flat cb"><div class="cb-board" id="cb-board"><svg class="cb-svg" id="cb-svg" aria-hidden="true"></svg>
   <div class="cb-people" role="group" aria-label="The family">${who.map(w=>{const n=Object.values(st.pins).filter(x=>x===w).length;
     return `<button type="button" class="cb-p${st.sel===w?" on":""}${n?" pinned":""}" data-act="cbSel" data-who="${esc(w)}" data-cb-s="${esc(w)}" aria-pressed="${st.sel===w}">${personArt(w,"cb-mount")}<span>${esc(whoName(w))}</span></button>`}).join("")}</div>
   <div class="cb-clues" role="group" aria-label="The clues">${st.order.map(i=>{const c=CB_L[i],p=st.pins[i];
     return `<button type="button" class="cb-c${p?" pinned":""}" data-act="cbPin" data-i="${i}" data-cb-c="${i}"${p?" disabled":""} style="--tilt:${((cfRnd(i,3)-.5)*5).toFixed(1)}deg"><span class="cb-when">${esc(c.when||"")}</span>${esc(c.clue)}${p?`<span class="cb-tag">${esc(whoName(p))}</span>`:""}</button>`}).join("")}</div>
   ${done?`<p class="cb-stamp" aria-hidden="true">Case closed</p>`:""}</div>
   <p class="note" role="status">${done?`Every thread pinned with ${st.miss} wrong pin${st.miss===1?"":"s"}.`:st.sel?`${esc(whoName(st.sel))} picked. Now tap a clue.`:"Pick a photograph."}</p>
   ${done?`<p>The Inspector’s point is that these are not five separate stories but one «chain of events». Put them in order next, or read the chain.</p>
   <div class="row"><button type="button" class="btn pri" data-act="cbAgain">Shuffle the board</button>${goBtn("games.order","Order the chain")}${goBtn("chain","The chain of events")}</div>`:""}</section>${done?nowUse("order"):""}`};
AFTER.games=a=>{if(a==="board")cbDraw()};
function cbDraw(){const b=$("#cb-board"),svg=$("#cb-svg"),st=GS.board;if(!b||!svg||!st)return;const R0=b.getBoundingClientRect();
  svg.setAttribute("viewBox",`0 0 ${R0.width} ${R0.height}`);
  svg.innerHTML=Object.entries(st.pins).map(([i,w])=>{const s=$(`[data-cb-s="${w}"] .mount`,b)||$(`[data-cb-s="${w}"]`,b),c=$(`[data-cb-c="${i}"]`,b);if(!s||!c)return "";
    const a=s.getBoundingClientRect(),z=c.getBoundingClientRect(),x1=a.left+a.width/2-R0.left,y1=a.top+a.height*.15-R0.top,x2=z.left+z.width/2-R0.left,y2=z.top+10-R0.top;
    const mx=(x1+x2)/2,my=Math.max(y1,y2)+30;return `<path class="cb-th${st.last===i?" new":""}" d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" pathLength="1"/><circle class="cb-pin" cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="4"/><circle class="cb-pin" cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="4"/>`}).join("");st.last=null}
window.addEventListener("resize",()=>{if(ROUTE.v==="games"&&ROUTE.a==="board")cbDraw()});
ACT.cbSel=b=>{const st=GS.board;if(!st)return;st.sel=st.sel===b.dataset.who?null:b.dataset.who;rerender()};
ACT.cbPin=b=>{const st=GS.board;if(!st)return;if(!st.sel){toast("Pick a photograph first");return}const i=+b.dataset.i,c=CB_L[i];
  if(c.who===st.sel){st.pins[i]=st.sel;st.last=String(i);st.sel=null;toastQ("right");
    if(Object.keys(st.pins).length===CB_L.length){const o=nb("play.board")||{};nbSet("play.board",{done:(+o.done||0)+1,best:o.best==null?st.miss:Math.min(o.best,st.miss)});save()}}
  else{st.miss++;toast("That clue is not theirs. Look at the date.")}rerender()};
ACT.cbAgain=()=>{delete GS.board;rerender()};

/* ---------- Blackout: a character's lines from the bank, words blacked out to leave a message ---------- */
const boWho=()=>{const w=V.boWho||(BO_L[0]&&BO_L[0].who);return BO_L.some(b=>b.who===w)?w:(BO_L[0]&&BO_L[0].who)};
const boLines=w=>{const B=BO_L.find(x=>x.who===w)||{},sk=arr(B.skip);return QB.filter(q=>q.who===w&&!q.sd&&!sk.includes(q.id)&&frAllowed(q.act))};
VIEW_GAMES.blackout=()=>{
  if(!BO_L.length)return `${gameHead("Blackout","")}${empty("Nothing here yet")}`;
  const w=boWho(),B=BO_L.find(b=>b.who===w),off=new Set(arr(nb("blackout."+w))),L=boLines(w);
  const left=[];L.forEach(q=>nqWords(q.text).forEach((x,j)=>{if(!off.has(q.id+":"+j))left.push(x.w)}));
  const all=L.reduce((n,q)=>n+nqWords(q.text).length,0);
  return `${gameHead("Blackout","Every word here is one the character really says. Tap words to black them out. What is left should say something new.")}
  <div class="seg bo-who" role="group" aria-label="Whose words">${BO_L.map(b=>`<button type="button" data-act="boWho" data-who="${esc(b.who)}" aria-pressed="${b.who===w}">${esc(whoName(b.who))}</button>`).join("")}</div>
  <section class="panel flat bo" data-print="blackout"><p class="bo-ask">${rich(B.ask)}</p>
   <div class="bo-page">${L.length?L.map(q=>`<p class="bo-line">${nqWords(q.text).map((x,j)=>{const k=q.id+":"+j,o=off.has(k);return `<button type="button" class="bo-w${o?" off":""}" data-act="boTap" data-k="${esc(k)}" aria-pressed="${o}" aria-label="${esc(x.w)}${o?", blacked out":""}">${esc(x.w)}</button>`}).join(" ")}</p>`).join(""):`<p class="note">These lines are under wraps while First reading is on.</p>`}</div>
   <p class="bo-left"><span class="lab">What is left (${left.length} of ${all} words)</span> ${off.size?esc(left.join(" ")):"<i>Nothing blacked out yet.</i>"}</p>
   <div class="row no-print"><button type="button" class="btn" data-act="boAll">Black out everything</button><button type="button" class="btn" data-act="boClear"${off.size?"":" disabled"}>Clear</button><button type="button" class="btn" data-act="printPage" data-what="blackout">Print</button></div></section>
   ${off.size>=Math.max(4,all-12)?`<div class="panel flat"><p class="lh">Why these words?</p>${ta("notes.blackout_why."+w,"One sentence: what does your message reveal about the character?",2,"Why these words")}</div>`:""}`};
ACT.boWho=b=>{V.boWho=b.dataset.who;rerender()};
ACT.boTap=b=>{const w=boWho(),k="blackout."+w,m=arr(nb(k)).slice(),at=m.indexOf(b.dataset.k);if(at<0)m.push(b.dataset.k);else m.splice(at,1);nbSet(k,m);save();rerender()};
ACT.boAll=()=>{const w=boWho();nbSet("blackout."+w,boLines(w).flatMap(q=>nqWords(q.text).map((x,j)=>q.id+":"+j)));save();toast("All blacked out. Tap words to bring them back.");rerender()};
ACT.boClear=()=>{const w=boWho();V.boUndo=[w,arr(nb("blackout."+w))];nbSet("blackout."+w,[]);save();rerender();toastUndo("Cleared","boUndo")};
ACT.boUndo=()=>{if(!V.boUndo)return;nbSet("blackout."+V.boUndo[0],V.boUndo[1]);V.boUndo=null;save();$("#toast").hidden=true;rerender()};

/* ---------- Make a 1945 poster ---------- */
VIEW_GAMES.poster=()=>{
  if(!PST)return `${gameHead("Make a 1945 poster","")}${empty("Nothing here yet")}`;
  const lines=arr(PST.lines).filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act)),o=nb("poster")||{};
  const line=lines.includes(o.line)?o.line:lines[0],pal=arr(PST.palettes).some(p=>p[0]===o.pal)?o.pal:(PST.palettes[0]||["red"])[0];
  const fig=arr(PST.figures).includes(o.fig)?o.fig:PST.figures[0],hd=o.head!=null?o.head:(PST.heads[0]||"");
  const MOT=(typeof ART!=="undefined"&&ART.motif)||{},mk=Object.keys(MOT),mot=o.motif==="cast"||!mk.length?"cast":(MOT[o.motif]?o.motif:mk[0]);
  return `${gameHead("Make a 1945 poster","In 1945 the streets were covered in election posters: big words, two or three colours, one figure. The play opened that year. Make the poster Priestley might have liked.")}
  <section class="panel flat pst-make no-print"><div class="pst-ctl">
   <label class="lab" for="pst-head">Headline</label><input class="inp" id="pst-head" data-in="pstHead" maxlength="40" value="${esc(hd)}" list="pst-heads" autocomplete="off"><datalist id="pst-heads">${arr(PST.heads).map(h=>`<option value="${esc(h)}">`).join("")}</datalist>
   <p class="lab">The line</p><div class="pst-lines" role="group" aria-label="The line">${lines.map(id=>`<button type="button" class="chip" data-act="pstSet" data-k="line" data-v="${id}" aria-pressed="${id===line}">${esc(QUOTE(id).text.length>48?QUOTE(id).text.slice(0,46)+"…":QUOTE(id).text)}</button>`).join("")}</div>
   <p class="lab">Colours</p><div class="seg" role="group" aria-label="Colours">${arr(PST.palettes).map(([k,l])=>`<button type="button" data-act="pstSet" data-k="pal" data-v="${k}" aria-pressed="${k===pal}">${esc(l)}</button>`).join("")}</div>
   ${mk.length?`<p class="lab">Picture</p><div class="pst-mots" role="group" aria-label="Picture">${mk.map(k=>`<button type="button" class="pst-mot" data-act="pstSet" data-k="motif" data-v="${k}" aria-pressed="${k===mot}" title="${esc(MOT[k].name)}"><span aria-hidden="true">${MOT[k].svg}</span><small>${esc(MOT[k].name)}</small></button>`).join("")}<button type="button" class="pst-mot" data-act="pstSet" data-k="motif" data-v="cast" aria-pressed="${mot==="cast"}"><span aria-hidden="true">${personArt(fig,"")}</span><small>One of the cast</small></button></div>`:""}
   ${mot==="cast"?`<p class="lab">Figure</p><div class="seg" role="group" aria-label="Figure">${arr(PST.figures).map(k=>`<button type="button" data-act="pstSet" data-k="fig" data-v="${k}" aria-pressed="${k===fig}">${esc(whoName(k))}</button>`).join("")}</div>`:""}</div>
   ${PST.note?`<p class="note">${rich(PST.note)}</p>`:""}</section>
  <section class="panel flat pst-out" data-print="poster"><figure class="pst" data-pal="${esc(pal)}"><p class="pst-top">An Inspector Calls · 1945</p><h3 class="pst-h" id="pst-h">${esc(hd)}</h3>
   <div class="pst-fig${mot==="cast"?"":" is-mot"}">${mot==="cast"?personArt(fig,"pst-mount"):MOT[mot].svg}</div><blockquote class="pst-q">“${esc(QUOTE(line).text)}”</blockquote><figcaption class="pst-by">${esc(whoName(QUOTE(line).who))}, ${esc(actLabel(QUOTE(line).act))}</figcaption></figure>
   <div class="row no-print"><button type="button" class="btn" data-act="printPage" data-what="poster">Print the poster</button>${lensBtn(line)}</div></section>
  <section class="panel flat no-print"><p class="lh">${rich(PST.why)}</p>${ta("notes.poster.why","Two sentences.",3,"Why this line")}</section>`};
IN.pstHead=t=>{nbSet("poster.head",t.value);saveSoon();const h=$("#pst-h");if(h)h.textContent=t.value};
ACT.pstSet=b=>{nbSet("poster."+b.dataset.k,b.dataset.v);save();rerender()};

/* ---------- the fingerprint hunt ---------- */
const FP_SVG='<svg viewBox="0 0 32 40" aria-hidden="true"><path d="M16 4C9 4 4 10 4 18v6M28 24v-6C28 11 23 4 16 4M8 30v-11c0-5 3.6-9 8-9s8 4 8 9v9M12 34V20c0-2.4 1.8-4 4-4s4 1.6 4 4v12M16 36V21"/></svg>';
const fpFound=()=>FP_L.filter(f=>nb("fp."+f.n)).length;
function fpPlace(){if(!FP_L.length)return;const r=ROUTE;FP_L.forEach(f=>{if(f.route!==r.v||r.a)return;const el=$("#main "+f.sel);if(!el||el.querySelector(".fp"))return;
  const got=!!nb("fp."+f.n),b=document.createElement("button");b.type="button";b.className="fp"+(got?" got":"");b.dataset.act="fpFind";b.dataset.n=f.n;
  b.setAttribute("aria-label",got?"A fingerprint you have already found":"A fingerprint");b.innerHTML=FP_SVG;el.append(" ",b)})}
try{const m=document.getElementById("main");if(m&&window.MutationObserver)new MutationObserver(()=>{try{fpPlace()}catch(e){}}).observe(m,{childList:true})}catch(e){}
ACT.fpFind=b=>{const n=+b.dataset.n;if(nb("fp."+n)){toast("Already dusted for prints.");return}nbSet("fp."+n,new Date().toISOString().slice(0,10));save();b.classList.add("got","new");
  const k=fpFound();if(k===FP_L.length){toastUndo(`All ${k} fingerprints found. Your warrant card is ready.`,"fpGo")}else toast(`Fingerprint ${k} of ${FP_L.length} found.`)};
ACT.fpGo=()=>{$("#toast").hidden=true;go("games.prints")};
VIEW_GAMES.prints=()=>{const k=fpFound(),all=k===FP_L.length&&k>0;
  return `${gameHead("Fingerprint hunt",`${k} of ${FP_L.length} found. Each print is small and faint, on a page of the guide. Tap it to dust it.`)}
  <section class="panel flat"><ol class="fp-list">${FP_L.map(f=>{const g=nb("fp."+f.n);return `<li class="${g?"got":""}"><span class="fp-ic">${FP_SVG}</span><span>${g?`Found on ${esc(PAGE_TITLES[f.route]||f.route)}`:esc(f.hint)}</span></li>`}).join("")}</ol></section>
  ${all?`<section class="panel flat" data-print="warrant"><div class="warrant"><p class="wr-top">Brumley Police</p><h3 class="wr-h">Warrant card</h3><div class="wr-body">${personArt("inspector","wr-mount")}<div>
   <p class="wr-name">${esc(nb("fp.name")||"Your name here")}</p><p>has dusted every room of this guide and found all ${FP_L.length} prints.</p><p class="wr-sig">Inspector Goole</p></div></div></div>
   <div class="row no-print"><label class="lab" for="fp-name">Name on the card</label><input class="inp" id="fp-name" data-in="fpName" maxlength="40" value="${esc(nb("fp.name")||"")}"><button type="button" class="btn" data-act="printPage" data-what="warrant">Print</button></div></section>`
   :`<p class="note">Find all ${FP_L.length} for a warrant card with your name on it.</p>`}`};
IN.fpName=t=>{nbSet("fp.name",t.value);saveSoon();const n=$(".wr-name");if(n)n.textContent=t.value||"Your name here"};

/* ---------- Resources shelf ---------- */
VIEWS.shelf=()=>`${head("Your notebook","Resources","Videos, podcasts and links your teacher recommends. Each opens in a new tab.")}
  ${RES_L.length?`<ul class="shelf">${RES_L.map(r=>`<li class="shelf-item" data-kind="${esc(r.kind||"link")}"><a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>${r.note?`<p class="note">${esc(r.note)}</p>`:""}<span class="chip">${esc(r.kind==="video"?"Video":r.kind==="audio"?"Listen":"Link")}</span></li>`).join("")}</ul>`
   :`<section class="panel flat">${empty("The shelf is empty for now","Your teacher will add videos and links here.")}</section>`}`;
