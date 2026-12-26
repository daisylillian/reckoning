/* ================= BOARD MODE, AND TWO BOARDS REBUILT =================
   Board mode fills the screen with the board. bdFit() finds the largest size at which everything on it still fits, so a short question is read
   from the back of the room and a long one does not need a scroll. It runs again whenever what is on the board changes.
   The right arrow (or a clicker's forward button) shows the next covered answer, then moves on; the left arrow covers the last one again.
   With a running order (features/running.js) it goes through the steps a board has, then moves to the next board instead of asking for another. */
const BD_MIN=1,BD_MAX=2.7;
const bdOn=()=>R.dataset.boardmode!==undefined;
let bdKey="";
function bdFit(){const b=$("#board");if(!b)return;if(!bdOn()){b.style.zoom="";bdKey="";return}
  const fits=z=>{b.style.zoom=z;return b.scrollHeight<=b.clientHeight+1&&b.scrollWidth<=b.clientWidth+1&&!$$("#board .row,#board .board-big,#board .xb-rv,#board .stn,#board .bg,#board .chain").some(e=>e.scrollWidth>e.clientWidth+2)};
  let lo=innerWidth<861?1:BD_MIN,hi=innerWidth<861?1.6:BD_MAX;if(fits(hi))lo=hi;else for(let i=0;i<7;i++){const m=(lo+hi)/2;if(fits(m))lo=m;else hi=m}
  b.style.zoom=lo.toFixed(3);bdKey=V.cls+$$("#board *").length+innerWidth+innerHeight}
