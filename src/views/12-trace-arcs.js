const MAP_FIRST={birling:"Arthur",sybil:"Sybil",sheila:"Sheila",eric:"Eric",gerald:"Gerald",eva:"Eva",inspector:"Inspector",edna:"Edna"};
function whoFirst(w){return MAP_FIRST[w]||String(whoName(w)||w).split(" ")[0]}
/* ================= VIEWS: Trace and the whole-play thread · Arcs and the people map · Rival readings · Weigh the evidence · Interpretation clinic =================
   #trace[.person.<id> | .idea.<id>] · #arcs · panel “rivals” on #ideas · #quotes.weigh · #quotes.clinic
   Content: ARCS, ARC_STOPS, RELATIONS (arcs.js), RIVALS, WEIGH, CLINIC (argue.js). Choices are kept in U.notes.rv / U.notes.weigh / U.notes.clinic.
   Arcs and the map are readings, never measurements, and say so. */

/* ---------- Trace: follow a person or an idea through the whole play. The thread has a node for every quotation in the bank, in order, and the ones you trace light up ---------- */
const TRACE_WHO=["birling","sybil","sheila","gerald","eric","inspector","eva","edna"];
function traceMatch(kind,id){return QB.filter(q=>kind==="person"?q.who===id:arr(q.themes).includes(id)).map(q=>q.id)}
function traceTitle(kind,id){return kind==="person"?whoName(id):themeName(id)}
function threadHTML(lit){
  const L=new Set(lit);
  const acts=[1,2,3];
  return `<ol class="thread" aria-label="The whole play, one node for every quotation in the bank">${acts.map(n=>{
   const qs=QB.filter(q=>+q.act===n),a=ACTN(n);const on=qs.filter(q=>L.has(q.id)).length;
   return `<li class="thread-act${on?" lit":""}" data-act-n="${n}"><div class="thread-head"><span class="thread-dot" aria-hidden="true"></span><b>${esc(actLabel(n))}</b>${a&&a.title?` <span class="note">${esc(a.title)}</span>`:""}${on?` <span class="chip">${on} line${on===1?"":"s"}</span>`:""}</div>
   <ul class="thread-nodes">${qs.map(q=>`<li><button type="button" class="th-node${L.has(q.id)?" lit":""}" data-act="explode" data-q="${q.id}" data-who="${esc(q.who)}" title="${esc(whoName(q.who)+": "+q.text)}"${frAllowed(q.act)?"":" disabled"}><span class="sr">${esc(whoName(q.who)+": "+q.text)}</span></button></li>`).join("")}</ul></li>`}).join("")}<li class="thread-act end${L.size&&U.studied["act.end"]?" lit":""}" data-act-n="end"><div class="thread-head"><span class="thread-dot" aria-hidden="true"></span><b>The end</b> <span class="note">The telephone rings.</span></div></li></ol>`}
