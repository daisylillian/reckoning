/* ================= PACK YOUR CASE =================
   games.pack: choose eight lines to know by heart, and see which of the past questions they reach. Tap a question to see which of your
   lines would serve it and what is missing; then test the case on a question picked for you.
   Content: PACK (src/content/pack.js). Kept under U.notes.pack {c:[quote ids]}, so saved work covers it. */
const PC_M=typeof PACK!=="undefined"?PACK:{},PC_MAX=8;
const pcIds=()=>arr((nb("pack")||{}).c).filter(id=>QUOTE(id)&&frAllowed(QUOTE(id).act)).slice(0,PC_MAX);
const pcQs=()=>PQL.filter(p=>PC_M[p.id]&&PC_M[p.id].some(id=>QUOTE(id)));
const pcHit=(p,c)=>c.filter(id=>PC_M[p.id].includes(id));
const pcReach=c=>pcQs().filter(p=>pcHit(p,c).length>=2).length;
const pcUse=id=>pcQs().filter(p=>PC_M[p.id].includes(id)).length;
/* a sound case to start from: no single swap reaches more questions with two lines */
const PC_EG=["q22","q27","q37","q39","q40","q41","q55","q59"];
function pcSay(c){const n=pcReach(c),N=pcQs().length;
  return !c.length?`Nothing packed yet. ${N} past questions to reach.`:`${c.length} of ${PC_MAX} packed. ${n} of ${N} past questions have two lines or more.`}
