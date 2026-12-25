/* ================= VIEWS: classroom, and the kept-line card My notebook uses (the page itself is src/features/notebook.js) ================= */
const trailRows=()=>arr(U.notes.trail).map(s=>String(s).split("\t")).filter(x=>x[0]&&x[1]);
const ago=iso=>{const d=Date.now()-new Date(iso).getTime();if(!(d>=0))return "";const m=Math.round(d/6e4);return m<2?"just now":m<60?m+" minutes ago":m<1440?Math.round(m/60)+" hours ago":Math.round(m/1440)+" days ago"};
function keptCard(s){const q=QUOTE(s.id);
  return `<article class="quote kept-card kept" data-q="${esc(s.id)}" data-who="${q?esc(q.who):""}"><blockquote class="q-text"><p>${q?qtext(q):"“"+esc(s.q)+"”"}</p></blockquote><p class="q-meta"><span class="q-who">${q?esc(whoName(q.who)):""}</span><span class="q-where">${q?esc(actLabel(q.act)):""}${s.l?" · "+esc(s.l):""}</span></p>
   <label class="lab" for="${fid("bookNotes."+s.id)}">Your note</label>${ta("bookNotes."+s.id,"Why does this line matter?",2,"Your note on this line")}
   <div class="q-actions">${q?lensBtn(s.id):""}${keepBtn(s.id)}</div></article>`}
ACT.dropWord=b=>{const i=+b.dataset.i;if(U.words[i]){U.words.splice(i,1);save();rerender()}};
ACT.addWord=b=>{const w=b.dataset.w;if(!U.words.some(x=>x.w.toLowerCase()===w.toLowerCase())){U.words.push({w,m:b.dataset.m||"",h:""});save();toast("Added to your terms")}else toast("Already in your terms")};

/* ---------- classroom: boards for the front of the room ---------- */
const BOARDS=[["donow","Do Now"],["quote","A line"],["explode","Explode a line"],["hinge","Hinge question"],["debate","Debate line"],["argue","Argue it"],["cold","Cold call"],["exit","Exit ticket"],["model","Model paragraphs"],["grade","Guess the grade"],["bingo","Bingo"],["chain","The chain"],["pastq","A question"],["timer","Timer"]];
/* the focus: the whole play, one person or one act. The boards that can follow it do. */
const clsFocus=()=>V.clsF||{k:"all",id:""};
/* We have read up to (Hereafter's control): boards never use a line from beyond the act the class has reached */
const clsUp=()=>V.clsUp||"";const upOk=x=>!clsUp()||x==null||x.act==null||actNo(x.act)<=+clsUp();
const inFocus=q=>{if(!upOk(q))return false;const f=clsFocus();return f.k==="all"||(f.k==="person"&&q.who===f.id)||(f.k==="act"&&String(q.act)===String(f.id))};
const tagFocus=x=>{if(!upOk(x))return false;const f=clsFocus();return f.k==="all"||(f.k==="person"&&x.who===f.id)||(f.k==="act"&&String(x.act)===String(f.id))};
const focusName=()=>{const f=clsFocus();return f.k==="person"?whoName(f.id):f.k==="act"?actLabel(f.id):"the whole play"};
const focusQ=ex=>{const l=QB.filter(q=>(!ex||q.ex)&&inFocus(q));if(l.length)return l;const u=QB.filter(q=>(!ex||q.ex)&&upOk(q));return u.length?u:QB.filter(q=>!ex||q.ex)};
/* a Do Now made from the focus: who says it, when, and what happens next */
function clsDoNow(){
  const qs=shuffle(focusQ(false).filter(q=>!q.sd)).slice(0,3).map(q=>({q:`Who says “${q.text}”, and in which act?`,a:`${whoName(q.who)}, ${actLabel(q.act)}.`}));
  const f=clsFocus(),p=f.k==="person"?PERSON(f.id):null,a=f.k==="act"?ACTN(f.id):null;
  const extra=[];
  if(p)extra.push({q:`Say one thing about ${p.name} in a sentence, with a quotation.`,a:p.tag||p.role||""});
  if(a&&arr(a.onstage)[0])extra.push({q:`What happens in ${actLabel(a.n)}, in two sentences?`,a:String(a.reveals||a.turning||"")});
  if(!p&&!a){const d=soonDoNow();return d.slice(0,2).concat(qs).slice(0,5)}
  return qs.concat(extra).slice(0,5)}
