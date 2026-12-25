/* ================= VIEW: Step by step (the calmer route) =================
   A short, chunked route through the play for pupils moving from a 3 to a 4, or from a 4 to a 5. Short sentences, plain words, one thing on screen
   at a time, three ticks to keep a step. Content: SBS_STEPS, SBS_SPINE, SBS_PEOPLE, SBS_IDEAS, SBS_Q, SBS_ESSAY, SBS_TEACH (src/content/sbs.js).
   Routes: #steps (start) · steps.story[.<n>] (the ten moments) · steps.people[.<id>] · steps.ideas[.<R|C|W|Y|H>] · steps.quotes (the list)
   · steps.quotes.<quote id> (one quotation, five lenses) · steps.essay[.<question id>] (read, pick, write, check) · steps.teachers.
   An old route such as steps.1.<question id> opens the essay route on that question.
   Pupil work saves under U.notes.sbs: ck.<step> (ticks), qk.<qid> (quotation ticks), q.<qid>.<m|i|f|a|l|solo|w|up> (notes), essay.<question id>.…,
   teach (Teachers switch), last (where you were). The lens help level is S.exl, the same control as Look closer.
   Classes are listed in docs/HANDOFF.md under "Step by step". */
const SBST=typeof SBS_STEPS!=="undefined"?SBS_STEPS:[];
const SBSP=typeof SBS_SPINE!=="undefined"?SBS_SPINE:[];
const SBPE=typeof SBS_PEOPLE!=="undefined"?SBS_PEOPLE:[];
const SBID=typeof SBS_IDEAS!=="undefined"?SBS_IDEAS:[];
const SBQ=typeof SBS_Q!=="undefined"?SBS_Q.filter(q=>QUOTE(q.qid)):[];
const SBE=typeof SBS_ESSAY!=="undefined"?SBS_ESSAY:{};
const SBT=typeof SBS_TEACH!=="undefined"?SBS_TEACH:{};
V.sb={lens:0,lensFor:"",mc:{},pi:0,ess:{}};
const sbStep=id=>SBST.find(s=>s.id===id);
const sbN=p=>nb("sbs."+p);
const sbPut=(p,v)=>nbSet("sbs."+p,v);
const sbCk=id=>{const a=sbN("ck."+id);return Array.isArray(a)?a:[]};
const sbDone=id=>sbCk(id).slice(0,3).filter(Boolean).length;
const sbQk=id=>{const a=sbN("qk."+id);return Array.isArray(a)?a:[]};
const sbQDone=id=>sbQk(id).slice(0,3).filter(Boolean).length;
const sbTeachOn=()=>!!sbN("teach");
const sbTierOK=t=>t==="m"||(t==="u"&&S.show>=2)||(t==="x"&&S.show>=3);
const sbTierD={m:1,u:2,x:3};
const sbTierBadge=t=>`<span class="sbt" data-t="${t}"><i aria-hidden="true"></i>${SHOWNAME[sbTierD[t]]}</span>`;
const sbIdeaName=k=>themeName(k);
const sbIdeaChip=k=>`<span class="chip th th-${pcls(k)} sb-idea"><span class="sb-sym" aria-hidden="true">${artOf("idea",k)}</span>${esc(sbIdeaName(k))}</span>`;
const sbMount=id=>personArt(id,"sb-mount");
const sbBy=id=>SBQ.find(q=>q.qid===id);
const sbSay=t=>("speechSynthesis" in window)?`<button type="button" class="btn sm sbhear" data-act="sbSay" data-t="${esc(t)}" aria-label="Hear it read aloud">Hear it</button>`:"";
/* a line at two speeds, for Look closer and Learn your lines */
const sbSayTwo=t=>{const h=sbSay(t);return h?`<span class="say2">${h}${h.replace("data-act",`data-r=".6" data-act`).replace("Hear it read aloud","Hear it slowly").replace(">Hear it<",">Slowly<")}</span>`:""};
ACT.sbSay=b=>{try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(String(b.dataset.t||"").replace(/___/g,"blank"));u.lang="en-GB";u.rate=b.dataset.r?+b.dataset.r:.95;speechSynthesis.speak(u)}catch(e){}};
const sbRefocus=sel=>requestAnimationFrame(()=>{const e=document.querySelector(sel);if(e&&!e.disabled)try{e.focus({preventScroll:true})}catch(x){}});
/* a sentence with [[gaps]]: each gap is a button that shows its word when tapped */
function sbGaps(text){const t="\u0001";let i=0;const words=[];
  const s=String(text).replace(/\[\[(.+?)\]\]/g,(m,w)=>{words.push(w);return t+(words.length-1)+"\u0002"});
  return rich(s).replace(/\u0001(\d+)\u0002/g,(m,n)=>`<button type="button" class="sbgap" data-act="sbGap" data-w="${esc(words[+n])}" aria-pressed="false" aria-label="Blank. Tap to show the word.">______</button>`)}
ACT.sbGap=b=>{const on=b.getAttribute("aria-pressed")!=="true";b.setAttribute("aria-pressed",String(on));b.textContent=on?b.dataset.w:"______";b.classList.toggle("shown",on);b.setAttribute("aria-label",on?"Word shown. Tap to hide it.":"Blank. Tap to show the word.")};
/* Quick check: a multiple choice kept in memory. */
function sbMC(key,ask,opts,ans,why){const p=V.sb.mc[key],id="sbmc-"+key.replace(/[^\w-]/g,"-");
  return `<div class="sbmc" role="group" aria-labelledby="${id}"><p class="lab" id="${id}">Quick check</p><p class="sbmq">${ask}</p><div class="choices">${opts.map((o,j)=>`<button type="button" class="opt${p!=null?(j===ans?" right":j===p?" wrong":""):""}" data-act="sbPick" data-k="${esc(key)}" data-j="${j}"${p!=null?" disabled":""}>${esc(o)}</button>`).join("")}</div>${p!=null?`<div class="gfb" role="status" tabindex="-1" id="${id}-fb"><p>${p===ans?"<b>Yes.</b> ":"<b>Not quite.</b> "}${rich(why)}</p>${p===ans?"":`<button type="button" class="btn sm" data-act="sbRetry" data-k="${esc(key)}">Try again</button>`}</div>`:""}</div>`}
ACT.sbPick=b=>{V.sb.mc[b.dataset.k]=+b.dataset.j;const id="#sbmc-"+b.dataset.k.replace(/[^\w-]/g,"-")+"-fb";rerender();sbRefocus(id)};
ACT.sbRetry=b=>{delete V.sb.mc[b.dataset.k];rerender()};
/* the frame every page shares: the five dots, the Teachers switch, the header with three short lines, the ticks and the next button */
function sbBar(cur){const on=sbTeachOn();
  return `<nav class="sbbar" aria-label="Step by step"><ol class="sbdots"><li><button type="button" data-go="steps" class="sbdot sbhome${cur==="start"?" cur":""}" aria-current="${cur==="start"?"page":"false"}" title="The start"><span class="n" aria-hidden="true">⌂</span><span class="t">Start</span></button></li>${SBST.map(s=>{const d=sbDone(s.id);return `<li><button type="button" data-go="steps.${s.id}" class="sbdot${d===3?" done":d?" part":""}${cur===s.id?" cur":""}" aria-current="${cur===s.id?"page":"false"}" title="Step ${s.n}: ${esc(s.t)}${d===3?" (kept)":""}">${artOf("sbs",s.id)?`<span class="sb-ic" aria-hidden="true">${artOf("sbs",s.id)}</span>`:""}<span class="n" aria-hidden="true">${d===3?"✓":s.n}</span><span class="t">${esc(s.t)}</span></button></li>`}).join("")}</ol><button type="button" class="tog sbteach" data-act="sbTeach" aria-pressed="${on}">Teachers</button></nav>`}