VIEW_GAMES.pack=()=>{
  const c=pcIds(),qs=pcQs(),pick=PQ(V.pcq)&&PC_M[V.pcq]?PQ(V.pcq):null,T=V.pcT;
  const intro=gameHead("Pack your case","You take no book into the exam, only what you remember. Choose eight lines and see how many past questions they reach.");
  if(T)return intro+pcTest(c,T);
  const slip=(id,i)=>{const q=id&&QUOTE(id);return q?`<li class="kase-slip"><p>${qtext(q)}</p><span class="pk-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</span><button type="button" class="kase-out" data-act="pcTog" data-k="${id}" aria-label="Take out: ${esc(q.text)}">Take out</button></li>`:`<li class="kase-slip none"><span>${i+1}</span></li>`};
  const who=V.pcw||"all",ppl=[...new Set(QB.map(q=>q.who))].filter(w=>w!=="sd").concat("sd");
  const pool=QB.filter(q=>frAllowed(q.act)&&!c.includes(q.id)&&(who==="all"?pcUse(q.id):who==="kept"?isKept(q.id):who==="help"?pick&&PC_M[pick.id].includes(q.id):q.who===who)).sort((x,y)=>who==="all"?pcUse(y.id)-pcUse(x.id):0);
  const cap=who==="all"&&!V.pcAll?8:99,full=c.length>=PC_MAX;/* a full case has no lines to offer, so the questions sit beside it */
  return `${intro}<div class="kase-room"><div class="kase-side">
  <section class="kase" aria-label="Your case"><i class="kase-handle" aria-hidden="true"></i><ol class="kase-in">${[...Array(PC_MAX)].map((_,i)=>slip(c[i],i)).join("")}</ol></section>
  <p class="kase-say" role="status">${pcSay(c)}</p>
  ${c.length?`<div class="row"><button type="button" class="btn pri" data-act="pcTest"${c.length>=4?"":" disabled"}>Test my case</button><button type="button" class="btn" data-act="pcCopy">Copy the list</button><button type="button" class="btn quiet" data-act="pcEmpty">Empty it</button></div>`:`<div class="row"><button type="button" class="btn" data-act="pcEg">Start from ours</button>${U.saved.some(s=>QUOTE(s.id))?`<button type="button" class="btn" data-act="pcKept">Start from my kept lines</button>`:""}</div>`}</div>
  <section class="panel flat"><h3 class="lh" id="kase-add">${full?"Your case is full":"Add a line"}</h3>
   ${full?`<p class="note">Take a line out to make room for another.</p>`:`<label class="qf-f" for="pc-w"><span class="lab">Show</span><select id="pc-w" data-ch="pc-w"><option value="all"${who==="all"?" selected":""}>Lines that reach the most questions</option>${pick?`<option value="help"${who==="help"?" selected":""}>Lines for the question I tapped</option>`:""}<option value="kept"${who==="kept"?" selected":""}>Lines I have kept</option>${ppl.map(w=>`<option value="${esc(w)}"${who===w?" selected":""}>${esc(whoName(w))}</option>`).join("")}</select></label>
   ${pool.length?`<ul class="kase-pool">${pool.slice(0,cap).map(q=>`<li><button type="button" class="opt" data-act="pcTog" data-k="${q.id}"><span class="pk-q">${qtext(q)}</span><span class="pk-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}. Reaches ${pcUse(q.id)||"no"} question${pcUse(q.id)===1?"":"s"}</span></button></li>`).join("")}</ul>${pool.length>cap?`<p class="row"><button type="button" class="btn sm" data-act="pcAll">Show all ${pool.length}</button></p>`:""}`:`<p class="note">${who==="kept"?"You have not kept any lines yet. Press Keep under a quotation.":"Nothing more here."}</p>`}`}${full?"":"</section></div>"}
  ${full?"":`<section class="panel flat">`}<h3 class="lh">Which questions does it reach?</h3>
   <p class="note">A filled mark for each line of yours that would earn its place, up to three. This is our judgement, not a list from AQA. Tap a question to look inside.</p>
   <ul class="kase-qs">${qs.map(p=>{const n=pcHit(p,c).length;return `<li><button type="button" class="kase-q n${Math.min(n,3)}" data-act="pcQ" data-k="${esc(p.id)}" aria-expanded="${pick===p}"><span class="kase-y">${esc(p.year)}</span><b>${esc(upFirst(p.focus))}</b><span class="kase-dots" role="img" aria-label="${n} line${n===1?"":"s"}">${[0,1,2].map(i=>`<i${i<n?' class="on"':""}></i>`).join("")}</span></button></li>`}).join("")}</ul>
   ${pick?`<div class="kase-look" id="kase-look">${pqBlock(pick)}${(h=>h.length?`<p><b>In your case:</b> ${h.map(id=>`“${esc(QUOTE(id).text)}”`).join("; ")}.</p>`:`<p><b>Nothing in your case fits this one.</b> You could still answer it from the plot, but a line or two would help.</p>`)(pcHit(pick,c))}
     <div class="row"><button type="button" class="btn sm" data-act="pcWho" data-k="help">See lines that would help</button>${pkOf(pick.id)?goBtn("games.pick."+pick.id,"Pick evidence for it","sm"):""}</div></div>`:""}</section>${full?"</div>":""}
  ${fold("How to choose",`<ul class="list"><li><b>Pick lines that work twice.</b> “${esc(QUOTE("q41").text)}” is about class, women, hypocrisy, power and Mrs Birling.</li><li><b>Pick short ones.</b> Three words you remember exactly are worth more than ten you nearly do.</li><li data-d="2"><b>Spread them.</b> You want the start of the play and the end, so that you can show what changes.</li><li data-d="3"><b>Then break your own case.</b> Eric, Gerald and the start of Sheila’s story often get left out. Which question would you dread, and which one line would fix it?</li></ul>`)}`};
function pcTest(c,T){const p=PQ(T.q),done=T.done,h=pcHit(p,c);
  return `<section class="panel flat kase-test"><h3 class="lh">The paper is in front of you</h3>${pqBlock(p)}
   <p>${done?"":"Tap every line in your case that you could use to answer this."}</p>
   <ul class="kase-pool">${c.map(id=>{const q=QUOTE(id),on=T.c.includes(id),fit=h.includes(id);return `<li><button type="button" class="opt${done?(fit?" right":on?" wrong":""):on?" on":""}" data-act="pcPick" data-k="${id}" aria-pressed="${on}"${done?" disabled":""}><span class="pk-q">${qtext(q)}</span><span class="pk-who">${esc(whoFirst(q.who))}${done?fit?on?". We would use it too":". You could have used this one":on?". We would not, but you may have a good reason":"":""}</span></button></li>`}).join("")}</ul>
   ${done?`<p role="status"><b>${h.length>=3?"Your case is ready for this one.":h.length?`You have ${h.length} line${h.length===1?"":"s"} for this one.`:"Your case has nothing for this one."}</b> ${h.length<3?"Think about which line you would swap.":"Now decide which comes first, and why."}</p>
   <div class="row"><button type="button" class="btn pri" data-act="pcTest">Another question</button><button type="button" class="btn" data-act="pcBack">Back to my case</button><button type="button" class="btn" data-act="pcPlan" data-k="${esc(p.id)}">Plan it</button></div>`
   :`<div class="row"><button type="button" class="btn pri" data-act="pcCheck">Check</button><button type="button" class="btn quiet" data-act="pcBack">Back to my case</button></div>`}</section>`}
const pcPut=c=>{nbSet("pack",{c:c.slice(0,PC_MAX)});const n=pcReach(c),o=nb("play.pack")||{};if(n>(+o.best||0))nbSet("play.pack",{best:n});save();rerender()};
ACT.pcTog=b=>{const k=b.dataset.k,c=pcIds();if(c.includes(k))pcPut(c.filter(x=>x!==k));else if(c.length<PC_MAX)pcPut(c.concat(k));else toast("Your case is full. Take something out first.")};
ACT.pcEg=()=>pcPut(PC_EG.filter(id=>frAllowed(QUOTE(id).act)));
ACT.pcKept=()=>pcPut(U.saved.map(s=>s.id).filter(id=>QUOTE(id)));
ACT.pcEmpty=()=>{const was=pcIds();pcPut([]);V.pcWas=was;toastUndo("Case emptied","pcUndo")};
ACT.pcUndo=()=>{if(V.pcWas)pcPut(V.pcWas);V.pcWas=null;$("#toast").hidden=true};
ACT.pcPlan=b=>{V.wq=b.dataset.k;go("write.plan")};
ACT.pcCopy=()=>copyText("My eight lines for An Inspector Calls\n\n"+pcIds().map((id,i)=>{const q=QUOTE(id);return `${i+1}. “${q.text}” (${whoName(q.who)}, ${actLabel(q.act)})`}).join("\n"));
ACT.pcQ=b=>{V.pcq=V.pcq===b.dataset.k?null:b.dataset.k;if(V.pcw==="help")V.pcw="all";rerender();const e=$("#kase-look");if(e)e.scrollIntoView({block:"nearest"})};
ACT.pcWho=b=>{V.pcw=b.dataset.k;rerender();const e=$("#kase-add");if(e)e.scrollIntoView({block:"start"})};
ACT.pcAll=()=>{V.pcAll=true;rerender()};
CH["pc-w"]=t=>{V.pcw=t.value;rerender()};
ACT.pcTest=()=>{const l=pcQs().filter(p=>!V.pcT||p.id!==V.pcT.q);V.pcT={q:l[Math.floor(Math.random()*l.length)].id,c:[],done:false};render(false)};
ACT.pcPick=b=>{const T=V.pcT,k=b.dataset.k;if(!T||T.done)return;T.c=T.c.includes(k)?T.c.filter(x=>x!==k):T.c.concat(k);rerender()};
ACT.pcCheck=()=>{V.pcT.done=true;rerender()};
ACT.pcBack=()=>{V.pcT=null;render(false)};
gameCards.push(["pack","Pack your case","Eight lines to know by heart. How many past questions do they reach?",()=>pcQs().length>0,()=>{const c=pcIds();return c.length?`${c.length} packed, ${pcReach(c)} reached`:""}]);