/* the timer as a mantel clock: the red slice is the time that is left, and it closes as the minutes go */
function clsDial(){const all=(V.clsTm||5)*60,f=T&&T.id==="cls"?Math.max(0,T.left/all):1,pt=(a,r)=>(100+r*Math.sin(2*Math.PI*a)).toFixed(1)+" "+(100-r*Math.cos(2*Math.PI*a)).toFixed(1);
  const slice=f>.999?`<circle class="cd-r" cx="100" cy="100" r="66"/>`:f>.001?`<path class="cd-r" d="M100 100L${pt(0,66)}A66 66 0 ${f>.5?1:0} 1 ${pt(f,66)}Z"/>`:"";
  return `<svg viewBox="0 0 200 226" aria-hidden="true" focusable="false"><path class="cd-c" d="M14 222V104C14 50 52 12 100 12S186 50 186 104V222Z"/><path class="cd-c" d="M4 212H196V224H4Z"/><circle class="cd-f" cx="100" cy="100" r="76"/>${slice}${Array.from({length:12},(_,i)=>`<path class="cd-k" d="M${pt(i/12,i%3?70:65)}L${pt(i/12,75)}"/>`).join("")}<path class="cd-h" d="M100 100L${pt(f,60)}"/><circle class="cd-h" cx="100" cy="100" r="4"/><path class="cd-d" d="M70 194H130"/></svg>`}
