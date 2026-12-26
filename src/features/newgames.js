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
  /* words that would fit the sentence, so that choosing means weighing them; two of them at Must know, three after that */
  const w=gapWord(g),d=arr(g.near).slice(0,S.show<2?2:3);
  const o=shuffle([w].concat(d)).map(x=>[x,x]);if(store)store[k]=o;return o}
/* GAPLINES has a reason for each. The missing word is under a bar of ink, which lifts when you answer. Harder: no words to choose from, so type it. */
const gapSame=(a,b)=>{const f=x=>String(x||"").toLowerCase().replace(/[^\p{L}]/gu,"");return f(a)===f(b)};
function gapQ(qid,st){
  const g=gapOf(qid),q=QUOTE(qid),w=gapWord(g),t=q.text,i=t.toLowerCase().indexOf(w.toLowerCase()),done=st.log.length>st.i,W=q.ex&&q.ex.w;
  const line=esc(t.slice(0,i))+(done?`<span class="gap-fill ${st.log[st.i]?"right":"wrong"}">${esc(w)}</span>`:`<span class="gap-blank" role="img" aria-label="a missing word"></span>`)+esc(t.slice(i+w.length));
  return `${gpHTML(gpOf(qid),`<figure class="quote game-q gap-q"><blockquote class="q-text"><p>${q.sd?"<i>":"“"}${line}${q.sd?"</i>":"”"}</p></blockquote><figcaption class="q-meta"><span class="q-who">${q.sd&&q.who!=="sd"?"Stage direction about ":""}${esc(whoName(q.who))}</span><span class="q-where">${esc(actLabel(q.act))}</span></figcaption></figure>`)}
  ${st.hard?`<div class="row rd-type"><label class="sr" for="rd-type">The missing word</label><input class="inp" id="rd-type" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="The missing word" data-in="rdType" value="${esc(st.typed||"")}"${done?" disabled":""}><button type="button" class="btn pri" data-act="rdTyped"${done?" disabled":""}>Check</button></div>`:choices(gapOptions(g,st.opts),st.ans,w,"rdAns")}
  ${done?rdFb(st,`Priestley’s word is <b>${esc(w)}</b>. ${rich(g.why||"")}`,lensBtn(qid)+keepBtn(qid),W&&gapSame(W.word,w)?`<details class="hint gap-why"><summary>More about this word</summary><p>${rich(W.note)}</p></details>`:""):""}`}
ACT.rdTyped=(b,e)=>{const k=rdKey(),st=GS[k];if(!st||st.ans!=null)return;if(!String(st.typed||"").trim()){toast("Type the missing word first");return}const w=rdRight(k,st.list[st.i],st);st.ans=gapSame(st.typed,w)?w:st.typed;rdFinish(st.ans===w,true)};
/* the two lights are two pictures of the model stage: the room just before the doorbell, and just after */
const pinkPic=s=>typeof ART!=="undefined"&&ART.model?`<span class="pk-light">${s==="pink"?ART.model("bell",{},1):ART.model("light",{light:"snap"},1)}</span>`:"";
function pinkQ(qid,st){
  const p=PNK.find(x=>x.qid===qid),q=QUOTE(qid),done=st.log.length>st.i;
  return `<figure class="quote game-q pink-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote>${st.hard&&!done?"":`<figcaption class="q-meta"><span class="q-who">${esc(whoName(q.who))}</span>${done?`<span class="q-where">${esc(actLabel(q.act))}</span>`:""}</figcaption>`}</figure>
  <div class="pink-two">${choices([["pink","Pink and intimate",pinkPic("pink")],["hard","Brighter and harder",pinkPic("hard")]],st.ans,p.side,"rdAns")}</div>
  ${done?rdFb(st,rich(p.why),lensBtn(qid)):""}`}