ACT.sbTeach=()=>{sbPut("teach",!sbTeachOn());save();rerender();sbRefocus(".sbteach");toast(sbTeachOn()?"Teacher notes are on":"Teacher notes are off")};
/* deep: past the first page of a step, so the heading is small and the introduction is not said again */
function sbHead(st,deep){return `<header class="sbhead head${deep?" sbdeep":""}">${artOf("sbs",st.id)?`<span class="sbhead-ic" aria-hidden="true">${artOf("sbs",st.id)}</span>`:`<div class="sbnum" aria-hidden="true">${st.n}</div>`}<div class="sbht"><p class="sbkick">Step ${st.n} of ${SBST.length}</p><h2 class="h2" id="sb-h" tabindex="-1">${esc(st.h)}</h2><p class="lede">${esc(st.goal)}</p></div></header>
  ${deep?"":`<div class="sbshort"><p class="lab">In short</p><p class="sbsl">${st.short.map(s=>`<span>${esc(s)}</span>`).join(" ")}</p>${sbSay(st.short.join(" "))}</div>`}`}
function sbWords(st,extra){const w=arr(st.words).concat(arr(extra));return w.length?fold("Words to know",`<dl class="sbwords">${w.map(x=>`<div><dt>${esc(x[0])}</dt><dd>${esc(x[1])}</dd></div>`).join("")}</dl>`,{cls:"sbfold"}):""}
function sbFoot(st){const c=sbCk(st.id),i=SBST.indexOf(st),prev=SBST[i-1],next=SBST[i+1],all=sbDone(st.id)===3;
  const tick=(j,s)=>`<button type="button" class="sbtick" data-act="sbChk" data-k="${st.id}:${j}" aria-pressed="${!!c[j]}"><i aria-hidden="true"></i><span>${esc(s)}</span></button>`;
  return `<section class="sbcheck" aria-labelledby="sb-chk"><h3 class="ph3" id="sb-chk">Can you do this?</h3><ul>${st.chk.map((s,j)=>`<li>${tick(j,s)}</li>`).join("")}</ul>
   <div class="sbchk5" data-d="3">${sbTierBadge("x")} ${tick(3,st.chk5)}</div>
   ${all?`<p class="sbkept"><span class="kept-mark">Kept.</span> Step ${st.n} is in your book.</p>`:`<p class="note">Tick each one when you can do it without help.</p>`}</section>
  <nav class="sbnext" aria-label="Next step">${next?`<button type="button" class="btn pri big" data-go="steps.${next.id}">Next: Step ${next.n}, ${esc(next.t)} →</button>`:`<button type="button" class="btn pri big" data-go="write.worked">Next: practise a full essay in Write →</button>`}${prev?`<button type="button" class="btn" data-go="steps.${prev.id}">Back to Step ${prev.n}</button>`:`<button type="button" class="btn" data-go="steps">Back to the start</button>`}</nav>
  ${sbTeachOn()&&SBT.steps&&SBT.steps[st.id]?`<details class="sbtn"><summary>Teaching this step</summary><p>${esc(SBT.steps[st.id])}</p><button type="button" class="btn sm" data-go="steps.teachers">All teacher notes</button></details>`:""}`}
ACT.sbChk=b=>{const [id,j]=b.dataset.k.split(":"),a=sbCk(id).slice();while(a.length<4)a.push(false);const was=sbDone(id);a[+j]=!a[+j];sbPut("ck."+id,a);save();
  if(was<3&&sbDone(id)===3)toast("Step kept");rerender();sbRefocus(`[data-act="sbChk"][data-k="${b.dataset.k}"]`)};
const sbPage=(body,cur)=>`<div class="sbv" data-sb="${esc(cur)}">${sbBar(cur)}${body}</div>`;

/* ---------- start ---------- */
/* Laid out like Hereafter's start (title with a line from the play and a drawing, In short, five tickets in a row, the grade,
   the examiner and the levels side by side, teacher notes), drawn in this site's own stamps and type. */
function sbStart(){const last=sbN("last"),lastOK=last&&/^steps\.[a-z]/.test(last)&&last!=="steps"&&last!=="steps.teachers";
  const nextStep=SBST.find(s=>sbDone(s.id)<3);
  const aim=[[1,"4","Working towards a 4","The core of every step. Learn this first.","Shows Must know. Add Useful when you are ready."],[3,"5","Working towards a 5","The core, more quotations, and a question that pushes each one.","Shows everything, up to Stretch."]];
  const ao=arr(EXM.aos),ep=QUOTE("q21");
  return `<header class="sbhero head"><div class="sbhero-t"><p class="sbkick">For grades 3 to 5</p><h2 class="h2" id="sb-h" tabindex="-1">Step by step</h2>
   ${ep?`<blockquote class="sbepi"><p>“${esc(ep.text)}”</p><cite>${esc(whoName(ep.who))}, Act ${ep.act}</cite></blockquote>`:""}
   <p class="lede">The Inspector takes one person at a time. You can do the same. There are five short steps: the story, the people, the themes, the quotations, and a paragraph of your own.</p>${sbSay("There are five short steps: the story, the people, the themes, the quotations, and a paragraph of your own. Do them in order. Tick the boxes at the end of each step.")}</div>
   ${artOf("sbhero")?`<figure class="sbhero-art${SBST.filter(s=>sbDone(s.id)===3).map(s=>" k-"+s.id).join("")}" aria-hidden="true">${artOf("sbhero")}</figure>`:""}</header>
  <section class="sbsec" aria-labelledby="sb-path"><h3 class="ph3" id="sb-path">Your five steps</h3><p class="note">Do them in order. Tick the boxes at the end of each step.</p>
   <ol class="sbpath">${SBST.map(s=>{const d=sbDone(s.id);return `<li><button type="button" class="sbstep${d===3?" done":d?" part":""}" data-go="steps.${s.id}"><span class="n" aria-hidden="true">${s.n}</span>${artOf("sbs",s.id)?`<span class="sb-ic" aria-hidden="true">${artOf("sbs",s.id)}</span>`:""}<b>${esc(s.h)}</b><span class="sbgoal">${esc(s.goal)}</span><span class="sbst">${d===3?"Kept":d?d+" of 3 ticked":"Not started"}</span></button></li>`}).join("")}</ol>
   <div class="row sbgo">${nextStep?`<button type="button" class="btn pri big" data-go="steps.${nextStep.id}">${sbDone(nextStep.id)||nextStep.n>1?"Carry on with":"Start with"} Step ${nextStep.n}: ${esc(nextStep.t)} →</button>`:`<button type="button" class="btn pri big" data-go="write.worked">All five kept. Practise a full essay →</button>`}${lastOK?`<button type="button" class="btn" data-go="${esc(last)}">Back to where you were</button>`:""}</div></section>
  <section class="sbsec sbaim" aria-labelledby="sb-aim"><h3 class="ph3" id="sb-aim">Which grade are you working towards?</h3>
   <div class="row" role="group" aria-labelledby="sb-aim">${aim.map(([v,g,t,d,s])=>`<button type="button" class="sbaimc${S.show===v?" on":""}" data-act="setShow" data-v="${v}" aria-pressed="${S.show===v}"><span class="sbg" aria-hidden="true">${g}</span><b>${t}</b><span>${d}</span><small>${s}</small></button>`).join("")}</div>
   <p class="note">This sets Show at the top of the page. You can change it any time.</p></section>
  <div class="sbone">
   <section class="sbbox sbao" aria-labelledby="sb-ao"><h3 class="h3" id="sb-ao">What the examiner wants</h3>
    <ul class="sbaol">${ao.map(a=>{const m=String(a.means||"").split(":");const t=m.length>1?m.slice(1).join(":").trim():String(a.means||"");return `<li><span class="ao-tag">${esc(a.ao)}</span> <span><b>${esc(m.length>1?m[0]:"")}.</b> ${esc(t.charAt(0).toUpperCase()+t.slice(1))} <span class="sbaom">${esc(a.marks)} marks</span></span></li>`}).join("")}</ul>
    <p class="row">${goBtn("exam","What each one looks like →","sm")}</p></section>
  </div>
  <section class="sbbox sbtcta"><span class="sbtc-em" aria-hidden="true">${artOf("emblem","classroom")}</span><div><h3 class="ph3">Teacher notes</h3><p>A note for each step, a quick diagnosis table and a plan for six sessions, behind the Teachers switch.</p><div class="row"><button type="button" class="tog sbteach" data-act="sbTeach" aria-pressed="${sbTeachOn()}">Teachers</button>${sbTeachOn()?goBtn("steps.teachers","Open the teacher notes","sm"):""}</div></div></section>`}