VIEWS.trace=(kind,id)=>{
  const k=kind==="idea"?"idea":kind==="person"?"person":"",tid=k?id:"";
  const ok=k==="person"?!!PERSON(tid)||TRACE_WHO.includes(tid):k==="idea"?!!IDEA(tid):false;
  const lit=ok?traceMatch(k,tid).filter(i=>frAllowed(QUOTE(i).act)):[];
  const chips=`<div class="trace-pick"><div class="row" role="group" aria-label="Follow a person"><span class="lab">A person</span>${TRACE_WHO.filter(w=>PERSON(w)||QB.some(q=>q.who===w)).map(w=>`<button type="button" class="tog" data-go="trace.person.${w}" aria-pressed="${k==="person"&&tid===w}">${esc(whoName(w))}</button>`).join("")}</div>
   <div class="row" role="group" aria-label="Follow an idea"><span class="lab">An idea</span>${IDL.map(i=>`<button type="button" class="tog" data-go="trace.idea.${i.id}" aria-pressed="${k==="idea"&&tid===i.id}">${esc(i.name)}</button>`).join("")}</div></div>`;
  let detail="";
  if(ok){
    const p=k==="person"?PERSON(tid):null,i=k==="idea"?IDEA(tid):null;
    const byAct=p&&p.byAct&&(Array.isArray(p.byAct)?p.byAct.map((t,n)=>[n+1,t]):Object.keys(p.byAct).map(n=>[n,p.byAct[n]]));
    const through=i?arr(i.through).filter(t=>t&&(t.qid||t.moment)):[];
    detail=`<section class="panel flat trace-detail" data-who="${esc(k==="person"?tid:"")}"><h3 class="lh">${esc(traceTitle(k,tid))}, act by act</h3><p class="note">${lit.length} line${lit.length===1?"":"s"} in the bank light up on the thread above.</p>
    <ol class="trace-acts">${[1,2,3].map(n=>{const here=lit.filter(x=>+QUOTE(x).act===n);
      const txt=p?(byAct||[]).find(x=>String(x[0])===String(n)):null,th=i?through.filter(t=>+t.act===n):[];
      if(!frAllowed(n))return `<li class="trace-step" data-act-n="${n}">${frLocked(n)}</li>`;
      return `<li class="trace-step${here.length?" lit":""}" data-act-n="${n}"><h4 class="lh">${esc(actLabel(n))}</h4>${txt?`<p>${rich(txt[1])}</p>`:""}${th.map(t=>`<p>${rich(t.moment||"")}</p>`).join("")}${here.length?`<p>${here.map(qchip).join(" ")}</p>`:`<p class="note">No line in the bank for this act.</p>`}</li>`}).join("")}</ol>
    <div class="row">${k==="person"?goBtn("person."+tid,"Read about "+traceTitle(k,tid),"sm"):goBtn("idea."+tid,"Read about this idea","sm")}${goBtn("write.plan","Plan an essay on it","sm pri")}</div></section>`;
    if(!nb("trace."+k+"_"+tid)){nbSet("trace."+k+"_"+tid,1);bump("trace")}
  }
  return `${head("An Inspector Calls","Trace","Pick a person or an idea. The thread runs through the whole play, and every line that carries it lights up.")}
  ${chips}
  ${panel("thread",ok?"The thread: "+traceTitle(k,tid):"The thread",`${threadHTML(lit)}${ok?"":`<p class="note">Choose someone above to light their lines. Every dot is a quotation in the bank, in order.</p>`}`)}
  ${ok?panel("detail","What the thread shows",detail):""}`};