ACT.clsTime=b=>{V.clsTm=+b.dataset.v;if(T&&T.id==="cls")T=null;rerender()};
setInterval(()=>{if(T&&T.id==="cls"&&T.running){const d=$("#cl-dial");if(d)d.innerHTML=clsDial()}},1000);
function boardBody(k){
  if(k==="donow"){const dn=V.clsDn||(V.clsDn=clsDoNow());return `<ol class="board-q">${dn.map(x=>`<li><p>${rich(x.q)}</p>${x.a?`<p>${hold(rich(x.a))}</p>`:""}</li>`).join("")}</ol><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="donow">New Do Now</button></p>`}
  if(k==="quote"){const pool=focusQ(true);const id=V.clsQ&&QUOTE(V.clsQ)?V.clsQ:(pool[0]&&pool[0].id);if(!id)return empty("No quotations yet");
    return `<label class="qf-f" for="cls-q"><span class="lab">Line</span><select id="cls-q" data-ch="clsQ">${pool.map(q=>`<option value="${q.id}"${q.id===id?" selected":""}>${esc((whoName(q.who)+": "+q.text).slice(0,80))}</option>`).join("")}</select></label><figure class="quote board-quote"><blockquote class="q-text"><p>${qtext(QUOTE(id))}</p></blockquote><figcaption class="q-meta"><span class="q-who">${esc(whoName(QUOTE(id).who))}</span><span class="q-where">${esc(actLabel(QUOTE(id).act))}</span></figcaption></figure><p class="row">${lensBtn(id)}<button type="button" class="btn" data-act="clsNew" data-k="quote">A different line</button></p>`}
  if(k==="explode"){const pool=focusQ(true);const id=V.clsE&&QUOTE(V.clsE)&&QUOTE(V.clsE).ex?V.clsE:(pool[0]&&pool[0].id);if(!id)return empty("No quotations yet");
    const q=QUOTE(id),lvl=exLvl(),z=exZoom();
    const lens=LENSES.map(L=>{const m=lensModel(q,L[0]);return `<section class="xp-l" data-lens="${L[0]}" aria-label="${esc(L[1])}"><span class="xp-ic" title="${esc(L[1])}">${lensIcon(L[0])}</span><h4 class="xp-h">${esc(L[1])}</h4><p class="xp-p">${esc(lensAsk(q,L[0]))}</p><p class="xp-core">${esc(L[3])}</p>${m?`<p class="xp-note">${hold(rich(m,{plain:true}))}</p>`:""}</section>`}).join("");
    return `<div class="row"><label class="qf-f" for="cls-e"><span class="lab">Line</span><select id="cls-e" data-ch="clsE">${pool.map(x=>`<option value="${x.id}"${x.id===id?" selected":""}>${esc((whoName(x.who)+": "+x.text).slice(0,80))}</option>`).join("")}</select></label><span class="seg xp-lvls" role="group" aria-label="How much help">${EX_LVLS.map(([v,l])=>`<button type="button" data-act="exLvl" data-v="${v}" aria-pressed="${lvl===v}">${l}</button>`).join("")}</span><span class="seg xp-zoom" role="group" aria-label="Zoom">${segBtns("exZoom",z,[["word","A word"],["passage","The passage"],["whole","The whole text"]])}</span></div>
    <div class="xp board-xp" data-lvl="${lvl}" data-zoom="${z}"><div class="xp-q" data-who="${esc(q.who)}"><blockquote class="ex-q board-big"><p>${exQuoteHTML(q,q.ex)}</p></blockquote></div>${lens}<div class="xp-solo"><p class="note">On their own: the quotation alone. Ask for meaning, imagery, feeling, aims and link, in any order.</p></div></div>
    <p class="note">The answers are covered. Tap one to show it. Not every lens is needed every time.</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="explode">A different line</button>${lensBtn(id)}</p>`}
  if(k==="argue"){const pool=focusQ(true).filter(q=>q.ex.st);if(!pool.length)return empty("No questions to argue yet");const q=V.clsA&&QUOTE(V.clsA)&&QUOTE(V.clsA).ex.st?QUOTE(V.clsA):pool[0];
    return `<p class="board-big">${rich(q.ex.st)}</p><figure class="quote"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>${arr(q.ex.rv).length?`<div class="xb-rv">${arr(q.ex.rv).map(r=>`<div><p class="mono">${esc(r.label||"One reading")}</p><p>${hold(rich(r.text||""))}</p></div>`).join("")}</div>`:""}<p class="row"><button type="button" class="btn" data-act="clsNew" data-k="argue">Another question</button></p>`}
  if(k==="cold"){const f=clsFocus();const p=f.k==="person"&&PERSON(f.id)?PERSON(f.id):V.clsC&&PERSON(V.clsC)?PERSON(V.clsC):PPL[0];if(!p)return empty("No people yet");
    return `<p class="board-big">Tell me one thing about <b>${esc(p.name)}</b>.</p><p>${hold(rich(p.tag||p.role||""))}</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="cold">Next person</button></p>`}
  if(k==="chain")return `<p class="note">Ask: what comes next, and why does Priestley hold it back?</p>${chainWrap()}`;
  if(k==="pastq"){const p=PQ(V.clsP)||PQL[0];if(!p)return empty("No past questions yet");
    return `<label class="qf-f" for="cls-p"><span class="lab">Question</span><select id="cls-p" data-ch="clsP">${(p.made?[p]:[]).concat(PQL).map(x=>`<option value="${esc(x.id)}"${x.id===p.id?" selected":""}>${esc((x.year||"")+(x.n?" Q"+x.n:"")+": "+x.q.slice(0,60))}</option>`).join("")}</select></label>${typeof QMAKE!=="undefined"?`<p class="row"><button type="button" class="btn sm" data-act="clsMake">Make a question</button></p>`:""}<blockquote class="pq-focus board-big">${p.made?`<p class="pq-meta">${pqBadge(p)}</p>`:""}<p class="pq-q">${rich(p.q)}</p></blockquote>${fold("Take the question apart",`<ol class="board-q">${DEC.map((d,i)=>`<li><p>${rich(decItem(d,i).h)}</p><p class="note">${rich(decItem(d,i).t)}</p></li>`).join("")}</ol>`)}`}
  if(k==="hinge"){const pool=HNG.filter(tagFocus);const l=pool.length?pool:HNG;if(!l.length)return empty("No hinge questions yet");const h=l.find(x=>x.id===V.clsH)||l[0];if(!V.clsHo||V.clsHo.k!==h.id)V.clsHo={k:h.id,o:shuffle(h.opts.map((_,i)=>i))};const ho=V.clsHo.o;
    return `<p class="board-big">${rich(h.q)}</p><ol class="hinge-opts" type="A">${ho.map(i=>`<li class="hinge-opt">${esc(h.opts[i])}</li>`).join("")}</ol><p class="note">Everyone answers at once, with a card, a finger or a mini whiteboard. Look at the room before you say anything.</p><p>${hold(`<b>${"ABCD"[ho.indexOf(h.right)]}.</b> ${rich(h.why)}`)}</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="hinge">Another question</button></p>`}
  if(k==="debate"){const pool=CDB.filter(tagFocus);const l=pool.length?pool:CDB;if(!l.length)return empty("No statements yet");const d=l.find(x=>x.id===V.clsD)||l[0];
    return `<p class="board-big">${rich(d.s)}</p><div class="debate-line" aria-hidden="true"><span>Strongly agree</span><span>Agree</span><span>Not sure</span><span>Disagree</span><span>Strongly disagree</span></div><p class="note">Stand on the line. Then give one reason, with a line from the play.</p><div class="xb-rv"><div><p class="mono">Lines that support it</p>${arr(d.for).filter(i=>QUOTE(i)).map(i=>hold(qchip(i))).join(" ")}</div><div><p class="mono">Lines that push back</p>${arr(d.against).filter(i=>QUOTE(i)).map(i=>hold(qchip(i))).join(" ")}</div></div><p class="note">${rich(d.push||"")}</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="debate">Another statement</button></p>`}
  if(k==="exit"){const q=QUOTE(V.clsX)&&inFocus(QUOTE(V.clsX))?QUOTE(V.clsX):shuffle(focusQ(true))[0];if(!q)return empty("No lines yet");V.clsX=q.id;
    return `<p class="board-big">Exit ticket: ${esc(focusName())}</p><ol class="board-q"><li><p>One thing you now know that you did not know at the start.</p></li><li><p>Say what this line shows, in one sentence with a tentative verb (may, suggests):</p><figure class="quote board-quote"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure></li><li><p>One question you still have.</p></li></ol><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="exit">A different line</button>${clockHTML("cls-exit",3,"3 minutes")}</p>`}
  if(k==="model"){const ms=MOD.filter(m=>!isEssay(m)&&m.text);if(!ms.length)return empty("No models yet");const qids=[...new Set(ms.map(m=>m.qid))];const qid=qids.includes(V.clsM)?V.clsM:qids[0];
    const g=+V.clsMg||8,m=ms.find(x=>x.qid===qid&&+x.grade===g)||ms.find(x=>x.qid===qid);const A=annotate(m.text,m.ao),pq=PQ(qid);
    return `<div class="row"><label class="qf-f" for="cls-m"><span class="lab">Question</span><select id="cls-m" data-ch="clsM">${qids.map(i=>`<option value="${esc(i)}"${i===qid?" selected":""}>${esc(PQ(i)?pqLabel(PQ(i)):i)}</option>`).join("")}</select></label><span class="seg" role="group" aria-label="Grade">${GRADES.map(x=>`<button type="button" data-act="clsMg" data-v="${x}" aria-pressed="${+m.grade===x}">Grade ${x}</button>`).join("")}</span></div>${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}<article class="model" data-grade="${esc(m.grade)}"><p class="model-text">${A.html}</p>${A.notes}</article><p class="note">A teaching illustration, not an AQA-marked script.</p>`}
  if(k==="grade"){const ms=gradePool();if(!ms.length)return empty("No models yet");const m=ms[(+V.clsG||0)%ms.length],pq=PQ(m.qid);
    return `${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}<article class="model guess"><p class="model-text">${esc(m.text)}</p></article><p class="note">Vote with fingers: 4, 6, 8 or 9. Then reveal.</p><p>${hold(`<b>Grade ${esc(m.grade)}.</b> ${m.lift?rich(m.lift):""}`)}</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="grade">Another paragraph</button></p>`}
  if(k==="bingo"){const terms=termList(),b=V.bingo&&V.bingo.card?V.bingo:(V.bingo={card:shuffle(terms).slice(0,9).map(t=>t.id),on:{},called:null});
    return `<div class="bingo" role="group" aria-label="Bingo card">${b.card.map(id=>{const t=TERM(id);return `<button type="button" class="bingo-cell${b.on[id]?" on":""}" data-act="bingoTog" data-id="${esc(id)}" aria-pressed="${!!b.on[id]}">${esc((t&&t.term)||id)}</button>`}).join("")}</div>
    <p class="note">Listen to the line. Mark the method on your card if the line uses it.</p>${b.called&&QUOTE(b.called)?`<figure class="quote board-quote"><blockquote class="q-text"><p>${qtext(QUOTE(b.called))}</p></blockquote></figure><p>${hold(arr(QUOTE(b.called).ex.method).map(m=>esc((TERM(m)||{}).term||m)).join(", "))}</p>`:""}
    <p class="row"><button type="button" class="btn pri" data-act="bingoCall">Call a line</button><button type="button" class="btn" data-act="bingoNew">New card</button><button type="button" class="btn" data-act="printPage" data-what="bingo">Print this card</button></p>`}
  if(k==="timer"){const m=V.clsTm||5;return `<div class="cl-time"><div class="cl-dial" id="cl-dial">${clsDial()}</div><div><div class="seg" role="group" aria-label="Minutes">${segBtns("clsTime",m,[1,2,3,5,10,15].map(x=>[x,x+" min"]))}</div>${clockHTML("cls",m,"")}<p class="note">The red shows how much time is left. The clock strikes at the end if Sound is on in Settings.</p></div></div>`}
  return ""}
