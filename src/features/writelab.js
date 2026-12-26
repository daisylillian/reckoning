/* ================= EXAM PRACTICE =================
   Five tools on the Write page, whose words are in src/content/writing.js:
     write.choose  two questions from one paper, a minute to decide, then our notes on both
     write.slips   a paragraph cut into sentences: put them in order, say what each one does, write your own
     write.ends    three openings (or endings) for one question: find the one worth keeping, then write your own
     write.proof   a passage with mistakes in it: tap them, and the red pen corrects them
     write.mark    three highlighters for a model paragraph, then for one of your own
   What a pupil writes is kept under U.notes.lab.<tool>.<id>; U.notes.lab.done.<tool>.<id> says which are finished. */
const LAB_LVL={1:"Must know",2:"Useful",3:"Stretch"};
/* a short heading, so that the tool itself starts high on the page */
const labHead=(t,d,extra)=>head("Write",t,d).replace('class="head','class="lab-h head').replace("</header>",(extra||"")+"</header>");
const labDone=(k,id)=>!!nb("lab.done."+k+"."+id);
const labFinish=(k,id)=>{if(labDone(k,id))return;nbSet("lab.done."+k+"."+id,1);bump("write."+k);save()};
/* the row of numbered cards above a tool, one for each paragraph or passage; a finished one is ticked */
const labPick=(k,list,cur,name)=>`<div class="lab-pick" role="group" aria-label="${esc(name)}">${list.map((x,i)=>`<button type="button" class="lab-t${labDone(k,x.id)?" done":""}" data-act="labPick" data-k="${k}" data-id="${x.id}"${x.id===cur?' aria-current="true"':""}><i aria-hidden="true">${labDone(k,x.id)?"✓":i+1}</i><span><b>${esc(x.t)}</b>${x.d?`<small>${LAB_LVL[x.d]}</small>`:""}</span></button>`).join("")}</div>`;
const labNow=(k,list)=>{V.lab=V.lab||{};const id=V.lab[k];return list.find(x=>x.id===id)||list.find(x=>!labDone(k,x.id)&&(!x.d||x.d>=+S.show))||list.find(x=>!labDone(k,x.id))||list[0]};
const labSt=(k,id,init)=>{const s=V.labs||(V.labs={}),n=k+"."+id;return s[n]||(s[n]=init())};
ACT.labPick=b=>{V.lab[b.dataset.k]=b.dataset.id;rerender()};
ACT.labAgain=b=>{delete V.labs[b.dataset.k+"."+b.dataset.id];rerender()};
const labNext=(k,list,cur)=>{const i=list.findIndex(x=>x.id===cur),n=list[(i+1)%list.length];return `<button type="button" class="btn pri" data-act="labPick" data-k="${k}" data-id="${n.id}">Next: ${esc(n.t)}</button>`};
const labQ=id=>{const p=PQ(id);return p?`<blockquote class="pq-focus lab-q"><p class="pq-q">${rich(p.q)}</p></blockquote>`:""};

