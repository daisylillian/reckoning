/* ================= VIEWS: My notebook, classroom ================= */
const trailRows=()=>arr(U.notes.trail).map(s=>String(s).split("\t")).filter(x=>x[0]&&x[1]);
const ago=iso=>{const d=Date.now()-new Date(iso).getTime();if(!(d>=0))return "";const m=Math.round(d/6e4);return m<2?"just now":m<60?m+" minutes ago":m<1440?Math.round(m/60)+" hours ago":Math.round(m/1440)+" days ago"};
function keptCard(s){const q=QUOTE(s.id);
  return `<article class="quote kept-card kept" data-q="${esc(s.id)}" data-who="${q?esc(q.who):""}"><blockquote class="q-text"><p>${q?qtext(q):"“"+esc(s.q)+"”"}</p></blockquote><p class="q-meta"><span class="q-who">${q?esc(whoName(q.who)):""}</span><span class="q-where">${q?esc(actLabel(q.act)):""}${s.l?" · "+esc(s.l):""}</span></p>
   <label class="lab" for="${fid("bookNotes."+s.id)}">Your note</label>${ta("bookNotes."+s.id,"Why does this line matter?",2,"Your note on this line")}
   <div class="q-actions">${q?lensBtn(s.id):""}${keepBtn(s.id)}</div></article>`}