/* ---------- step 1: the story, ten moments, one on screen ---------- */
/* the scene drawn for each of the ten moments (65-beats.js) */
const SB_SCENE={dinner:"1.1",bell:"1.3",sacked:"s.sacked",milwards:"s.milwards",gerald:"1.6",sybil:"2.3",eric:"3.1",speech:"3.3",hoax:"3.5",phone:"3.6"};
function sbStory(b){const n=Math.min(SBSP.length,Math.max(1,parseInt(b,10)||1)),i=n-1,m=SBSP[i];if(!m)return empty("The story is not written yet");
  const st=sbStep("story"),next=SBSP[i+1],prev=SBSP[i-1];
  const act=m.acts?m.acts:m.act==="end"?"The end":"Act "+m.act;
  const opts=shuffleStable([(next||prev).t].concat(SBSP.filter(x=>x!==m&&x!==(next||prev)).map(x=>x.t).slice(i%3,i%3+2)),i);
  const ask=next?`Which moment comes next after ‘${esc(m.t)}’?`:`Which moment comes just before ‘${esc(m.t)}’?`;
  const dots=`<ol class="sbspine" aria-label="The ten moments">${SBSP.map((x,k)=>`<li${k&&x.act!==SBSP[k-1].act?` class="newact"`:""}><button type="button" data-go="steps.story.${k+1}" class="sbsp${k===i?" cur":""}" aria-current="${k===i}" aria-label="Moment ${k+1}: ${esc(x.t)}">${artOf("sbm",x.id)?`<span class="sb-ic" aria-hidden="true">${artOf("sbm",x.id)}</span>`:""}<span class="n">${k+1}</span><span class="t">${esc(x.t)}</span></button></li>`).join("")}</ol>`;
  const pic=(ART.beat||{})[SB_SCENE[m.id]];
  return sbHead(st,n>1)+`<section class="sbsec sbmoment" aria-labelledby="sb-m" data-act-n="${esc(m.act)}">${dots}
   <article class="sbcard${pic?" sb-sc":""}">${pic?`<div class="sb-pic" aria-hidden="true">${pic}</div>`:""}<p class="sbmk">Moment ${n} of ${SBSP.length} · ${esc(act)}</p><h3 class="h3" id="sb-m">${esc(m.t)}</h3>
   ${pic?"":`<p class="sbmounts" aria-hidden="true">${arr(m.people).map(sbMount).join("")}</p>`}
   <dl class="sbfour"><div><dt>What happens</dt><dd>${cover(rich(m.ev))}${sbSay(m.ev)}</dd></div><div><dt>How the people are</dt><dd>${cover(esc(m.who))}</dd></div><div><dt>Big ideas</dt><dd>${arr(m.idea).map(k=>`<button type="button" class="link sb-idealink" data-go="steps.ideas.${k}">${sbIdeaChip(k)}</button>`).join(" ")}</dd></div><div><dt>One phrase</dt><dd>${QUOTE(m.qid)&&QUOTE(m.qid).ex?`<button type="button" class="iq sbphrase" data-act="explode" data-q="${m.qid}" title="Look closer">“${esc(m.quote)}”</button>`:`<span class="iq">“${esc(m.quote)}”</span>`} <span class="note">${esc(whoName(QUOTE(m.qid).who))}</span>${SBQ.some(q=>q.qid===m.qid)?` ${goBtn("steps.quotes."+m.qid,"Explode it","sm")}`:""}</dd></div></dl>
   <div class="row sbmnav">${prev?goBtn("steps.story."+(n-1),"← "+prev.t,"sm"):""}${next?goBtn("steps.story."+(n+1),next.t+" →","sm pri"):""}</div></article>
   ${sbMC("story"+n,ask,opts,opts.indexOf(next?next.t:prev.t),next?`After ‘${esc(m.t)}’ comes ‘${esc(next.t)}’.`:`The play ends after ‘${esc(prev.t)}’.`)}</section>
  ${fold("All ten at a glance",`<ol class="sbglance">${SBSP.map((x,k)=>`<li><button type="button" class="link" data-go="steps.story.${k+1}"><b>${k+1}. ${esc(x.t)}</b></button> ${esc(x.ev.split(/(?<=\.)\s/)[0])}</li>`).join("")}</ol>`,{cls:"sbfold"})}
  ${sbWords(st)}${sbFoot(st)}`}
/* the same options in the same order every time the page is drawn (so a rerender does not shuffle them) */
function shuffleStable(a,seed){a=a.slice();for(let k=a.length-1;k>0;k--){const j=(seed*7+k*5+3)%(k+1);[a[k],a[j]]=[a[j],a[k]]}return a}

/* ---------- step 2: the people in plain words ---------- */
const sbChangeLabel=p=>({yes:"Yes, they change.",no:"No, they do not change.",little:"A little."}[p.change]||"");
function sbPeople(b){const st=sbStep("people"),cur=SBPE.find(p=>p.id===b);
  if(cur){const P=PERSON(cur.id),i=SBPE.indexOf(cur),prev=SBPE[i-1],next=SBPE[i+1];
   return sbHead(st,true)+`<section class="sbsec sbperson" aria-labelledby="sb-p" data-who="${esc(cur.id)}"><p class="row"><button type="button" class="btn sm" data-go="steps.people">← All seven people</button></p>
    <article class="sbcard"><div class="sbpt">${personArt(cur.id,"big")}<div><h3 class="h3" id="sb-p">${esc(P?P.name:whoName(cur.id))}</h3>${P&&P.arc?`<p><span class="chip arc arc-${pcls(P.arc)}">${esc(arcLabel[P.arc]||P.arc)}</span></p>`:""}</div></div>
    <dl class="sbfour"><div><dt>Who</dt><dd>${cover(esc(cur.who))}</dd></div><div><dt>What they want</dt><dd>${cover(esc(cur.wants))}</dd></div><div><dt>How they end</dt><dd>${cover(esc(cur.end))}</dd></div><div><dt>Do they change?</dt><dd><b>${esc(sbChangeLabel(cur))}</b> ${esc(cur.how)}</dd></div></dl>
    ${P&&P.path?`<p class="path-row"><span class="lab">One word for each act:</span> ${pathHTML(P,true)}</p>`:""}
    ${P&&P.first&&QUOTE(P.first)?`<p class="sbq1"><span class="lab">A line to know</span> ${qchip(P.first)}</p>`:""}
    <div class="row sbmnav">${prev?goBtn("steps.people."+prev.id,"← "+(PERSON(prev.id)||{}).name,"sm"):""}${next?goBtn("steps.people."+next.id,((PERSON(next.id)||{}).name||"")+" →","sm pri"):""}${goBtn("person."+cur.id,"The full page for this person","sm")}</div></article></section>
    ${sbWords(st)}${sbFoot(st)}`}
  const k=V.sb.pi%SBPE.length,t=SBPE[k],others=SBPE.filter(x=>x!==t),opts=shuffleStable([t].concat(others.slice(k%3,k%3+2)).map(x=>(PERSON(x.id)||{}).name||x.id),k),nm=(PERSON(t.id)||{}).name||t.id;
  return sbHead(st)+`<section class="sbsec" aria-labelledby="sb-who"><h3 class="ph3" id="sb-who">The seven people</h3><p class="note">Tap a person to see who they are, what they want and how they end.</p>
   <ul class="sbpeople">${SBPE.map(p=>{const P=PERSON(p.id);return `<li><button type="button" class="sbpc" data-go="steps.people.${p.id}" data-who="${esc(p.id)}">${personArt(p.id)}<b>${esc(P?P.name:p.id)}</b><span class="sbchg sbchg-${esc(p.change)}">${esc(sbChangeLabel(p))}</span></button></li>`}).join("")}</ul>
   ${sbMC("who"+k,`Who wants this? “${esc(t.wants)}”`,opts,opts.indexOf(nm),`${nm}. ${t.how}`)}
   <p class="row"><button type="button" class="btn sm" data-act="sbNextQ">Another question</button></p></section>
  ${sbWords(st)}${sbFoot(st)}`}
