/* ================= THE CLASS WORD =================
   Three words on the board give every device in the room the same ten questions, with nothing sent anywhere: the words are the quiz.
   Each word stands for five bits, so three hold what the teacher chose (how far the class has read, what kind of question) and a number that
   picks the ten. The teacher's side is a board in Classroom; the pupil's is games.word (#games.word.port-ring-bell opens it filled in).
   Questions, marking and the review queue are those of Review today (ITEMS, itemHTML), so a missed one comes back in a few days. */
const CW_WORDS="port ring bell lamp hat diary photograph telephone strike wages mirror counter palace brumley knighthood profits engagement door chain duty guilt conscience committee milwards whisky liner cigar curtain fire stairs scandal apron".split(" ");
const CW_KIND=[["mix","A mixture"],["who","Who said it?"],["gap","Fill the gap"],["tf","True or false"]];
const CW_N=10;
/* the number and the words: the mixing step only stops two quizzes in a row from sharing their first two words */
const cwPack=(up,kind,seed)=>{const n=(up<<13|kind<<11|seed)*20077+4711&32767;return [n>>10,n>>5&31,n&31].map(i=>CW_WORDS[i])};
const CW_INV=(()=>{for(let i=1;i<32768;i+=2)if((i*20077&32767)===1)return i})();
const cwRead=s=>{const w=String(s||"").toLowerCase().split(/[^a-z]+/).filter(Boolean);if(w.length!==3)return null;
  const n=w.map(x=>x.length<3?-1:CW_WORDS.findIndex(y=>y.startsWith(x)));if(n.some(x=>x<0))return {bad:w.filter((_,i)=>n[i]<0)};
  const v=Math.imul((n[0]<<10|n[1]<<5|n[2])-4711&32767,CW_INV)&32767;return {up:v>>13,kind:v>>11&3,seed:v&2047,words:n.map(i=>CW_WORDS[i])}};
