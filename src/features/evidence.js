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
  const sel=`<label class="qf-f" for="pk-q"><span class="lab">Try another question</span><select id="pk-q" data-ch="pk-q">${list.map(x=>pqOpt(PQ(x.pq),cur.pq)).join("")}</select></label>`;
  const tray=[0,1,2].map(i=>{const q=chosen[i]&&QUOTE(chosen[i]);return `<li class="${q?"has":""}">${q?`<span>${qtext(q)}</span><small>${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</small>`:`<small>${["Early in the play","A turning point","Near the end"][i]}?</small>`}</li>`}).join("");
  return `${gameHead("Pick the evidence","Choose the three lines that you would use to answer the question. Then compare them with ours.")}
  <section class="panel flat pk"><div class="pk-two"><div class="pk-side">
   ${pqBlock(p)}
   <ol class="pk-tray" aria-label="Your three lines">${tray}</ol>
   ${done?`<p class="pk-sum" role="status"><b>${good===3?"All three are strong choices.":good?good+" of your three are among the strongest.":"None of your three are among the strongest this time."}</b> ${good<3?"Read why the marked lines work, then try another question.":"Now say how they fit together."}</p>`
         :`<p class="pk-count" aria-live="polite">${chosen.length} of 3 chosen</p>
   <details class="hint"><summary>A hint</summary><p>Look for one line near the start of the play, one at a turning point and one near the end. If the question names more than one person, try a line for each.</p></details>`}
   <div class="row">${done?`<button type="button" class="btn" data-act="pkAgain">Choose again</button>`:`<button type="button" class="btn pri" data-act="pkCheck"${chosen.length===3?"":" disabled"}>Compare with ours</button>`}</div>
   ${done?`<h4 class="lh">One sentence that links your three lines to the question</h4>${ta("notes.pick."+cur.pq+".line","Priestley presents … from … to …, so that …",2,"Your sentence")}`:""}
   ${sel}</div><div><ul class="pk-lines">${shown.map(line).join("")}</ul>
   ${hidden?`<p class="note">${hidden} more line${hidden===1?" is":"s are"} under wraps while First reading is on.</p>`:""}</div></div>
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
/* the two lines are tied together with red thread once you have answered */
rdDef("link",{title:"Link it",each:"Pair",say:()=>"Priestley plants a line and lets another answer it. Find its partner.",hard:"The three lines have no names or acts to help you.",
  list:()=>lkList(),right:r=>r.want,
  q:(r,st)=>{const s=QUOTE(r.shown),done=st.log.length>st.i,at=r.opts.indexOf(r.want),y=(at+.5)/r.opts.length*100;
   const by=q=>`<span class="pk-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</span>`;
   const opt=id=>{const q=QUOTE(id);return `<button type="button" class="opt lk-opt${done?(id===r.want?" right":id===st.ans?" wrong":""):""}" data-act="rdAns" data-k="${esc(id)}"${done?" disabled":""}><span class="pk-q">${qtext(q)}</span>${st.hard&&!done?"":by(q)}</button>`};
   return `<p class="lh lk-ask">${r.dir==="later"?"Which later line does this one set up?":"Which earlier line does this one answer?"}</p>
   <div class="lk-tie"><figure class="lk-from"><blockquote><p>${qtext(s)}</p></blockquote><figcaption>${by(s)}</figcaption></figure>
    <svg class="lk-cord" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${done?`<path d="M0 50C46 ${(50+14)} 52 ${(y+16).toFixed(1)} 100 ${y.toFixed(1)}"/>`:""}</svg>
    <div class="choices" role="group" aria-label="Three lines">${r.opts.map(opt).join("")}</div></div>
   ${done?rdFb(st,`<b>${esc(r.L.kind||"A link")}.</b> ${rich(r.L.how||"")}`,lensBtn(r.shown).replace("Look closer","The first line")+lensBtn(r.want).replace("Look closer","Its partner")):""}`},
  miss:r=>`${qchip(r.shown)} and ${qchip(r.want)}`,more:goBtn("quotes.echoes","Echoes"),
  end:(st,all)=>`${all?"Every pair tied. ":""}Two linked lines make a strong paragraph, because they cover more than one part of the play.`});

/* ---------- on the hub, under Detective work ---------- */
gameCards.push(
 ["pick","Pick the evidence","A past question and eight lines. Choose the three that answer it best.",()=>PK_L.length>0,()=>{const n=pkDone();return n?n+" of "+PK_L.length+" done":""}],
 ["link","Link it","Find the earlier or later line that a quotation connects to.",()=>LK_L.length>2,()=>{const b=best("link","best");return b?`Best: ${b}`:""}]);