const bdSoon=()=>requestAnimationFrame(()=>{const b=$("#board");if(!b||!bdOn())return;if(b.style.zoom&&bdKey===V.cls+$$("#board *").length+innerWidth+innerHeight)return;bdFit()});
new MutationObserver(bdSoon).observe($("#main")||document.body,{childList:true,subtree:true});
addEventListener("resize",bdSoon);
/* a typeface is read the first time a board uses it, and the words change size when it arrives, so fit again then */
if(document.fonts&&document.fonts.addEventListener)document.fonts.addEventListener("loadingdone",()=>{if(bdOn())bdFit()});
{const on=ACT.clsBoardMode;ACT.clsBoardMode=b=>{on(b);bdFit();const e=$("#board");if(bdOn()&&e)e.scrollTop=0;if(!bdOn()&&document.fullscreenElement)document.exitFullscreen()}}
/* Full screen is Board mode with the browser's own bars away. Where the browser will not allow it, Board mode is still on. */
ACT.clsFull=b=>{if(!bdOn())ACT.clsBoardMode(b);try{const p=R.requestFullscreen&&R.requestFullscreen();if(p&&p.catch)p.catch(()=>{})}catch(e){}};
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&bdOn()){delete R.dataset.boardmode;bdFit()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")setTimeout(bdFit)});
const bdOrder=()=>{const k=CLS_GROUPS.flatMap(g=>g[1]).filter(x=>BOARDS.some(b=>b[0]===x));return k.concat(BOARDS.map(b=>b[0]).filter(x=>!k.includes(x)))};
ACT.bdStep=b=>{if(roAt()>=0){roStep(+b.dataset.v);const e=$(`.bd-bar [data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true});return}const l=bdOrder(),i=l.indexOf(V.cls),n=(i+ +b.dataset.v+l.length)%l.length;V.cls=l[n];rerender();const e=$(`.bd-bar [data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})};
document.addEventListener("keydown",e=>{if(!bdOn()||e.altKey||e.ctrlKey||e.metaKey||e.target.closest&&e.target.closest("input,select,textarea,dialog"))return;
  const fwd=e.key==="ArrowRight"||e.key==="PageDown",back=e.key==="ArrowLeft"||e.key==="PageUp";if(!fwd&&!back)return;const b=$("#board");if(!b)return;e.preventDefault();e.stopPropagation();
  const shut=$$("#board .cover:not(.shown)"),open=$$("#board .cover.shown");
  if(back){if(open.length)open[open.length-1].classList.remove("shown");else if(roAt()>0)roStep(-1);return}
  if(shut.length){shut[0].classList.add("shown");return}
  const go_=$("#board .btn.pri:not([disabled])")||$('#board [data-act="clsNew"]');if(roAt()>=0&&(!go_||!go_.matches(".pri")||/another/i.test(go_.textContent)))return roStep(1);if(go_)go_.click()},true);

/* ---------- the debate line: tap a place for each person who stands there; vote again after the argument ---------- */
const DB_AT=["Strongly agree","Agree","Not sure","Disagree","Strongly disagree"];
const dbS=id=>{const s=V.dbl;return s&&s.id===id?s:(V.dbl={id,now:0,v:[[0,0,0,0,0],[0,0,0,0,0]]})};
const DB_FIG=`<svg viewBox="0 0 20 34" aria-hidden="true" focusable="false"><circle cx="10" cy="6" r="4.6"/><path d="M3 33V18C3 13 6 12 10 12S17 13 17 18V33Z"/></svg>`;
function dbBoard(){const pool=CDB.filter(tagFocus),l=pool.length?pool:CDB;if(!l.length)return empty("No statements yet");const d=l.find(x=>x.id===V.clsD)||l[0];V.clsD=d.id;const s=dbS(d.id),v=s.v[s.now],was=s.v[0],n=v.reduce((a,x)=>a+x,0);
  const lines=(h,ids)=>`<div><p class="lab">${h}</p>${arr(ids).filter(i=>QUOTE(i)).map(i=>hold(qchip(i))).join(" ")}</div>`;
  return `<p class="board-big">${rich(d.s)}</p>
  <div class="db-line" role="group" aria-label="Tap a place for each person who stands there">${DB_AT.map((t,i)=>`<button type="button" class="db-p" data-act="dbAdd" data-i="${i}" aria-label="${t}: ${v[i]} standing here. Tap to add one"><span class="db-f">${DB_FIG.repeat(v[i])}</span><i aria-hidden="true"></i><b>${t}</b>${n||s.now?`<small>${v[i]}${s.now&&v[i]!==was[i]?` <em>was ${was[i]}</em>`:""}</small>`:""}</button>`).join("")}</div>
  <div class="row db-r"><span class="seg" role="group" aria-label="Which vote">${segBtns("dbNow",s.now,[[0,"First vote"],[1,"After the argument"]])}</span><button type="button" class="btn sm" data-act="dbUndo"${n?"":" disabled"}>Take one off</button><span class="note">Stand on the line, or tap a place for each person. Give one reason, with a line from the play.</span></div>
  <div class="xb-rv">${lines("Lines that support it",d.for)}${lines("Lines that push back",d.against)}</div>${d.push?`<p class="db-ask">${rich(d.push)}</p>`:""}
  <p class="row"><button type="button" class="btn" data-act="clsNew" data-k="debate">Another statement</button></p>`}
const dbHere=()=>V.dbl;
ACT.dbAdd=b=>{const s=dbHere(),v=s.v[s.now],i=+b.dataset.i;if(v.reduce((a,x)=>a+x,0)>=36)return toast("That is thirty-six people.");v[i]++;s.last=(s.last||[]).concat(i);rerender();const e=$(`#board .db-p[data-i="${i}"]`);if(e)e.focus({preventScroll:true})};
ACT.dbUndo=()=>{const s=dbHere(),v=s.v[s.now],l=arr(s.last);let i=l.pop();if(i==null||!v[i])i=v.findIndex(x=>x>0);if(i>=0)v[i]--;rerender()};
ACT.dbNow=b=>{const s=dbHere();s.now=+b.dataset.v;s.last=[];rerender()};

/* ---------- bingo: pupils copy nine methods into a grid; the caller reads lines that use them ---------- */
const BG_SKIP=["dialogue","address","rhetoric","absence","perspective","staging"];
const bgWords=()=>{const n={};QB.forEach(q=>q.ex&&upOk(q)&&arr(q.ex.method).forEach(m=>{if(TERM(m)&&!BG_SKIP.includes(m))n[m]=(n[m]||0)+1}));return Object.keys(n).sort((a,b)=>n[b]-n[a]).slice(0,18).sort((a,b)=>TERM(a).term.localeCompare(TERM(b).term))};
const bgNew=()=>({up:clsUp(),words:bgWords(),seen:[],hit:[],q:null,show:false});
const bgS=()=>V.bg&&V.bg.up===clsUp()?V.bg:(V.bg=bgNew());
const bgPool=s=>QB.filter(q=>q.ex&&upOk(q)&&!s.seen.includes(q.id)&&arr(q.ex.method).some(m=>s.words.includes(m)));
function bgBoard(){const s=bgS(),q=s.q&&QUOTE(s.q),used=q?arr(q.ex.method).filter(m=>s.words.includes(m)):[],left=bgPool(s).length;
  return `<div class="bg"><div><p class="lab">${s.seen.length?"The words":"Draw a grid, three by three. Fill it with nine of these."}</p><ul class="bg-w">${s.words.map(m=>`<li class="${s.hit.includes(m)?"hit":""}${s.show&&used.includes(m)?" now":""}">${esc(TERM(m).term)}</li>`).join("")}</ul></div>
  <div>${q?`<p class="lab">Line ${s.seen.length}. Which of your words does it use?</p><blockquote class="bg-q"><p>${qtext(q)}</p></blockquote><p class="note">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</p>${s.show?`<p class="bg-a" role="status">Cross off ${used.map(m=>`<b>${esc(lc1(TERM(m).term))}</b>`).join(used.length>2?", ":" and ")}.</p>`:""}`:`<p class="bg-how">Listen to each line from the play. If it uses a method on your grid, say where. Three in a row wins, if you can explain all three.</p>`}
  <p class="row">${q&&!s.show?`<button type="button" class="btn pri" data-act="bgShow">Show the methods</button>`:`<button type="button" class="btn pri" data-act="bgCall"${left?"":" disabled"}>${q?"Call another line":"Call a line"}</button>`}<button type="button" class="btn" data-act="bgAgain">Start again</button></p></div></div>`}
const lc1=t=>t.charAt(0).toLowerCase()+t.slice(1);
ACT.bgCall=()=>{const s=bgS(),l=bgPool(s);if(!l.length)return;const q=l[Math.floor(Math.random()*l.length)];s.q=q.id;s.seen.push(q.id);s.show=false;rerender()};
ACT.bgShow=()=>{const s=bgS();s.show=true;arr(QUOTE(s.q).ex.method).forEach(m=>{if(s.words.includes(m)&&!s.hit.includes(m))s.hit.push(m)});rerender()};
ACT.bgAgain=()=>{V.bg=bgNew();rerender()};
{const _bb=boardBody;boardBody=k=>k==="debate"?dbBoard():k==="bingo"?bgBoard():_bb(k)}
