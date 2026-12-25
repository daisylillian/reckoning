/* ================= THE NEWER GAMES =================
   games.review (Review today) · games.gap (Fill the gap) · games.pink (Pink or hard?) · games.seat (Seating plan) · games.direct (Direct it)
   games.grade (Guess the grade) · games.quiz (Which character are you?) · games.cards (Postcards).
   Content: GAPS, PINKHARD, SEATING, DIRECT, WHOAMI (src/content/playgames.js). Scores and choices live under U.notes.play / U.notes.direct / U.notes.cards,
   so saved work covers them. Right and wrong answers feed the review queue (U.rc). Each game ends with “Now use it”: one sentence of the pupil’s own. */
const qOK=id=>{const q=QUOTE(id);return !!q&&frAllowed(q.act)};
const gapPool=()=>GAPS.filter(g=>qOK(g.qid)&&QUOTE(g.qid).text.toLowerCase().includes(String(g.word).toLowerCase()));
const gapWord=g=>{const t=QUOTE(g.qid).text,i=t.toLowerCase().indexOf(String(g.word).toLowerCase());return t.slice(i,i+g.word.length)};
const gapOf=qid=>gapPool().find(g=>g.qid===qid)||GAPS.find(g=>g.qid===qid);
function gapOptions(g,store){const k=g.qid;if(store&&store[k])return store[k];
  const w=gapWord(g),others=shuffle(GAPS.filter(x=>x.qid!==k&&QUOTE(x.qid)&&x.word.toLowerCase()!==w.toLowerCase()&&QUOTE(x.qid).text.toLowerCase().includes(x.word.toLowerCase())).map(gapWord));
  const seen=new Set([w.toLowerCase()]),d=[];others.forEach(x=>{const l=x.toLowerCase();if(d.length<3&&!seen.has(l)){seen.add(l);d.push(x)}});
  const o=shuffle([w].concat(d)).map(x=>[x,x]);if(store)store[k]=o;return o}
function gapQ(qid,ans,act,nextHTML,store){
  const g=gapOf(qid),q=QUOTE(qid),w=gapWord(g),t=q.text,i=t.toLowerCase().indexOf(w.toLowerCase());
  const line=esc(t.slice(0,i))+(ans!=null?`<span class="gap-fill ${ans===w?"right":"wrong"}">${esc(w)}</span>`:`<span class="gap-blank" aria-label="a missing word">_____</span>`)+esc(t.slice(i+w.length));
  return `<figure class="quote game-q gap-q"><blockquote class="q-text"><p>${q.sd?"<i>":"“"}${line}${q.sd?"</i>":"”"}</p></blockquote><figcaption class="q-meta"><span class="q-who">${esc(whoName(q.who))}</span><span class="q-where">${esc(actLabel(q.act))}</span></figcaption></figure>
  ${choices(gapOptions(g,store),ans,w,act)}
  ${ans!=null?`<div class="gfb" role="status"><p><b>${ans===w?"Yes.":"Not quite."}</b> The missing word is <b>${esc(w)}</b>. ${esc(whoName(q.who))}, ${esc(actLabel(q.act))}. What does that one word do?</p><div class="row">${lensBtn(qid)}${keepBtn(qid)}</div></div>${nextHTML||""}`:""}`}
function pinkQ(qid,ans,act,nextHTML){
  const p=PNK.find(x=>x.qid===qid),q=QUOTE(qid);
  return `<figure class="quote game-q pink-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote><figcaption class="q-meta"><span class="q-who">${esc(whoName(q.who))}</span><span class="q-where">${esc(actLabel(q.act))}</span></figcaption></figure>
  <p class="note">Which lighting does this moment belong to? The stage direction asks for “pink and intimate” until the Inspector arrives, and “brighter and harder” after.</p>
  ${choices([["pink","Pink and intimate"],["hard","Brighter and harder"]],ans,p.side,act)}
  ${ans!=null?`<div class="gfb" role="status"><p><b>${ans===p.side?"Yes.":"Not quite."}</b> ${rich(p.why)} <span class="note">A director may realise the lighting differently.</span></p><div class="row">${lensBtn(qid)}</div></div>${nextHTML||""}`:""}`}

