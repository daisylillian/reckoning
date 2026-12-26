/* ================= GAMES =================
   #games (hub) · games.who · games.order · games.ledger (its own file, ledger.js) · games.interrogate · games.tf · games.review.
   Content: WHOSAID, ORDER, INTERROGATE, TRUEFALSE (docs/CONTENT-SCHEMA.md). Scores and ledger values live under U.notes.play / U.notes.ledger,
   so saved work covers them. Right and wrong answers feed the review queue (U.rc). */
const GS=V.game;
const gamePool=()=>{const l=WHO_L.filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act));return l.length?l:QB.filter(q=>!q.sd&&frAllowed(q.act)).map(q=>q.id)};
const tfOf=t=>({s:pick(t,"s","statement","t","q")||"",a:(()=>{const v=pick(t,"a","answer","ok","truth");return v===true||v==="true"||v==="True"})(),why:pick(t,"why","note","e")||"",pic:t.pic});
function buildItems(){
  gamePool().forEach(id=>{ITEMS["who."+id]={id:"who."+id,type:"who",q:id}});
  TF_L.forEach((t,i)=>{ITEMS["tf."+i]={id:"tf."+i,type:"tf",i}});
  GAPS.forEach(g=>{if(QUOTE(g.qid)&&QUOTE(g.qid).text.toLowerCase().includes(String(g.word).toLowerCase()))ITEMS["gap."+g.qid]={id:"gap."+g.qid,type:"gap",q:g.qid}});
  PNK.forEach(x=>{if(QUOTE(x.qid))ITEMS["pink."+x.qid]={id:"pink."+x.qid,type:"pink",q:x.qid}});
}
const best=(k,f)=>{const o=nb("play."+k);return o&&o[f]?o[f]:0};
const gameCards=[
 ["review","Review today","Questions that are due, then a few new ones. Ten at most.",()=>true,()=>{const n=dueToday();return n?n+" due":"Nothing due"}],
 ["gap","Fill the gap","Four words would fit. Which did Priestley choose, and why?",()=>GAPS.length>3,()=>{const b=best("gap","best");return b?`Best: ${b}`:""}],
 ["pink","Pink or hard?","Which lighting does this moment belong to?",()=>PNK.length>3,()=>{const b=best("pink","best");return b?`Best: ${b}`:""}],
 ["seat","Seating plan","Who is in the room at seven moments of the evening?",()=>!!SET_L,()=>{return ""}],
 ["direct","Direct it","Six choices a director makes, and what each may do.",()=>!!DIR_L,()=>{const n=DIR_L?DIR_L.choices.filter(c=>nb("direct."+c.id)).length:0;return n?n+" of "+DIR_L.choices.length+" made":""}],
 ["grade","Guess the grade","Read a paragraph and say which grade it is.",()=>true,()=>{const s=nb("play.grade");return s&&s.total?s.right+" of "+s.total+" right":""}],
 ["quiz","Which character are you?","Eight small questions. The Inspector is not on offer.",()=>!!WAI,()=>""],
 ["cards","Postcards","A line on the front, a note to your future self on the back.",()=>true,()=>{const n=Object.values(nb("cards")||{}).filter(x=>String(x).trim()).length;return n?n+" written":""}],
 ["who","Who said it?","Read the line, name the speaker.",()=>gamePool().length>1,()=>{const b=best("who","best");return b?`Best: ${b}`:""}],
 ["order","Order the chain","Put Eva’s story in order: as it happened, then as Priestley reveals it.",()=>CHN.length>1||(ORD&&arr(ORD.items).length>1),()=>{const b=best("order","best");return b?`Best: ${b}`:""}],
 ["ledger","The Responsibility ledger","One pound of blame and five people. Share it out, then read it two ways.",()=>true,()=>Object.keys(nb("ledger")||{}).length?"Your ledger is saved":""],
 ["interrogate","Interrogation","The Inspector asks about a line. Answer, then reveal a model.",()=>INT_L.length>0,()=>{const n=Object.keys(nb("interrogate")||{}).length;return n?n+" answered":""}],
 ["tf","True or false","Short claims about the play: spot the false ones.",()=>TF_L.length>0,()=>{const b=best("tf","best");return b?`Best: ${b}`:""}],
 ];