ACT.sbNextQ=()=>{V.sb.pi++;rerender()};

/* ---------- step 3: five ideas, one at a time ---------- */
function sbIdeas(b){const st=sbStep("ideas"),cur=SBID.find(x=>x.id===b)||SBID[0];if(!cur)return empty("The ideas are not written yet");
  const tabs=`<div class="sbtabs" role="group" aria-label="The five themes">${SBID.map(x=>`<button type="button" class="sbtab th th-${pcls(x.id)}" data-go="steps.ideas.${x.id}" aria-pressed="${x.id===cur.id}"><span class="sb-sym" aria-hidden="true">${artOf("idea",x.id)}</span><span>${esc(sbIdeaName(x.id))}</span></button>`).join("")}</div>`;
  const q0=SBQ.find(q=>q.qid===cur.qids[0]),useIds=q0?q0.use.map(u=>u[0]):[],pool=SBID.filter(x=>x.id!==cur.id&&!useIds.includes(x.id)),
    opts=shuffleStable([cur].concat(pool.slice(0,2)).map(x=>sbIdeaName(x.id)),SBID.indexOf(cur));
  return sbHead(st)+`<section class="sbsec sbidea" aria-labelledby="sb-i" data-idea="${esc(cur.id)}">${tabs}
   <article class="sbcard th-${pcls(cur.id)}"><div class="sbit"><span class="sb-sym big" aria-hidden="true">${artOf("idea",cur.id)}</span><h3 class="h3" id="sb-i">${esc(sbIdeaName(cur.id))}</h3></div>
    <p class="sbone">${esc(cur.one)}</p>${sbSay(cur.one)}<p>${cover(esc(cur.more))}</p>
    <p class="sbask"><span class="lab">Ask yourself</span> ${esc(cur.ask)}</p>
    <h4 class="lh">Where you see it</h4><ul class="sbsee">${cur.see.map(id=>{const k=SBSP.findIndex(x=>x.id===id),m=SBSP[k];return m?`<li><button type="button" class="link" data-go="steps.story.${k+1}">${k+1}. ${esc(m.t)}</button></li>`:""}).join("")}</ul>
    <p class="sbmounts">${cur.who.map(id=>`<button type="button" class="sbmb" data-go="steps.people.${id}" aria-label="${esc(whoName(id))}">${sbMount(id)}</button>`).join("")}</p>
    <h4 class="lh">Lines that carry it</h4><p>${cur.qids.map(id=>SBQ.some(q=>q.qid===id)?`<button type="button" class="qchip" data-go="steps.quotes.${id}">“${esc(((sbBy(id)||{}).learn)||QUOTE(id).text)}”</button>`:qchip(id)).join(" ")}</p>
    ${cur.words?`<dl class="sbwords">${cur.words.map(w=>`<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join("")}</dl>`:""}
    <div class="row sbmnav">${goBtn("idea."+cur.id,"The full page for this idea","sm")}</div></article>
   ${q0?sbMC("idea"+cur.id,`Which idea goes best with this line? “${esc(q0.learn)}”`,opts,opts.indexOf(sbIdeaName(cur.id)),`The line ‘${esc(q0.learn)}’ carries ${sbIdeaName(cur.id).toLowerCase()}.`):""}</section>
  ${sbWords(st)}${sbFoot(st)}`}

/* ---------- step 4: the quotations ---------- */
function sbQCard(q){const Q=QUOTE(q.qid),d=sbQDone(q.qid);
  return `<li class="sbqc" data-who="${esc(Q.who)}" data-q="${q.qid}"><blockquote class="q-text"><p>${Q.sd?`<i>${esc(Q.text)}</i>`:`“${esc(Q.text)}”`}</p></blockquote><p class="q-meta"><span class="q-who">${esc(whoName(Q.who))}</span> <span class="q-where">${esc(actLabel(Q.act))}</span></p><p class="sbqsay">${cover(esc(q.say))}</p>
   <p class="sbuse"><span class="lab">Use it for</span> ${[...new Set(q.use.map(u=>u[0]))].map(sbIdeaChip).join(" ")}</p>
   <div class="row"><button type="button" class="btn pri sm" data-go="steps.quotes.${q.qid}">Explode it</button>${sbSay(Q.text)}<span class="sbqd" aria-label="${d} of 3 ticks">${d===3?"Kept":d?d+" of 3":""}</span></div></li>`}
function sbQuotes(b){const st=sbStep("quotes");if(b&&sbBy(b))return sbQuote(sbBy(b));
  const grp=t=>SBQ.filter(q=>q.tier===t);
  const how=[["Say it","Read it aloud three times."],["Mean it","Say it in plain English."],["See it","Picture it. What do you see?"],["Place it","Who says it? In which part of the play?"],["Use it","Write one sentence about it."]];
  return sbHead(st)+`<section class="sbsec" aria-labelledby="sb-qh"><h3 class="ph3" id="sb-qh">How to learn a quotation</h3><ol class="sbhow">${how.map((h,i)=>`<li><span class="n">${i+1}</span><b>${h[0]}</b><span>${h[1]}</span></li>`).join("")}</ol>
   <div class="sbforget"><p class="lab">If you forget a quotation</p><p>Do not freeze. Describe the moment instead: ‘At the dinner, Birling says the Titanic cannot sink.’ Then explain it. It still counts as evidence.</p></div></section>
  <section class="sbsec" aria-labelledby="sb-m6"><h3 class="ph3" id="sb-m6">${sbTierBadge("m")} The ${grp("m").length} to know</h3><p class="note">Learn these first. Each has five questions to answer and a sentence to build.</p><ul class="sbquotes">${grp("m").map(sbQCard).join("")}</ul></section>
  ${lvl(2,`<section class="sbsec" aria-labelledby="sb-mu"><h3 class="ph3" id="sb-mu">${sbTierBadge("u")} ${grp("u").length} more</h3><p class="note">Learn these when the first set feels easy.</p><ul class="sbquotes">${grp("u").map(sbQCard).join("")}</ul></section>`)}
  ${lvl(3,`<section class="sbsec" aria-labelledby="sb-mx"><h3 class="ph3" id="sb-mx">${sbTierBadge("x")} ${grp("x").length} for stretch</h3><p class="note">For when you want more to say.</p><ul class="sbquotes">${grp("x").map(sbQCard).join("")}</ul></section>`)}
  <p class="note">There are more lines in the full bank. ${goBtn("quotes","Open every quotation","sm")} ${goBtn("games.who","Play Who said it?","sm")} ${goBtn("games.gap","Play Fill the gap","sm")}</p>
  ${sbWords(st)}${sbFoot(st)}`}
function sbLensPanel(q){const k=LENSES[Math.max(0,Math.min(4,V.sb.lens))][0],L=LENSES.find(x=>x[0]===k),lv=exLvl(),mod=q.L[k]||["",""],id=q.qid;
  const helps=`<div class="sbhelp"><span class="lab" id="sb-help">How much help</span><span class="seg" role="group" aria-labelledby="sb-help">${EX_LVLS.map(([v,l])=>`<button type="button" data-act="sbHelp" data-v="${v}" aria-pressed="${lv===v}">${l}</button>`).join("")}</span></div>`;
  if(lv===4)return helps+`<div class="sbsolo"><label class="lab" for="${fid("notes.sbs.q."+id+".solo")}">Explode it on your own</label><p class="note">Picture the five icons round the quotation: meaning, imagery, feeling, writer’s aims, link. Write as much as you can.</p>${ta("notes.sbs.q."+id+".solo","Your five notes",7,"Your explosion of this quotation")}<button type="button" class="showm btn sm" data-act="showAllModels" aria-expanded="false">Show the five model notes</button><div class="lmodel xp-models" hidden>${LENSES.map(X=>`<p><b>${esc(X[1])}.</b> ${rich(q.L[X[0]][1])}</p>`).join("")}</div></div>`;
  const i=V.sb.lens;
  return helps+`<div class="sblens" data-lens="${k}"><div class="sblh"><span class="xp-ic sbicon" aria-hidden="true">${lensIcon(k)}</span><div><p class="mono sbln">Lens ${i+1} of 5${lv<=2?" · "+esc(L[1]):""}</p>${lv===1?`<p class="sbq">${esc(mod[0])}</p>`:`<p class="sbq sr">${esc(L[1])}</p>`}</div></div>
   <label class="lab" for="${fid("notes.sbs.q."+id+"."+k)}">${lv===1?"Say it first. Then write it here.":"Your note: "+esc(L[1])}</label>${ta("notes.sbs.q."+id+"."+k,lv===1?"Say it first. Then write it here.":"Your note",3,L[1]+": your note")}
   <button type="button" class="showm btn sm" data-act="showModel" data-lab="Show me" aria-expanded="false">Show me</button><p class="lmodel" hidden>${rich(mod[1])}</p>
   <div class="row sblnav"><button type="button" class="btn sm" data-act="sbLens" data-v="${i-1}"${i?"":" disabled"}>← Back</button><button type="button" class="btn sm pri" data-act="sbLens" data-v="${i<4?i+1:"w"}">${i<4?"Next lens →":"Now write it →"}</button></div></div>`}
function sbQuote(q){const Q=QUOTE(q.qid),list=SBQ.filter(x=>sbTierOK(x.tier)||x===q),i=list.indexOf(q),prev=list[(i+list.length-1)%list.length],next=list[(i+1)%list.length],st=sbStep("quotes");
  if(V.sb.lensFor!==q.qid){V.sb.lensFor=q.qid;V.sb.lens=0}
  const tabs=LENSES.map((L,j)=>{const has=!!(nb("sbs.q."+q.qid+"."+L[0])||"").trim();return `<button type="button" class="sbexc" data-lens="${L[0]}" data-act="sbLens" data-v="${j}" aria-pressed="${exLvl()<4&&V.sb.lens===j}" aria-label="${esc(L[1])}"><span class="xp-ic" aria-hidden="true">${lensIcon(L[0])}</span><span class="sbcl">${exLvl()<=2?esc(L[1]):""}</span>${has?`<i class="sbdot-note" title="Note written"></i>`:""}</button>`}).join("");
  const c=sbQk(q.qid),tick=(j,s)=>`<button type="button" class="sbtick" data-act="sbQk" data-q="${q.qid}" data-j="${j}" aria-pressed="${!!c[j]}"><i aria-hidden="true"></i><span>${s}</span></button>`;
  const learn=q.learn||Q.text;
  const first=learn.split(/\s+/).map(w=>w.replace(/^(\W*\w).*$/,"$1")+"…").join(" ");
  return `<div class="sbcrumb"><button type="button" class="btn sm" data-go="steps.quotes">← All quotations</button><span class="mono">${i+1} of ${list.length}</span><button type="button" class="btn sm" data-go="steps.quotes.${prev.qid}">← Previous</button><button type="button" class="btn sm" data-go="steps.quotes.${next.qid}">Next →</button></div>
  <header class="sbhead head"><div class="sbht"><p class="sbkick">${sbTierBadge(q.tier)} Step 4 · quotations</p><h2 class="h2" id="sb-h" tabindex="-1">Explode the quotation</h2><p class="lede">Five questions. Say your idea aloud before you write it. You do not need all five every time.</p></div></header>
  <section class="sbsec sbexpl" aria-labelledby="sb-h" data-who="${esc(Q.who)}"><div class="sbexp"><div class="sbexq"><blockquote class="ex-q"><p>${Q.sd?`<i>${esc(Q.text)}</i>`:`“${esc(Q.text)}”`}</p></blockquote><p class="q-meta"><span class="q-who">${esc(whoName(Q.who))}</span> <span class="q-where">${esc(actLabel(Q.act))}${Q.moment?" · "+esc(Q.moment):""}</span></p><div class="row">${sbSay(Q.text)}${keepBtn(q.qid)}${lvl(2,lensBtn(q.qid)?`<span class="sbfull">${lensBtn(q.qid)}</span>`:"")}</div></div><div class="sbexs" role="group" aria-label="The five lenses">${tabs}</div></div></section>
  <section class="sbsec" aria-labelledby="sb-say"><h3 class="ph3" id="sb-say">Say it. Mean it.</h3><p class="sbplain"><span class="lab">In plain English</span> ${cover(esc(q.say))}</p>${sbSay(q.say)}
   <dl class="sbwords">${q.k.map(w=>`<div><dt>${kw(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join("")}</dl></section>
  <section class="sbsec" aria-labelledby="sb-lens"><h3 class="ph3" id="sb-lens">Five questions</h3><div id="sblensbox">${sbLensPanel(q)}</div><p class="note">These are suggested readings. A different reading is fine if you can back it up with the words.</p></section>
  <section class="sbsec" aria-labelledby="sb-write"><h3 class="ph3" id="sb-write">Write it</h3><p class="note">Fill the gaps in your head, then tap each one to check.</p><p class="sbgapline">${sbGaps(q.gap)}</p>
   <button type="button" class="showm btn sm" data-act="showModel" data-lab="Show the whole model" aria-expanded="false">Show the whole model</button><p class="lmodel" hidden>${rich(q.w)}</p>
   <label class="lab" for="${fid("notes.sbs.q."+q.qid+".w")}">Now write your own sentence</label><p class="sbstem"><span class="lab">Start with</span> The word ‘___’ suggests ___ because ___.</p>${ta("notes.sbs.q."+q.qid+".w","Your sentence",3,"Your own sentence about this quotation")}</section>
  <section class="sbsec" aria-labelledby="sb-use"><h3 class="ph3" id="sb-use">Use it for</h3><p class="note">One quotation can help with more than one question.</p><ul class="sbusel">${q.use.map(u=>`<li>${sbIdeaChip(u[0])} <span>${esc(u[1])}</span></li>`).join("")}</ul><p class="sbstem"><span class="lab">Try</span> This quotation could also help with a question about ___, because ___.</p></section>
  ${lvl(2,`<section class="sbsec" aria-labelledby="sb-learn"><h3 class="ph3" id="sb-learn">${sbTierBadge("u")} Learn it by heart</h3><p class="note">Cover it. Type it. Check it.</p><label class="lab" for="sb-tm">Type the key words from memory</label><input id="sb-tm" class="inp" type="text" autocomplete="off" spellcheck="false" data-ans="${esc(learn)}"><div class="row"><button type="button" class="btn pri sm" data-act="sbTm" data-do="check">Check</button><button type="button" class="btn sm" data-act="sbTm" data-do="hint" data-hint="${esc(first)}">Give me a hint</button></div><p class="sbtmr" id="sb-tmr" role="status"></p></section>`)}
  ${lvl(3,`<section class="sbsec" aria-labelledby="sb-up"><h3 class="ph3" id="sb-up">${sbTierBadge("x")} Push it to a 5</h3><p class="note">Zoom in on one word, and say why it matters at this point. Compare it with your sentence.</p><div class="sbcmp"><div><p class="lab">A clear answer</p><p>${rich(q.w)}</p></div><div><p class="lab">Pushed further</p><p>${rich(q.up)}</p></div></div><p class="sbstem"><span class="lab">Start with</span> The word ‘___’ is important because ___. This matters at this point because ___.</p>${ta("notes.sbs.q."+q.qid+".up","Your developed sentence",3,"Your developed sentence")}${goBtn("write.worked","See a full worked example in Write","sm")}</section>`)}
  <section class="sbcheck" aria-labelledby="sb-qchk"><h3 class="ph3" id="sb-qchk">Can you do this?</h3><ul><li>${tick(0,"I can say it from memory.")}</li><li>${tick(1,"I can say what it means in plain English.")}</li><li>${tick(2,"I can use it in a sentence about the play.")}</li></ul>${sbQDone(q.qid)===3?`<p class="sbkept"><span class="kept-mark">Kept.</span></p>`:""}</section>
  <nav class="sbnext" aria-label="Next quotation"><button type="button" class="btn pri big" data-go="steps.quotes.${next.qid}">Next: “${esc(next.learn||QUOTE(next.qid).text)}” →</button><button type="button" class="btn" data-go="steps.quotes">Back to the list</button></nav>`}
ACT.sbLens=b=>{const v=b.dataset.v;if(v==="w"){const e=document.getElementById("sb-write");if(e)e.scrollIntoView({behavior:S.calm?"auto":"smooth"});return}
  if(exLvl()===4){S.exl=1;save()}V.sb.lens=Math.max(0,Math.min(4,+v));rerender();sbRefocus(`#${fid("notes.sbs.q."+V.sb.lensFor+"."+LENSES[V.sb.lens][0])}`)};
ACT.sbHelp=b=>{S.exl=+b.dataset.v;save();rerender()};
ACT.sbQk=b=>{const id=b.dataset.q,a=sbQk(id).slice();while(a.length<3)a.push(false);const was=sbQDone(id);a[+b.dataset.j]=!a[+b.dataset.j];sbPut("qk."+id,a);save();if(was<3&&sbQDone(id)===3)toast("Quotation kept");rerender();sbRefocus(`[data-act="sbQk"][data-q="${id}"][data-j="${b.dataset.j}"]`)};
const sbNorm=s=>String(s).toLowerCase().replace(/[’']/g,"'").replace(/[^a-z' ]/g," ").replace(/\s+/g," ").trim();
ACT.sbTm=b=>{const inp=document.getElementById("sb-tm"),out=document.getElementById("sb-tmr");if(!inp||!out)return;
  if(b.dataset.do==="hint"){out.textContent="It starts: "+b.dataset.hint;return}
  const a=sbNorm(inp.value),want=sbNorm(inp.dataset.ans);
  out.textContent=!a?"Type what you remember first.":a===want?"Yes. That is it, word for word.":want.startsWith(a)||want.includes(a)?"Nearly. Part of it is right. Try again, or ask for a hint.":"Not yet. Look at the quotation once more, cover it, and try again."};

/* ---------- step 5: the essay, four small stages ---------- */
const sbEQ=()=>{const q=nb("wq");return PQ(q)?q:""};
const sbEP=(id,p)=>"essay."+id+"."+p;
const sbEF=(id,p)=>"notes.sbs."+sbEP(id,p);
const sbESTAGES=[["read","Read it"],["pick","Pick three"],["write","Write"],["check","Check"]];
function sbEssayChoose(){const st=sbStep("essay"),all=PQL.concat(PRL),cur=sbEQ();
  return sbHead(st)+`<section class="sbsec" aria-labelledby="sb-eq"><h3 class="ph3" id="sb-eq">Choose a question</h3><p class="note">Pick a past question or a practice question. Your choice is shared with the Write section.</p>
   <label class="qf-f" for="sb-qsel"><span class="lab">Question</span><select id="sb-qsel" data-ch="sbQ"><option value="">Choose one…</option>${PQL.length?`<optgroup label="Past papers">${PQL.map(p=>pqOpt(p,cur)).join("")}</optgroup>`:""}${PRL.length?`<optgroup label="Practice questions (not AQA)">${pqPractice(cur).map(p=>pqOpt(p,cur)).join("")}</optgroup>`:""}</select></label>
   ${cur?`<p class="row">${goBtn("steps.essay."+cur,"Start with this question","pri")}</p>`:""}</section>
  ${fold("Past questions by year",`<ul class="pastqs">${PQL.slice(0,6).map(p=>pqCard(p,goBtn("steps.essay."+p.id,"Start this one","sm pri"))).join("")}</ul><p class="note">${goBtn("pastq","See every past question","sm")}</p>`,{cls:"sbfold"})}
  ${sbWords(st)}${sbFoot(st)}`}
CH.sbQ=t=>{if(!t.value)return;nbSet("wq",t.value);go("steps.essay."+t.value)};
function sbEssay(b){const st=sbStep("essay"),p=PQ(b);if(!p)return sbEssayChoose();
  nbSet("wq",p.id);const at=Math.max(0,Math.min(3,+sbN(sbEP(p.id,"at"))||0)),stage=sbESTAGES[at][0];
  const dots=`<ol class="sbstages" aria-label="The four stages">${sbESTAGES.map(([k,t],j)=>`<li><button type="button" class="sbstage${j===at?" cur":""}" data-act="sbStage" data-v="${j}" aria-current="${j===at?"step":"false"}"><span class="n">${j+1}</span><span class="t">${t}</span></button></li>`).join("")}</ol>`;
  const body=[sbERead,sbEPick,sbEWrite,sbECheck][at](p,st);
  return sbHead(st)+`<section class="sbsec sbessay" aria-labelledby="sb-es" data-stage="${stage}"><h3 class="ph3" id="sb-es">Your question</h3>${pqBlock(p)}<p class="row">${goBtn("steps.essay","Choose another","sm")}${goBtn("decode."+p.id,"Decode it","sm")}</p>${dots}${body}
   <div class="row sbmnav">${at?`<button type="button" class="btn" data-act="sbStage" data-v="${at-1}">← ${sbESTAGES[at-1][1]}</button>`:""}${at<3?`<button type="button" class="btn pri" data-act="sbStage" data-v="${at+1}">${sbESTAGES[at+1][1]} →</button>`:""}</div></section>
  ${at===3?sbFoot(st):""}`}
ACT.sbStage=b=>{const id=sbEQ();if(!id)return;sbPut(sbEP(id,"at"),+b.dataset.v);save();rerender();const h=document.getElementById("sb-es");if(h)h.scrollIntoView({behavior:S.calm?"auto":"smooth"})};
function sbERead(p){const id=p.id,ul=arr(sbN(sbEP(id,"ul"))),idea=sbN(sbEP(id,"idea")),sug=IDL.filter(i=>arr(i.pastq).includes(id)).map(i=>i.id),words=String(p.q).split(/\s+/);
  const R=SBE.read||{};
  return `<div class="sbstagebody"><h4 class="lh">1. Read it twice</h4><p class="note"><span class="badge lab-note">Advice, not an AQA rule</span> Tap the words that matter most: the question word and the topic.</p>
   <p class="sbul" role="group" aria-label="The question, word by word">${words.map((w,i)=>`<button type="button" class="sbw${ul.includes(i)?" on":""}" data-act="sbUl" data-i="${i}" aria-pressed="${ul.includes(i)}">${esc(w)}</button>`).join(" ")}</p>
   ${plist(R.do,"sbdo")}
   ${fold("Question words",`<dl class="sbwords">${arr(R.words).map(w=>`<div><dt>${esc(w[0])}</dt><dd>${esc(w[1])}</dd></div>`).join("")}</dl>`,{cls:"sbfold"})}
   <h4 class="lh">2. Which idea is it mostly about?</h4><div class="sbtabs" role="group" aria-label="Choose an idea">${SBID.map(x=>`<button type="button" class="sbtab th th-${pcls(x.id)}" data-act="sbIdea" data-v="${x.id}" aria-pressed="${idea===x.id}"><span class="sb-sym" aria-hidden="true">${artOf("idea",x.id)}</span><span>${esc(sbIdeaName(x.id))}${sug.includes(x.id)?" · fits":""}</span></button>`).join("")}</div>
   ${sug.length?`<p class="note">The ideas marked “fits” are the ones this question links to in Ideas.</p>`:`<p class="note">Choose the idea you could say most about.</p>`}
   <h4 class="lh">3. Your answer in one sentence</h4><p class="sbstem"><span class="lab">Start with</span> ${esc(R.answer||"")}</p>${ta(sbEF(id,"one"),"Your one-sentence answer",3,"Your answer in one sentence")}</div>`}
ACT.sbUl=b=>{const id=sbEQ(),i=+b.dataset.i,a=arr(sbN(sbEP(id,"ul"))).slice(),k=a.indexOf(i);k<0?a.push(i):a.splice(k,1);sbPut(sbEP(id,"ul"),a);save();rerender();sbRefocus(`.sbw[data-i="${i}"]`)};
ACT.sbIdea=b=>{const id=sbEQ();sbPut(sbEP(id,"idea"),sbN(sbEP(id,"idea"))===b.dataset.v?"":b.dataset.v);save();rerender();sbRefocus(`[data-act="sbIdea"][data-v="${b.dataset.v}"]`)};
function sbEPick(p){const id=p.id,idea=sbN(sbEP(id,"idea")),pick=arr(sbN(sbEP(id,"pick"))).filter(x=>sbBy(x));
  const pool=SBQ.filter(q=>sbTierOK(q.tier)||pick.includes(q.qid)).map(q=>({q,fit:!!idea&&q.use.some(u=>u[0]===idea)})).sort((a,b)=>(b.fit-a.fit)||(SBQ.indexOf(a.q)-SBQ.indexOf(b.q)));
  const P=SBE.pick||{};
  return `<div class="sbstagebody"><h4 class="lh">Pick three quotations</h4>${plist(P.do,"sbdo")}<p class="note"><span class="badge lab-note">Advice</span> ${esc(P.note||"")}</p>
   <p class="sbcount" role="status"><b>${pick.length} of 3</b> picked${idea?` for ${esc(sbIdeaName(idea))}`:""}${idea?"":". Choose an idea in the first stage and the best fits come first."}</p>
   <ul class="sbquotes sbpicks">${pool.map(({q,fit})=>{const Q=QUOTE(q.qid),on=pick.includes(q.qid);return `<li class="sbqc${on?" picked":""}" data-who="${esc(Q.who)}"><button type="button" class="sbpick" data-act="sbPickQ" data-q="${q.qid}" aria-pressed="${on}"><span class="sbpk">${on?"Picked ✓":"Pick"}</span><span class="q-text">“${esc(Q.text)}”</span><span class="q-meta">${esc(whoName(Q.who))} · ${esc(actLabel(Q.act))}${fit?" · fits":""}</span><span class="sbuse">${q.use.map(u=>sbIdeaChip(u[0])).join(" ")}</span></button></li>`}).join("")}</ul></div>`}
ACT.sbPickQ=b=>{const id=sbEQ(),q=b.dataset.q,a=arr(sbN(sbEP(id,"pick"))).filter(x=>sbBy(x)).slice(),k=a.indexOf(q);
  if(k<0){if(a.length>=3){toast("That is three. Take one off first.");return}a.push(q)}else a.splice(k,1);sbPut(sbEP(id,"pick"),a);save();rerender();sbRefocus(`[data-act="sbPickQ"][data-q="${q}"]`)};
const sbJobsOf=()=>arr(SBE.jobs);
function sbEWrite(p){const id=p.id,pick=arr(sbN(sbEP(id,"pick"))).filter(x=>sbBy(x));
  if(!pick.length)return `<div class="sbstagebody"><h4 class="lh">Write a paragraph</h4><p>Pick a quotation first. Then each paragraph is four small jobs.</p><p class="row"><button type="button" class="btn pri" data-act="sbStage" data-v="1">Pick quotations →</button></p></div>`;
  const cur=Math.min(+V.sb.ess[id]||0,pick.length-1),qid=pick[cur],q=sbBy(qid),Q=QUOTE(qid),base="sbs."+sbEP(id,"p."+qid);
  const tabs=`<div class="sbtabs" role="group" aria-label="Your paragraphs">${pick.map((x,j)=>`<button type="button" class="sbtab" data-act="sbPara" data-v="${j}" aria-pressed="${j===cur}"><span>Paragraph ${j+1}: “${esc(sbBy(x).learn)}”</span>${sbParaDone(id,x)?" ✓":""}</button>`).join("")}</div>`;
  return `<div class="sbstagebody"><h4 class="lh">Write one paragraph at a time</h4><p class="note"><span class="badge lab-note">Advice, not an AQA rule</span> Four small jobs. Say each one aloud before you write it.</p>${tabs}
   <p class="sbqline"><span class="lab">Your quotation</span> ${qchip(qid)} <span class="note">${esc(whoName(Q.who))} · ${esc(actLabel(Q.act))}</span></p>
   <div class="sbjobs">${sbJobsOf().map((J,j)=>`<div class="sbjob" data-j="${J.k}"><p class="sbjh"><span class="n">${j+1}</span><b>${esc(J.n)}</b> <span>${esc(J.d)}</span></p><p class="sbstem"><span class="lab">Start with</span> ${esc(J.st)}</p>${ta("notes."+base+"."+J.k,J.st,2,J.n+": your sentence")}${J.k==="e"?`<button type="button" class="btn sm" data-act="sbIns" data-f="${fid("notes."+base+".e")}" data-p="notes.${base}.e" data-v="“${esc(q.quote)}”">Put the quotation in</button>`:""}${J.k==="l"?`<button type="button" class="btn sm" data-act="sbIns" data-f="${fid("notes."+base+".l")}" data-p="notes.${base}.l" data-v="${esc(SBE.context||"")}">Add the 1912 and 1945 link</button>`:""}</div>`).join("")}</div>
   <button type="button" class="showm btn sm" data-act="showModel" data-lab="Show a model" aria-expanded="false">Show a model</button><p class="lmodel" hidden>${rich(q.w)}</p>
   <div class="row"><button type="button" class="btn" data-act="sbCopy" data-q="${qid}">Copy my paragraph</button></div>
   ${fold("An opening and an ending",`<label class="lab" for="${fid(sbEF(id,"open"))}">Opening sentence</label><p class="sbstem"><span class="lab">Start with</span> ${esc(SBE.open||"")}</p>${ta(sbEF(id,"open"),SBE.open||"",2,"Your opening sentence")}<label class="lab" for="${fid(sbEF(id,"end"))}">Last sentence</label><p class="sbstem"><span class="lab">Start with</span> ${esc(SBE.end||"")}</p>${ta(sbEF(id,"end"),SBE.end||"",2,"Your last sentence")}`,{cls:"sbfold"})}</div>`}
const sbParaDone=(id,q)=>sbJobsOf().every(J=>String(getPath(sbEF(id,"p."+q+"."+J.k))||"").trim());
ACT.sbPara=b=>{V.sb.ess[sbEQ()]=+b.dataset.v;rerender()};
ACT.sbIns=b=>{const t=document.getElementById(b.dataset.f);if(!t)return;const v=b.dataset.v;if(t.value.includes(v))return;t.value=(t.value?t.value.replace(/\s*$/," "):"")+v+" ";setPath(b.dataset.p,t.value);t.focus()};
function sbParaText(id,q){return sbJobsOf().map(J=>String(getPath(sbEF(id,"p."+q+"."+J.k))||"").trim()).filter(Boolean).join(" ")}
ACT.sbCopy=b=>{const t=sbParaText(sbEQ(),b.dataset.q);if(!t){toast("Write something first");return}copyText(t)};
ACT.sbCopyAll=()=>{const id=sbEQ(),pick=arr(sbN(sbEP(id,"pick"))).filter(x=>sbBy(x));const t=[String(sbN(sbEP(id,"open"))||"").trim()].concat(pick.map(q=>sbParaText(id,q)),[String(sbN(sbEP(id,"end"))||"").trim()]).filter(Boolean).join("\n\n");if(!t){toast("Write something first");return}copyText(t)};
function sbECheck(p){const id=p.id,c=arr(sbN(sbEP(id,"chk"))),items=arr(SBE.check),ao=arr(EXM.aos);
  return `<div class="sbstagebody"><h4 class="lh">Check it</h4><ul class="sbchecks">${items.map((s,j)=>`<li><button type="button" class="sbtick" data-act="sbEChk" data-j="${j}" aria-pressed="${!!c[j]}"><i aria-hidden="true"></i><span>${esc(s)}</span></button></li>`).join("")}</ul>
   ${fold("What the marks are for",`<ul class="sbaol">${ao.map(a=>`<li><span class="ao-tag">${esc(a.ao)}</span> <b>${esc(a.marks)} marks.</b> ${rich(a.means||"")}</li>`).join("")}</ul>`,{cls:"sbfold"})}
   ${fold("If you get stuck",`<dl class="sbstuck">${arr(SBE.stuck).map(s=>`<div><dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd></div>`).join("")}</dl>`,{cls:"sbfold"})}
   <div class="row"><button type="button" class="btn" data-act="sbCopyAll">Copy my whole answer</button>${goBtn("write.worked","See a worked example in Write","sm")}${goBtn("models","Model answers","sm")}${goBtn("write.check","Check a paragraph against the objectives","sm")}</div></div>`}
ACT.sbEChk=b=>{const id=sbEQ(),a=arr(sbN(sbEP(id,"chk"))).slice(),j=+b.dataset.j;while(a.length<=j)a.push(false);a[j]=!a[j];sbPut(sbEP(id,"chk"),a);save();rerender();sbRefocus(`[data-act="sbEChk"][data-j="${j}"]`)};

/* ---------- teachers (behind the switch) ---------- */
function sbTeachers(){const on=sbTeachOn();
  const head=`<header class="head sbhead"><div class="sbht"><p class="sbkick">For teachers</p><h2 class="h2" id="sb-h" tabindex="-1">Teaching with Step by step</h2><p class="lede">${esc(SBT.intro||"")}</p></div></header>`;
  if(!on)return head+`<section class="sbsec"><p>The teacher notes are switched off, so pupils do not see them.</p><p class="row"><button type="button" class="tog sbteach" data-act="sbTeach" aria-pressed="false">Turn the Teachers switch on</button></p></section>`;
  return head+`<section class="sbsec" aria-labelledby="sb-t1"><h3 class="ph3" id="sb-t1">How it works</h3>${plist(SBT.how)}</section>
  <section class="sbsec" aria-labelledby="sb-t2"><h3 class="ph3" id="sb-t2">Each step</h3><div class="matrix-wrap"><table class="sbtable"><thead><tr><th scope="col">Step</th><th scope="col">Pupils can</th><th scope="col">Teaching note</th><th scope="col"><span class="sr">Open</span></th></tr></thead><tbody>${SBST.map(s=>`<tr><th scope="row">${s.n}. ${esc(s.t)}</th><td>${esc(s.goal)}</td><td>${esc((SBT.steps||{})[s.id]||"")}</td><td>${goBtn("steps."+s.id,"Open","sm")}</td></tr>`).join("")}</tbody></table></div></section>
  <section class="sbsec" aria-labelledby="sb-t3"><h3 class="ph3" id="sb-t3">Diagnose</h3><p class="note">A symptom, a quick check in class, and where to send the pupil.</p><div class="matrix-wrap"><table class="sbtable"><thead><tr><th scope="col">You notice</th><th scope="col">Quick check</th><th scope="col">Go to</th></tr></thead><tbody>${arr(SBT.diag).map(d=>`<tr><th scope="row">${esc(d[0])}</th><td>${esc(d[1])}</td><td>${goBtn("steps."+d[3],d[2],"sm")}</td></tr>`).join("")}</tbody></table></div></section>
  <section class="sbsec" aria-labelledby="sb-t4"><h3 class="ph3" id="sb-t4">Six short sessions</h3><p class="note">About 25 minutes each, or the second half of a lesson.</p><ol class="sbsess">${arr(SBT.sessions).map(s=>`<li><span class="n">${esc(s[0])}</span><b>${esc(s[1])}</b> <span>${esc(s[2])}</span></li>`).join("")}</ol></section>
  <p class="note">${esc(SBT.more||"")} ${goBtn("classroom","Classroom boards","sm")} ${goBtn("steps","Back to the start","sm")}</p>`}

/* ---------- the view ---------- */
VIEWS.steps=(a,b)=>{
  if(/^\d+$/.test(a||"")){const pq=PQ(b);if(pq){nbSet("wq",pq.id);a="essay"}else a=""}
  if(!SBST.length)return `${head("Step by step","Step by step","")}${empty("Step by step is not written yet")}`;
  const k=["story","people","ideas","quotes","essay","teachers"].includes(a)?a:"";
  const body=k==="story"?sbStory(b):k==="people"?sbPeople(b):k==="ideas"?sbIdeas(b):k==="quotes"?sbQuotes(b):k==="essay"?sbEssay(b):k==="teachers"?sbTeachers():sbStart();
  return sbPage(body,k||"start")};
AFTER.steps=(a,b)=>{const key=ROUTE.key;if(/^steps\.(story|people|ideas|quotes|essay)/.test(key)&&sbN("last")!==key)sbPut("last",key);
  const h=document.getElementById("sb-h");if(h&&LASTSB!==key){LASTSB=key;try{h.focus({preventScroll:true})}catch(e){}}};
let LASTSB="";