/* ---------- Arcs: how far each person accepts responsibility, at five points in the evening (a reading, not a measurement) ---------- */
const ARC_COL=["sheila","eric","gerald","birling","sybil"];
function arcChart(on){
  const W=640,H=260,L=44,B=34,T=14,Rg=16,xs=ARC_ST.length,iw=W-L-Rg,ih=H-T-B;
  const X=i=>L+(xs>1?i*iw/(xs-1):0),Y=v=>T+ih-(v/10)*ih;
  const grid=[0,5,10].map(v=>`<line class="arc-grid" x1="${L}" x2="${W-Rg}" y1="${Y(v)}" y2="${Y(v)}"/><text class="arc-y" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("");
  const labs=ARC_ST.map((s,i)=>`<text class="arc-x" x="${X(i)}" y="${H-12}" text-anchor="${i===0?"start":i===xs-1?"end":"middle"}">${i+1}</text>`).join("");
  const lines=ARCS_L.filter(a=>on[a.who]).map(a=>`<g class="arc-g" data-who="${esc(a.who)}"><polyline class="arc-line" fill="none" points="${a.pts.map((p,i)=>X(i)+","+Y(p.v)).join(" ")}"/>${a.pts.map((p,i)=>`<circle class="arc-pt" cx="${X(i)}" cy="${Y(p.v)}" r="5"><title>${esc(a.label+", "+ARC_ST[i]+": "+p.v+" out of 10")}</title></circle>`).join("")}</g>`).join("");
  return `<svg class="arc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="A reading of how far each chosen person accepts responsibility, from 0 to 10, at five points in the play">${grid}${labs}${lines}</svg>`}
function relationMap(sel){
  const nodes=["birling","sybil","sheila","eric","gerald","eva","inspector","edna"].filter(w=>PERSON(w)||REL.some(r=>r.a===w||r.b===w));
  const W=560,H=420,cx=W/2,cy=H/2,rx=W/2-70,ry=H/2-44;const pos={};nodes.forEach((w,i)=>{const t=-Math.PI/2+i*2*Math.PI/nodes.length;pos[w]=[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
  const edges=REL.filter(r=>pos[r.a]&&pos[r.b]&&(!sel||r.a===sel||r.b===sel));
  const dim=r=>sel&&r.a!==sel&&r.b!==sel;
  return `<svg class="people-map" viewBox="0 0 ${W} ${H}" role="group" aria-label="Who is tied to whom: choose a person to see their ties">
   ${REL.filter(r=>pos[r.a]&&pos[r.b]).map(r=>`<line class="rel rel-${esc(r.kind)}${dim(r)?" dim":""}" data-kind="${esc(r.kind)}" x1="${pos[r.a][0].toFixed(0)}" y1="${pos[r.a][1].toFixed(0)}" x2="${pos[r.b][0].toFixed(0)}" y2="${pos[r.b][1].toFixed(0)}"><title>${esc(whoName(r.a)+" and "+whoName(r.b)+": "+r.label)}</title></line>`).join("")}
   ${nodes.map(w=>`<g class="map-node${sel===w?" on":""}" data-who="${w}" data-act="mapPick" role="button" tabindex="0" aria-pressed="${sel===w}" aria-label="${esc(whoName(w))}"><circle cx="${pos[w][0].toFixed(0)}" cy="${pos[w][1].toFixed(0)}" r="26"/><text x="${pos[w][0].toFixed(0)}" y="${(pos[w][1]+4).toFixed(0)}" text-anchor="middle">${esc(whoFirst(w))}</text></g>`).join("")}</svg>`}
const REL_KINDS={family:"Family",romance:"Engaged",power:"Business and power",harm:"What each did to Eva",inquiry:"Questioned by the Inspector",service:"Below stairs"};
VIEWS.arcs=()=>{
  const on=isObj(V.arcOn)?V.arcOn:(V.arcOn={sheila:true,eric:true,gerald:true,birling:true,sybil:true});
  const sel=V.mapSel||"",rels=REL.filter(r=>!sel||r.a===sel||r.b===sel);
  const who=V.arcWho&&ARCS_L.find(a=>a.who===V.arcWho)?V.arcWho:(ARCS_L[0]&&ARCS_L[0].who),A=ARCS_L.find(a=>a.who===who);
  return `${head("An Inspector Calls","Arcs and the map","How each person changes, and who is tied to whom. Both are readings: they are ways of seeing the play, and not measurements of it.")}
  ${panel("arcs","How far do they accept responsibility?",ARCS_L.length?`<p class="advice-label"><span class="badge lab-note">One reading, not a measurement</span> Zero is refusing to see any part in what happened. Ten is owning all of it. You are meant to disagree with some of these numbers, and say why.</p>
   <div class="row arc-pick" role="group" aria-label="Who to show">${ARCS_L.map(a=>`<button type="button" class="tog" data-act="arcTog" data-who="${a.who}" aria-pressed="${!!on[a.who]}" data-who-c="${a.who}">${esc(a.label)}</button>`).join("")}</div>
   <div class="arc-wrap">${arcChart(on)}<ol class="arc-key">${ARC_ST.map((s,i)=>`<li><b>${i+1}</b> ${esc(s)}</li>`).join("")}</ol></div>
   <h4 class="lh">Why these numbers?</h4><div class="row" role="group" aria-label="Whose reasons">${ARCS_L.map(a=>`<button type="button" class="btn sm${a.who===who?" pri":""}" data-act="arcWho" data-who="${a.who}">${esc(a.label)}</button>`).join("")}</div>
   ${A?`<ol class="arc-why">${A.pts.map((p,i)=>`<li><b>${esc(ARC_ST[i])}: ${p.v}</b> ${rich(p.why)}</li>`).join("")}</ol>`:""}
   <details class="fold"><summary>The same numbers as a table</summary><div class="fold-body matrix-wrap"><table class="matrix"><thead><tr><th scope="col">Person</th>${ARC_ST.map((s,i)=>`<th scope="col">${i+1}</th>`).join("")}</tr></thead><tbody>${ARCS_L.map(a=>`<tr><th scope="row">${esc(a.label)}</th>${a.pts.map(p=>`<td>${p.v}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`:empty("No arcs written yet"))}
  ${panel("map","Who is tied to whom",REL.length?`<p class="advice-label"><span class="badge lab-note">A map of the play’s ties</span> Choose a person to see only their ties. Lines are coloured by kind.</p>
   <div class="row" role="group" aria-label="Whose ties">${["birling","sybil","sheila","eric","gerald","eva","inspector","edna"].map(w=>`<button type="button" class="tog" data-act="mapPick" data-who="${w}" aria-pressed="${sel===w}">${esc(whoFirst(w))}</button>`).join("")}${sel?`<button type="button" class="btn sm" data-act="mapPick" data-who="">Show everyone</button>`:""}</div>
   <div class="map-wrap">${relationMap(sel)}</div>
   <ul class="rel-list">${rels.map(r=>`<li class="rel-item" data-kind="${esc(r.kind)}"><b>${esc(whoName(r.a))} and ${esc(whoName(r.b))}.</b> <span class="chip">${esc(REL_KINDS[r.kind]||r.kind)}</span> ${esc(r.label)}. ${rich(r.note||"")}</li>`).join("")}</ul>`:empty("No ties written yet"))}
  ${nextStep([["Trace one person","Follow them line by line.",`data-go="trace"`],["Responsibility ledger","Share out the blame, then argue the other side.",`data-go="games.ledger"`]])}`};
ACT.arcTog=b=>{const o=V.arcOn||(V.arcOn={});o[b.dataset.who]=!o[b.dataset.who];rerender()};
ACT.arcWho=b=>{V.arcWho=b.dataset.who;rerender()};
ACT.mapPick=b=>{const w=b.dataset.who||b.getAttribute("data-who")||"";V.mapSel=V.mapSel===w?"":w;rerender()};
document.addEventListener("keydown",e=>{const g=e.target.closest&&e.target.closest(".map-node");if(g&&(e.key==="Enter"||e.key===" ")){e.preventDefault();ACT.mapPick(g)}});

/* ---------- Rival readings: two readings and the lines that fit each. Sort the evidence, then check ---------- */
function rivalsHTML(){
  return RVL.map(r=>fold(`<b>${esc(r.q)}</b>`,`<div class="rv-pair"><div class="rv-a"><p class="mono">${esc(r.a.label)}</p><p>${rich(r.a.text)}</p></div><div class="rv-b"><p class="mono">${esc(r.b.label)}</p><p>${rich(r.b.text)}</p></div></div>
   <p class="note">Sort each line: which reading does it fit best, or does it fit both? Your sort is saved, and each one can be checked.</p>
   <ul class="rv-ev">${arr(r.ev).filter(x=>QUOTE(x.qid)&&frAllowed(QUOTE(x.qid).act)).map(x=>{const pk=nb("rv."+r.id+"."+x.qid);
    return `<li class="rv-line" data-pick="${esc(pk||"")}"><p>${qchip(x.qid)}</p><div class="row" role="group" aria-label="Which reading does this line fit?">${[["a","Reading A"],["b","Reading B"],["both","Both"]].map(([k,l])=>`<button type="button" class="opt sm${pk===k?" on":""}" data-act="rvPick" data-r="${esc(r.id)}" data-q="${x.qid}" data-k="${k}" aria-pressed="${pk===k}">${l}</button>`).join("")}</div>${pk?`<p class="note"><b>${pk===x.side?"That fits.":"One other way to sort it: "+(x.side==="both"?"both":"Reading "+x.side.toUpperCase())+"."}</b> ${rich(x.note||"")}</p>`:""}</li>`}).join("")}</ul>
   <p class="note">The best answers choose one reading and still say what the other notices.</p>`,{cls:"rv-fold"})).join("")}
ACT.rvPick=b=>{nbSet("rv."+b.dataset.r+"."+b.dataset.q,b.dataset.k);save();rerender()};
/* the ideas page gets a Rival readings panel (after the debates) */
{const _ideas=VIEWS.ideas;VIEWS.ideas=(a,b)=>{const h=_ideas(a,b);if(!RVL.length)return h;const i=h.lastIndexOf('<section class="nextstep">');
  const pn=panel("rivals","Rival readings",`<p class="note">Questions where two readings both have evidence. Sort the lines for each, then compare.</p>${rivalsHTML()}`,{d:2});
  return i<0?h+pn:h.slice(0,i)+pn+h.slice(i)}}

/* ---------- Weigh the evidence: a claim that says too much, three lines, one of which argues against it ---------(lines shown in a shuffled order per claim, so the odd one out is not always in the same place) ---------- */
const weighPool=()=>WGH.filter(w=>arr(w.lines).every(id=>QUOTE(id)&&frAllowed(QUOTE(id).act)));
function weighView(){
  const pool=weighPool();if(!pool.length)return `${head("Quotations","Weigh the evidence","")}${empty("No claims yet")}`;
  const st=gstate("weigh",()=>({i:0,ans:null,score:0}));st.i=Math.min(st.i,pool.length);
  if(st.i>=pool.length)return `${head("Quotations","Weigh the evidence","")}<section class="panel flat gend"><p class="big">${st.score} of ${pool.length}</p><p>Tentative words and a fairer claim do more work than a loud one.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="weigh">Again</button>${goBtn("quotes.clinic","Interpretation clinic")}</div></section>${nowUse("weigh")}`;
  const w=pool[st.i];if(!st.ord||st.ord.k!==w.id)st.ord={k:w.id,o:shuffle(w.lines.map((_,i)=>i))};const shown=st.ord.o.map(i=>({id:w.lines[i],i}));
  return `${head("Quotations","Weigh the evidence","Here is a claim that says too much. Three lines might support it, but one of them argues against it. Find the one, then say the claim more fairly.")}
  <section class="panel flat weigh"><p class="count">Claim ${st.i+1} of ${pool.length}. Score ${st.score}.</p><p class="weigh-claim">${rich(w.claim)}</p>
   <p class="note">Which line argues against it?</p>
   <ul class="weigh-lines">${shown.map(({id,i})=>`<li>${qcard(id,{themes:false,extra:`<button type="button" class="btn sm${st.ans===i?(i===w.against?" right":" wrong"):(st.ans!=null&&i===w.against?" right":"")}" data-act="weighPick" data-i="${i}"${st.ans!=null?" disabled":""}>This one argues against it</button>`})}</li>`).join("")}</ul>
   ${st.ans!=null?`<div class="gfb" role="status"><p><b>${st.ans===w.against?"Yes.":"Not quite."}</b> ${rich(w.why)}</p><p><b>A fairer claim:</b> ${cover(rich(w.fairer))}</p></div><div class="row"><button type="button" class="btn pri" data-act="weighNext">${st.i+1>=pool.length?"See my score":"Next claim"}</button></div>`:""}</section>`}
ACT.weighPick=b=>{const st=GS.weigh,pool=weighPool(),w=pool[st.i];if(st.ans!=null)return;st.ans=+b.dataset.i;const ok=st.ans===w.against;if(ok)st.score++;bump("weigh");toastQ(ok?"right":"wrong");rerender()};
ACT.weighNext=()=>{const st=GS.weigh;st.i++;st.ans=null;rerender()};

/* ---------- Interpretation clinic: repair a sentence that says too much ---------- */
const clinicPool=()=>CLN;
function clinicView(){
  const pool=clinicPool();if(!pool.length)return `${head("Quotations","Interpretation clinic","")}${empty("No patients yet")}`;
  const st=gstate("clinic",()=>({i:0}));st.i=Math.max(0,Math.min(st.i,pool.length-1));const c=pool[st.i],done=nb("clinic."+c.id);
  return `${head("Quotations","Interpretation clinic","A sentence that says too much needs treatment. Rewrite it so a careful reader would accept it, then compare with one repair.")}
  <section class="panel flat clinic"><p class="count">Patient ${st.i+1} of ${pool.length}</p><p class="clinic-bad"><span class="badge lab-note">The sentence</span> ${esc(c.bad)}</p>
   <label class="lab" for="${fid("notes.clinic_text."+c.id)}">Your repair</label>${ta("notes.clinic_text."+c.id,"Add a tentative word, a short quotation, and say what the line does.",4,"Your repair")}
   <div class="row"><button type="button" class="btn pri" data-act="clinicShow" aria-pressed="${!!done}">${done?"Hide the repair":"Show one repair"}</button>${st.i>0?`<button type="button" class="btn" data-act="clinicGo" data-d="-1">← Previous</button>`:""}${st.i<pool.length-1?`<button type="button" class="btn" data-act="clinicGo" data-d="1">Next →</button>`:""}</div>
   ${done?`<div class="gfb"><p class="lab">One repair, not the only one</p><p>${rich(c.fix)}</p><p class="note"><b>What changed:</b> ${rich(c.why)}</p></div>`:""}</section>${done&&st.i===pool.length-1?nowUse("clinic"):""}`}
ACT.clinicShow=()=>{const st=GS.clinic,c=clinicPool()[st.i];const was=nb("clinic."+c.id);nbSet("clinic."+c.id,was?0:1);if(!was){bump("clinic");toastQ("right")}save();rerender()};
ACT.clinicGo=b=>{GS.clinic.i+=+b.dataset.d;rerender()};
{const _q=VIEWS.quotes;VIEWS.quotes=(a,b)=>a==="weigh"?weighView():a==="clinic"?clinicView():_q(a,b)}