/* ---------- Choose your question ---------- */
const LAB_ASK=[["view","I have an opinion about it"],["three","I can name three moments, from more than one act"],["words","I know three short quotations for it"],["time","I can say something about 1912 or 1945"]];
const labPapers=()=>[...new Set(PQL.filter(p=>CHOICE[p.id]).map(p=>String(p.year)))].map(y=>({id:y,t:y,qs:PQL.filter(p=>String(p.year)===y&&CHOICE[p.id])})).filter(x=>x.qs.length===2);
WRITE_VIEWS.choose=()=>{
  const all=labPapers();V.lab=V.lab||{};const cur=all.find(x=>x.id===V.lab.choose)||all[all.length-1],st=labSt("choose",cur.id,()=>({tick:{},left:60})),n=i=>LAB_ASK.filter(([k])=>st.tick[i+k]).length;
  const picks=q=>{const k=PK_L.find(x=>x.pq===q.id);return k?`<ul class="list">${k.best.map(b=>`<li>${qchip(b.id)} <small>${esc(b.role)}</small></li>`).join("")}</ul>`:""};
  const say=n(0)===n(1)?(n(0)?"Level so far. Which one would you be sorry not to answer?":"Tick what is true for you, for both questions."):`You have more for the ${n(0)>n(1)?"first":"second"} one.`;
  return `${labHead("Choose your question","You answer one question out of two. Spend a minute finding out which one you have more to say about.",`<label class="cq-y" for="ch-y"><span class="lab">Paper</span><select id="ch-y" data-ch="labPaper">${all.map(x=>`<option value="${esc(x.id)}"${x.id===cur.id?" selected":""}>${esc(x.id)}</option>`).join("")}</select></label>`)}
  <section class="panel flat cq${st.pick!=null?" done":""}">
   <div class="cq-paper">${cur.qs.map((q,i)=>`<article class="cq-q${st.pick===i?" on":st.pick!=null?" off":""}"><p class="cq-n" aria-hidden="true">${i+1}</p><h3 class="cq-t">${rich(q.q)}</h3>
     ${st.pick==null?`<ul class="cq-asks">${LAB_ASK.map(([k,t])=>`<li><button type="button" class="cq-a" data-act="cqTick" data-k="${i+k}" aria-pressed="${!!st.tick[i+k]}"><i aria-hidden="true"></i>${t}</button></li>`).join("")}</ul><button type="button" class="btn${n(i)>n(1-i)?" pri":""}" data-act="cqPick" data-n="${i}">Answer this one</button>`
      :`<div class="cq-note"><p><b>What the wording asks for.</b> ${rich(CHOICE[q.id])}</p><p class="cq-lh">Three lines you could use</p>${picks(q)}${st.pick===i?`<button type="button" class="btn pri" data-act="cqPlan" data-q="${esc(q.id)}">Plan this essay</button>`:""}</div>`}</article>`).join("")}</div>
   <div class="cq-side">${timedOn()?`<div class="cq-clock" id="cq-clock">${ART.lab?ART.lab.clock(st.left):""}<p role="timer">${st.left?st.left+" seconds":"Time to choose"}</p></div>${st.pick==null?`<button type="button" class="btn sm" data-act="cqClock">${st.run?"Pause":st.left<60?"Go on":"Start the minute"}</button>`:""}`:""}
    <p class="cq-say" role="status">${st.pick!=null?`You chose the ${st.pick?"second":"first"} question${n(st.pick)>=3?", and you have plenty to say about it.":n(st.pick)?`. You had ${n(st.pick)} of the four. Fill the gaps before you plan.`:"."}`:say}</p>${st.pick!=null?`<button type="button" class="btn" data-act="cqOther">Try another paper</button>`:""}</div>
  </section>
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> Do not choose by the character’s name. Choose the question you have the most evidence for.</p>`};
const cqSt=()=>{const all=labPapers(),id=(all.find(x=>x.id===(V.lab||{}).choose)||all[all.length-1]).id;return labSt("choose",id,()=>({tick:{},left:60}))};
CH.labPaper=t=>{V.lab.choose=t.value;keepFocus(t.id)};
ACT.cqTick=b=>{const st=cqSt(),k=b.dataset.k;st.tick[k]=!st.tick[k];rerender()};
ACT.cqPick=b=>{const st=cqSt();st.pick=+b.dataset.n;st.run=false;const all=labPapers();labFinish("choose",(all.find(x=>x.id===V.lab.choose)||all[all.length-1]).id);rerender()};
ACT.cqPlan=b=>{V.wq=b.dataset.q;nbSet("wq",b.dataset.q);save();go("write.plan")};
ACT.cqClock=()=>{const st=cqSt();if(!st.left)st.left=60;st.run=!st.run;rerender()};
ACT.cqOther=()=>{const all=labPapers(),i=Math.max(0,all.findIndex(x=>x.id===(V.lab.choose||all[all.length-1].id)));V.lab.choose=all[(i+all.length-1)%all.length].id;delete (V.labs||{})["choose."+V.lab.choose];rerender()};
setInterval(()=>{if(ROUTE.v!=="write"||ROUTE.a!=="choose"||document.hidden)return;const st=cqSt(),c=document.getElementById("cq-clock");if(!st.run||!c)return;
  st.left--;if(st.left<=0){st.left=0;st.run=false}const h=c.querySelector(".ck-hand");if(h)h.style.transform=`rotate(${(60-st.left)*6}deg)`;const w=c.querySelector(".ck-gone");if(w&&ART.lab)w.setAttribute("d",ART.lab.wedge(60-st.left));
  c.querySelector("p").textContent=st.left?st.left+" seconds":"Time to choose";if(!st.left){const b=$("#main [data-act='cqClock']");if(b)b.textContent="Another minute"}},1000);

