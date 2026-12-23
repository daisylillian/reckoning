/* ================= GAMES =================
   #games (hub) · games.who · games.order · games.ledger · games.interrogate · games.tf · games.review.
   Content: WHOSAID, ORDER, LEDGER, INTERROGATE, TRUEFALSE (docs/CONTENT-SCHEMA.md). Scores and ledger values live under U.notes.play / U.notes.ledger,
   so saved work covers them. Right and wrong answers feed the review queue (U.rc). */
const GS=V.game;
const gamePool=()=>{const l=WHO_L.filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act));return l.length?l:QB.filter(q=>!q.sd&&frAllowed(q.act)).map(q=>q.id)};
const tfOf=t=>({s:pick(t,"s","statement","t","q")||"",a:(()=>{const v=pick(t,"a","answer","ok","truth");return v===true||v==="true"||v==="True"})(),why:pick(t,"why","note","e")||""});
function buildItems(){
  gamePool().forEach(id=>{ITEMS["who."+id]={id:"who."+id,type:"who",q:id}});
  TF_L.forEach((t,i)=>{ITEMS["tf."+i]={id:"tf."+i,type:"tf",i}});
  GAPS.forEach(g=>{if(QUOTE(g.qid)&&QUOTE(g.qid).text.toLowerCase().includes(String(g.word).toLowerCase()))ITEMS["gap."+g.qid]={id:"gap."+g.qid,type:"gap",q:g.qid}});
  PNK.forEach(x=>{if(QUOTE(x.qid))ITEMS["pink."+x.qid]={id:"pink."+x.qid,type:"pink",q:x.qid}});
}
const best=(k,f)=>{const o=nb("play."+k);return o&&o[f]?o[f]:0};
const gameCards=[
 ["review","Review today","Questions that are due, then a few new ones. Ten at most.",()=>true,()=>{const n=dueToday();return n?n+" due":"Nothing due"}],
 ["gap","Fill the gap","A line with one word missing. Pick the word.",()=>GAPS.length>3,()=>{const b=best("gap","best");return b?`Best: ${b}`:""}],
 ["pink","Pink or hard?","Which lighting does this moment belong to?",()=>PNK.length>3,()=>{const b=best("pink","best");return b?`Best: ${b}`:""}],
 ["seat","Seating plan","Who is in the room at four moments of the evening?",()=>!!SET_L,()=>{return ""}],
 ["direct","Direct it","Six choices a director makes, and what each may do.",()=>!!DIR_L,()=>{const n=DIR_L?DIR_L.choices.filter(c=>nb("direct."+c.id)).length:0;return n?n+" of "+DIR_L.choices.length+" made":""}],
 ["grade","Guess the grade","Read a paragraph and say which grade it is.",()=>true,()=>{const s=nb("play.grade");return s&&s.total?s.right+" of "+s.total+" right":""}],
 ["quiz","Which character are you?","Eight small questions. The Inspector is not on offer.",()=>!!WAI,()=>""],
 ["cards","Postcards","A line on the front, a note to your future self on the back.",()=>true,()=>{const n=Object.values(nb("cards")||{}).filter(x=>String(x).trim()).length;return n?n+" written":""}],
 ["who","Who said it?","Read the line, name the speaker.",()=>gamePool().length>1,()=>{const b=best("who","best");return b?`Best: ${b}`:""}],
 ["order","Order the chain","Put Eva’s story in order: as it happened, then as Priestley reveals it.",()=>CHN.length>1||(ORD&&arr(ORD.items).length>1),()=>{const b=best("order","best");return b?`Best: ${b}`:""}],
 ["ledger","The Responsibility ledger","Slide to share out the responsibility, then read it two ways.",()=>true,()=>Object.keys(nb("ledger")||{}).length?"Your ledger is saved":""],
 ["interrogate","Interrogation","The Inspector asks about a line. Answer, then reveal a model.",()=>INT_L.length>0,()=>{const n=Object.keys(nb("interrogate")||{}).length;return n?n+" answered":""}],
 ["tf","True or false","Short claims about the play: spot the false ones.",()=>TF_L.length>0,()=>{const b=best("tf","best");return b?`Best: ${b}`:""}],
 ];