VIEWS.games=(a,b)=>{
  const g=a&&VIEW_GAMES[a];
  if(g){const NU={order:()=>GS.order&&GS.order.done,ledger:()=>GS.ledger&&GS.ledger.shown,interrogate:()=>GS.int&&GS.int.show};
    return g(a,b)+(NU[a]&&NU[a]()?nowUse(a):"")}
  return `${head("An Inspector Calls","Games","Each game is short, and each trains something the exam asks for: knowing who says what, the order of events, and how to argue about blame.")}
  ${panel("games","Choose a game",`<div class="cards games">${gameCards.map(([k,t,d,ok,stat])=>`<button type="button" class="card game-card" data-go="games.${k}"${ok()?"":" disabled"}><b>${esc(t)}</b><span>${esc(d)}</span>${(()=>{const t=ok()?stat():"Needs more content";return t?`<span class="chip">${esc(t)}</span>`:""})()}</button>`).join("")}</div>`)}`};
const gameHead=(t,d)=>head("Games",t,d);
const choices=(opts,chosen,right,act,extra)=>`<div class="choices${opts.some(o=>o[2])?" faces":""}" role="group">${opts.map(([v,l,pic])=>`<button type="button" class="opt${chosen!=null?(v===right?" right":v===chosen?" wrong":""):""}" data-act="${act}" data-k="${esc(v)}"${extra||""}${chosen!=null?" disabled":""}>${pic?`<span class="opt-f" aria-hidden="true">${pic}</span>`:""}<span class="opt-n">${esc(l)}</span></button>`).join("")}</div>`;
/* the portrait on an answer: the same drawing as on the character's own page, without its hidden secret */
const faceArt=id=>personArt(id).replace(/ data-egg="[^"]*"/,"");
/* --- Who said it? --- */
function whoOptions(id){const q=QUOTE(id);const s=new Set(QB.filter(x=>!x.sd).map(x=>x.who));if(q.sd)s.add("sd");
  const order=["inspector","birling","sybil","sheila","gerald","eric","eva","edna","sd"];return order.filter(w=>s.has(w)||SUSPECTS.includes(w)&&PERSON(w)).concat([...s].filter(w=>!order.includes(w))).map(w=>[w,whoName(w),w==="sd"?"":faceArt(w)])}
/* the wall: every speaker's portrait hangs from the picture rail, and the lamp comes on over the right one. Harder takes the portraits down
   and asks for the act as well. */
function whoQ(id,st){const q=QUOTE(id),done=st.log.length>st.i,opts=whoOptions(id).filter(([w])=>w!=="sd"||q.sd).map(([w,l,p])=>[w,l,st.hard?"":p]);
  const acts=st.hard&&st.ans===q.who&&!q.sd;
  return `<figure class="quote game-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>${st.ans==null&&!st.hard&&WHH[id]?`<details class="hint"><summary>A hint</summary><p>${rich(WHH[id])}</p></details>`:""}<div class="rd-wall">${choices(opts,st.ans,q.who,"rdAns")}</div>
  ${acts?`<div class="rd-act"><p class="lh">Yes. In which act?</p>${choices(["1","2","3"].map(n=>[n,actLabel(n)]),done?st.act:null,String(q.act),"rdAct")}</div>`:""}
  ${done?rdFb(st,`${esc(whoName(q.who))}, ${esc(actLabel(q.act))}${q.moment?". "+esc(q.moment)+".":"."}`,lensBtn(id)+keepBtn(id)):""}`}