const notedEx=()=>{const l=nb("lens")||{};const has=id=>(U.ex&&U.ex[id]&&String(U.ex[id].note||"").trim())||(isObj(l[id])&&Object.keys(l[id]).some(k=>String(l[id][k]||"").trim()));return [...new Set(Object.keys(U.ex||{}).concat(Object.keys(l)))].filter(has)};
const doneSteps=()=>{let n=0;Object.keys(U.steps||{}).forEach(q=>Object.keys(U.steps[q]||{}).forEach(k=>{if(String(U.steps[q][k]||"").trim())n++}));return n};
VIEWS.book=()=>{
  const kept=U.saved.slice().sort((a,b)=>b.t-a.t);const noted=notedEx();const trail=trailRows();
  const acts=ACTL.filter(a=>U.studied["act."+a.n]).length;const looked=Object.keys(nb("seenEx")||{}).length;
  const answered=Object.keys(nb("interrogate")||{}).filter(k=>String((nb("interrogate")||{})[k]||"").trim()).length;
  const ledgerSet=Object.keys(nb("ledger")||{}).length;
  const w=U.words;
  return `${head("Yours","My notebook","What you keep: lines, notes, words and the pages you have been to. It lives in this browser. Save it to a file from Save or move my work, below.")}
  ${panel("kept",`Kept lines (${kept.length})`,kept.length?`<div class="quotes">${kept.map(keptCard).join("")}</div>`:`<p class="note">Nothing kept yet. Press the pin beside a quotation to keep it.</p><p class="row">${goBtn("quotes","Find lines to keep","sm")}</p>`)}
  ${panel("notes","Your notes and drafts",(noted.length||doneSteps()||answered?`<ul class="list">${noted.length?`<li>${noted.length} note${noted.length===1?"":"s"} on quotations: ${noted.slice(0,8).map(id=>`<button type="button" class="qchip" data-act="explode" data-q="${esc(id)}">${QUOTE(id)?esc(QUOTE(id).text.slice(0,36))+"…":esc(id)}</button>`).join(" ")}</li>`:""}${doneSteps()?`<li>${doneSteps()} step${doneSteps()===1?"":"s"} written in Step by step. ${goBtn("steps","Open","sm")}</li>`:""}${answered?`<li>${answered} Interrogation answer${answered===1?"":"s"}. ${goBtn("games.interrogate","Open","sm")}</li>`:""}</ul>`:`<p class="note">Notes you write in Look closer, Step by step and the Interrogation will gather here.</p>`)+(ledgerSet?`<p class="note">Your Responsibility ledger is saved. ${goBtn("games.ledger","Open it","sm")}</p>`:""))}
  ${panel("words",`Terms (${w.length})`,w.length?`<ul class="list words">${w.map((x,i)=>`<li><b>${esc(x.w)}</b> ${esc(x.m)} <button type="button" class="link" data-act="dropWord" data-i="${i}">Remove</button></li>`).join("")}</ul>`:`<p class="note">Press “Keep term” next to a method in Look closer to collect it here.</p>`,{d:2})}
  ${panel("seals","Seals",sealsHTML())}
  ${panel("progress","Your progress",`<ul class="list progress"><li>Acts read: ${acts} of ${ACTL.length}</li><li>Quotations looked closer at: ${looked} of ${QB.filter(q=>q.ex).length}</li><li>Lines kept: ${kept.length}</li><li>Games: ${[["who","Who said it?"],["tf","True or false"],["order","Order the chain"],["gap","Fill the gap"],["pink","Pink or hard?"]].map(([k,l])=>best(k,"best")?l+" best "+best(k,"best"):"").filter(Boolean).join(", ")||"not played yet"}</li><li>Reviews due: ${dueToday()} ${goBtn("games.review","Review today","sm")}</li><li>Reviews finished: ${cnt("review")}</li><li>Edna’s list: ${U.eggs.length} of ${EGGS.length} found ${goBtn("edna","Open","sm")}</li></ul>`)}
  ${panel("trail","Your trail",trail.length?`<ol class="trail">${trail.slice(0,12).map(([k,t,iso])=>`<li><button type="button" class="link" data-go="${esc(k)}">${esc(t)}</button> <span class="note">${esc(ago(iso))}</span></li>`).join("")}</ol>`:`<p class="note">The pages you open will appear here.</p>`)}
  ${panel("mywork","Save or move my work",`<div class="bp-sw"><p>Save everything in this notebook to a file, or bring it back from one. Do this before you clear your browser, and to move to another computer.</p><div class="row"><button type="button" class="btn pri" data-sw-open>Save or move my work</button></div></div>`)}`};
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
    return `<label class="qf-f" for="cls-p"><span class="lab">Question</span><select id="cls-p" data-ch="clsP">${PQL.map(x=>`<option value="${esc(x.id)}"${x.id===p.id?" selected":""}>${esc((x.year||"")+" "+(x.n?"Q"+x.n:"")+": "+x.q.slice(0,60))}</option>`).join("")}</select></label><blockquote class="pq-focus board-big"><p class="pq-q">${rich(p.q)}</p></blockquote><ol class="board-q">${DEC.map((d,i)=>`<li><p>${rich(decItem(d,i).h)}</p><p class="note">${rich(decItem(d,i).t)}</p></li>`).join("")}</ol>`}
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
  if(k==="timer")return `<div class="board-timers">${[1,3,5,10].map(m=>clockHTML("cls"+m,m,m+" minute"+(m>1?"s":""))).join("")}</div>`;
  return ""}