/* ---------- Put it in order ---------- */
WRITE_VIEWS.slips=()=>{
  const x=labNow("slips",SLIPS);V.lab.slips=x.id;const N=x.slips.length,st=labSt("slips",x.id,()=>({pool:shuffle(x.slips.map((_,i)=>i).concat(x.stray?[N]:[])),seq:x.slips.map(()=>null),pin:{},tries:0,step:0,job:0}));
  const text=i=>i===N?x.stray[0]:x.slips[i][1],left=st.pool.filter(i=>!st.seq.includes(i)&&!(st.out&&i===N)),full=st.seq.every(i=>i!=null);
  const tag=i=>st.step===2||(st.step===1&&i<st.job)?`<span class="sl-job">${SLIP_JOBS[x.slips[i][0]]}</span>`:"";
  const slot=(i,at)=>`<li class="sl-slot${i!=null?" has":""}${st.pin[at]?" pin":""}${st.step===1&&at===st.job?" now":""}${at===st.seq.indexOf(null)?" next":""}"><i class="sl-n" aria-hidden="true">${at+1}</i>${i==null?`<span class="sl-gap">${at===st.seq.indexOf(null)?"The next sentence goes here":""}</span>`:`<button type="button" class="slip" data-act="slTake" data-n="${at}"${st.pin[at]?" disabled":""}${st.pin[at]?"":` aria-label="Sentence ${at+1}: ${esc(text(i))} Take it back"`}>${esc(text(i))}</button>`}${tag(at)}</li>`;
  const side=st.step===0?`<h3 class="lh">Sentences still to place</h3>${st.say?`<p class="ord-say" role="status">${st.say}</p>`:x.stray?`<p class="note">One of these does not belong in the paragraph. Leave it here.</p>`:""}
     <ul class="sl-pool">${left.map((i,j)=>`<li><button type="button" class="slip" style="--r:${[-.7,.5,-.3,.8,-.5,.3,-.8,.6][i%8]}deg;--j:${j}" data-act="slPut" data-i="${i}">${esc(text(i))}</button></li>`).join("")}</ul>
     <div class="row"><button type="button" class="btn pri" data-act="slCheck"${full?"":" disabled"}>Check the order</button>${st.tries>1?`<button type="button" class="btn" data-act="slShow">Show me</button>`:""}</div>`
   :st.step===1?`<h3 class="lh">What does sentence ${st.job+1} do?</h3>${st.say?`<p class="ord-say" role="status">${st.say}</p>`:`<p class="note">The order is right. Now say what each sentence is there for.</p>`}
     <div class="choices sl-jobs" role="group" aria-label="What it does">${Object.keys(SLIP_JOBS).filter(k=>x.slips.some(s=>s[0]===k)).map(k=>`<button type="button" class="opt${st.no&&st.no[k]?" wrong":""}" data-act="slJob" data-k="${k}"${st.no&&st.no[k]?" disabled":""}><span class="opt-n">${SLIP_JOBS[k]}</span></button>`).join("")}</div>`
   :`<h3 class="lh">Now write one of your own</h3>${x.stray?`<p class="sl-stray"><b>The one you left out:</b> ${esc(x.stray[0])} ${esc(x.stray[1])}</p>`:""}<p>${esc(x.next)}</p>
     ${ta("notes.lab.slips."+x.id,"Do the same jobs, in the same order.",8,"Your paragraph")}
     <div class="row">${labNext("slips",SLIPS,x.id)}${goBtn("write.mark","Mark a paragraph","")}<button type="button" class="btn" data-act="labAgain" data-k="slips" data-id="${x.id}">Do this one again</button></div>`;
  return `${labHead("Put it in order","A good paragraph has been cut into sentences. Put them back, then work out what each one does.")}
  ${labPick("slips",SLIPS,x.id,"Paragraphs")}
  <section class="panel flat sl s${st.step}" data-lab="${x.id}"><div class="sl-page">${labQ(x.pq)}<ol class="sl-seq">${st.seq.map((i,at)=>slot(i,at)).join("")}</ol></div><div class="sl-desk">${side}</div></section>`};
