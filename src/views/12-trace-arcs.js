const MAP_FIRST={birling:"Arthur",sybil:"Sybil",sheila:"Sheila",eric:"Eric",gerald:"Gerald",eva:"Eva",inspector:"Inspector",edna:"Edna"};
function whoFirst(w){return MAP_FIRST[w]||String(whoName(w)||w).split(" ")[0]}
/* ================= VIEWS: Trace and the whole-play thread · Arcs and the people map · Rival readings · Weigh the evidence · Interpretation clinic =================
   #trace[.person.<id> | .idea.<id>] · #arcs · panel “rivals” on #ideas · #quotes.weigh · #quotes.clinic
   Content: ARCS, ARC_STOPS, RELATIONS (arcs.js), RIVALS, WEIGH, CLINIC (argue.js). Choices are kept in U.notes.rv / U.notes.weigh / U.notes.clinic.
   Arcs and the map are readings, never measurements, and say so. */

/* ---------- Trace (Hereafter's model, 7 Dec 2026): the whole play as one line at the top, the traced lines lit and joined; pick a person or an idea; then the thread itself, step by step, each line with what it shows and Look closer; then How it changes and an essay question. A person's thread is their key lines (PEOPLE key, else the lines they speak); an idea's is its curated moments (IDEAS through, else every line tagged with it). ---------- */
const TRACE_WHO=["birling","sybil","sheila","gerald","eric","inspector","eva","edna"];
function traceMatch(kind,id){return QB.filter(q=>kind==="person"?q.who===id:arr(q.themes).includes(id)).map(q=>q.id)}
function traceTitle(kind,id){return kind==="person"?whoName(id):themeName(id)}
/* the steps of a thread, in play order: {q, act, moment, note} */
function traceSteps(kind,id){
  const ord=x=>QB.indexOf(QUOTE(x));
  if(kind==="idea"){const i=IDEA(id),th=i?arr(i.through).filter(t=>t&&t.qid&&QUOTE(t.qid)):[];
    if(th.length)return th.map(t=>({q:t.qid,act:t.act==="end"?"end":+QUOTE(t.qid).act,moment:t.moment||QUOTE(t.qid).moment||""}));}
  const p=kind==="person"?PERSON(id):null,key=p?arr(p.key).filter(x=>QUOTE(x)):[];
  const ids=key.length?key.slice().sort((a,b)=>ord(a)-ord(b)):traceMatch(kind,id);
  return ids.map(x=>{const q=QUOTE(x);return {q:x,act:+q.act,moment:q.moment||""}})}
/* the telescope (Hereafter's, 12 Dec 2026): the whole play on one line, act by act, one point for every moment in the bank;
   the moments on the thread are lit and joined by arcs, which draw themselves in order when a thread is chosen, as in Hereafter */