ACT.rdAct=(b,e)=>{const st=GS[rdKey()];if(!st||st.log.length>st.i)return;st.act=b.dataset.k;rdFinish(st.act===String(QUOTE(ITEMS[st.list[st.i]].q).act),e&&e.detail===0)};
const gstate=(k,init)=>GS[k]||(GS[k]=init());
const VIEW_GAMES={};
rdDef("who",{title:"Who said it?",each:"Line",say:()=>"Read the line and name the speaker.",hard:"No portraits and no hints, and you need the act as well as the speaker.",
  list:()=>shuffle(gamePool()).slice(0,8).map(id=>"who."+id),step:(id,st,ok)=>st.hard&&ok&&!QUOTE(ITEMS[id].q).sd,
  end:(st,all)=>all?(st.hard?"Speaker and act, every time. That is how a paragraph finds its place in the play.":"Every one."):"The ones you missed come back in Review today.",
  more:goBtn("games.interrogate","Interrogation"),onEnd:st=>{if(st.score===st.list.length&&st.list.length>=8)eggDo("perfect-who")}});
ACT.gameAgain=b=>{delete GS[b.dataset.k];rerender()};
/* --- Order the chain ---
   ORDER {note, happened[ids], revealed[ids], items[{id, label, clue, when, act, qid}], why}. Two orders for the five people, and a longer one
   (Harder) made from the Timeline. The pegs hang on one red thread: Check pins what is right and sends the rest back, so you try again with less. */
const ORD_MODES=[["happened","As it happened"],["revealed","As Priestley reveals it"]].concat(typeof TIMELINE!=="undefined"&&arr(TIMELINE).length>6?[["long","Harder: her whole story"]]:[]);
function orderItems(mode){
  if(mode==="long")return TIMELINE.slice(0,-1).map((x,i)=>({id:"t"+i,label:x.what,when:x.when,why:x.why,n:i+1,r:i+1}));
  if(ORD&&arr(ORD.items).length>1){const hp=arr(ORD.happened).map(String),rv=arr(ORD.revealed).map(String);
    return ORD.items.map((x,i)=>{const id=String(x.id);const n=hp.indexOf(id),r=rv.indexOf(id);
      return {id,label:x.label||"",clue:x.clue||"",when:x.when||"",act:x.act,qid:x.qid,who:x.who||x.id,n:n>=0?n+1:i+1,r:r>=0?r+1:(n>=0?n+1:i+1)}})}
  return CHN.map(c=>({id:String(c.n),label:c.what||"",clue:"",when:c.when||"",act:c.revealed,qid:c.qid,who:c.who,n:+c.n,r:+(c.revealOrder??c.n)}))}
const orderRight=(items,mode)=>items.slice().sort((a,b)=>(mode==="revealed"?a.r-b.r:a.n-b.n));
const ordFace=c=>c.who&&PERSON(c.who)?`<span class="ord-f" aria-hidden="true">${faceArt(c.who)}</span>`:"";
/* both orders at once: five faces in each row, and a thread from each to itself. Where two threads cross, Priestley has changed the order. */
function orderCross(items){const n=items.length,x=i=>(i+.5)/n*100,hp=orderRight(items,"happened"),rv=orderRight(items,"revealed");
  const row=(l,h)=>`<ol class="ox-row" aria-label="${h}">${l.map((c,i)=>`<li>${ordFace(c)}<b>${i+1}. ${esc(whoName(c.who))}</b></li>`).join("")}</ol>`;
  return `<div class="ox"><h4 class="lh">As it happened</h4>${row(hp,"As it happened")}<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${hp.map((c,i)=>`<path class="${c.r!==c.n?"moved":""}" d="M${x(i)} 0C${x(i)} 20 ${x(c.r-1)} 20 ${x(c.r-1)} 40"/>`).join("")}</svg>${row(rv,"As Priestley reveals it")}<h4 class="lh">As Priestley reveals it</h4></div>`}
