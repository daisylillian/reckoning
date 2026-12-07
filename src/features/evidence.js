/* ================= EVIDENCE =================
   games.pick[.<past question id>] (Pick the evidence) · games.link (Link it). Both sit under Detective work on the games hub.
   Content: PICKS, LINKS (src/content/evidence.js, shape in docs/CONTENT-SCHEMA.md).
   Kept under U.notes, so saved work covers it: pick.<past question id> {c:[quote ids], done, good, line} and play.pick {best},
   play.link {best, plays}. Each past question with a PICKS entry gets a Pick evidence button on #pastq. */
const PK_L=typeof PICKS!=="undefined"?PICKS:[],LK_L=typeof LINKS!=="undefined"?LINKS:[];
function pkOf(id){return PK_L.find(p=>p.pq===id&&PQ(p.pq))}
const pkSeed=s=>[...String(s)].reduce((n,c)=>(n*31+c.charCodeAt(0))%9973,7);
/* the eight lines, in an order that is the same every visit but different for each question */
const pkIds=p=>[...arr(p.best).map(x=>x.id),...arr(p.alt).map(x=>x.id),p.trap&&p.trap.id,...arr(p.other)].filter(id=>id&&QUOTE(id));
const pkLines=p=>shuffleStable(pkIds(p),pkSeed(p.pq));
function pkKind(p,id){const b=arr(p.best).find(x=>x.id===id);if(b)return {k:"best",tag:b.role||"One of ours",why:b.why};
  const a=arr(p.alt).find(x=>x.id===id);if(a)return {k:"alt",tag:"Also strong",why:a.why};
  if(p.trap&&p.trap.id===id)return {k:"trap",tag:"Tempting",why:p.trap.why};return {k:"other",tag:"",why:""}}
const pkState=id=>nb("pick."+id)||{};
const pkDone=()=>PK_L.filter(p=>pkState(p.pq).done).length;

/* ---------- Pick the evidence ---------- */
VIEW_GAMES.pick=(a,b)=>{
  const list=PK_L.filter(p=>PQ(p.pq));
  if(!list.length)return gameHead("Pick the evidence","")+empty("Nothing here yet");
  const cur=pkOf(b)||pkOf(V.pkq)||list[0];V.pkq=cur.pq;
  const p=PQ(cur.pq),st=pkState(cur.pq),chosen=arr(st.c),done=!!st.done;
  const ids=pkLines(cur),shown=ids.filter(id=>frAllowed(QUOTE(id).act)),hidden=ids.length-shown.length;
  const line=id=>{const q=QUOTE(id),on=chosen.includes(id),v=done?pkKind(cur,id):null;
    const cls=v?(v.k==="best"||v.k==="alt"?(on?" right":" ours"):v.k==="trap"&&on?" wrong":on?" mine":" dim"):on?" on":"";
    return `<li class="pk-li${cls}"><button type="button" class="opt pk-line${on?" on":""}" data-act="pkTog" data-k="${esc(id)}" aria-pressed="${on}"${done?" disabled":""}>
      <span class="pk-q">${qtext(q)}</span><span class="pk-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</span></button>
      ${v&&(v.tag||on)?`<div class="pk-v">${v.tag?`<span class="pk-tag pk-${v.k}">${esc(v.tag)}</span> `:""}${v.why?rich(v.why):on?"It could support a point, but it does less for this question than the lines marked above.":""}</div>`:""}</li>`};
  const good=done?chosen.filter(id=>{const k=pkKind(cur,id).k;return k==="best"||k==="alt"}).length:0;
  const sel=`<label class="qf-f" for="pk-q"><span class="lab">Question</span><select id="pk-q" data-ch="pk-q">${list.map(x=>pqOpt(PQ(x.pq),cur.pq)).join("")}</select></label>`;
  return `${gameHead("Pick the evidence","Eight lines from the guide. Choose the three that would carry an answer to this question, then compare with ours.")}
  <section class="panel flat pk">
   <div class="row">${sel}</div>
   ${pqBlock(p)}
   ${done?`<p class="pk-sum" role="status"><b>${good===3?"All three are strong choices.":good?good+" of your three are among the strongest.":"None of your three are among the strongest this time."}</b> ${good<3?"Read why the marked lines work, then try another question.":"Now say how they fit together."}</p>`
         :`<p class="pk-count" aria-live="polite">${chosen.length} of 3 chosen</p>
   <details class="hint"><summary>A hint</summary><p>Look for one line near the start of the play, one at a turning point and one near the end. If the question names more than one person, try a line for each.</p></details>`}
   <ul class="pk-lines">${shown.map(line).join("")}</ul>
   ${hidden?`<p class="note">${hidden} more line${hidden===1?" is":"s are"} under wraps while First reading is on.</p>`:""}
   <div class="row">${done?`<button type="button" class="btn" data-act="pkAgain">Choose again</button>`:`<button type="button" class="btn pri" data-act="pkCheck"${chosen.length===3?"":" disabled"}>Compare with ours</button>`}</div>
   ${done?`<h4 class="lh">One sentence that links your three lines to the question</h4>${ta("notes.pick."+cur.pq+".line","Priestley presents … from … to …, so that …",2,"Your sentence")}`:""}
  </section>
  ${done?nextStep([["Plan this question","Take your three lines into Step by step.",`data-go="steps.essay.${cur.pq}"`],["Another question","Eight new lines to choose from.",`data-act="pkNext"`]]):""}`};