const TR_PTS=(()=>{let m=null;return ()=>{if(m)return m;m={};[1,2,3].forEach(a=>{const seen=[];QB.filter(q=>+q.act===a).forEach(q=>{const k=q.moment||q.id;if(!seen.includes(k))seen.push(k)});m[a]=seen});return m}})();
function traceScope(steps,W,ph){
  const L=ph?12:24,R=ph?12:24,Y=ph?70:80,acts=[1,2,3],P=TR_PTS(),cnt=acts.map(a=>P[a].length||1),endW=ph?40:64,gap=ph?10:22,tot=cnt.reduce((s,x)=>s+x,0);
  const step=(W-L-R-endW-gap*acts.length)/tot,X={};let x=L;
  acts.forEach((a,i)=>{P[a].forEach((m,j)=>{X[a+"|"+m]=x+step*(j+.5)});x+=step*cnt[i]+gap});
  const endX=x+endW/2;
  const at=st=>{if(st.act==="end")return endX;const q=QUOTE(st.q);return q?X[(+q.act)+"|"+(q.moment||q.id)]:null};
  const lit=new Set(steps.filter(st=>frAllowed(st.act)).map(at).filter(v=>v!=null).map(v=>v.toFixed(1)));
  let s=`<svg class="tr-scope-svg${ph?" tr-ph":" tr-wide"}" viewBox="0 0 ${W} ${ph?96:116}" aria-hidden="true" focusable="false"><line class="tr-base" x1="${L-10}" x2="${W-R+10}" y1="${Y}" y2="${Y}"/>`;
  x=L;acts.forEach((a,i)=>{const A=ACTN(a),lock=!frAllowed(a),a0=x,a1=x+step*cnt[i];
    s+=`<g class="tr-band${lock?" locked":""}"><path class="tr-brk" d="M${(a0+3).toFixed(1)} ${ph?30:40}V${ph?24:32}H${(a1-3).toFixed(1)}V${ph?30:40}"/><text class="tr-al" x="${((a0+a1)/2).toFixed(1)}" y="${ph?18:24}" text-anchor="middle">${esc(actLabel(a))}${A&&A.title&&!ph?` <tspan class="tr-at">${esc(A.title)}</tspan>`:""}</text>`;
    P[a].forEach(m=>{const cx=X[a+"|"+m],on=!lock&&lit.has(cx.toFixed(1));if(!on)s+=`<circle class="tr-pt" cx="${cx.toFixed(1)}" cy="${Y}" r="${ph?2.4:3.4}"/>`});
    s+=`</g>`;x=a1+gap});
  s+=`<text class="tr-al" x="${endX.toFixed(1)}" y="${ph?18:24}" text-anchor="middle">The end</text>`;
  const pts=[];steps.filter(st=>frAllowed(st.act)).forEach(st=>{const v=at(st);if(v!=null&&(!pts.length||Math.abs(pts[pts.length-1]-v)>.5))pts.push(v)});
  const T=k=>(.15+k*.28).toFixed(2)+"s";
  for(let k=1;k<pts.length;k++){const a=pts[k-1],b=pts[k],h=Math.min(ph?22:32,7+Math.abs(b-a)*.2);s+=`<path class="tr-arc" pathLength="1" style="--d:${T(k-1)}" d="M${a.toFixed(1)} ${Y} Q${((a+b)/2).toFixed(1)} ${(Y-2*h).toFixed(1)} ${b.toFixed(1)} ${Y}"/>`}
  s+=pts.map((v,k)=>`<circle class="tr-dot" style="--d:${T(Math.max(0,k-1))}" cx="${v.toFixed(1)}" cy="${Y}" r="${ph?4.4:6}"/>`).join("");
  return s+`</svg>`}