/* ---------- Review today: what is due first, then a few new things, ten at most ---------- */
const REVIEW_MAX=10,REVIEW_NEW=5;
function newItemPool(){return Object.keys(ITEMS).filter(id=>!U.rc[id]&&ITEMS[id]&&itemOK(ITEMS[id]))}
function itemOK(it){if(it.type==="who"||it.type==="gap"||it.type==="pink")return qOK(it.q);return true}
function revBuild(){
  const due=shuffle(dueItems().filter(itemOK)).slice(0,REVIEW_MAX).map(x=>x.id);
  const fresh=shuffle(newItemPool()).slice(0,Math.max(0,Math.min(REVIEW_NEW,REVIEW_MAX-due.length))).map(x=>x);
  return {list:due.concat(fresh),dueN:due.length}}
function itemRight(it){
  if(it.type==="who")return QUOTE(it.q).who;
  if(it.type==="tf")return String(tfOf(TF_L[it.i]).a);
  if(it.type==="gap")return gapWord(gapOf(it.q));
  if(it.type==="pink")return PNK.find(x=>x.qid===it.q).side;
  return ""}
const itemHTML=(it,st)=>it.type==="who"?whoQ(it.q,st):it.type==="gap"?gapQ(it.q,st):it.type==="pink"?pinkQ(it.q,st):tfQ(it.i,st);
rdDef("review",{title:"Review today",each:"Question",say:st=>st.i>=st.dueN&&!st.again?"New today: something you have not been asked before.":"Questions you miss come back after a day, then three, then a week.",
  list:()=>{const r=revBuild();V.revDue=r.dueN;return r.list},more0:()=>({dueN:V.revDue||0}),again:"Another round",ownStats:true,more:goBtn("book","My notebook"),
  none:["Nothing is due, and nothing new is open","Play Who said it? or Fill the gap, and anything you miss will wait here."],
  end:(st,all)=>all?"Every one. Each will wait a little longer before it comes back.":`${st.wrong.length===1?"One":st.wrong.length} will be back tomorrow.`});

/* ---------- Fill the gap ---------- */
rdDef("gap",{title:"Fill the gap",each:"Line",say:st=>st.hard?"One word has been inked out. Which was it?":"Each of these words would fit. Which did Priestley choose, and why?",hard:"No words to choose from: type the one that is missing.",
  list:()=>{const p=gapPool();return p.length<4?[]:shuffle(p).slice(0,8).map(g=>"gap."+g.qid)}});

/* ---------- Pink or hard? ---------- */
const pinkPool=()=>PNK.filter(x=>qOK(x.qid));
rdDef("pink",{title:"Pink or hard?",each:"Moment",say:()=>"Is this line from the pink room before the doorbell, or the hard light after it?",hard:"The line on its own, without the speaker.",
  list:()=>{const p=pinkPool();return p.length<4?[]:shuffle(p).slice(0,10).map(x=>"pink."+x.qid)},
  end:()=>"The light turns when the Inspector comes in. A line that belongs to the pink room sounds different once you know what follows it."});

