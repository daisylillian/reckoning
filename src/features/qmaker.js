/* ================= MAKE A QUESTION =================
   #pastq.make. One practice question on the page, its parts tied to the red thread: tap a part and it turns to the next one. The parts are in
   src/content/qmaker.js. A question is its own id (mk-use-gerald-class), so PQ() can rebuild it anywhere: Step by step, the decoder, the
   planner and the Write tools take it like any other, and a plan saved under it opens again. */
const QM_KINDS=[["present","How does … present"],["use","How does … use"],["far","How far does …"]];
function qmParts(id){const M=typeof QMAKE!=="undefined"?QMAKE:null,x=String(id||"").split("-");if(!M||x[0]!=="mk")return null;
  if(x[1]==="present")return M.alone.includes(x[2])?{k:"present",i:x[2]}:null;
  const p=Object.prototype.hasOwnProperty.call(M.people,x[2])?M.people[x[2]]:null;if(!p)return null;
  if(x[1]==="use")return p.use.includes(x[3])?{k:"use",p:x[2],i:x[3]}:null;
  return x[1]==="far"&&Object.prototype.hasOwnProperty.call(p.far,x[3])?{k:"far",p:x[2],i:x[3]}:null}
const qmId=q=>["mk",q.k,q.p,q.i].filter(Boolean).join("-");
/* the words that change: [kind, who, idea], and the question they make */
function qmWords(q){const M=QMAKE,p=q.p&&M.people[q.p];
  return q.k==="present"?{q:`How does Priestley present ${M.ideas[q.i].t} in An Inspector Calls?`,i:M.ideas[q.i].t,b:[`some moments in the play that show ${M.ideas[q.i].t}`,`how Priestley presents ${M.ideas[q.i].t}`]}
  :q.k==="use"?{q:`How does Priestley use ${p.name} to explore ${M.ideas[q.i].t}?`,who:p.name,mid:"to explore",i:M.ideas[q.i].t,b:[qmDoes(q.p),`how Priestley uses ${p.name} to explore ${M.ideas[q.i].t}`]}
  :{q:`How far does Priestley present ${p.name} as ${p.far[q.i].t}?`,who:p.name,mid:"as",i:p.far[q.i].t,b:[qmDoes(q.p),`how far Priestley presents ${p.name} as ${p.far[q.i].t}`]}}
function qmDoes(p){return p==="eva"?"what we are told about Eva Smith":`what ${QMAKE.people[p].name} says and does`}
function qmQuestion(id){const q=qmParts(id);if(!q)return undefined;const w=qmWords(q);
  return {id,made:true,practice:true,verified:true,year:"Practice",series:"Practice question",paper:"",n:"",q:w.q,bullets:w.b,g:q.p?"Characters":"Themes",focus:q.p?"Characters":"Themes"}}
const qmAll=k=>k==="present"?QMAKE.alone.map(i=>({k,i})):Object.entries(QMAKE.people).flatMap(([p,x])=>(k==="use"?x.use:Object.keys(x.far)).map(i=>({k,p,i})));
const qmNow=()=>V.qm||(V.qm=qmAll("use")[Math.floor(Math.random()*qmAll("use").length)]);
/* three lines to begin with: the person's own on that idea, one from each act where there is a choice */
function qmLook(q){const M=QMAKE;if(q.k==="present"||q.p==="eva"){const l=q.p?M.people.eva.look:M.ideas[q.i].look||[];if(l.length)return l;return qmSpread(QB.filter(x=>arr(x.themes).includes(M.ideas[q.i].th)))}
  const own=QB.filter(x=>x.who===q.p),fit=own.filter(x=>arr(x.themes).includes(M.ideas[q.i].th));return qmSpread(fit.length>2?fit:fit.concat(own.filter(x=>!fit.includes(x))))}