/* the boards down the side, in the order a lesson uses them. A board added elsewhere (Class word) joins the group its key names here. */
const CLS_GROUPS=[["Start",["donow","word","dip","cold","hinge"],"bell"],["Look at a line",["quote","explode","argue"],"lens"],["Talk",["freeze","debate","stairs","minute","stand","kind","chain","bingo"],"masks"],["Write",["pastq","model","grade"],"nib"],["Finish",["exit","timer"],"clock"]];
const clsSym=k=>{const s=typeof ART!=="undefined"&&ART.symbol&&ART.symbol[k];return s?`<span class="cl-sym" aria-hidden="true">${s}</span>`:""};
const clsNav=()=>{const at=k=>BOARDS.find(x=>x[0]===k),known=CLS_GROUPS.flatMap(g=>g[1]),rest=BOARDS.filter(x=>!known.includes(x[0]));
  const btn=([k,l])=>`<button type="button" class="cl-b" data-act="clsPick" data-k="${k}" aria-pressed="${V.cls===k}">${l}</button>`;
  return `<div class="cl-nav cls-pick" role="group" aria-label="Boards">${CLS_GROUPS.map(([h,ks,sym])=>`<div class="cl-g"><h3 class="cl-h">${clsSym(sym)}${h}</h3><div class="cl-bs">${ks.map(at).filter(Boolean).map(btn).join("")}</div></div>`).join("")}${rest.length?`<div class="cl-g"><div class="cl-bs">${rest.map(btn).join("")}</div></div>`:""}</div>`};