VIEWS.games=(a,b)=>{
  const g=a&&VIEW_GAMES[a];
  if(g){const NU={who:()=>GS.who&&GS.who.i>=GS.who.list.length,tf:()=>GS.tf&&GS.tf.i>=GS.tf.list.length,order:()=>GS.order&&GS.order.checked,ledger:()=>GS.ledger&&GS.ledger.shown,interrogate:()=>GS.int&&GS.int.show};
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
function whoQ(id,ans,act,nextHTML){const q=QUOTE(id);
  return `<figure class="quote game-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>${ans==null&&WHH[id]?`<details class="hint"><summary>A hint</summary><p>${rich(WHH[id])}</p></details>`:""}${choices(whoOptions(id),ans,q.who,act)}
  ${ans!=null?`<div class="gfb" role="status"><p><b>${ans===q.who?"Yes.":"Not quite."}</b> ${esc(whoName(q.who))}, ${esc(actLabel(q.act))}${q.moment?", "+esc(q.moment):""}.</p><div class="row">${lensBtn(id)}${keepBtn(id)}</div></div>${nextHTML||""}`:""}`}
const gstate=(k,init)=>GS[k]||(GS[k]=init());
const VIEW_GAMES={};
VIEW_GAMES.who=()=>{
  const st=gstate("who",()=>({list:shuffle(gamePool()).slice(0,8),i:0,score:0,ans:null}));
  if(st.i>=st.list.length){const b=Math.max(best("who","best"),st.score);return `${gameHead("Who said it?","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>${st.score===st.list.length?"Every one. Now try the Interrogation.":"Wrong answers come back in the review queue."}</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="who">Play again</button>${goBtn("games","All games")}</div></section>`}
  const id=st.list[st.i];
  return `${gameHead("Who said it?",`Question ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}<section class="panel flat">${whoQ(id,st.ans,"whoAns",`<div class="row"><button type="button" class="btn pri" data-act="whoNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`)}</section>`};
ACT.whoAns=b=>{const st=GS.who;if(!st||st.ans!=null)return;const id=st.list[st.i],ok=b.dataset.k===QUOTE(id).who;st.ans=b.dataset.k;if(ok)st.score++;mark("who."+id,ok);rerender()};
ACT.whoNext=()=>{const st=GS.who;st.i++;st.ans=null;if(st.i>=st.list.length){if(st.score===st.list.length&&st.list.length>=8)eggDo("perfect-who");const p=nb("play.who")||{};nbSet("play.who",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};
ACT.gameAgain=b=>{delete GS[b.dataset.k];rerender()};
/* --- Order the chain ---
   ORDER {note, happened[ids], revealed[ids], items[{id, label, clue, when, act, qid}], why}. Without ORDER the game is made from CHAIN. */
function orderItems(){
  if(ORD&&arr(ORD.items).length>1){const hp=arr(ORD.happened).map(String),rv=arr(ORD.revealed).map(String);
    return ORD.items.map((x,i)=>{const id=String(x.id);const n=hp.indexOf(id),r=rv.indexOf(id);
      return {id,label:x.label||"",clue:x.clue||"",when:x.when||"",act:x.act,qid:x.qid,who:x.who||x.id,n:n>=0?n+1:i+1,r:r>=0?r+1:(n>=0?n+1:i+1)}})}
  return CHN.map(c=>({id:String(c.n),label:c.what||"",clue:"",when:c.when||"",act:c.revealed,qid:c.qid,who:c.who,n:+c.n,r:+(c.revealOrder??c.n)}))}
const orderRight=(items,mode)=>items.slice().sort((a,b)=>(mode==="revealed"?a.r-b.r:a.n-b.n));
const orderWho=c=>c.who&&PERSON(c.who)?whoName(c.who):"";
/* both orders at once: a row for each event (in the order it happened), a column for each place in the order Priestley reveals it */
function orderGrid(items){const hp=orderRight(items,"happened"),n=items.length;
  return `<h4 class="lh">Both orders at once</h4>${ORD&&ORD.note?`<p class="note">${rich(ORD.note)}</p>`:""}<div class="matrix-wrap"><table class="ord-grid"><thead><tr><th scope="col">Happened</th>${hp.map((x,i)=>`<th scope="col"><span class="sr">Revealed </span>${i+1}</th>`).join("")}</tr></thead><tbody>${hp.map((c,i)=>`<tr><th scope="row"><span class="chain-no">${i+1}</span> ${esc(c.label)}</th>${hp.map((_,j)=>`<td>${c.r===j+1?`<span aria-label="Revealed ${j+1}">●</span>`:""}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="note">Rows: the order it happened. Columns: the order Priestley reveals it.</p>`}
VIEW_GAMES.order=()=>{
  const items=orderItems();
  const st=gstate("order",()=>({mode:"happened",pool:shuffle(items.map(c=>c.id)),seq:[],checked:false}));
  const by=id=>items.find(c=>c.id===id);
  const right=st.checked?orderRight(items,st.mode):[];
  const score=st.checked?st.seq.filter((id,i)=>right[i].id===id).length:0;
  const label=c=>`<span class="ord-label">${rich(c.label)}</span>${c.clue?` <small class="ord-clue">Clue: ${esc(c.clue)}</small>`:""}`;
  const slot=(id,i)=>{const c=by(id);return `<li class="ord-slot${st.checked?(right[i].id===id?" right":" wrong"):""}"><button type="button" class="ord-item" data-act="ordRemove" data-n="${esc(id)}"${st.checked?" disabled":""}><span class="chain-no">${i+1}</span>${label(c)}</button></li>`};
  return `${gameHead("Order the chain","Tap the events in the order you choose. Tap one you have placed to take it back.")}
  <div class="row"><span class="seg" role="group" aria-label="Order">${segBtns("ordMode",st.mode,[["happened","As it happened"],["revealed","As Priestley reveals it"]])}</span></div>
  <section class="panel flat"><h3 class="lh">Your order</h3><ol class="ord-seq">${st.seq.map(slot).join("")||`<li class="note">Nothing placed yet.</li>`}</ol>
  ${st.checked?`<div class="gfb" role="status"><p><b>${score} of ${items.length} in the right place.</b></p><h4 class="lh">The right order</h4><ol class="ord-right">${right.map((c,i)=>`<li class="ord-ans"><span class="chain-no">${i+1}</span><div><p><b>${rich(c.label)}</b></p><p class="note">${esc(c.when)}${c.act!=null&&c.act!==""?" · "+esc(actLabel(c.act)):""}${orderWho(c)?" · "+esc(orderWho(c)):""}</p>${c.qid&&QUOTE(c.qid)?`<p>${qchip(c.qid)}</p>`:""}</div></li>`).join("")}</ol>${orderGrid(items)}${ORD&&ORD.why?`<h4 class="lh">Why Priestley tells it in this order</h4><p>${rich(ORD.why)}</p>`:""}<div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="order">Try again</button>${st.mode==="happened"?`<button type="button" class="btn" data-act="ordMode" data-v="revealed">Now as Priestley reveals it</button>`:`<button type="button" class="btn" data-act="ordMode" data-v="happened">Now as it happened</button>`}</div></div>`
  :`<h3 class="lh">Still to place</h3><ul class="ord-pool">${st.pool.filter(id=>!st.seq.includes(id)).map(id=>`<li><button type="button" class="ord-item" data-act="ordAdd" data-n="${esc(id)}">${label(by(id))}</button></li>`).join("")}</ul>
  <div class="row"><button type="button" class="btn pri" data-act="ordCheck" ${st.seq.length===items.length?"":"disabled"}>Check my order</button><button type="button" class="btn" data-act="ordClear">Start again</button></div>`}</section>`};
ACT.ordMode=b=>{const items=orderItems();GS.order={mode:b.dataset.v,pool:shuffle(items.map(c=>c.id)),seq:[],checked:false};rerender()};
ACT.ordAdd=b=>{GS.order.seq.push(b.dataset.n);rerender()};
ACT.ordRemove=b=>{const st=GS.order;st.seq=st.seq.filter(n=>n!==b.dataset.n);rerender()};
ACT.ordClear=()=>{GS.order.seq=[];rerender()};
ACT.ordCheck=()=>{const st=GS.order,items=orderItems();st.checked=true;const right=orderRight(items,st.mode);const sc=st.seq.filter((id,i)=>right[i].id===id).length;
  const p=nb("play.order")||{};nbSet("play.order",{best:Math.max(p.best||0,sc),plays:(p.plays||0)+1});save();rerender()};
/* --- the Responsibility ledger ---
   LEDGER[] {id (a person), who (their name), did, power, prompts[], rv[{label,text}], share (the kind of harm)}. Slider values live in U.notes.ledger.<id>. */
function ledgerRows(){const rows=LDG&&arr(LDG.rows||LDG.characters||(Array.isArray(LDG)?LDG:null));
  const norm=(rows||[]).map(r=>typeof r==="string"?{id:r}:r).filter(r=>r&&(r.id||r.who)).map(r=>{const id=String(r.id||r.who);
    return Object.assign({},r,{id,name:r.id&&r.who&&!PERSON(r.who)?r.who:whoName(id),prompts:arr(r.prompts||r.prompt),rv:arr(r.rv||r.readings)})});
  if(norm.length)return norm;
  return SUSPECTS.filter(id=>PERSON(id)).map(id=>({id,name:whoName(id),prompts:[],rv:[]}))}
const ledVal=id=>{const v=nb("ledger."+id);return typeof v==="number"?v:50};
VIEW_GAMES.ledger=()=>{
  const rows=ledgerRows(),ids=rows.map(r=>r.id);
  const st=gstate("ledger",()=>({shown:false}));
  return `${gameHead("The Responsibility ledger",(LDG&&!Array.isArray(LDG)&&pick(LDG,"intro","prompt"))||"How much of Eva Smith’s story does each person carry? Read what each did, slide, then compare.")}
  <section class="panel flat ledger">${rows.map(r=>{const id=r.id;return `<div class="slider-row" data-p="${esc(id)}"><div class="slider-top"><label class="lab" for="led-${esc(id)}">${esc(r.name)}</label><output class="mono" id="out-${esc(id)}">${ledVal(id)}</output></div>${r.did?`<p><b>What they did:</b> ${rich(r.did)}</p>`:""}${r.power?`<p><b>The power they held:</b> ${rich(r.power)}</p>`:""}${r.prompts.length?fold("Questions to ask before you slide",plist(r.prompts)):""}<input type="range" id="led-${esc(id)}" data-in="ledSlide" data-p="${esc(id)}" min="0" max="100" step="5" value="${ledVal(id)}" aria-label="${esc(r.name)}: how responsible, from 0 to 100"></div>`}).join("")}
  <div class="ledger-shares" id="led-bars" aria-live="polite">${ledgerBars(ids)}</div>
  <div class="row"><button type="button" class="btn pri" data-act="ledShow">${st.shown?"Hide the two readings":"Read it two ways"}</button><button type="button" class="btn" data-act="ledReset">Reset the sliders</button></div>
  ${st.shown?`<div class="gfb">${ledgerReadings(rows,ids)}</div>`:""}</section>`};
const ledName=id=>{const r=ledgerRows().find(x=>x.id===id);return r?r.name:whoName(id)};
function ledgerBars(ids){const vals=ids.map(ledVal),tot=vals.reduce((a,b)=>a+b,0)||1;return `<ul class="shares">${ids.map((id,i)=>`<li><span class="share-n">${esc(ledName(id))}</span><span class="share-bar"><i style="width:${Math.round(vals[i]/tot*100)}%"></i></span><span class="mono">${Math.round(vals[i]/tot*100)}%</span></li>`).join("")}</ul><p class="note">Shares of the total you gave out.</p>`}
function ledgerReadings(rows,ids){const vals=ids.map(ledVal),mx=Math.max(...vals),mn=Math.min(...vals);const top=ids.filter((id,i)=>vals[i]===mx),low=ids.filter((id,i)=>vals[i]===mn);
  const sum=mx===mn?`<p>You gave everyone the same, so you have not ranked them.</p>`:`<p>You gave the most to <b>${top.map(ledName).join(" and ")}</b> and the least to <b>${low.map(ledName).join(" and ")}</b>.</p>`;
  const per=rows.filter(r=>r.rv.length||r.share);
  const rs=LDG&&!Array.isArray(LDG)&&arr(LDG.readings);
  return sum+(rs&&rs.length?readingsHTML(rs):"")+(per.length?`<p class="note">The harms are not all of one kind, so a number can start an argument but cannot settle it.</p>`+per.map(r=>`<div class="led-reading"><h4 class="lh">${esc(r.name)}</h4>${r.share?`<p><b>The kind of harm:</b> ${rich(r.share)}</p>`:""}${readingsHTML(r.rv)}</div>`).join(""):(!(rs&&rs.length)?`<p class="note">Two readings are not written yet.</p>`:""))}
IN.ledSlide=t=>{const id=t.dataset.p;nbSet("ledger."+id,+t.value);const o=$("#out-"+id);if(o)o.textContent=t.value;const bars=$("#led-bars");if(bars)bars.innerHTML=ledgerBars(ledgerRows().map(r=>r.id))};
ACT.ledShow=()=>{GS.ledger.shown=!GS.ledger.shown;if(GS.ledger.shown){const ids=ledgerRows().map(r=>r.id),v=ids.map(ledVal);if(ids.length>1&&Object.keys(nb("ledger")||{}).length>0&&v.every(x=>x===v[0]))eggDo("ledger-equal")}rerender()};
ACT.ledReset=()=>{ledgerRows().forEach(r=>nbSet("ledger."+r.id,50));save();rerender()};
/* --- Interrogation --- */
VIEW_GAMES.interrogate=()=>{
  const list=INT_L.filter(x=>QUOTE(x.qid));if(!list.length)return `${gameHead("Interrogation","")}${empty("No questions yet")}`;
  const st=gstate("int",()=>({i:0,show:false}));st.i=Math.min(st.i,list.length-1);const x=list[st.i];
  return `${gameHead("Interrogation","The Inspector does not ask easy questions. Answer in your own words first, then reveal a model.")}
  <section class="panel flat interrogate"><p class="count">Question ${st.i+1} of ${list.length}</p>${qcard(x.qid,{themes:false})}
  <div class="inspector-asks"><span class="mono">The Inspector asks</span><p class="ask">${rich(x.ask||"")}</p></div>
  <label class="lab" for="${fid("notes.interrogate."+x.qid)}">Your answer</label>${ta("notes.interrogate."+x.qid,"Say it in two or three sentences.",4,"Your answer")}
  <div class="row"><button type="button" class="btn pri" data-act="intShow" aria-pressed="${st.show}">${st.show?"Hide the model":"Reveal a model"}</button>${st.i>0?`<button type="button" class="btn" data-act="intGo" data-d="-1">← Previous</button>`:""}${st.i<list.length-1?`<button type="button" class="btn" data-act="intGo" data-d="1">Next →</button>`:""}</div>
  ${st.show?`<div class="gfb"><p class="lab">A model, not the only answer</p><p>${rich(x.model||"")}</p></div>`:""}</section>`};
ACT.intShow=()=>{GS.int.show=!GS.int.show;rerender()};
ACT.intGo=b=>{GS.int.i+=+b.dataset.d;GS.int.show=false;rerender()};
/* --- True or false --- */
VIEW_GAMES.tf=()=>{
  if(!TF_L.length)return `${gameHead("True or false","")}${empty("No statements yet")}`;
  const st=gstate("tf",()=>({list:shuffle(TF_L.map((_,i)=>i)),i:0,score:0,ans:null}));
  if(st.i>=st.list.length){return `${gameHead("True or false","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="tf">Play again</button>${goBtn("games","All games")}</div></section>`}
  const i=st.list[st.i],t=tfOf(TF_L[i]);
  return `${gameHead("True or false",`Statement ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}<section class="panel flat"><p class="tf-s">${rich(t.s)}</p>${choices([["true","True"],["false","False"]],st.ans,String(t.a),"tfAns")}
  ${st.ans!=null?`<div class="gfb" role="status"><p><b>${st.ans===String(t.a)?"Yes.":"Not quite."}</b> It is ${t.a?"true":"false"}. ${rich(t.why)}</p></div><div class="row"><button type="button" class="btn pri" data-act="tfNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`:""}</section>`};
ACT.tfAns=b=>{const st=GS.tf;if(st.ans!=null)return;const i=st.list[st.i],ok=b.dataset.k===String(tfOf(TF_L[i]).a);st.ans=b.dataset.k;if(ok)st.score++;mark("tf."+i,ok);rerender()};
ACT.tfNext=()=>{const st=GS.tf;st.i++;st.ans=null;if(st.i>=st.list.length){const p=nb("play.tf")||{};nbSet("play.tf",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};
/* --- Review queue --- */
VIEW_GAMES.review=()=>{
  const due=dueItems(),weak=notYet();const st=gstate("rev",()=>({ans:null,cur:null}));
  const it=(st.cur&&ITEMS[st.cur])||due[0];
  if(!it)return `${gameHead("Review queue","Questions you miss come back here after a day, then three, then a week.")}<section class="panel flat">${empty("Nothing is due","Play Who said it? or True or false and your wrong answers will wait here.")}${weak.length?`<p class="note">${weak.length} question${weak.length===1?"":"s"} still to master.</p>`:""}</section>`;
  const body=it.type==="who"?whoQ(it.q,st.ans,"revAns",`<div class="row"><button type="button" class="btn pri" data-act="revNext">Next</button></div>`):(()=>{const t=tfOf(TF_L[it.i]);return `<p class="tf-s">${rich(t.s)}</p>${choices([["true","True"],["false","False"]],st.ans,String(t.a),"revAns")}${st.ans!=null?`<div class="gfb"><p><b>${st.ans===String(t.a)?"Yes.":"Not quite."}</b> ${rich(t.why)}</p></div><div class="row"><button type="button" class="btn pri" data-act="revNext">Next</button></div>`:""}`})();
  return `${gameHead("Review queue",`${due.length} due.`)}<section class="panel flat">${body}</section>`};
ACT.revAns=b=>{const st=GS.rev,it=(st.cur&&ITEMS[st.cur])||dueItems()[0];if(!it||st.ans!=null)return;st.cur=it.id;let ok;if(it.type==="who")ok=b.dataset.k===QUOTE(it.q).who;else ok=b.dataset.k===String(tfOf(TF_L[it.i]).a);st.ans=b.dataset.k;mark(it.id,ok);rerender()};
ACT.revNext=()=>{GS.rev.ans=null;GS.rev.cur=null;rerender()};