VIEWS.trace=(kind,id)=>{
  /* with nothing chosen, open on the Inspector's thread, as Hereafter and Tidings open on a thread, never an empty picker (cross-site set C);
     the opening thread is not something the pupil did, so it earns nothing */
  const chose=!!kind;
  if(!kind&&PERSON("inspector")){kind="person";id="inspector"}
  const k=kind==="idea"?"idea":kind==="person"?"person":"",tid=k?id:"";
  const ok=k==="person"?!!PERSON(tid)||TRACE_WHO.includes(tid):k==="idea"?!!IDEA(tid):false;
  const steps=ok?traceSteps(k,tid):[],open=steps.filter(st=>frAllowed(st.act)),hid=steps.length-open.length;
  const name=ok?traceTitle(k,tid):"";
  const row=(lab,sub,items)=>`<div class="tr-row"><p class="tr-lab"><span>${lab}</span><em>${sub}</em></p><div class="tr-opts" role="group" aria-label="${lab}">${items}</div></div>`;
  const tog=(go,on,label)=>`<button type="button" class="tog" data-go="${go}" aria-pressed="${on}">${esc(label)}</button>`;
  const pick=`<div class="tr-pick">${row("People","who change, or refuse to",TRACE_WHO.filter(w=>PERSON(w)||QB.some(q=>q.who===w)).map(w=>tog("trace.person."+w,k==="person"&&tid===w,whoName(w))).join(""))}
   ${row("Themes","what the play argues",IDL.map(i=>tog("trace.idea."+i.id,k==="idea"&&tid===i.id,i.name)).join(""))}</div>`;
  const scope=`<div class="tr-scope"><p class="tr-scope-h"><span>The whole play on one line</span>${ok?`<span class="tr-follow">Following: ${esc(name)}</span>`:""}</p>${traceScope(ok?steps:[],1000)}${traceScope(ok?steps:[],420,1)}</div>`;
  let trail="";
  if(ok){
    const p=k==="person"?PERSON(tid):null,i=k==="idea"?IDEA(tid):null;
    const line=p?(p.tag||p.role||""):i?(i.line||""):"";
    const items=open.map(st=>{const q=QUOTE(st.q),says=q.ex&&q.ex.says,end=st.act==="end",n=end?"":+q.act;
      return `<li class="tr-step" data-who="${esc(q.who)}">${end?`<span class="tr-no" aria-hidden="true"><b>End</b></span>`:`<button type="button" class="tr-no" data-go="act.${n}" aria-label="Open Act ${n}"><b>Act ${n}</b></button>`}<div class="tr-body"><h5>${esc(st.moment)}</h5><button type="button" class="tr-q" data-act="explode" data-q="${st.q}" title="Look closer">${q.sd?`<i>${esc(q.text)}</i>`:`“${esc(q.text)}”`}</button><p class="tr-who">${esc(q.sd?"Stage direction":whoName(q.who))}</p>${says?`<p class="tr-says">${cover(esc(says))}</p>`:""}</div></li>`}).join("");
    const f=open[0]&&QUOTE(open[0].q),l=open.length>1&&QUOTE(open[open.length-1].q);
    const short=q=>{const t=q.text.split(/(?<=[.!?])\s/)[0];return t.length>80?t.slice(0,78)+"…":t};
    const qn=k==="person"?`How does Priestley present ${name} in An Inspector Calls?`:`How does Priestley explore ${name.toLowerCase()} in An Inspector Calls?`;
    const TRBTN=`<div class="row">${k==="person"?goBtn("person."+tid,"Read about "+name,"sm"):goBtn("idea."+tid,"Read about this theme","sm")}${goBtn("write.plan","Plan an essay on it","sm pri")}</div>`;
    trail=`<section class="tr-trail" aria-labelledby="tr-name">
     <div class="tr-head"><div><p class="tr-kind">${k==="person"?"Trace a person":"Trace a theme"}</p><h3 class="tr-name" id="tr-name">${esc(name)}.</h3>${line?`<p class="tr-line">${esc(line)}</p>`:""}</div><p class="tr-count"><b>${open.length}</b><span>${hid?"so far":open.length===1?"line on the thread":"lines on the thread"}</span></p></div>
     ${hid?`<p class="note">${hid} more line${hid===1?" is":"s are"} in acts you have not read yet.</p>`:""}
     <div class="tr-two"><ol class="tr-steps">${items}</ol>
     ${f?`<div class="tr-essay"><div><h4>What has changed?</h4><p>It begins with ${f.sd?`<i>${esc(short(f))}</i>`:`“${esc(short(f))}”`} (${esc(actLabel(f.act))})${l?` and ends with ${l.sd?`<i>${esc(short(l))}</i>`:`“${esc(short(l))}”`} (${esc(actLabel(l.act))})`:""}. Say in one sentence what has changed between those two lines, and why Priestley wants us to notice.</p></div>
      <div><h4>Try an essay question</h4><p class="tr-qn">“${esc(qn)}”</p><p class="note">One way in (advice): take three lines from this thread, one from each act, and say what each one shows.</p></div>${TRBTN}</div>`:`<div class="tr-essay">${TRBTN}</div>`}</div></section>`;
    if(chose&&!nb("trace."+k+"_"+tid)){nbSet("trace."+k+"_"+tid,1);bump("trace")}
  }
  return `<h2 class="h2 sr" id="trace-h" tabindex="-1">Trace</h2>${scope}${pick}${trail||`<p class="note tr-empty">Choose a person or a theme above. Their lines light up on the play, and the thread opens below.</p>`}`};