const clsAbout=()=>{const f=clsFocus(),v=f.k==="all"?"all":f.k+"."+f.id,o=(val,l)=>`<option value="${esc(val)}"${val===v?" selected":""}>${esc(l)}</option>`;
  return `<label class="cl-f" for="cls-fid"><span class="lab">Questions about</span><select id="cls-fid" data-ch="clsFocusId">${o("all","The whole play")}<optgroup label="A person">${PPL.map(p=>o("person."+p.id,p.name)).join("")}</optgroup><optgroup label="An act">${ACTL.map(a=>o("act."+a.n,actLabel(a.n))).join("")}</optgroup></select></label>`};
VIEWS.classroom=()=>`${head("In the classroom","Classroom","Choose a board. Answers stay covered until you tap them. Present, at the top, makes the text larger.")}
  <div class="cl">${clsNav()}<div class="cl-r">
  <div class="cl-bar">${clsAbout()}<div class="cl-f cls-up" role="group" aria-label="We have read up to"><span class="lab">We have read up to</span><span class="seg">${segBtns("clsUp",clsUp(),ACTL.filter(a=>actNo(a.n)>0&&a.n!=="end").map(a=>[String(actNo(a.n)),actLabel(a.n)]).concat([["","The end"]]))}</span></div>
  <div class="row cls-tools"><button type="button" class="btn sm pri" data-act="clsBoardMode">Board mode</button><button type="button" class="btn sm" data-act="clsFull">Full screen</button><button type="button" class="btn sm" data-act="clsCopy">Copy text</button><button type="button" class="btn sm" data-act="printPage" data-what="board">Print</button></div></div>
  <button type="button" class="btn sm board-exit" data-act="clsBoardMode">Leave board mode</button>
  <section class="board" id="board" data-print="bingo" data-board="${esc(V.cls)}" data-focus="${esc(clsFocus().k+(clsFocus().id?"."+clsFocus().id:""))}"${V.cls==="quote"&&V.clsQ&&QUOTE(V.clsQ)?` data-who="${esc(QUOTE(V.clsQ).who)}"`:V.cls==="cold"&&V.clsC?` data-who="${esc(V.clsC)}"`:""}><h3 class="cl-t">${esc((BOARDS.find(x=>x[0]===V.cls)||["",""])[1])}</h3>${boardBody(V.cls)}</section></div></div>`;