ACT.pkTog=b=>{const id=V.pkq,st=pkState(id);if(st.done)return;let c=arr(st.c).slice();const k=b.dataset.k;
  if(c.includes(k))c=c.filter(x=>x!==k);else{if(c.length>=3){toast("Three is enough. Tap one to swap it out.");return}c.push(k)}
  nbSet("pick."+id,Object.assign({},st,{c}));save();rerender()};
ACT.pkCheck=()=>{const id=V.pkq,st=pkState(id),p=pkOf(id);if(!p||arr(st.c).length!==3)return;
  const good=st.c.filter(x=>{const k=pkKind(p,x).k;return k==="best"||k==="alt"}).length;
  nbSet("pick."+id,Object.assign({},st,{done:true,good}));const pl=nb("play.pick")||{};nbSet("play.pick",{best:Math.max(pl.best||0,pkDone())});save();rerender()};
ACT.pkAgain=()=>{const id=V.pkq,st=pkState(id);nbSet("pick."+id,Object.assign({},st,{c:[],done:false}));save();rerender()};
ACT.pkNext=()=>{const list=PK_L.filter(p=>PQ(p.pq));const i=list.findIndex(p=>p.pq===V.pkq);
  const next=list.slice(i+1).concat(list.slice(0,i+1)).find(p=>!pkState(p.pq).done)||list[(i+1)%list.length];go("games.pick."+next.pq)};
CH["pk-q"]=t=>go("games.pick."+t.value);

/* ---------- Link it ---------- */
function lkRound(L,dir){
  const shown=dir==="later"?L.a:L.b,want=dir==="later"?L.b:L.a,s=QUOTE(shown),w=QUOTE(want);
  const near=new Set([shown,want,...arr(s.ex&&s.ex.earlier),...arr(s.ex&&s.ex.later)]);
  LK_L.forEach(x=>{if(x.a===shown)near.add(x.b);if(x.b===shown)near.add(x.a)});
  const pool=QB.filter(q=>!near.has(q.id)&&frAllowed(q.act)&&(dir==="later"?q.id>shown:q.id<shown));
  const back=QB.filter(q=>!near.has(q.id)&&frAllowed(q.act));
  const fill=shuffle(pool.length>=2?pool:back).slice(0,2).map(q=>q.id);
  return {L,dir,shown,want,opts:shuffle([want,...fill])}}
function lkList(){const ok=LK_L.filter(L=>QUOTE(L.a)&&QUOTE(L.b)&&frAllowed(QUOTE(L.a).act)&&frAllowed(QUOTE(L.b).act));
  return shuffle(ok).slice(0,6).map((L,i)=>lkRound(L,i%2?"earlier":"later"))}
VIEW_GAMES.link=()=>{
  const st=gstate("link",()=>({list:lkList(),i:0,score:0,ans:null}));
  if(!st.list.length)return gameHead("Link it","")+empty("Nothing here yet");
  if(st.i>=st.list.length)return `${gameHead("Link it","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>${st.score===st.list.length?"Every link found. Two linked lines make a strong paragraph, because they cover the play.":"Each pair is worth a paragraph. Play again for different pairs."}</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="link">Play again</button>${goBtn("quotes.echoes","Echoes")}${goBtn("games","All games")}</div></section>`;
  const r=st.list[st.i],s=QUOTE(r.shown),ans=st.ans;
  const opt=id=>{const q=QUOTE(id);return `<button type="button" class="opt lk-opt${ans!=null?(id===r.want?" right":id===ans?" wrong":""):""}" data-act="lkAns" data-k="${esc(id)}"${ans!=null?" disabled":""}><span class="pk-q">${qtext(q)}</span><span class="pk-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</span></button>`};
  return `${gameHead("Link it",`Pair ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}<section class="panel flat lk">
   <figure class="quote game-q"><blockquote class="q-text"><p>${qtext(s)}</p></blockquote><figcaption class="pk-who">${esc(whoName(s.who))}, ${esc(actLabel(s.act))}</figcaption></figure>
   <p class="lh lk-ask">${r.dir==="later"?"Which later line does this one set up?":"Which earlier line does this one answer?"}</p>
   <div class="choices" role="group">${r.opts.map(opt).join("")}</div>
   ${ans!=null?`<div class="gfb" role="status"><p><b>${ans===r.want?"Yes.":"Not quite."}</b> <span class="pk-tag pk-best">${esc(r.L.kind||"A link")}</span> ${rich(r.L.how||"")}</p><div class="row">${lensBtn(r.shown)}${lensBtn(r.want)}</div></div>
   <div class="row"><button type="button" class="btn pri" data-act="lkNext">${st.i+1>=st.list.length?"See my score":"Next pair"}</button></div>`:""}
  </section>`};
ACT.lkAns=b=>{const st=GS.link;if(!st||st.ans!=null)return;const r=st.list[st.i];st.ans=b.dataset.k;if(st.ans===r.want)st.score++;rerender()};
ACT.lkNext=()=>{const st=GS.link;st.i++;st.ans=null;if(st.i>=st.list.length){const p=nb("play.link")||{};nbSet("play.link",{best:Math.max(p.best||0,st.score),plays:(p.plays||0)+1});save()}rerender()};

/* ---------- on the hub, under Detective work ---------- */
gameCards.push(
 ["pick","Pick the evidence","A past question and eight lines. Choose the three that answer it best.",()=>PK_L.length>0,()=>{const n=pkDone();return n?n+" of "+PK_L.length+" done":""}],
 ["link","Link it","Find the earlier or later line that a quotation connects to.",()=>LK_L.length>2,()=>{const b=best("link","best");return b?`Best: ${b}`:""}]);
{const g=GAME_GROUPS.find(x=>x[0]==="detect");if(g)g[3].unshift("pick","link")}
