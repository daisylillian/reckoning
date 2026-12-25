/* ================= A ROUND OF QUESTIONS =================
   The table every question game sits at: who, gap, tf, pink, ransom, link, grade, review and Class word. A game describes itself with
   rdDef(key, {...}) and the round does the rest: the thread of beads, the marking, the Harder switch, the lines you missed and a second go at them.
     title, each   the heading, and what one question is called ("Line 3 of 8")
     say(st)       the sentence beside the heading
     list(hard)    what to ask: ids of ITEMS, or anything the game's own q() can draw
     q(id,st)      the question (left out: itemHTML), whose buttons are choices(...,"rdAns"); the round adds Next
     right(id,st)  the right answer's key (left out: itemRight)
     hard          one line saying what Harder changes; st.hard is then true. A game may hold its answer open for a second step with
                   step(id,st): return true to wait, and call rdFinish(ok) when it is done
     end(st,all)   the sentence under the score · miss(id) a missed one on the end card · more  extra buttons · use  the Now use it task
     onAns(ok,st), onEnd(st)
   State is GS[key]; best scores are U.notes.play.<key> and the switch is U.notes.hard.<key>, so saved work covers both. */
const RD={};
const rdDef=(k,d)=>{RD[k]=d;if(!d.own)VIEW_GAMES[k]=()=>rdView(k)};
/* until a pupil has pressed Harder for a game, Stretch starts on Harder and the other levels do not */
const hardOn=k=>{const v=nb("hard."+k);return v===0||v===1?!!v:S.show>=3};
const rdHard=k=>!!(RD[k].hard&&hardOn(k));
const rdStart=(k,list)=>GS[k]=Object.assign({list:list||RD[k].list(rdHard(k)),i:0,score:0,ans:null,log:[],opts:{},wrong:[],again:!!list,hard:rdHard(k)},RD[k].more0?RD[k].more0():{});
const rdKey=()=>ROUTE.v==="games"&&RD[ROUTE.a]?ROUTE.a:null;
const rdRight=(k,id,st)=>RD[k].right?RD[k].right(id,st):itemRight(ITEMS[id]);

/* the beads: one for each question on a red thread, which is drawn as far as you have come. A right answer is a full bead, a missed one an open ring. */
function rdThread(n,log,i,say){
  const dip=(a,b)=>{let d=`M${a*10} 2`;for(let x=a;x<b;x++)d+="q5 6 10 0";return d},w=Math.max(1,n-1),to=Math.min(log.length,n)-1,got=log.filter(Boolean).length;
  return `<div class="rd-thread" role="img" aria-label="${say||`${got} right so far, ${log.length-got} to look at again`}" style="--n:${n}"><svg viewBox="0 0 ${w*10} 8" preserveAspectRatio="none" aria-hidden="true"><path class="rd-pale" d="${dip(0,w)}"/>${to>1?`<path class="rd-red" d="${dip(0,to-1)}"/>`:""}${to>0?`<path class="rd-red${log.length>i?" new":""}" d="${dip(to-1,to)}"/>`:""}</svg>${Array.from({length:n},(_,j)=>`<i class="${j<log.length?(log[j]?"ok":"no")+(j===log.length-1&&log.length>i?" new":""):""}${j===i?" now":""}"></i>`).join("")}</div>`}
const rdNextBtn=(st,k)=>`<button type="button" class="btn pri" data-act="rdNext">${st.i+1>=st.list.length?"See how it went":"Next "+(RD[k].each||"question").toLowerCase()}</button>`;
/* the answer: a word on whether it was right, what is worth knowing, and the way on */
const rdFb=(st,html,btns,more)=>`<div class="gfb rd-fb" role="status"><p><b>${st.log[st.i]?"Yes.":"Not quite."}</b> ${html}</p>${more||""}<div class="row">${btns||""}${st.hold?"":rdNextBtn(st,rdKey())}</div></div>`;

function rdView(k){
  const d=RD[k],was=GS[k],st=was&&(was.again||was.i||was.log.length||was.hard===rdHard(k))?was:rdStart(k),n=st.list.length;
  if(!n)return `${gameHead(d.title,"")}<section class="panel flat">${empty((d.none||["Not enough lines yet"])[0],(d.none||[])[1]||"")}</section>`;
  if(st.i>=n)return rdEnd(k,d,st);
  const id=st.list[st.i],done=st.log.length>st.i;
  const top=`<div class="rd-top"><p class="count">${d.each||"Question"} ${st.i+1} of ${n}</p>${rdThread(n,st.log,st.i)}${d.hard&&!st.again?`<button type="button" class="btn sm rd-hard" data-act="rdHard" aria-pressed="${st.hard}" title="${esc(d.hard)}">Harder</button>`:""}</div>`;
  const say=st.hard?d.hard:d.say?d.say(st):"";
  return `${gameHead(d.title,"").replace("</header>",top+"</header>").replace('class="head','class="rd-h head')}<section class="panel flat rd rd-${k}${done?" done":""}" data-rd="${k}">
   ${d.above?d.above(st):""}${say?`<p class="rd-say">${esc(say)}</p>`:""}
   <div class="rd-q">${d.q?d.q(id,st):itemHTML(ITEMS[id],st)}</div></section>`}