/* the bead thread: one node per bank line, act by act (The play page) */
function threadHTML(lit){
  const L=new Set(lit);
  const acts=[1,2,3];
  return `<ol class="thread" aria-label="The whole play, one node for every quotation in the bank">${acts.map(n=>{
   const qs=QB.filter(q=>+q.act===n),a=ACTN(n);const on=qs.filter(q=>L.has(q.id)).length;
   return `<li class="thread-act${on?" lit":""}" data-act-n="${n}"><div class="thread-head"><span class="thread-dot" aria-hidden="true"></span><b>${esc(actLabel(n))}</b>${a&&a.title?` <span class="note">${esc(a.title)}</span>`:""}${on?` <span class="chip">${on} line${on===1?"":"s"}</span>`:""}</div>
   <ul class="thread-nodes">${qs.map(q=>`<li><button type="button" class="th-node${L.has(q.id)?" lit":""}" data-act="explode" data-q="${q.id}" data-who="${esc(q.who)}" title="${esc(whoName(q.who)+": "+q.text)}"${frAllowed(q.act)?"":" disabled"}><span class="sr">${esc(whoName(q.who)+": "+q.text)}</span></button></li>`).join("")}</ul></li>`}).join("")}<li class="thread-act end${L.size&&U.studied["act.end"]?" lit":""}" data-act-n="end"><div class="thread-head"><span class="thread-dot" aria-hidden="true"></span><b>The end</b> <span class="note">The telephone rings.</span></div></li></ol>`}

