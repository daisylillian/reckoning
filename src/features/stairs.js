/* ================= FIVE QUESTIONS, EACH HARDER THAN THE LAST =================
   games.stairs.<act> and a section on each act page: a staircase with one question on each step. Say or write an answer, look at ours, and
   say whether you had it; the carpet is laid as far as you have climbed, and Edna goes up with the tray. From the third step the answer is
   one good answer. Content: STAIRS (src/content/stairs.js). Kept under U.notes.stairs.<act> {1: 1 or 2, …} (1 had it, 2 not yet) and
   U.notes.stairs_text.<act>.<step>. Also a Classroom board (dip.js) and a sheet to print (press.js). */
const SR=typeof STAIRS!=="undefined"?STAIRS:[];
const SR_STEP=["Find it","Explain it","Read between the lines","How Priestley does it","What you think"];
const srOf=a=>SR.find(s=>s.act===String(a)),srOpen=()=>SR.filter(s=>frAllowed(s.act));
const srSt=a=>nb("stairs."+a)||{},srDone=a=>Object.keys(srSt(a)).length;
const srAt=a=>{const k="sr."+a,st=srSt(a);if(V[k]==null){const n=[0,1,2,3,4].find(i=>!st[i+1]);V[k]=n==null?5:n}return V[k]};
function srHTML(a,board){const s=srOf(a);if(!s)return "";
  const st=board?{}:srSt(a),i=srAt(a),n=Math.min(i,4),x=s.q[n],open=V.srShow===a+n,end=i>4&&!board;
  const stairs=`<ol class="sts-flight" style="--at:${n}" aria-label="The five steps">${SR_STEP.map((t,k)=>`<li style="--k:${k}" class="${board?(k<n?"on":""):st[k+1]?"on":""}"><button type="button" data-act="srGo" data-a="${esc(a)}" data-k="${k}" aria-pressed="${k===n&&!end}"><i>${k+1}</i><span>${t}</span></button></li>`).join("")}<li class="sts-edna" aria-hidden="true">${ART.standFig?ART.standFig("edna"):""}</li></ol>`;
  const got=[1,2,3,4,5].filter(k=>st[k]===1).length;
  const ask=end?`<div class="sts-q"><h4 class="lh">You have reached the top</h4><p>You had ${got} of the five. ${got<5?"Go back to a step that you were not sure of, or use your last answer in a paragraph.":"Your answer to the last question could be the start of an essay."}</p><p class="row">${goBtn("write.thesis","Turn it into a thesis","pri")}<button type="button" class="btn" data-act="srAgain" data-a="${esc(a)}">Start again</button></p></div>`
   :`<div class="sts-q"><p class="count">Step ${n+1} of 5. ${SR_STEP[n]}</p><h4 class="sts-ask">${board?rich(x.q,{plain:true}):rich(x.q)}</h4>
    ${board?"":ta(`notes.stairs_text.${a}.${n+1}`,n<2?"Say it aloud, or write it here":"Write a sentence or two",n<2?1:2,"Your answer to step "+(n+1))}
    ${open?`<div class="gfb" role="status"><p><b>${n<2?"The answer:":"One good answer:"}</b> ${rich(x.a,board?{plain:true}:undefined)}</p>${board?`<div class="row">${n<4?`<button type="button" class="btn pri" data-act="srGo" data-a="${esc(a)}" data-k="${n+1}">Next step</button>`:""}</div>`:`<div class="row"><button type="button" class="btn pri" data-act="srMark" data-a="${esc(a)}" data-v="1">I had it</button><button type="button" class="btn" data-act="srMark" data-a="${esc(a)}" data-v="2">Not yet</button></div>`}</div>`
     :`${V.srHint===a+n?`<p class="sts-h" role="status">${rich(x.h,{plain:true})}</p>`:""}<p class="row"><button type="button" class="btn pri" data-act="srShow" data-a="${esc(a)}">Check</button>${V.srHint===a+n?"":`<button type="button" class="btn quiet" data-act="srHint" data-a="${esc(a)}">A hint</button>`}</p>`}</div>`;
  return `<div class="sts">${stairs}${ask}</div>`}
const srKey=b=>b.dataset.a+Math.min(srAt(b.dataset.a),4);
const srFocus=()=>{const h=$("#main .sts-q .btn.pri");if(h)h.focus({preventScroll:true})};
ACT.srGo=b=>{V["sr."+b.dataset.a]=+b.dataset.k;V.srShow=V.srHint=null;rerender()};
ACT.srShow=(b,e)=>{V.srShow=srKey(b);rerender();if(e&&e.detail===0)srFocus()};
ACT.srHint=(b,e)=>{V.srHint=srKey(b);rerender();if(e&&e.detail===0)srFocus()};
ACT.srMark=(b,e)=>{const a=b.dataset.a,n=srAt(a),was=srDone(a);nbSet("stairs."+a,Object.assign({},srSt(a),{[n+1]:+b.dataset.v}));if(was<5&&srDone(a)===5)bump("stairs");save();V["sr."+a]=n+1;V.srShow=V.srHint=null;rerender();if(e&&e.detail===0)srFocus()};
ACT.srAgain=b=>{nbSet("stairs."+b.dataset.a,{});save();V["sr."+b.dataset.a]=0;V.srShow=null;rerender()};
VIEW_GAMES.stairs=(a,b)=>{const l=srOpen(),s=l.find(x=>x.act===b)||l.find(x=>srDone(x.act)<5)||l[0];if(!s)return gameHead("Five questions","")+empty("Nothing here yet");
  return `${gameHead("Five questions","Each question is harder than the one before. Answer it in your own words, then check.")}
  <section class="panel flat"><nav class="seg sts-acts" aria-label="Which part of the play">${l.map(x=>`<button type="button" data-go="games.stairs.${x.act}" aria-pressed="${x===s}">${esc(actLabel(x.act))}${srDone(x.act)===5?" ✓":""}</button>`).join("")}</nav>${srHTML(s.act)}</section>${nowUse("stairs")}`};
gameCards.push(["stairs","Five questions","From finding a fact to arguing a view, one step at a time.",()=>srOpen().length>0,()=>{const n=SR.reduce((t,s)=>t+srDone(s.act),0);return n?`${n} of ${SR.length*5} steps`:""}]);
let SRB=null;const srBoard=()=>{const l=srOpen(),s=l.find(x=>x.act===SRB)||l[0];return s?`<div class="seg sts-acts" role="group" aria-label="Which part of the play">${l.map(x=>`<button type="button" data-act="srBoard" data-k="${x.act}" aria-pressed="${x===s}">${esc(actLabel(x.act))}</button>`).join("")}</div>${srHTML(s.act,true)}`:empty("Nothing here yet")};
ACT.srBoard=b=>{SRB=b.dataset.k;V["sr."+SRB]=0;V.srShow=null;rerender()};