function qmSpread(l){const n=Math.min(3,l.length);return n?[...new Set(Array.from({length:n},(_,i)=>l[Math.round(i*(l.length-1)/Math.max(1,n-1))].id))].sort((a,b)=>QB.findIndex(x=>x.id===a)-QB.findIndex(x=>x.id===b)):[]}
/* spans, so that a long part runs on to the next line like any other words */
const qmPart=(k,t,lab,turn)=>`<span role="button" tabindex="0" class="qm-p${turn?" turn":""}" data-act="qmTurn" data-k="${k}" aria-label="${esc(lab+": "+t+". Change it")}">${esc(t)}</span>`;
function qmHTML(){if(typeof QMAKE==="undefined")return empty("No parts to make a question from yet");
  const q=qmNow(),w=qmWords(q),id=qmId(q),t=V.qmT||[],begun=pqBegun(id);V.qmT=null;
  const kind=QMAKE.kinds[q.k],yn=q.k==="far"?QMAKE.people[q.p].far[q.i]:null;
  const line=(qid,note)=>`<li><div>${qchip(qid)}${note?`<p>${rich(note)}</p>`:""}</div></li>`;
  return `<section class="qm" aria-label="Your question"><p class="qm-l"><span class="badge pend">Practice, not an AQA past question</span></p>
  <p class="qm-q" aria-live="polite">${qmPart("k",kind[0],"The kind of question",t.includes("k"))} ${w.who?`${qmPart("p",w.who,"Who",t.includes("p"))} ${w.mid} `:""}${qmPart("i",w.i,q.k==="far"?"The view to test":"The idea",t.includes("i"))}${q.k==="present"?" in An Inspector Calls?":"?"}</p>
  <div class="qm-b"><div><p class="pq-wa">Write about:</p>${plist(w.b,"pq-bullets")}<p class="row"><button type="button" class="btn" data-act="qmDeal">Another question</button>${goBtn("steps.essay."+id,begun?"Carry on":"Plan it","pri")}<button type="button" class="btn" data-act="qmPlan">Essay planner</button>${goBtn("decode."+id,"Decode it","")}</p></div>
  <div class="qm-h">${fold("What it is asking",`<p>${esc(kind[1])}</p>`,{open:true})}${yn?fold("Where it fits, and where it does not",`<ul class="qm-yn"><li class="y"><b>It fits here</b>${qchip(yn.yes[0])}<p>${rich(yn.yes[1])}</p></li><li class="n"><b>It does not fit here</b>${qchip(yn.no[0])}<p>${rich(yn.no[1])}</p></li></ul>`):fold("Three lines to begin with",`<ul class="qm-yn three">${qmLook(q).map(i=>`<li>${qchip(i)}</li>`).join("")}</ul><p class="note">Look for more of your own. A good answer uses moments from more than one act.</p>`)}</div></div></section>`}
/* a tap turns one part on by one. The parts that no longer fit move to the nearest one that does */
ACT.qmTurn=b=>{const q=Object.assign({},qmNow()),k=b.dataset.k,next=(l,x)=>l[(l.indexOf(x)+1)%l.length],P=QMAKE.people;V.qmT=[k];
  if(k==="k"){q.k=next(QM_KINDS.map(x=>x[0]),q.k);if(q.k==="present")delete q.p;else if(!q.p)q.p=shuffle(Object.keys(P))[0]}
  if(k==="p")q.p=next(Object.keys(P),q.p);
  const l=q.k==="present"?QMAKE.alone:q.k==="use"?P[q.p].use:Object.keys(P[q.p].far);
  if(k==="i")q.i=next(l,q.i);else if(!l.includes(q.i)){q.i=l[0];V.qmT.push("i")}
  if(k==="k"&&q.p)V.qmT.push("p");
  V.qm=q;rerender();const f=$(`#main .qm-p[data-k="${k}"]`);if(f)f.focus({preventScroll:true})};
ACT.qmDeal=()=>{const was=qmId(qmNow()),k=shuffle(QM_KINDS.map(x=>x[0]))[0];V.qm=shuffle(qmAll(k)).find(q=>qmId(q)!==was);V.qmT=["k","p","i"];rerender()};
ACT.qmPlan=()=>{const id=qmId(qmNow());V.wq=id;nbSet("wq",id);go("write.plan")};