/* the same ten on every device: a small seeded shuffle over the items in their own order */
function cwList(c){let s=(c.seed+1)*2654435761>>>0;const rnd=()=>{s=s+0x6D2B79F5>>>0;let t=Math.imul(s^s>>>15,s|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296};
  const act=it=>it.type==="tf"?0:+actNo((QUOTE(it.q)||{}).act)||0,kind=CW_KIND[c.kind][0];
  const ok=Object.values(ITEMS).filter(it=>(kind==="mix"?it.type!=="pink":it.type===kind)&&(!c.up||(it.type!=="tf"&&act(it)<=c.up)));
  const by={};ok.map(it=>[rnd(),it]).sort((a,b)=>a[0]-b[0]).forEach(([,it])=>(by[it.type]||(by[it.type]=[])).push(it));
  const out=[],used=new Set(),ks=Object.keys(by).sort();
  for(let i=0;out.length<CW_N&&ks.some(k=>by[k].length);i++){const it=by[ks[i%ks.length]].shift();if(it&&!used.has(it.q||it.id)){used.add(it.q||it.id);out.push(it.id)}}
  return out}
const cwSay=c=>`${CW_KIND[c.kind][1]}, ${c.up?"up to the end of "+actLabel(String(c.up)):"the whole play"}`;

/* ---------- the pupil's side ---------- */
VIEW_GAMES.word=(a,b)=>{
  const st=GS.word;if(b&&!st){const c=cwRead(b);if(c&&!c.bad)GS.word=cwStart(c)}
  const s=GS.word;
  if(!s)return `${gameHead("Class word","Your teacher has three words on the board. Type them and your class gets the same ten questions.")}
   <section class="panel flat cw-in"><label class="lab" for="cw-w">The three words</label><div class="row"><input class="inp cw-f" id="cw-w" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${esc(["ring","port","door"].join(" "))}" data-in="cwType" value="${esc(V.cwT||"")}"><button type="button" class="btn pri" data-act="cwGo">Start</button></div>
   <p class="note" id="cw-msg" role="status">${esc(V.cwMsg||"The first three letters of each word are enough.")}</p></section>`;
  const c=s.c,name=c.words.join(" ");
  if(s.i>=s.list.length)return `${gameHead("Class word","")}<section class="panel flat gend"><p class="cw-words sm">${c.words.map(esc).join(" <i>·</i> ")}</p><p class="big">${s.score} of ${s.list.length}</p><p>${s.wrong.length?`Look again at ${s.wrong.length===1?"this one":"these"} before the next lesson. ${s.wrong.length===1?"It":"They"} will come back in Review today.`:"Every one. Hold it up."}</p>
   ${s.wrong.length?`<ul class="list cw-miss">${s.wrong.map(id=>{const it=ITEMS[id];return `<li>${it.type==="tf"?rich(tfOf(TF_L[it.i]).s)+` <b>${tfOf(TF_L[it.i]).a?"True":"False"}.</b>`:qchip(it.q)+` ${esc(whoName(QUOTE(it.q).who))}, ${esc(actLabel(QUOTE(it.q).act))}`}</li>`}).join("")}</ul>`:""}
   <div class="row"><button type="button" class="btn pri" data-act="cwAgain">Same ten again</button><button type="button" class="btn" data-act="cwNew">New words</button>${goBtn("games","All games")}</div></section>`;
  return `${gameHead("Class word",`Question ${s.i+1} of ${s.list.length}. ${cwSay(c)}.`)}<p class="note cw-now">Playing <b>${esc(name)}</b></p><section class="panel flat">${itemHTML(ITEMS[s.list[s.i]],s,"cwAns",`<div class="row"><button type="button" class="btn pri" data-act="cwNext">${s.i+1>=s.list.length?"See my score":"Next"}</button></div>`)}</section>`};
const cwStart=c=>({c,list:cwList(c),i:0,score:0,ans:null,opts:{},wrong:[]});
IN.cwType=t=>{V.cwT=t.value};
ACT.cwGo=()=>{const c=cwRead(V.cwT);if(!c)V.cwMsg="Type all three words, with a space between them.";else if(c.bad)V.cwMsg="Check “"+c.bad.join("” and “")+"”: it is not one of the words.";else{V.cwMsg="";GS.word=cwStart(c)}rerender()};
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="cw-w"){e.preventDefault();V.cwT=e.target.value;ACT.cwGo()}});
ACT.cwAns=b=>{const st=GS.word;if(!st||st.ans!=null)return;const it=ITEMS[st.list[st.i]],ok=b.dataset.k===itemRight(it);st.ans=b.dataset.k;if(ok)st.score++;else st.wrong.push(it.id);mark(it.id,ok);rerender()};
ACT.cwNext=()=>{const st=GS.word;st.i++;st.ans=null;if(st.i>=st.list.length){bump("word");save()}rerender()};
ACT.cwAgain=()=>{GS.word=cwStart(GS.word.c);rerender()};
ACT.cwNew=()=>{delete GS.word;V.cwT="";rerender()};
gameCards.push(["word","Class word","Three words from the board, and the whole class has the same ten questions.",()=>true,()=>""]);