const ordStart=mode=>GS.order={mode,pool:shuffle(orderItems(mode).map(c=>c.id)),seq:orderItems(mode).map(()=>null),pin:{},tries:0,done:false};
VIEW_GAMES.order=()=>{
  const st=GS.order||ordStart("happened"),items=orderItems(st.mode),by=id=>items.find(c=>c.id===id),n=items.length,placed=st.seq.filter(Boolean).length,left=st.pool.filter(id=>!st.seq.includes(id));
  const pinned=Object.keys(st.pin).length,right=orderRight(items,st.mode);
  const card=c=>`${ordFace(c)}<span class="ord-t"><b>${rich(c.label,{plain:true})}</b>${st.done?`<small>${esc(c.when)}${c.act?", told in "+esc(actLabel(c.act)):""}</small>`:c.clue?`<small>${esc(c.clue)}</small>`:""}</span>`;
  const slot=(id,i)=>{const c=id&&by(id);return `<li class="ord-slot${c?" has":""}${c&&st.pin[id]?" pinned":""}"><span class="ord-no" aria-hidden="true">${i+1}</span>${c?`<button type="button" class="ord-item" data-act="ordRemove" data-n="${esc(id)}"${st.pin[id]?" disabled":""} aria-label="${i+1}. ${esc(c.label)}${st.pin[id]?", in the right place":". Take it back"}">${card(c)}</button>`:`<span class="ord-gap">${i===st.seq.indexOf(null)?"Next one goes here":""}</span>`}${c&&st.done&&c.qid&&QUOTE(c.qid)?`<div class="ord-q">${qchip(c.qid)}</div>`:""}${c&&st.done&&c.why?`<p class="note ord-q">${rich(c.why)}</p>`:""}</li>`};
  return `${gameHead("Order the chain","Build Eva’s story from the first event to the last. Tap an event to hang it on the thread.")}
  <div class="row"><span class="seg" role="group" aria-label="Order">${segBtns("ordMode",st.mode,ORD_MODES)}</span></div>
  <section class="panel flat ord${st.done?" done":""}${st.mode==="long"?" long":""}"><div class="ord-l"><h3 class="lh">${st.done?"The chain":"Your order"}</h3><ol class="ord-seq">${st.seq.map(slot).join("")}</ol></div>
  <div class="ord-r">${st.done?`<div role="status"><p class="big">${st.first} of ${n}</p><p>${st.first===n?"Every one in place first time.":st.shown?"Look at the ones that moved, then try again.":`In place first time. You had them all after ${st.tries} checks.`}</p></div>
    ${st.mode==="long"?"":orderCross(items)+(ORD&&ORD.why?`<p>${rich(ORD.why)}</p>`:"")}
    <div class="row">${st.mode==="happened"?`<button type="button" class="btn pri" data-act="ordMode" data-v="revealed">Now as Priestley reveals it</button>`:st.mode==="revealed"&&ORD_MODES[2]?`<button type="button" class="btn pri" data-act="ordMode" data-v="long">Now her whole story</button>`:""}<button type="button" class="btn" data-act="ordMode" data-v="${st.mode}">Try again</button>${goBtn("chain","The chain of events")}</div>`
   :`<h3 class="lh">Still to place</h3>${st.say?`<p class="ord-say" role="status">${esc(st.say)}</p>`:""}<ul class="ord-pool">${left.map(id=>`<li><button type="button" class="ord-item" data-act="ordAdd" data-n="${esc(id)}">${card(by(id))}</button></li>`).join("")}</ul>${left.length?"":`<p class="note">All ${n} are on the thread. Check them, or tap one to take it back.</p>`}
    <div class="row"><button type="button" class="btn pri" data-act="ordCheck"${placed===n?"":" disabled"}>Check my order</button>${st.tries?`<button type="button" class="btn" data-act="ordShow">Show me the order</button>`:""}${placed>pinned?`<button type="button" class="btn" data-act="ordClear">Clear</button>`:""}</div>`}</div></section>`};