const slSt=()=>{const x=SLIPS.find(s=>s.id===V.lab.slips);return [x,V.labs["slips."+x.id]]};
ACT.slPut=(b,e)=>{const [,st]=slSt(),i=st.seq.indexOf(null);if(i<0)return;st.seq[i]=+b.dataset.i;st.say="";rerender();if(e&&e.detail===0){const n=$("#main .sl-pool .slip,#main [data-act='slCheck']:not([disabled])");if(n)n.focus({preventScroll:true})}};
ACT.slTake=b=>{const [,st]=slSt();st.seq[+b.dataset.n]=null;rerender()};
ACT.slCheck=()=>{const [x,st]=slSt(),N=x.slips.length;st.tries++;let ok=0,stray=false;
  st.seq=st.seq.map((i,at)=>{if(i===at){st.pin[at]=1;ok++;return i}if(i===N)stray=true;return null});
  if(ok===N){st.step=1;st.say=st.tries===1?"In the right order first time. Now say what each sentence is there for.":""}
  else st.say=stray?"One of those belongs to a different paragraph, so it is back on the desk.":`${ok} of ${N} ${ok===1?"is":"are"} in the right place and pinned. Look for the words that point backwards, such as this, that, she or yet.`;
  rerender();labTop()};
ACT.slShow=()=>{const [x,st]=slSt();st.seq=x.slips.map((_,i)=>i);x.slips.forEach((_,i)=>st.pin[i]=1);st.step=1;st.say="";rerender();labTop()};
ACT.slJob=(b,e)=>{const [x,st]=slSt(),k=b.dataset.k;
  if(x.slips[st.job][0]===k){st.job++;st.no=null;st.say="";if(st.job>=x.slips.length){st.step=2;labFinish("slips",x.id)}}
  else{(st.no=st.no||{})[k]=1;st.say="Not that one. Read the sentence again: what would the paragraph lose without it?"}
  rerender();if(e&&e.detail===0){const f=$("#main .sl-jobs .opt:not([disabled]),#main .sl-desk .btn");if(f)f.focus({preventScroll:true})}};
/* after a check, bring the top of the tool back into view if the page has moved past it */
const labTop=()=>{const o=$("#main [data-lab]");if(o&&o.getBoundingClientRect().top<60)scrollBy({top:o.getBoundingClientRect().top-130,behavior:"instant"})};

/* ---------- Openings and endings ---------- */
const labEnds=()=>ENDS.map((x,i)=>Object.assign({t:(x.k==="open"?"Opening ":"Ending ")+(i%4+1)},x));
WRITE_VIEWS.ends=()=>{
  const all=labEnds();V.lab=V.lab||{};const x=labNow("ends",all);V.lab.ends=x.id;const st=labSt("ends",x.id,()=>({seen:{}})),win=st.win,op=x.k==="open";
  return `${labHead("Openings and endings","Three goes at the same moment in an essay. Find the one worth keeping, and see what is wrong with the others.")}
  ${labPick("ends",all,x.id,"Openings and endings")}
  <section class="panel flat en ${op?"open":"end"}${win?" won":""}" data-lab="${x.id}"><div class="en-l">${ART.lab?ART.lab.curtain(op,win):""}${labQ(x.pq)}
    ${win?`<label class="lab" for="${fid("notes.lab.ends."+x.id)}">Now write yours</label>${ta("notes.lab.ends."+x.id,x.start,4,op?"Your opening":"Your ending")}<div class="row">${labNext("ends",all,x.id)}${goBtn(op?"write.thesis":"write.timed",op?"Thesis builder":"45-minute practice","")}</div>`
     :`<p class="en-ask" role="status">${Object.keys(st.seen).length?"Not that one. Read why, then choose again.":op?"The curtain goes up. Which opening would you keep?":"The curtain is about to fall. Which ending would you keep?"}</p>`}</div>
   <ol class="en-o">${x.o.map((o,i)=>{const sh=win||st.seen[i];return `<li class="${sh?(o.ok?"ok":"no"):""}">${sh?`<div class="en-c"><p class="en-t">${esc(o.t)}</p></div><p class="en-w"><b>${o.ok?"Keep it.":"Not this one."}</b> ${esc(o.why)}</p>`:`<button type="button" class="en-c" data-act="enPick" data-i="${i}"><span class="en-t">${esc(o.t)}</span></button>`}</li>`}).join("")}</ol></section>`};