ACT.clsPick=b=>{V.cls=b.dataset.k;rerender();if(!matchMedia("(min-width:861px)").matches){const c=$("#main .cl-r");if(c)c.scrollIntoView({block:"start"})}};
/* Board mode hides everything but the board (Escape or the button leaves it); Full screen asks the browser, and falls back to Board mode */
ACT.clsBoardMode=()=>{if(R.dataset.boardmode!==undefined)delete R.dataset.boardmode;else{R.dataset.boardmode="";toast("Press Escape to leave board mode")}};
ACT.clsFull=()=>{const el=$("#board");const no=()=>toast("Full screen isn’t available here: try Board mode");try{const p=el&&el.requestFullscreen?el.requestFullscreen():null;if(!p)no();else if(p.catch)p.catch(no)}catch(e){no()}};
ACT.clsCopy=()=>{const b=$("#board");if(b)copyText(b.innerText.replace(/\n{3,}/g,"\n\n").trim())};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&R.dataset.boardmode!==undefined)delete R.dataset.boardmode});
window.addEventListener("hashchange",()=>{if(R.dataset.boardmode!==undefined&&!/^#classroom/.test(location.hash))delete R.dataset.boardmode});
ACT.clsUp=b=>{V.clsUp=b.dataset.v;V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
CH.clsFocusId=t=>{const [k,id]=t.value.split(".");V.clsF={k,id:id||""};V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
CH.clsM=t=>{V.clsM=t.value;rerender()};ACT.clsMg=b=>{V.clsMg=b.dataset.v;rerender()};
ACT.bingoTog=b=>{const o=V.bingo.on;o[b.dataset.id]=!o[b.dataset.id];rerender()};
ACT.bingoCall=()=>{const l=QB.filter(q=>q.ex&&arr(q.ex.method).length&&frAllowed(q.act));V.bingo.called=l[Math.floor(Math.random()*l.length)].id;rerender()};
ACT.bingoNew=()=>{V.bingo={card:shuffle(termList()).slice(0,9).map(t=>t.id),on:{},called:null};rerender()};
/* a practice question put together from parts (qmaker.js), for the board */
ACT.clsMake=()=>{ACT.qmDeal();V.clsP=qmId(V.qm);rerender()};
ACT.clsNew=b=>{const k=b.dataset.k;
  if(k==="donow")V.clsDn=clsDoNow();
  if(k==="quote"){const p=focusQ(true).filter(q=>q.id!==V.clsQ);if(p.length)V.clsQ=p[Math.floor(Math.random()*p.length)].id}
  if(k==="explode"){const p=focusQ(true).filter(q=>q.id!==V.clsE);if(p.length)V.clsE=p[Math.floor(Math.random()*p.length)].id}
  if(k==="hinge"){const l=HNG.filter(tagFocus);const p=(l.length?l:HNG).filter(x=>x.id!==V.clsH);if(p.length)V.clsH=p[Math.floor(Math.random()*p.length)].id}
  if(k==="debate"){const l=CDB.filter(tagFocus);const p=(l.length?l:CDB).filter(x=>x.id!==V.clsD);if(p.length)V.clsD=p[Math.floor(Math.random()*p.length)].id}
  if(k==="exit"){const p=focusQ(true).filter(q=>q.id!==V.clsX);if(p.length)V.clsX=p[Math.floor(Math.random()*p.length)].id}
  if(k==="grade")V.clsG=(+V.clsG||0)+1;
  if(k==="argue"){const p=QB.filter(q=>q.ex&&q.ex.st&&q.id!==V.clsA);if(p.length)V.clsA=p[Math.floor(Math.random()*p.length)].id}
  if(k==="cold"){const p=PPL.filter(x=>x.id!==V.clsC);if(p.length)V.clsC=p[Math.floor(Math.random()*p.length)].id}
  rerender()};
CH.clsQ=t=>{V.clsQ=t.value;rerender()};CH.clsE=t=>{V.clsE=t.value;rerender()};
function boardRefresh(){if(ROUTE.v==="classroom"&&V.cls==="explode")rerender()}
CH.clsP=t=>{V.clsP=t.value;rerender()};