ACT.ordMode=b=>{ordStart(b.dataset.v);rerender()};
ACT.ordAdd=b=>{const st=GS.order,i=st.seq.indexOf(null);if(i>=0)st.seq[i]=b.dataset.n;rerender()};
ACT.ordRemove=b=>{const st=GS.order;st.seq=st.seq.map(n=>n===b.dataset.n&&!st.pin[n]?null:n);rerender()};
ACT.ordClear=()=>{const st=GS.order;st.seq=st.seq.map(n=>st.pin[n]?n:null);rerender()};
function ordDone(st){st.done=true;const p=Object.assign({},nb("play.order"));if(st.mode!=="long")p.best=Math.max(p.best||0,st.first);p.plays=(p.plays||0)+1;nbSet("play.order",p);bump("order");save()}
ACT.ordCheck=()=>{const st=GS.order,right=orderRight(orderItems(st.mode),st.mode);let ok=0;
  st.seq.forEach((id,i)=>{if(right[i].id===id){st.pin[id]=1;ok++}});if(!st.tries)st.first=ok;st.tries++;
  if(ok===right.length)ordDone(st);else{st.seq=st.seq.map(id=>st.pin[id]?id:null);st.say=ok?`${ok} of ${right.length} ${ok===1?"is":"are"} in the right place and pinned. Try the rest again.`:"None in the right place yet. What had to happen before Eva could meet Gerald?"}ordShown()};
const ordShown=()=>{rerender();const o=$("#main .ord");if(GS.order.done&&o&&o.getBoundingClientRect().top<150)scrollBy({top:o.getBoundingClientRect().top-210,behavior:"instant"})};
ACT.ordShow=()=>{const st=GS.order;st.shown=true;st.seq=orderRight(orderItems(st.mode),st.mode).map(c=>c.id);st.seq.forEach(id=>st.pin[id]=1);ordDone(st);ordShown()};

/* --- Interrogation: one person across the table from the Inspector, your answer, then a model and two questions to check yours by --- */
const intWho=x=>{const m=/^(?:Mrs Birling|Mr Birling|Miss Birling|Mr Croft|Eric)/.exec(x.ask||"");return m?{"Mrs Birling":"sybil","Mr Birling":"birling","Miss Birling":"sheila","Mr Croft":"gerald",Eric:"eric"}[m[0]]:"inspector"};
VIEW_GAMES.interrogate=()=>{
  const list=INT_L.filter(x=>QUOTE(x.qid)&&qOK(x.qid));if(!list.length)return `${gameHead("Interrogation","")}${empty("No questions yet")}`;
  const st=gstate("int",()=>({i:Math.max(0,list.findIndex(x=>!String(nb("interrogate."+x.qid)||"").trim())),show:false}));st.i=Math.min(st.i,list.length-1);const x=list[st.i],w=intWho(x),q=QUOTE(x.qid),done=y=>!!String(nb("interrogate."+y.qid)||"").trim();
  const you=w==="inspector"?"Now you are the Inspector. Explain your own words.":`You are ${whoName(w)}. Answer as ${/^s/.test(w)?"she":"he"} would, but honestly.`;
  return `${gameHead("Interrogation","Answer in character, then hear what they might say if they were honest.")}
  <section class="panel flat iv"><div class="iv-l"><figure class="iv-fig"><figcaption class="iv-ask"><small>${w==="inspector"?"Someone asks the Inspector":"The Inspector asks"}</small>${rich(x.ask||"")}</figcaption>${typeof ART!=="undefined"&&ART.interview?ART.interview(w):""}</figure>
   <p class="iv-line">${qchip(x.qid)} <span class="note">${esc(actLabel(q.act))}</span></p></div>
  <div class="iv-r"><p class="count">Question ${st.i+1} of ${list.length}</p><label class="lab" for="${fid("notes.interrogate."+x.qid)}">${esc(you)}</label>${ta("notes.interrogate."+x.qid,w==="inspector"?"I chose those words because …":"I said it because … What I see now is …",5,"Your answer")}
   <div class="row"><button type="button" class="btn pri" data-act="intShow" aria-pressed="${st.show}">${st.show?"Hide the answer":"Hear an honest answer"}</button></div>
   ${st.show?`<div class="gfb iv-say"><p class="lab">${esc(whoName(w))}, if ${/^s/.test(w)?"she":"he"} were honest</p><p>${rich(x.model||"")}</p></div>${x.shows?`<p class="iv-shows"><b>For your essay.</b> ${rich(x.shows)}</p>`:""}<p class="note">The honest answer is made up, so never quote it. Did yours pick out a word from the line, and say what it gives away?</p>`:""}
   <nav class="iv-nav" aria-label="Questions">${list.map((y,i)=>`<button type="button" class="${done(y)?"has":""}" data-act="intAt" data-i="${i}"${i===st.i?' aria-current="true"':""} aria-label="Question ${i+1}, ${esc(whoName(intWho(y)))}${done(y)?", answered":""}">${i+1}</button>`).join("")}</nav></div></section>`};