/* ---------- Arcs: how far each person accepts responsibility, at five points in the evening (a reading, not a measurement) ---------- */
const ARC_COL=["sheila","eric","gerald","birling","sybil"];
/* drawn to the width of the screen, so the words stay readable on a phone; each line carries its own name at the end */
function arcChart(on){
  const ph=innerWidth<720,W=ph?360:780,H=ph?300:380,L=26,B=ph?28:52,T=14,Rg=18+Math.max(...ARCS_L.map(a=>a.label.length))*7.6,xs=ARC_ST.length,iw=W-L-Rg,ih=H-T-B;
  const X=i=>L+(xs>1?i*iw/(xs-1):0),Y=v=>T+ih-(v/10)*ih;
  const grid=[0,5,10].map(v=>`<line class="arc-grid" x1="${L}" x2="${W-Rg}" y1="${Y(v)}" y2="${Y(v)}"/><text class="arc-y" x="${L-8}" y="${Y(v)+4}" text-anchor="end">${v}</text>`).join("");
  const two=s=>{const w=s.split(" ");let k=1,best=1e9;for(let n=1;n<w.length;n++){const d=Math.abs(w.slice(0,n).join(" ").length-w.slice(n).join(" ").length);if(d<best){best=d;k=n}}return [w.slice(0,k).join(" "),w.slice(k).join(" ")]};
  const labs=ARC_ST.map((s,i)=>{const [a,b]=two(s),x=X(i).toFixed(1),an=i===0?"start":"middle",x0=i===0?L:x;return ph?`<text class="arc-x" x="${x}" y="${H-8}" text-anchor="middle">${i+1}</text>`:`<text class="arc-x" text-anchor="${an}"><tspan x="${x0}" y="${H-28}">${esc(a)}</tspan><tspan x="${x0}" y="${H-12}">${esc(b)}</tspan></text>`}).join("");
  const shown=ARCS_L.filter(a=>on[a.who]),ends=shown.map(a=>({a,y:Y(a.pts[a.pts.length-1].v)})).sort((p,q)=>p.y-q.y),gap=ph?15:18;
  ends.forEach((e,i)=>{if(i)e.y=Math.max(e.y,ends[i-1].y+gap)});
  for(let i=ends.length-1,lim=T+ih+4;i>=0;i--){if(ends[i].y>lim)ends[i].y=lim;lim=ends[i].y-gap}
  const lines=shown.map(a=>`<g class="arc-g" data-who="${esc(a.who)}"><polyline class="arc-line" fill="none" points="${a.pts.map((p,i)=>X(i).toFixed(1)+","+Y(p.v).toFixed(1)).join(" ")}"/>${a.pts.map((p,i)=>`<circle class="arc-pt" cx="${X(i).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="5"><title>${esc(a.label+", "+ARC_ST[i]+": "+p.v+" out of 10")}</title></circle>`).join("")}<text class="arc-end" x="${(X(xs-1)+11).toFixed(1)}" y="${(ends.find(e=>e.a===a).y+4).toFixed(1)}">${esc(a.label)}</text></g>`).join("");
  return `<svg class="arc-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="A reading of how far each chosen person accepts responsibility, from 0 to 10, at five points in the play">${grid}${labs}${lines}</svg>`}
/* the people map: Eva's empty mount in the middle, because everybody is tied to her, and the cast in their cameos round her */
function relationMap(sel){
  const all=["inspector","sheila","gerald","edna","eric","sybil","birling","eva"].filter(w=>PERSON(w)||REL.some(r=>r.a===w||r.b===w)),hub=all.includes("eva")?"eva":"",rest=all.filter(w=>w!==hub);
  const W=600,H=560,cx=W/2,cy=H/2-8,rx=W/2-52,ry=H/2-68,pos={};if(hub)pos[hub]=[cx,cy];
  rest.forEach((w,i)=>{const t=-Math.PI/2+i*2*Math.PI/rest.length;pos[w]=[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
  const size=w=>w===hub?[96,120]:[72,90],near=w=>!sel||w===sel||REL.some(r=>(r.a===sel&&r.b===w)||(r.b===sel&&r.a===w));
  const dim=r=>sel&&r.a!==sel&&r.b!==sel,P=typeof ART!=="undefined"&&ART.person||{},ties=REL.filter(r=>pos[r.a]&&pos[r.b]);
  const face=w=>{const [a,b]=size(w),[x,y]=pos[w];return (P[w]||P._||"").replace(/ role="img"/,"").replace(/ aria-label="[^"]*"/,"").replace("<svg ",`<svg x="${(x-a/2).toFixed(0)}" y="${(y-b/2).toFixed(0)}" width="${a}" height="${b}" aria-hidden="true" `)};
  return `<svg class="people-map pm3" viewBox="0 0 ${W} ${H}" role="group" aria-label="Who is tied to whom: choose a person to see their ties">
   ${ties.slice().sort((a,b)=>(dim(b)?1:0)-(dim(a)?1:0)).map(r=>`<line class="rel rel-${esc(r.kind)}${dim(r)?" dim":""}" data-kind="${esc(r.kind)}" x1="${pos[r.a][0].toFixed(0)}" y1="${pos[r.a][1].toFixed(0)}" x2="${pos[r.b][0].toFixed(0)}" y2="${pos[r.b][1].toFixed(0)}"><title>${esc(whoName(r.a)+" and "+whoName(r.b)+": "+r.label)}</title></line>`).join("")}
   ${all.map(w=>{const [a,b]=size(w),[x,y]=pos[w];return `<g class="map-node${sel===w?" on":""}${near(w)?"":" faint"}" data-who="${w}" data-act="mapPick" role="button" tabindex="0" aria-pressed="${sel===w}" aria-label="${esc(whoName(w))}"><ellipse class="mn-ring" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${a/2+4}" ry="${b/2+4}"/>${face(w)}<text x="${x.toFixed(0)}" y="${(y+b/2+20).toFixed(0)}" text-anchor="middle">${esc(whoFirst(w))}</text></g>`}).join("")}</svg>`}
const REL_KINDS={family:"Family",romance:"Engaged",power:"Business and power",harm:"What each did to Eva",inquiry:"Questioned by the Inspector",service:"Below stairs"};
VIEWS.arcs=()=>{
  const on=isObj(V.arcOn)?V.arcOn:(V.arcOn={sheila:true,eric:true,gerald:true,birling:true,sybil:true});
  const sel=V.mapSel==null?"eva":V.mapSel,rels=REL.filter(r=>!sel||r.a===sel||r.b===sel);
  const who=V.arcWho&&ARCS_L.find(a=>a.who===V.arcWho)?V.arcWho:(ARCS_L[0]&&ARCS_L[0].who),A=ARCS_L.find(a=>a.who===who);
  return `${head("An Inspector Calls","Arcs and the map","How each person changes, and who is tied to whom. Both are readings: they are ways of seeing the play, and not measurements of it.")}
  ${panel("arcs","How far do they accept responsibility?",ARCS_L.length?`<p class="advice-label"><span class="badge lab-note">One reading, not a measurement</span> Zero is refusing to see any part in what happened. Ten is owning all of it. You are meant to disagree with some of these numbers, and say why.</p>
   <div class="row arc-pick" role="group" aria-label="Who to show">${ARCS_L.map(a=>`<button type="button" class="tog" data-act="arcTog" data-who="${a.who}" aria-pressed="${!!on[a.who]}" data-who-c="${a.who}">${esc(a.label)}</button>`).join("")}</div>
   <div class="arc-two"><div class="arc-wrap">${arcChart(on)}<ol class="arc-key">${ARC_ST.map((s,i)=>`<li><b>${i+1}</b> ${esc(s)}</li>`).join("")}</ol></div>
   <div class="arc-say"><h4 class="lh">Why these numbers?</h4><div class="row" role="group" aria-label="Whose reasons">${ARCS_L.map(a=>`<button type="button" class="btn sm${a.who===who?" pri":""}" data-act="arcWho" data-who="${a.who}">${esc(a.label)}</button>`).join("")}</div>
   ${A?`<ol class="arc-why">${A.pts.map((p,i)=>`<li><b>${esc(ARC_ST[i])}: ${p.v}</b> ${rich(p.why)}</li>`).join("")}</ol>`:""}</div></div>
   <details class="fold"><summary>The same numbers as a table</summary><div class="fold-body matrix-wrap"><table class="matrix"><thead><tr><th scope="col">Person</th>${ARC_ST.map((s,i)=>`<th scope="col">${i+1}</th>`).join("")}</tr></thead><tbody>${ARCS_L.map(a=>`<tr><th scope="row">${esc(a.label)}</th>${a.pts.map(p=>`<td>${p.v}</td>`).join("")}</tr>`).join("")}</tbody></table></div></details>`:empty("No arcs written yet"))}
  ${panel("map","Who is tied to whom",REL.length?`<p class="advice-label"><span class="badge lab-note">A map of the play’s ties</span> Choose a person to see only their ties, or show everyone at once.</p>
   <div class="row" role="group" aria-label="Whose ties">${["birling","sybil","sheila","eric","gerald","eva","inspector","edna"].map(w=>`<button type="button" class="tog" data-act="mapPick" data-who="${w}" aria-pressed="${sel===w}">${esc(whoFirst(w))}</button>`).join("")}<button type="button" class="tog" data-act="mapPick" data-who="" aria-pressed="${!sel}">Everyone</button></div>
   <div class="${sel?"pmap":"pmap-all"}"><div class="map-wrap">${relationMap(sel)}</div>
   <ul class="rel-list">${rels.map(r=>`<li class="rel-item" data-kind="${esc(r.kind)}"><b>${esc(whoName(r.a))} and ${esc(whoName(r.b))}.</b> <span class="chip">${esc(REL_KINDS[r.kind]||r.kind)}</span> ${esc(r.label)}. ${rich(r.note||"")}</li>`).join("")}</ul></div>`:empty("No ties written yet"))}
  ${nextStep([["Trace one person","Follow them line by line.",`data-go="trace"`],["Responsibility ledger","Share out the blame, then argue the other side.",`data-go="games.ledger"`]])}`};
ACT.arcTog=b=>{const o=V.arcOn||(V.arcOn={});o[b.dataset.who]=!o[b.dataset.who];rerender()};
ACT.arcWho=b=>{V.arcWho=b.dataset.who;rerender()};
ACT.mapPick=b=>{const w=b.dataset.who||b.getAttribute("data-who")||"";V.mapSel=w;rerender()};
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
  const pool=weighPool();if(!pool.length)return `${head("Quotes","Weigh the evidence","")}${empty("No claims yet")}`;
  const st=gstate("weigh",()=>({i:0,ans:null,score:0}));st.i=Math.min(st.i,pool.length);
  if(st.i>=pool.length)return `${head("Quotes","Weigh the evidence","")}<section class="panel flat gend"><p class="big">${st.score} of ${pool.length}</p><p>Tentative words and a fairer claim do more work than a loud one.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="weigh">Again</button>${goBtn("quotes.clinic","Interpretation clinic")}</div></section>${nowUse("weigh")}`;
  const w=pool[st.i];if(!st.ord||st.ord.k!==w.id)st.ord={k:w.id,o:shuffle(w.lines.map((_,i)=>i))};const shown=st.ord.o.map(i=>({id:w.lines[i],i}));
  return `${head("Quotes","Weigh the evidence","Here is a claim that says too much. Three lines might support it, but one of them argues against it. Find the one, then say the claim more fairly.")}
  <section class="panel flat weigh"><p class="count">Claim ${st.i+1} of ${pool.length}. Score ${st.score}.</p><p class="weigh-claim">${rich(w.claim)}</p>
   <p class="note">Which line argues against it?</p>
   <ul class="weigh-lines">${shown.map(({id,i})=>`<li>${qcard(id,{themes:false,extra:`<button type="button" class="btn sm${st.ans===i?(i===w.against?" right":" wrong"):(st.ans!=null&&i===w.against?" right":"")}" data-act="weighPick" data-i="${i}"${st.ans!=null?" disabled":""}>This one argues against it</button>`})}</li>`).join("")}</ul>
   ${st.ans!=null?`<div class="gfb" role="status"><p><b>${st.ans===w.against?"Yes.":"Not quite."}</b> ${rich(w.why)}</p><p><b>A fairer claim:</b> ${cover(rich(w.fairer))}</p></div><div class="row"><button type="button" class="btn pri" data-act="weighNext">${st.i+1>=pool.length?"See my score":"Next claim"}</button></div>`:""}</section>`}
ACT.weighPick=b=>{const st=GS.weigh,pool=weighPool(),w=pool[st.i];if(st.ans!=null)return;st.ans=+b.dataset.i;const ok=st.ans===w.against;if(ok)st.score++;bump("weigh");toastQ(ok?"right":"wrong");rerender()};
ACT.weighNext=()=>{const st=GS.weigh;st.i++;st.ans=null;rerender()};

/* ---------- Interpretation clinic: repair a sentence that says too much ---------- */
const clinicPool=()=>CLN;
function clinicView(){
  const pool=clinicPool();if(!pool.length)return `${head("Quotes","Interpretation clinic","")}${empty("No patients yet")}`;
  const st=gstate("clinic",()=>({i:0}));st.i=Math.max(0,Math.min(st.i,pool.length-1));const c=pool[st.i],done=nb("clinic."+c.id);
  return `${head("Quotes","Interpretation clinic","A sentence that says too much needs treatment. Rewrite it so a careful reader would accept it, then compare with one repair.")}
  <section class="panel flat clinic"><p class="count">Patient ${st.i+1} of ${pool.length}</p><p class="clinic-bad"><span class="badge lab-note">The sentence</span> ${esc(c.bad)}</p>
   <label class="lab" for="${fid("notes.clinic_text."+c.id)}">Your repair</label>${ta("notes.clinic_text."+c.id,"Add a tentative word, a short quotation, and say what the line does.",4,"Your repair")}
   <div class="row"><button type="button" class="btn pri" data-act="clinicShow" aria-pressed="${!!done}">${done?"Hide the repair":"Show one repair"}</button>${st.i>0?`<button type="button" class="btn" data-act="clinicGo" data-d="-1">← Previous</button>`:""}${st.i<pool.length-1?`<button type="button" class="btn" data-act="clinicGo" data-d="1">Next →</button>`:""}</div>
   ${done?`<div class="gfb"><p class="lab">One repair, not the only one</p><p>${rich(c.fix)}</p><p class="note"><b>What changed:</b> ${rich(c.why)}</p></div>`:""}</section>${done&&st.i===pool.length-1?nowUse("clinic"):""}`}
ACT.clinicShow=()=>{const st=GS.clinic,c=clinicPool()[st.i];const was=nb("clinic."+c.id);nbSet("clinic."+c.id,was?0:1);if(!was){bump("clinic");toastQ("right")}save();rerender()};
ACT.clinicGo=b=>{GS.clinic.i+=+b.dataset.d;rerender()};
{const _q=VIEWS.quotes;VIEWS.quotes=(a,b)=>a==="weigh"?weighView():a==="clinic"?clinicView():_q(a,b)}