ACT.enPick=(b,e)=>{const x=ENDS.find(e=>e.id===V.lab.ends),st=V.labs["ends."+x.id],i=+b.dataset.i;st.seen[i]=1;if(x.o[i].ok){st.win=true;labFinish("ends",x.id)}rerender();if(e&&e.detail===0){const f=$("#main .en-c[data-act],#main .en .btn");if(f)f.focus({preventScroll:true})}};

/* ---------- Proofread it ---------- */
/* the passage as tappable pieces: each mistake is one, and a very short word joins the one after it */
const proofBits=x=>{const out=[];x.p.split(/(\{[^}]+\})/).forEach(s=>{if(!s)return;if(s[0]==="{"){const [w,r,why]=s.slice(1,-1).split("|");out.push({w,r,why});return}
  let hold="";s.split(/\s+/).forEach(w=>{if(!w)return;if(/^[.,;:]+$/.test(w)&&out.length){out[out.length-1].after=w;return}hold+=(hold?" ":"")+w;if(hold.length>2){out.push({w:hold});hold=""}});if(hold){if(out.length&&!out[out.length-1].r)out[out.length-1].w+=" "+hold;else out.push({w:hold})}});return out};
WRITE_VIEWS.proof=()=>{
  const x=labNow("proof",PROOF);V.lab.proof=x.id;const bits=proofBits(x),bad=bits.map((b,i)=>b.r?i:-1).filter(i=>i>=0),st=labSt("proof",x.id,()=>({hit:{},say:"",own:0})),got=bad.filter(i=>st.hit[i]),all=got.length===bad.length;
  return `${labHead("Proofread it","There are six mistakes in each passage. Tap one and the red pen puts it right.")}
  ${labPick("proof",PROOF,x.id,"Passages")}
  <section class="panel flat pf${all?" done":""}" data-lab="${x.id}"><div class="pf-page"><p class="pf-t">${bits.map((b,i)=>(st.hit[i]&&b.r?`<span class="pf-fix${st.last===i?" new":""}"><ins>${esc(b.r)}</ins><del>${esc(b.w)}</del></span>`:`<button type="button" class="pf-w${st.miss===i?" fine":""}" data-act="pfTap" data-i="${i}"${all?" disabled":""}>${esc(b.w)}</button>`)+(b.after||"")).join(" ")}</p></div>
   <div class="pf-side"><p class="pf-c"><b>${got.length}</b> of ${bad.length} found</p><p class="pf-say" role="status">${all?(st.shown?"Read the notes, then try the passage again tomorrow.":st.own?`All of them, with ${st.own} ${st.own===1?"tap":"taps"} on words that were right.`:"All of them, and no wrong taps."):st.say||"Read it slowly, one sentence at a time."}</p>
    ${got.length?`<ul class="pf-notes">${got.map(i=>`<li${st.last===i?' class="new"':""}><b>${esc(bits[i].r)}</b> ${esc(bits[i].why)}</li>`).join("")}</ul>`:""}
    <div class="row">${all?labNext("proof",PROOF,x.id)+goBtn("write.drc","Check your own paragraph",""):got.length>1||st.own>2?`<button type="button" class="btn" data-act="pfShow">Show me the rest</button>`:""}</div></div></section>
  <p class="advice-label"><span class="badge lab-note">For this question</span> AO4 is worth 4 marks here: spelling, punctuation, and the range of your words and sentences. Two minutes of checking at the end can earn some of them.</p>`};