VIEWS.classroom=()=>`${head("In the classroom","Classroom","Big, plain boards for the front of the room. Press Present in the bar for larger text. Answers stay covered until you tap them.")}
  <div class="row cls-tools"><button type="button" class="btn pri" data-act="clsBoardMode">Board mode</button><button type="button" class="btn" data-act="clsFull">Full screen</button><button type="button" class="btn" data-act="clsCopy">Copy text</button><button type="button" class="btn" data-act="printPage" data-what="board">Print</button></div>
  <button type="button" class="btn sm board-exit" data-act="clsBoardMode">Leave board mode</button>
  <div class="row cls-focus" role="group" aria-label="What the boards follow"><span class="lab">Boards follow</span><span class="seg">${segBtns("clsFocusKind",clsFocus().k,[["all","The whole play"],["person","A person"],["act","An act"]])}</span>${clsFocus().k==="person"?`<label class="sr" for="cls-fid">Person</label><select id="cls-fid" data-ch="clsFocusId">${PPL.map(p=>`<option value="${p.id}"${clsFocus().id===p.id?" selected":""}>${esc(p.name)}</option>`).join("")}</select>`:clsFocus().k==="act"?`<label class="sr" for="cls-fid">Act</label><select id="cls-fid" data-ch="clsFocusId">${ACTL.map(a=>`<option value="${a.n}"${String(clsFocus().id)===String(a.n)?" selected":""}>${esc(actLabel(a.n))}</option>`).join("")}</select>`:""}</div>
  <div class="row cls-up" role="group" aria-label="We have read up to"><span class="lab">We have read up to</span><span class="seg">${segBtns("clsUp",clsUp(),[["","The whole play"]].concat(ACTL.filter(a=>actNo(a.n)>0).map(a=>[String(actNo(a.n)),actLabel(a.n)])))}</span></div>
  <div class="row cls-pick" role="group" aria-label="Boards">${BOARDS.map(([k,l])=>`<button type="button" class="tog" data-act="clsPick" data-k="${k}" aria-pressed="${V.cls===k}">${l}</button>`).join("")}<button type="button" class="tog" data-act="tglS" data-k="present" aria-pressed="${!!S.present}">Present</button></div>
  <section class="board" id="board" data-print="bingo" data-board="${esc(V.cls)}" data-focus="${esc(clsFocus().k+(clsFocus().id?"."+clsFocus().id:""))}"${V.cls==="quote"&&V.clsQ&&QUOTE(V.clsQ)?` data-who="${esc(QUOTE(V.clsQ).who)}"`:V.cls==="cold"&&V.clsC?` data-who="${esc(V.clsC)}"`:""}>${boardBody(V.cls)}</section>`;
ACT.clsPick=b=>{V.cls=b.dataset.k;rerender()};
/* Board mode hides everything but the board (Escape or the button leaves it); Full screen asks the browser, and falls back to Board mode */
ACT.clsBoardMode=()=>{if(R.dataset.boardmode!==undefined)delete R.dataset.boardmode;else{R.dataset.boardmode="";toast("Press Escape to leave board mode")}};
ACT.clsFull=()=>{const el=$("#board");const no=()=>toast("Full screen isn’t available here: try Board mode");try{const p=el&&el.requestFullscreen?el.requestFullscreen():null;if(!p)no();else if(p.catch)p.catch(no)}catch(e){no()}};
ACT.clsCopy=()=>{const b=$("#board");if(b)copyText(b.innerText.replace(/\n{3,}/g,"\n\n").trim())};
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&R.dataset.boardmode!==undefined)delete R.dataset.boardmode});
window.addEventListener("hashchange",()=>{if(R.dataset.boardmode!==undefined&&!/^#classroom/.test(location.hash))delete R.dataset.boardmode});
ACT.clsUp=b=>{V.clsUp=b.dataset.v;V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
ACT.clsFocusKind=b=>{V.clsF={k:b.dataset.v,id:b.dataset.v==="person"?"birling":b.dataset.v==="act"?"1":""};V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
CH.clsFocusId=t=>{V.clsF=Object.assign({},clsFocus(),{id:t.value});V.clsDn=null;V.clsH=V.clsD=V.clsX=V.clsQ=V.clsE=null;rerender()};
CH.clsM=t=>{V.clsM=t.value;rerender()};ACT.clsMg=b=>{V.clsMg=b.dataset.v;rerender()};
ACT.bingoTog=b=>{const o=V.bingo.on;o[b.dataset.id]=!o[b.dataset.id];rerender()};
ACT.bingoCall=()=>{const l=QB.filter(q=>q.ex&&arr(q.ex.method).length&&frAllowed(q.act));V.bingo.called=l[Math.floor(Math.random()*l.length)].id;rerender()};
ACT.bingoNew=()=>{V.bingo={card:shuffle(termList()).slice(0,9).map(t=>t.id),on:{},called:null};rerender()};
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