/* ---------- Seating plan: who is in the room? ---------- */
const SEAT_WHO=["birling","sybil","sheila","gerald","eric","inspector"];
VIEW_GAMES.seat=()=>{
  if(!SET_L||!arr(SET_L.moments).length)return `${gameHead("Seating plan","")}${empty("No moments yet")}`;
  const ms=SET_L.moments.filter(m=>frAllowed(m.act)),st=gstate("seat",()=>({i:0,pick:{},checked:false,score:0}));
  if(!ms.length)return `${gameHead("Seating plan","")}${empty("Mark an act as read to open this game")}`;
  if(st.i>=ms.length){return `${gameHead("Seating plan","")}<section class="panel flat rd-end gend side"><div class="rd-res"><span class="rd-e" aria-hidden="true">${artOf("game","seat")}</span><p class="big">${st.score} of ${ms.length}</p><p>${rich(SET_L.note||"")}</p>
   <div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="seat">Play again</button>${goBtn("games","All games")}</div></div>
   <div class="rd-note"><label class="lh" for="${fid("notes.seat.note")}">Where would you seat them?</label><p>${esc(NWU.seat||"")}</p>${ta("notes.seat.note","One sentence for a director.",4,"Where would you seat them")}</div></section>`}
  const m=ms[st.i],on=st.pick;
  const right=m.present,ok=st.checked&&SEAT_WHO.every(w=>!!on[w]===right.includes(w));
  return `${gameHead("Seating plan",`Moment ${st.i+1} of ${ms.length}. Score ${st.score}. ${SET_L.intro||""}`)}<section class="panel flat">
  <h3 class="lh">${esc(m.title)} <span class="chip">${esc(actLabel(m.act))}</span></h3>
  <div class="tb-room"><div class="seat-plan" role="group" aria-label="Who is in the room">${typeof ART!=="undefined"&&ART.laid?ART.laid()+ART.laid(true):""}${SEAT_WHO.map(w=>{const sel=!!on[w],bad=st.checked&&sel!==right.includes(w);
   return `<button type="button" class="seat seat-${w}${sel?" on":""}${st.checked?(bad?" wrong":" right"):""}" data-act="seatTog" data-w="${w}" aria-pressed="${sel}"${st.checked?" disabled":""}>${personArt(w)}<span>${esc(whoName(w))}</span><small>${st.checked&&bad?(sel?"Not in the room":"Was in the room"):sel?"In the room":w==="inspector"?"By the door?":"Empty chair"}</small></button>`}).join("")}</div>
  <div class="tb-say">${st.checked?`<div class="gfb" role="status"><p><b>${ok?"Yes.":"Not quite."}</b> ${rich(m.fact)}</p></div><p class="note" data-d="2">Who is missing, and what does that let the others say?</p><div class="row"><button type="button" class="btn pri" data-act="seatNext">${st.i+1>=ms.length?"See my score":"Next moment"}</button></div>`
   :`<p>Tap everyone who is on stage at this moment.</p><p class="note">Edna comes and goes, so she is not counted. The places are the ones Priestley gives them at the start.</p>${st.clue?`<p role="status">${["Nobody is","One person is","Two people are","Three people are","Four people are","Five people are","All six are"][right.length]} in the room.</p>`:""}<div class="row"><button type="button" class="btn pri" data-act="seatCheck">Check</button>${st.clue?"":`<button type="button" class="btn quiet" data-act="seatClue">A clue</button>`}</div>`}</div></div></section>`};
ACT.seatTog=b=>{const st=GS.seat;st.pick[b.dataset.w]=!st.pick[b.dataset.w];rerender()};
ACT.seatCheck=()=>{const st=GS.seat,m=SET_L.moments.filter(x=>frAllowed(x.act))[st.i];st.checked=true;const ok=SEAT_WHO.every(w=>!!st.pick[w]===m.present.includes(w));if(ok)st.score++;toastQ(ok?"right":"wrong");rerender()};
ACT.seatClue=()=>{GS.seat.clue=true;rerender()};
ACT.seatNext=()=>{const st=GS.seat;st.i++;st.pick={};st.clue=false;st.checked=false;if(st.i>=SET_L.moments.filter(x=>frAllowed(x.act)).length){bump("seat");save()}rerender()};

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
/* what each grade tends to do: a rough guide of ours, not a mark scheme */
const GRADE_SAY={4:"Tells the story, with a quotation",6:"Explains a word or a method",8:"Argues, and reads closely",9:"Weighs more than one reading"};
rdDef("grade",{title:"Guess the grade",each:"Paragraph",say:()=>"Read the paragraph as an examiner would. The notes under each grade are a rough guide.",hard:"No notes under the grades: judge by the writing alone.",ownStats:true,
  list:()=>{const p=gradePool();return p.length<4?[]:shuffle(p.map((_,i)=>i)).slice(0,6)},right:i=>String(gradePool()[i].grade),
  q:(i,st)=>{const m=gradePool()[i],A=annotate(m.text,m.ao),pq=PQ(m.qid),done=st.log.length>st.i;
   return `<div class="gr-two"><div>${pq?`<blockquote class="pq-focus"><p class="pq-q">${rich(pq.q)}</p></blockquote>`:""}<article class="model guess"><p class="model-text">${done?A.html:esc(m.text)}</p></article></div>
   <div class="gr-side"><div class="gr-pick">${choices(GRADES.map(g=>[String(g),"Grade "+g,`<b>${g}</b>`]),st.ans,String(m.grade),"rdAns").replace(/<span class="opt-n">Grade (\d)<\/span>/g,(_,g)=>`<span class="opt-n"><span class="sr">Grade ${g}. </span>${st.hard&&!done?`<span aria-hidden="true">Grade ${g}</span>`:esc(GRADE_SAY[g]||"")}</span>`)}</div>
   ${done?`${rdFb(st,`This is grade ${esc(m.grade)}. ${m.lift?rich(m.lift):""}`)}${A.notes}`:""}</div></div>`},
  miss:i=>{const m=gradePool()[i];return `Grade ${esc(m.grade)}: “${esc(m.text.slice(0,m.text.indexOf(" ",90)))} …”`.replace(/[“”]/g,"")},
  end:()=>"These are teaching illustrations, not marked by AQA. What lifts one grade to the next is a more exact word, a reason, or a second reading.",more:goBtn("models","Model answers"),
  onAns:ok=>{const s=nb("play.grade")||{right:0,total:0,best:0,run:0};s.total++;if(ok){s.right++;s.run=(s.run||0)+1;s.best=Math.max(s.best||0,s.run)}else s.run=0;nbSet("play.grade",s)}});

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
  return `${gameHead("Which character are you?",st.i===0?WAI.intro||"":"").replace("</header>",`<div class="rd-top"><p class="count">Question ${st.i+1} of ${Q.length}</p>${rdThread(Q.length,Q.slice(0,st.i).map(()=>true),st.i,`${st.i} answered`)}</div></header>`).replace('class="head',st.i?'class="rd-h head':'class="head')}<section class="panel flat rd qz">${quizFrame(st)}<div class="qz-in"><p class="qz-q">${esc(q.q)}</p><div class="choices" role="group" aria-label="Answers">${q.a.map((o,i)=>`<button type="button" class="opt" data-act="quizAns" data-i="${i}">${esc(o.t)}</button>`).join("")}</div>${st.i>0?`<p class="row"><button type="button" class="btn sm" data-act="quizBack">← Back</button></p>`:""}</div></section>`};