/* ---------- Review today: what is due first, then a few new things, ten at most ---------- */
const REVIEW_MAX=10,REVIEW_NEW=5;
function newItemPool(){return Object.keys(ITEMS).filter(id=>!U.rc[id]&&ITEMS[id]&&itemOK(ITEMS[id]))}
function itemOK(it){if(it.type==="who"||it.type==="gap"||it.type==="pink")return qOK(it.q);return true}
function revBuild(){
  const due=shuffle(dueItems().filter(itemOK)).slice(0,REVIEW_MAX).map(x=>x.id);
  const fresh=shuffle(newItemPool()).slice(0,Math.max(0,Math.min(REVIEW_NEW,REVIEW_MAX-due.length))).map(x=>x);
  return {list:due.concat(fresh),dueN:due.length,i:0,score:0,ans:null,opts:{},wrong:[]}}
function itemRight(it){
  if(it.type==="who")return QUOTE(it.q).who;
  if(it.type==="tf")return String(tfOf(TF_L[it.i]).a);
  if(it.type==="gap")return gapWord(gapOf(it.q));
  if(it.type==="pink")return PNK.find(x=>x.qid===it.q).side;
  return ""}
function itemHTML(it,st,act,nextHTML){
  if(it.type==="who")return whoQ(it.q,st.ans,act,nextHTML);
  if(it.type==="gap")return gapQ(it.q,st.ans,act,nextHTML,st.opts);
  if(it.type==="pink")return pinkQ(it.q,st.ans,act,nextHTML);
  const t=tfOf(TF_L[it.i]);return `<p class="tf-s">${rich(t.s)}</p>${choices([["true","True"],["false","False"]],st.ans,String(t.a),act)}${st.ans!=null?`<div class="gfb"><p><b>${st.ans===String(t.a)?"Yes.":"Not quite."}</b> ${rich(t.why)}</p></div>${nextHTML||""}`:""}`}
VIEW_GAMES.review=()=>{
  const st=gstate("rev",()=>revBuild());
  if(!st.list.length)return `${gameHead("Review today","Questions you miss come back after a day, then three, then a week.")}<section class="panel flat">${empty("Nothing is due, and nothing new is open","Play Who said it? or Fill the gap, and anything you miss will wait here.")}</section>`;
  if(st.i>=st.list.length){
    return `${gameHead("Review today","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>${st.wrong.length?`${st.wrong.length} will be back tomorrow, while they are still fresh.`:"Every one. Come back tomorrow and the hard ones will be waiting."}</p>
    <div class="row"><button type="button" class="btn pri" data-act="revAgain">Another round</button>${goBtn("games","All games")}${goBtn("book","My notebook")}</div></section>${nowUse("review")}`}
  const it=ITEMS[st.list[st.i]];
  return `${gameHead("Review today",`Question ${st.i+1} of ${st.list.length}. ${st.dueN>st.i?"Due today.":"New today."}`)}<section class="panel flat">${itemHTML(it,st,"revAns",`<div class="row"><button type="button" class="btn pri" data-act="revNext">${st.i+1>=st.list.length?"See how it went":"Next"}</button></div>`)}</section>`};
ACT.revAns=b=>{const st=GS.rev;if(!st||st.ans!=null)return;const it=ITEMS[st.list[st.i]];const ok=b.dataset.k===itemRight(it);st.ans=b.dataset.k;if(ok)st.score++;else st.wrong.push(it.id);mark(it.id,ok);toastQ(ok?"right":"wrong");rerender()};
ACT.revNext=()=>{const st=GS.rev;st.i++;st.ans=null;if(st.i>=st.list.length){bump("review");save();toastQ("review")}rerender()};
ACT.revAgain=()=>{delete GS.rev;rerender()};