const pfSt=()=>{const x=PROOF.find(s=>s.id===V.lab.proof);return [x,V.labs["proof."+x.id],proofBits(x)]};
ACT.pfTap=(b,e)=>{const [x,st,bits]=pfSt(),i=+b.dataset.i,t=bits[i];st.miss=null;
  if(t.r){st.hit[i]=1;st.last=i;st.say="Yes.";if(bits.every((y,j)=>!y.r||st.hit[j]))labFinish("proof",x.id)}
  else{st.own++;st.miss=i;st.last=null;st.say=`Nothing is wrong with ${esc(t.w.replace(/[.,;:]$/,""))}.`}
  rerender();const f=$$("#main .pf-w").find(y=>+y.dataset.i>=i);if(f&&e&&e.detail===0)f.focus({preventScroll:true})};
ACT.pfShow=()=>{const [,st,bits]=pfSt();bits.forEach((y,i)=>{if(y.r)st.hit[i]=1});st.last=null;st.shown=true;rerender()};

/* ---------- Mark a paragraph ---------- */
const MK_PENS=[["AO1","Answers the question","A point, or the evidence for it"],["AO2","Explains how it is written","A word, a method, or where it comes in the play"],["AO3","Brings in the context","1912, 1945, or what the audience knew"]];
/* a paragraph as its sentences. A full stop inside a quotation does not end one, unless the quotation ends there too. */
const mkSents=t=>{const out=[];let d=0,at=0;t=String(t||"");for(let i=0;i<t.length;i++){const c=t[i];if(c==="“")d++;else if(c==="”")d=Math.max(0,d-1);
  if(!d&&/\s/.test(c)&&/[.!?]”?$/.test(t.slice(Math.max(0,i-2),i))&&/^\s+[A-Z“‘]/.test(t.slice(i))){out.push(t.slice(at,i+1));at=i+1}}if(t.slice(at).trim())out.push(t.slice(at));return out};