/* a portrait under a dust sheet: whoever is ahead so far, uncovered a little more with each answer, from the collar up */
function quizFrame(st){const sc=quizScores(st.ans.slice(0,st.i)),who=WAI.people.slice().sort((a,b)=>(sc[b]||0)-(sc[a]||0))[0],n=WAI.questions.length;
  return `<div class="qz-f" aria-hidden="true" style="--up:${Math.round(st.i/n*72)}%;--was:${Math.round(Math.max(0,st.i-1)/n*72)}%">${faceArt(who)}<svg class="qz-s" viewBox="0 0 160 200" preserveAspectRatio="none"><path d="M0 0H160V188Q146 200 133 189T106 190T80 189T53 190T27 189T0 188Z"/><path class="f" d="M28 0Q22 90 29 188M62 0Q70 100 58 189M101 0Q92 90 104 190M134 0Q141 100 131 189"/></svg></div>`}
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
  const pic=artOf("scene",q.who)||artOf("scene",V.pcTh||arr(q.themes)[0])||"",note=x=>String((nb("cards")||{})[x]||"").trim(),rack=QB.filter(x=>x.ex&&qOK(x.id)&&note(x.id)&&x.id!==id);
  return `${gameHead("Postcards","A line on the front, and a note on the back to yourself on the day of the exam. Say what the line shows, and which word you would choose.")}

  <div class="pc-wrap" data-print="postcard"><div class="pc${V.pcFlip?" flip":""}" data-who="${esc(q.who)}">
   <div class="pc-face pc-front">${pic?`<span class="pc-pic" aria-hidden="true">${pic}</span>`:""}<div class="pc-cap"><p class="pc-q">${qtext(q)}</p><p class="pc-by">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</p></div></div>
   <div class="pc-face pc-back"><div class="pc-msg"><p class="pc-dear">Dear future me,</p>${ta("notes.cards."+id,"This line shows … The word I would choose is … because …",5,"Your note on the back")}<p class="pc-sig">From me, ${new Date().toLocaleDateString("en-GB",{day:"numeric",month:"long"})}</p></div>
    <div class="pc-adr" aria-hidden="true"><span class="pc-st">${typeof ART!=="undefined"&&ART.symbol&&ART.symbol.cameo||""}<b>1d</b></span><svg class="pc-pm" viewBox="0 0 90 60" focusable="false"><circle cx="30" cy="30" r="24"/><circle cx="30" cy="30" r="16"/><path d="M52 18q9-6 18 0t18 0M54 30q9-6 18 0t18 0M52 42q9-6 18 0t18 0"/><text x="30" y="28">BRUMLEY</text><text x="30" y="37">1912</text></svg><p>Me</p><p>The exam room</p><p>Next summer</p></div></div></div></div>
  <div class="row pc-tools no-print"><button type="button" class="btn sm" data-act="pcMove" data-d="-1" aria-label="Previous card">←</button><span class="mono">${i+1} of ${L.length}</span><button type="button" class="btn sm" data-act="pcMove" data-d="1" aria-label="Next card">→</button>
   <button type="button" class="btn sm pri" data-act="pcFlip">${pcFlipSay()}</button>${lensBtn(id)}<button type="button" class="btn sm" data-act="printPage" data-what="postcard">Print</button></div>
  <div class="row pc-from no-print">${kept?`<span class="seg" role="group" aria-label="Cards from">${segBtns("pcSrc",V.pcSrc==="kept"?"kept":"all",[["all","Any line"],["kept","My kept lines ("+kept+")"]])}</span>`:""}
   ${V.pcSrc==="kept"&&kept?"":`<label class="cl-f" for="pc-th"><span class="lab">Lines about</span><select id="pc-th" data-ch="pcTh"><option value="">Anything</option>${IDL.map(x=>`<option value="${x.id}"${V.pcTh===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`}</div>
  ${rack.length?`<section class="pc-rack no-print" aria-label="Cards you have written"><h3 class="lh">Cards you have written</h3><div class="pc-row">${rack.map(x=>`<button type="button" class="pc-mini" data-act="pcOpen" data-k="${x.id}"><span aria-hidden="true">${artOf("scene",x.who)||artOf("scene",arr(x.themes)[0])||""}</span><b>${esc(x.text.length>44?x.text.slice(0,42)+"…":x.text)}</b></button>`).join("")}</div></section>`:""}${nowUse("cards")}`};
/* on a wide screen both sides lie on the table and the button covers the line, to test yourself; on a phone the card turns over */
const pcWide=()=>matchMedia("(min-width:861px)").matches,pcFlipSay=()=>pcWide()?(V.pcFlip?"Show the line":"Cover the line"):V.pcFlip?"Turn to the front":"Turn it over";
ACT.pcOpen=b=>{V.pcSrc="all";V.pcTh="";V.pcI=Math.max(0,cardList().indexOf(b.dataset.k));V.pcFlip=false;rerender();scrollTo({top:0,behavior:"instant"})};
ACT.pcSrc=b=>{V.pcSrc=b.dataset.v;V.pcI=0;V.pcFlip=false;rerender()};
CH.pcTh=t=>{V.pcTh=t.value;V.pcI=0;V.pcFlip=false;rerender()};
ACT.pcMove=b=>{V.pcI=(V.pcI||0)+ +b.dataset.d;V.pcFlip=false;rerender()};
ACT.pcFlip=()=>{V.pcFlip=!V.pcFlip;const c=$(".pc");if(c){c.classList.toggle("flip",V.pcFlip);const b=$('[data-act="pcFlip"]');if(b)b.textContent=pcFlipSay();if(V.pcFlip&&!pcWide())setTimeout(()=>{const t=$(".pc-back textarea");t&&t.focus({preventScroll:true})},450)}};
/* printing: html[data-printing=<what>] shows only what is marked data-print=<what> (src/styles/00-engine.css) */
ACT.printPage=b=>{R.dataset.printing=b.dataset.what||"page";save();setTimeout(()=>{try{window.print()}catch(e){toast("Printing is not available here. Use your browser’s print option.")}/* on an iPad print() returns at once, so the mark stays until the printing is over, or until the page is used again */
  const off=()=>{delete R.dataset.printing;removeEventListener("afterprint",off);removeEventListener("pointerdown",off,true)};addEventListener("afterprint",off);setTimeout(()=>addEventListener("pointerdown",off,true),1500)},50)};