ACT.intShow=()=>{GS.int.show=!GS.int.show;rerender()};
ACT.intAt=b=>{GS.int.i=+b.dataset.i;GS.int.show=false;rerender()};
/* the scene beside a question: k is a moment ("2.2", as in ART.beat) or a context card. The caption waits when it would give the answer away */
const gpOf=qid=>QSC?Object.keys(QSC).find(k=>QSC[k].includes(qid)):"";
const gpCap=k=>{const [n,b]=k.split("."),m=arr(((typeof MOMENTS!=="undefined"?MOMENTS:{})[n]||{}).moments).find(x=>x.beat===b-1);return m?`${esc(actLabel(n))}. ${esc(m.t)}`:""};
const gpHTML=(k,body,cap=true)=>{const svg=!k?"":/^c-/.test(k)?plateArt("ctx."+k,"gp-ctx"):typeof ART!=="undefined"&&ART.beat&&ART.beat[k]||"";
  return svg?`<div class="gp"><figure class="gp-pic"><span aria-hidden="true">${svg}</span>${cap&&gpCap(k)?`<figcaption>${gpCap(k)}</figcaption>`:""}</figure><div class="gp-in">${body}</div></div>`:body};
/* --- True or false: a false statement is struck out in red pencil. Harder: put it right in your own words before you see ours --- */
function tfQ(i,st){const t=tfOf(TF_L[i]),done=st.log.length>st.i,fix=done&&st.hold;
  return `${gpHTML(t.pic,`<div class="tf-card${done?(t.a?" true":" false"):""}"><p class="tf-s"><span>${rich(t.s)}</span></p>${done&&!fix?`<p class="tf-why">${rich(t.why)}</p>`:""}</div>`,done)}
  ${choices([["true","True"],["false","False"]],st.ans,String(t.a),"rdAns")}
  ${fix?`<div class="gfb rd-fb" role="status"><p><b>Yes, it is false.</b> Now put it right.</p><label class="sr" for="tf-fix">The true version</label><textarea class="inp" id="tf-fix" rows="2" data-in="rdType" placeholder="Write the true version in one sentence.">${esc(st.typed||"")}</textarea><div class="row"><button type="button" class="btn pri" data-act="tfShow">Compare with ours</button></div></div>`
   :done?rdFb(st,`It is ${t.a?"true":"false"}.${st.typed?` You wrote: <i>${esc(st.typed)}</i>`:""}`):""}`}
ACT.tfShow=()=>{const st=GS[rdKey()];if(st){st.hold=null;rerender()}};
rdDef("tf",{title:"True or false",each:"Statement",say:()=>"Which of these would be wrong in an essay?",hard:"When a statement is false, you put it right in your own words before you see ours.",
  list:()=>shuffle(TF_L.map((_,i)=>"tf."+i)).slice(0,10),onAns:(ok,st,id)=>{if(ok&&st.hard&&!tfOf(TF_L[ITEMS[id].i]).a)st.hold="fix"}});