function rdMissHTML(id){const it=ITEMS[id];if(!it)return "";
  if(it.type==="tf"){const t=tfOf(TF_L[it.i]);return `${rich(t.s)} <b>${t.a?"True":"False"}.</b>`}
  const q=QUOTE(it.q);return `${qchip(it.q)} ${esc(whoName(q.who))}, ${esc(actLabel(q.act))}`}
function rdEnd(k,d,st){
  const n=st.list.length,all=st.score===n,p=nb("play."+k)||{},b=st.hard?p.hbest:p.best,W=st.wrong;
  return `${gameHead(d.title,"")}<section class="panel flat rd rd-end gend${all?" all":""}" data-rd="${k}"><div class="rd-res"><span class="rd-e" aria-hidden="true">${artOf("game",k)||""}</span>
    <p class="big">${st.score} of ${n}</p>${rdThread(n,st.log,n)}<p>${d.end?d.end(st,all):all?"Every one.":"The ones you missed come back in Review today."}</p>
    ${!st.again&&b&&b>st.score?`<p class="note">Your best${st.hard?" on Harder":""}: ${b}.</p>`:""}
    <div class="row">${W.length?`<button type="button" class="btn pri" data-act="rdMissed">Try ${W.length===1?"that one":"those "+W.length} again</button>`:all&&d.hard&&!st.hard?`<button type="button" class="btn pri" data-act="rdHard">Try it Harder</button>`:""}<button type="button" class="btn${W.length||(all&&d.hard&&!st.hard)?"":" pri"}" data-act="rdAgain">${d.again||"A new round"}</button>${d.more||""}${goBtn("games","All games")}</div></div>
   ${W.length?`<div class="rd-miss"><h3 class="lh">${W.length===1?"One":"The ones"} to look at again</h3><ul class="list">${W.map(id=>`<li>${d.miss?d.miss(id):rdMissHTML(id)}</li>`).join("")}</ul></div>`:""}</section>${st.again?"":nowUse(d.use||k)}`}

ACT.rdAns=(b,e)=>{const k=rdKey(),st=GS[k];if(!st||st.ans!=null)return;const id=st.list[st.i];st.ans=b.dataset.k;const ok=st.ans===rdRight(k,id,st);
  if(RD[k].step&&RD[k].step(id,st,ok)){rerender();return}
  rdFinish(ok,e&&e.detail===0)};
function rdFinish(ok,keys){const k=rdKey(),d=RD[k],st=GS[k],id=st.list[st.i];
  st.log.push(ok);if(ok)st.score++;else st.wrong.push(id);
  const it=typeof id==="string"&&ITEMS[id];if(it)mark(id,ok);
  if(d.onAns)d.onAns(ok,st,id);
  rerender();const b=$("#main .rd [data-act='rdNext']");if(!b)return;if(keys)b.focus({preventScroll:true});
  const f=b.closest(".rd-fb")||b,r=f.getBoundingClientRect();if(r.bottom>innerHeight-8)scrollBy({top:r.bottom-innerHeight+14,behavior:"instant"})}
ACT.rdNext=(b,e)=>{const k=rdKey(),d=RD[k],st=GS[k];if(!st)return;st.i++;st.ans=null;st.hold=null;st.typed="";
  if(st.i>=st.list.length&&!st.again){const p=Object.assign({},nb("play."+k)),f=st.hard?"hbest":"best";p[f]=Math.max(p[f]||0,st.score);p.plays=(p.plays||0)+1;if(!d.ownStats)nbSet("play."+k,p);bump(k);if(d.onEnd)d.onEnd(st);save()}
  rerender();if(e&&e.detail===0){const f=$("#main .rd [data-act='rdAns'],#main .rd input,#main .rd-end .btn");if(f)f.focus({preventScroll:true})}};
ACT.rdAgain=()=>{const k=rdKey();if(RD[k].fresh)RD[k].fresh();else rdStart(k);rerender()};
ACT.rdMissed=()=>{const k=rdKey();rdStart(k,shuffle(GS[k].wrong));rerender()};
ACT.rdHard=()=>{const k=rdKey();nbSet("hard."+k,rdHard(k)?0:1);save();rdStart(k);rerender()};
/* a line or a word typed in place of a choice */
IN.rdType=t=>{const k=rdKey();if(k&&GS[k])GS[k].typed=t.value};
/* the number keys choose, and Enter goes on */
document.addEventListener("keydown",e=>{const k=rdKey();if(!k||e.ctrlKey||e.metaKey||e.altKey||$("dialog[open]"))return;const t=e.target;
  if(e.key==="Enter"&&t&&t.id==="rd-type"){e.preventDefault();GS[k].typed=t.value;const go=$("#main .rd .rd-type .btn");if(go)go.click();return}
  if(typing(t))return;
  if(/^[1-9]$/.test(e.key)){const b=$$("#main .rd [data-act='rdAns']:not([disabled]),#main .rd [data-act='rdAct']:not([disabled])")[+e.key-1];if(b){e.preventDefault();b.click()}}
  else if(e.key==="Enter"&&!(t&&t.closest&&t.closest("button,a,summary"))){const b=$("#main .rd [data-act='rdNext']");if(b){e.preventDefault();b.click()}}});