const mkPool=()=>MOD.map((m,i)=>({m,i})).filter(x=>!isEssay(x.m)&&x.m.text);
const mkLevel=()=>+S.show>=3?[8,9]:+S.show===2?[6,8]:[4,6];
function mkPick(not){const p=mkPool().filter(x=>mkLevel().includes(+x.m.grade)&&x.i!==not);return (p[Math.floor(Math.random()*p.length)]||mkPool()[0]).i}
const mkOurs=(m,s,at)=>{const e=at+s.trimEnd().length;return arr(m.ao).filter(a=>{const i=m.text.indexOf(a.span);return i>=0&&i<e&&i+a.span.length>at})};
WRITE_VIEWS.mark=()=>{
  V.mk=V.mk||{mode:"ours",i:mkPick(-1),pen:"AO1",on:{}};const st=V.mk,own=st.mode==="own",m=own?null:MOD[st.i],text=own?(nb("lab.mark.own")||""):m.text,ss=mkSents(text);let at=0;
  const rows=ss.map(s=>{const o=own?[]:mkOurs(m,s,at);at+=s.length;return {s:s.trim(),o}}),pens=i=>MK_PENS.map(p=>p[0]).filter(p=>st.on[i+p]),n=p=>rows.filter((_,i)=>st.on[i+p]).length;
  const agree=rows.reduce((a,r,i)=>a+MK_PENS.filter(([p])=>st.on[i+p]&&r.o.some(x=>x.ao===p)).length,0),want=rows.reduce((a,r)=>a+new Set(r.o.map(x=>x.ao)).size,0);
  const body=own&&!st.read?`<label class="lab" for="${fid("notes.lab.mark.own")}">Paste or type a paragraph of your own</label>${ta("notes.lab.mark.own","One paragraph is enough.",9,"Your paragraph")}<div class="row"><button type="button" class="btn pri" data-act="mkRead">Mark it</button></div>`
   :`<p class="mk-t${st.done?" done":""}">${rows.map((r,i)=>{const p=pens(i),o=[...new Set(r.o.map(x=>x.ao))];return `<button type="button" class="mk-s" data-act="mkTap" data-i="${i}" aria-pressed="${p.length>0}"${st.done?" disabled":""}><span class="mk-x">${esc(r.s)}</span>${p.concat(st.done?o.filter(x=>!p.includes(x)):[]).map(a=>`<i class="mk-p ao-${a}${p.includes(a)?"":" ours"}" aria-label="${a}${p.includes(a)?"":", marked by us"}">${a}</i>`).join("")}</button>`}).join(" ")}</p>`;
  const side=own&&!st.read?`<p>Use the three pens on your own writing. The gaps show you what to add.</p>`
   :`<div class="mk-pens" role="group" aria-label="Pens">${MK_PENS.map(([p,t,d])=>`<button type="button" class="mk-pen ao-${p}" data-act="mkPen" data-k="${p}" aria-pressed="${st.pen===p}"${st.done?" disabled":""}>${ART.lab?ART.lab.pen(p):""}<span><b>${t}</b><small>${d}</small></span><em>${n(p)}</em></button>`).join("")}</div>
    ${st.done&&!own?`<div role="status"><p class="big">You and we agree in ${agree} of ${want} places</p><p class="note">A dotted label is one of ours that you did not mark. A sentence can do two jobs, and you may be able to argue for yours.</p></div>
      <ul class="mk-notes">${rows.flatMap(r=>r.o).filter((a,i,l)=>l.indexOf(a)===i).map(a=>`<li class="ao-${a.ao}"><span class="ao-tag">${a.ao}</span> ${rich(a.note)}</li>`).join("")}</ul>`
     :own?`<p role="status">${MK_PENS.filter(([p])=>!n(p)).length===3?"Choose a pen, then tap the sentences that do that job.":MK_PENS.filter(([p])=>!n(p)).length?`Nothing yet for: ${MK_PENS.filter(([p])=>!n(p)).map(p=>p[1].toLowerCase()).join("; ")}.`:"All three are there. Now read the paragraph once more: does every sentence help to answer the question?"}</p><div class="row"><button type="button" class="btn" data-act="mkEdit">Change the paragraph</button></div>`
     :`<p class="note">Choose a pen, then tap every sentence that does that job.</p><div class="row"><button type="button" class="btn pri" data-act="mkDone"${rows.some((_,i)=>pens(i).length)?"":" disabled"}>Compare with ours</button></div>`}`;
  const adv=st.done&&!own?`<section class="panel flat mk-adv"><div><h3 class="lh">What should this writer do next?</h3>${ta("notes.lab.mark.a"+st.i,"One thing that works, and one thing to change.",4,"Your advice")}</div><div>${st.lift?`<h3 class="lh">What we would say</h3><p>This is a grade ${esc(m.grade)} paragraph. ${rich(m.lift)}</p>`:`<button type="button" class="btn pri" data-act="mkLift">See what we would say</button>`}</div></section><div class="row"><button type="button" class="btn pri" data-act="mkNew">Another paragraph</button>${goBtn("games.grade","Guess the grade","")}</div>`:"";
  return `${labHead("Mark a paragraph","Read as an examiner does: find what each sentence is doing, then say what the writer should do next.",`<span class="seg" role="group" aria-label="Whose paragraph">${segBtns("mkMode",st.mode,[["ours","One of ours"],["own","One of your own"]])}</span>`)}
  <section class="panel flat mk"><div class="mk-l">${own?"":labQ(m.qid)}${body}</div><div class="mk-r">${side}</div></section>${adv}`};
ACT.mkMode=b=>{const st=V.mk;st.mode=b.dataset.v;st.on={};st.done=st.read=st.lift=false;rerender()};
ACT.mkPen=b=>{V.mk.pen=b.dataset.k;rerender()};
ACT.mkTap=b=>{const st=V.mk,k=b.dataset.i+st.pen;st.on[k]=!st.on[k];rerender()};
ACT.mkRead=()=>{if(!String(nb("lab.mark.own")||"").trim()){toast("Write or paste a paragraph first.");return}V.mk.read=true;rerender()};
ACT.mkEdit=()=>{V.mk.read=false;V.mk.on={};rerender()};
ACT.mkDone=()=>{V.mk.done=true;labFinish("mark","m"+V.mk.i);rerender()};
ACT.mkLift=()=>{V.mk.lift=true;rerender()};
ACT.mkNew=()=>{V.mk={mode:"ours",i:mkPick(V.mk.i),pen:"AO1",on:{}};rerender();scrollTo({top:0,behavior:"instant"})};