/* ---------- Fill the gap ---------- */
VIEW_GAMES.gap=()=>{
  const pool=gapPool();if(pool.length<4)return `${gameHead("Fill the gap","")}${empty("Not enough lines yet")}`;
  const st=gstate("gap",()=>({list:shuffle(pool).slice(0,8).map(g=>g.qid),i:0,score:0,ans:null,opts:{}}));
  if(st.i>=st.list.length){const p=nb("play.gap")||{};return `${gameHead("Fill the gap","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>${p.best?`Your best is ${p.best}. `:""}One word can carry a whole idea: look back at the ones you missed.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="gap">Play again</button>${goBtn("games","All games")}</div></section>${nowUse("gap")}`}
  const id=st.list[st.i];
  return `${gameHead("Fill the gap",`Line ${st.i+1} of ${st.list.length}. Score ${st.score}. Pick the word that has been taken out.`)}<section class="panel flat">${gapQ(id,st.ans,"gapAns",`<div class="row"><button type="button" class="btn pri" data-act="gapNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`,st.opts)}</section>`};
ACT.gapAns=b=>{const st=GS.gap;if(!st||st.ans!=null)return;const g=gapOf(st.list[st.i]),ok=b.dataset.k===gapWord(g);st.ans=b.dataset.k;if(ok)st.score++;mark("gap."+g.qid,ok);bump("gap");toastQ(ok?"right":"wrong");rerender()};
ACT.gapNext=()=>{const st=GS.gap;st.i++;st.ans=null;if(st.i>=st.list.length){const p=nb("play.gap")||{};nbSet("play.gap",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};

/* ---------- Pink or hard? ---------- */
const pinkPool=()=>PNK.filter(x=>qOK(x.qid));
VIEW_GAMES.pink=()=>{
  const pool=pinkPool();if(pool.length<4)return `${gameHead("Pink or hard?","")}${empty("Not enough moments yet")}`;
  const st=gstate("pink",()=>({list:shuffle(pool).slice(0,10).map(x=>x.qid),i:0,score:0,ans:null}));
  if(st.i>=st.list.length){return `${gameHead("Pink or hard?","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>The light turns at the doorbell. Everything said before it belongs to the pink room, and the rest to the hard one.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="pink">Play again</button>${goBtn("games","All games")}</div></section>${nowUse("pink")}`}
  const id=st.list[st.i];
  return `${gameHead("Pink or hard?",`Moment ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}<section class="panel flat">${pinkQ(id,st.ans,"pinkAns",`<div class="row"><button type="button" class="btn pri" data-act="pinkNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`)}</section>`};
ACT.pinkAns=b=>{const st=GS.pink;if(!st||st.ans!=null)return;const id=st.list[st.i],ok=b.dataset.k===PNK.find(x=>x.qid===id).side;st.ans=b.dataset.k;if(ok)st.score++;mark("pink."+id,ok);toastQ(ok?"right":"wrong");rerender()};
ACT.pinkNext=()=>{const st=GS.pink;st.i++;st.ans=null;if(st.i>=st.list.length){bump("pink");const p=nb("play.pink")||{};nbSet("play.pink",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};

/* ---------- Seating plan: who is in the room? ---------- */
const SEAT_WHO=["birling","sybil","sheila","gerald","eric","inspector"];
VIEW_GAMES.seat=()=>{
  if(!SET_L||!arr(SET_L.moments).length)return `${gameHead("Seating plan","")}${empty("No moments yet")}`;
  const ms=SET_L.moments.filter(m=>frAllowed(m.act)),st=gstate("seat",()=>({i:0,pick:{},checked:false,score:0}));
  if(!ms.length)return `${gameHead("Seating plan","")}${empty("Mark an act as read to open this game")}`;
  if(st.i>=ms.length){return `${gameHead("Seating plan","")}<section class="panel flat gend"><p class="big">${st.score} of ${ms.length}</p><p>${rich(SET_L.note||"")}</p>
   <label class="lab" for="${fid("notes.seat.note")}">Where would you seat them?</label>${ta("notes.seat.note","One sentence for a director.",3,"Where would you seat them")}
   <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="seat">Play again</button>${goBtn("games","All games")}</div></section>${nowUse("seat")}`}
  const m=ms[st.i],on=st.pick;
  const right=m.present,ok=st.checked&&SEAT_WHO.every(w=>!!on[w]===right.includes(w));
  return `${gameHead("Seating plan",`Moment ${st.i+1} of ${ms.length}. Score ${st.score}. ${SET_L.intro||""}`)}<section class="panel flat">
  <h3 class="lh">${esc(m.title)} <span class="chip">${esc(actLabel(m.act))}</span></h3>
  <div class="tb-room"><div class="seat-plan" role="group" aria-label="Who is in the room">${typeof ART!=="undefined"&&ART.laid?ART.laid()+ART.laid(true):""}${SEAT_WHO.map(w=>{const sel=!!on[w],bad=st.checked&&sel!==right.includes(w);
   return `<button type="button" class="seat seat-${w}${sel?" on":""}${st.checked?(bad?" wrong":" right"):""}" data-act="seatTog" data-w="${w}" aria-pressed="${sel}"${st.checked?" disabled":""}>${personArt(w)}<span>${esc(whoName(w))}</span><small>${st.checked&&bad?(sel?"Not in the room":"Was in the room"):sel?"In the room":w==="inspector"?"By the door?":"Empty chair"}</small></button>`}).join("")}</div>
  <div class="tb-say">${st.checked?`<div class="gfb" role="status"><p><b>${ok?"Yes.":"Not quite."}</b> ${rich(m.fact)}</p></div><p class="note" data-d="2">Who is missing, and what does that let the others say?</p><div class="row"><button type="button" class="btn pri" data-act="seatNext">${st.i+1>=ms.length?"See my score":"Next moment"}</button></div>`
   :`<p>Tap everyone who is on stage at this moment.</p><p class="note">Edna comes and goes, so she is not counted. The chairs are only a drawing: the play never says who sits where.</p><div class="row"><button type="button" class="btn pri" data-act="seatCheck">Check</button></div>`}</div></div></section>`};
ACT.seatTog=b=>{const st=GS.seat;st.pick[b.dataset.w]=!st.pick[b.dataset.w];rerender()};
ACT.seatCheck=()=>{const st=GS.seat,m=SET_L.moments.filter(x=>frAllowed(x.act))[st.i];st.checked=true;const ok=SEAT_WHO.every(w=>!!st.pick[w]===m.present.includes(w));if(ok)st.score++;toastQ(ok?"right":"wrong");rerender()};
ACT.seatNext=()=>{const st=GS.seat;st.i++;st.pick={};st.checked=false;if(st.i>=SET_L.moments.filter(x=>frAllowed(x.act)).length){bump("seat");save()}rerender()};

/* ---------- Direct it ---------- */
/* one cue at a time beside the model stage (src/art/54-model.js); V.dirAt is the cue being looked at. With all six chosen the page adds
   the whole evening as six small pictures and the programme note. */
const dirPick=id=>nb("direct."+id);
const dirAll=()=>Object.fromEntries(DIR_L.choices.map(c=>[c.id,dirPick(c.id)||""]));
const dirSee=c=>{const o=c.options.find(x=>x.k===dirPick(c.id));return (o&&o.see)||c.wait||""};
VIEW_GAMES.direct=()=>{
  if(!DIR_L||!arr(DIR_L.choices).length)return `${gameHead("Direct it","")}${empty("No choices yet")}`;
  const cs=DIR_L.choices,done=cs.filter(c=>dirPick(c.id)).length,all=done===cs.length,picks=dirAll();
  if(V.dirAt==null)V.dirAt=Math.max(0,cs.findIndex(c=>!dirPick(c.id)));
  const n=Math.min(V.dirAt,cs.length-1),c=cs[n],pk=dirPick(c.id),o=c.options.find(x=>x.k===pk),pic=(k,s)=>typeof ART!=="undefined"&&ART.model?ART.model(k,picks,s):"";
  return `${gameHead("Direct it",DIR_L.intro||"")}
  <section class="md" aria-label="The model stage">
   <figure class="md-fig">${pic(c.id)}<figcaption role="status">${esc(dirSee(c))}</figcaption></figure>
   <div class="md-side-p dir-choice" data-choice="${esc(c.id)}"><p class="count">Cue ${n+1} of ${cs.length}</p><h3 class="lh">${esc(c.title)}</h3>${c.qid&&QUOTE(c.qid)?`<p>${qchip(c.qid)}</p>`:""}
    <div class="choices md-ch" role="group" aria-label="${esc(c.title)}">${c.options.map(x=>`<button type="button" class="opt${pk===x.k?" right":""}" data-act="dirPick" data-c="${esc(c.id)}" data-k="${esc(x.k)}" aria-pressed="${pk===x.k}">${esc(x.label)}</button>`).join("")}</div>
    ${o?`<div class="gfb"><p><b>One effect:</b> ${rich(o.effect)}</p></div><p class="note" data-d="3">Now argue for the choice you did not make. Which words in the play would you use?</p>`:""}
    <div class="row">${n>0?`<button type="button" class="btn" data-act="dirAt" data-n="${n-1}">← Back</button>`:""}${n<cs.length-1?`<button type="button" class="btn${o?" pri":""}" data-act="dirAt" data-n="${n+1}">Next cue →</button>`:""}</div></div></section>
  <h3 class="lh md-strip-h">${all?"Your evening, in six pictures":"The six cues"}</h3>
  <ol class="md-strip">${cs.map((x,i)=>{const y=x.options.find(z=>z.k===dirPick(x.id));return `<li><button type="button" class="md-cue" data-act="dirAt" data-n="${i}"${i===n?' aria-current="true"':""}>${pic(x.id,1)}<b>${i+1}. ${esc(x.short||x.title)}</b><span>${y?esc(y.label):"Not chosen yet"}</span></button></li>`}).join("")}</ol>
  ${all?`<section class="panel flat dir-note"><h3 class="lh">Your programme note</h3><p class="note">Each choice, with what it may do. Write your own version beside it.</p><div class="md-note"><ol class="list">${cs.map(x=>x.options.find(z=>z.k===dirPick(x.id))).map(z=>`<li>${rich(z.effect)}</li>`).join("")}</ol>
   <div><label class="lab" for="${fid("notes.direct.note")}">In your own words</label>${ta("notes.direct.note","Two sentences for the programme: one choice you made, and what it does to the audience.",5,"Your programme note")}
   <div class="row"><button type="button" class="btn" data-act="dirReset">Start again</button></div></div></div></section>${nowUse("direct")}`:""}`};
ACT.dirAt=b=>{V.dirAt=+b.dataset.n;rerender();const f=$(".md-fig");if(f&&b.classList.contains("md-cue")&&f.getBoundingClientRect().top<0)f.scrollIntoView({block:"start"})};
ACT.dirPick=b=>{nbSet("direct."+b.dataset.c,b.dataset.k);save();const cs=DIR_L.choices;
  if(cs.every(c=>dirPick(c.id))){if(!nb("n.direct")){bump("direct");toast(quip("done","That is revision banked."))}eggDo("direct-all")}
  rerender()};
ACT.dirReset=()=>{DIR_L.choices.forEach(c=>nbSet("direct."+c.id,""));V.dirAt=0;save();rerender()};

/* ---------- Guess the grade: paragraphs from the models, grades 4, 6, 8 and 9 ---------- */
const gradePool=()=>MOD.filter(m=>!isEssay(m)&&m.text&&GRADES.includes(+m.grade));
VIEW_GAMES.grade=()=>{
  const pool=gradePool();if(pool.length<4)return `${gameHead("Guess the grade","")}${empty("No graded paragraphs yet")}`;
  const st=gstate("grade",()=>({list:shuffle(pool.map((m,i)=>i)).slice(0,6),i:0,score:0,ans:null}));
  if(st.i>=st.list.length)return `${gameHead("Guess the grade","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p class="note">These are teaching illustrations, not AQA-marked scripts. Look for what lifts one grade to the next: more precise words, a reason, and a reading.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="grade">Play again</button>${goBtn("games","All games")}${goBtn("models","Model answers")}</div></section>${nowUse("grade")}`;
  const m=pool[st.list[st.i]],A=annotate(m.text,m.ao),pq=PQ(m.qid);
  return `${gameHead("Guess the grade",`Paragraph ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}<section class="panel flat">${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}
  <article class="model guess"><p class="model-text">${st.ans!=null?A.html:esc(m.text)}</p></article>
  <div class="guess-row" role="group" aria-label="Which grade?">${GRADES.map(g=>`<button type="button" class="btn sm${st.ans!=null?(g===+m.grade?" right":+st.ans===g?" wrong":""):""}" data-act="gradeAns" data-g="${g}"${st.ans!=null?" disabled":""}>${g}</button>`).join("")}</div>
  ${st.ans!=null?`<div class="gfb" role="status"><p><b>${+st.ans===+m.grade?"Yes":"Not quite"}: this is grade ${esc(m.grade)}.</b> ${m.lift?rich(m.lift):""}</p>${A.notes}</div><div class="row"><button type="button" class="btn pri" data-act="gradeNext">${st.i+1>=st.list.length?"See my score":"Next"}</button></div>`:""}</section>`};
ACT.gradeAns=b=>{const st=GS.grade,m=gradePool()[st.list[st.i]];if(st.ans!=null)return;st.ans=+b.dataset.g;const ok=st.ans===+m.grade;if(ok)st.score++;
  const s=nb("play.grade")||{right:0,total:0,best:0,run:0};s.total++;if(ok){s.right++;s.run=(s.run||0)+1;s.best=Math.max(s.best||0,s.run)}else s.run=0;nbSet("play.grade",s);bump("grade");toastQ("grade");rerender()};
ACT.gradeNext=()=>{GS.grade.i++;GS.grade.ans=null;rerender()};

/* ---------- Which character are you? The Inspector is never a result ---------- */
function quizScores(ans){const s={};ans.forEach((a,qi)=>{const o=WAI.questions[qi]&&WAI.questions[qi].a[a];if(o)Object.keys(o.w).forEach(k=>{s[k]=(s[k]||0)+o.w[k]})});return s}
VIEW_GAMES.quiz=()=>{
  if(!WAI||!arr(WAI.questions).length)return `${gameHead("Which character are you?","")}${empty("No questions yet")}`;
  const st=gstate("quiz",()=>({i:0,ans:[]})),Q=WAI.questions;
  if(st.i>=Q.length){
    const sc=quizScores(st.ans),people=WAI.people,top=people.slice().sort((a,b)=>(sc[b]||0)-(sc[a]||0));
    const insWins=(sc.ins||0)>=5,who=top[0],run=top[1],res=WAI.results[who];
    return `${gameHead("Which character are you?","")}<section class="panel flat gend quiz-result" data-who="${esc(who)}">
    ${insWins?`<div class="quiz-joke"><p class="big">Not the Inspector.</p><p>${rich(WAI.joke)}</p></div><p>The nearest you can get is <b>${esc(whoName(who))}</b>.</p>`:`<p class="big">${esc(whoName(who))}</p>`}
    ${personArt(who,"big")}<p>${rich(res.line)}</p>${res.qid?qcard(res.qid,{themes:false}):""}
    <p class="note">Runner-up: <b>${esc(whoName(run))}</b>. This is for fun: it is not a test, and nobody in the play is only one thing.</p>
    <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="quiz">Try again</button>${goBtn("person."+who,"Read about "+whoName(who))}${goBtn("games","All games")}</div></section>${nowUse("quiz")}`}
  const q=Q[st.i];
  return `${gameHead("Which character are you?",st.i===0?WAI.intro||"":`Question ${st.i+1} of ${Q.length}.`)}<section class="panel flat"><p class="tf-s">${esc(q.q)}</p><div class="choices" role="group" aria-label="Answers">${q.a.map((o,i)=>`<button type="button" class="opt" data-act="quizAns" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>${st.i>0?`<p class="row"><button type="button" class="btn sm" data-act="quizBack">← Back</button></p>`:""}</section>`};
ACT.quizAns=b=>{const st=GS.quiz;st.ans[st.i]=+b.dataset.i;st.i++;if(st.i>=WAI.questions.length){bump("quiz");const sc=quizScores(st.ans);if((sc.ins||0)>=5)eggDo("quiz-ins")}rerender()};
ACT.quizBack=()=>{const st=GS.quiz;if(st.i>0)st.i--;rerender()};

/* ---------- Postcards: a line on the front, a note to the you who sits the exam on the back ---------- */
function cardList(){
  const kept=U.saved.filter(s=>QUOTE(s.id)&&qOK(s.id)).map(s=>s.id);
  const th=V.pcTh||"",pool=QB.filter(q=>q.ex&&qOK(q.id)&&(!th||arr(q.themes).includes(th))).map(q=>q.id);
  return V.pcSrc==="kept"&&kept.length?kept:pool}
VIEW_GAMES.cards=()=>{
  const L=cardList(),kept=U.saved.length;if(!L.length)return `${gameHead("Postcards","")}${empty("No lines to put on a postcard")}`;
  const i=((V.pcI||0)%L.length+L.length)%L.length,id=L[i],q=QUOTE(id);
  return `${gameHead("Postcards","A line on the front, and on the back a note to the you who sits the exam: what it shows, and the one word to zoom in on. Turn it over to test yourself. Print the ones worth keeping.")}
  <div class="row no-print"><span class="seg" role="group" aria-label="Cards from">${segBtns("pcSrc",V.pcSrc==="kept"&&kept?"kept":"all",[["all","Any line"]].concat(kept?[["kept","My kept lines ("+kept+")"]]:[]))}</span>
   ${V.pcSrc==="kept"&&kept?"":`<label class="qf-f" for="pc-th"><span class="lab">Theme</span><select id="pc-th" data-ch="pcTh"><option value="">All</option>${IDL.map(x=>`<option value="${x.id}"${V.pcTh===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`}</div>
  <div class="pc-wrap" data-print="postcard"><div class="pc${V.pcFlip?" flip":""}" data-who="${esc(q.who)}">
   <div class="pc-face pc-front"><span class="pc-stamp"><i>${esc(actLabel(q.act))}</i></span><p class="pc-q">${qtext(q)}</p><p class="pc-by">${esc(whoName(q.who))}${q.moment?", "+esc(q.moment):""}</p></div>
   <div class="pc-face pc-back"><p class="pc-dear">Dear future me,</p>${ta("notes.cards."+id,"What does this line show? Which one word would you zoom in on, and why?",5,"Your note on the back")}<p class="pc-sig">Love, me (revising, ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long"})})</p></div></div></div>
  <div class="row pc-tools no-print"><button type="button" class="btn sm" data-act="pcMove" data-d="-1" aria-label="Previous card">←</button><span class="mono">${i+1} of ${L.length}</span><button type="button" class="btn sm" data-act="pcMove" data-d="1" aria-label="Next card">→</button>
   <button type="button" class="btn sm pri" data-act="pcFlip">${V.pcFlip?"Turn to the front":"Turn it over"}</button>${lensBtn(id)}<button type="button" class="btn sm" data-act="printPage" data-what="postcard">Print</button></div>${nowUse("cards")}`};
ACT.pcSrc=b=>{V.pcSrc=b.dataset.v;V.pcI=0;V.pcFlip=false;rerender()};
CH.pcTh=t=>{V.pcTh=t.value;V.pcI=0;V.pcFlip=false;rerender()};
ACT.pcMove=b=>{V.pcI=(V.pcI||0)+ +b.dataset.d;V.pcFlip=false;rerender()};
ACT.pcFlip=()=>{V.pcFlip=!V.pcFlip;const c=$(".pc");if(c){c.classList.toggle("flip",V.pcFlip);const b=$('[data-act="pcFlip"]');if(b)b.textContent=V.pcFlip?"Turn to the front":"Turn it over";if(V.pcFlip)setTimeout(()=>{const t=$(".pc-back textarea");t&&t.focus({preventScroll:true})},450)}};
/* printing: html[data-printing=<what>] shows only what is marked data-print=<what> (src/styles/00-engine.css) */
ACT.printPage=b=>{R.dataset.printing=b.dataset.what||"page";save();setTimeout(()=>{try{window.print()}catch(e){toast("Printing is not available here. Use your browser’s print option.")}setTimeout(()=>{delete R.dataset.printing},500)},50)};