/* ---------- the teacher's side: a board in Classroom ---------- */
function cwBoard(){const k=Math.max(0,CW_KIND.findIndex(x=>x[0]===V.cwK)),up=k===3?0:Math.min(3,+clsUp()||0);
  if(V.cwS==null)V.cwS=Math.floor(Math.random()*2048);const words=cwPack(up,k,V.cwS),c=cwRead(words.join(" ")),list=cwList(c),n=V.cwAt;
  const kinds=`<span class="seg" role="group" aria-label="Questions">${CW_KIND.map(([v,l],i)=>`<button type="button" data-act="cwKind" data-v="${v}" aria-pressed="${i===k}">${l}</button>`).join("")}</span>`;
  if(n==null)return `<div class="row">${kinds}</div><p class="cw-words">${words.map(esc).join(" <i>·</i> ")}</p><p class="board-big">Open Games, then Class word, and type these three words.</p>
   <p class="note">Ten questions, the same on every screen: ${esc(cwSay(c).replace(/^A /,"a "))}. Nothing is sent or collected, so ask for hands up at eight, nine and ten.</p>
   <p class="row"><button type="button" class="btn pri" data-act="cwAt" data-n="0">Go through the answers</button><button type="button" class="btn" data-act="cwWords">New words</button></p>`;
  const it=ITEMS[list[n]],q=it.type==="tf"?null:QUOTE(it.q),t=it.type==="tf"?tfOf(TF_L[it.i]):null;
  const ask=t?`<p class="board-big">${rich(t.s)}</p><p>${hold(`<b>${t.a?"True":"False"}.</b> ${rich(t.why)}`)}</p>`
   :it.type==="gap"?(()=>{const g=gapOf(it.q),w=gapWord(g),i=q.text.indexOf(w);return `<p class="board-big">“${esc(q.text.slice(0,i))}_____${esc(q.text.slice(i+w.length))}”</p><p>${hold(`<b>${esc(w)}</b>. ${esc(whoName(q.who))}, ${esc(actLabel(q.act))}.`)}</p>`})()
   :`<p class="board-big">Who said it? ${qtext(q)}</p><p>${hold(`<b>${esc(whoName(q.who))}</b>, ${esc(actLabel(q.act))}.`)}</p>`;
  return `<p class="note">${words.map(esc).join(" · ")}. Question ${n+1} of ${list.length}.</p>${ask}<p class="row">${n>0?`<button type="button" class="btn" data-act="cwAt" data-n="${n-1}">← Back</button>`:""}${n<list.length-1?`<button type="button" class="btn pri" data-act="cwAt" data-n="${n+1}">Next →</button>`:""}<button type="button" class="btn" data-act="cwAt" data-n="">Show the words</button></p>`}
BOARDS.splice(1,0,["word","Class word"]);
{const _bb=boardBody;boardBody=k=>k==="word"?cwBoard():_bb(k)}
ACT.cwKind=b=>{V.cwK=b.dataset.v;V.cwAt=null;rerender()};
ACT.cwWords=()=>{V.cwS=Math.floor(Math.random()*2048);rerender()};
ACT.cwAt=b=>{V.cwAt=b.dataset.n===""?null:+b.dataset.n;rerender()};

/* ---------- notes for the teacher on each act, folded under the board (ACT_NOTES, src/content/actnotes.js) ---------- */
{const NT=typeof ACT_NOTES!=="undefined"?arr(ACT_NOTES):[],_c=VIEWS.classroom;
 const one=n=>fold(`<span class="an-a">${esc(actLabel(n.act))}</span> <span class="an-aim">${rich(n.aim,{plain:true})}</span>`,`<div class="an-g"><div><h4 class="lh">Read together</h4><p>${rich(n.read)}</p><h4 class="lh">Before you start</h4><p>${rich(n.care)}</p><h4 class="lh">Questions worth the time</h4>${plist(n.ask)}<p>${goBtn(n.go,n.gl)}</p></div>
  <div><h4 class="lh">What pupils often write</h4><dl class="an-slips">${n.slips.map(s=>`<dt>${rich(s.t)}</dt><dd>${rich(s.fix)}</dd>`).join("")}</dl><h4 class="lh">A shorter way in</h4><p>${rich(n.light)}</p><h4 class="lh">Further</h4><p>${rich(n.far)}</p></div></div>`,{cls:"an"});
 VIEWS.classroom=(a,b)=>{const h=_c(a,b),i=h.lastIndexOf("</section>")+10;return h.slice(0,i)+(NT.length?`<section class="an-sec"><h3 class="lh">Notes for each act</h3><p class="note">Advice from the classroom, for you and not for the board.</p>${NT.map(one).join("")}</section>`:"")+h.slice(i)}}
