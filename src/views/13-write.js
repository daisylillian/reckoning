/* ================= VIEW: Write =================
   #write (hub) · write.thesis · write.plan · write.upgrade · write.check · write.drc · write.timed
   Content: THESIS, UPGRADES, REVISE_TASKS, AOCHECK (src/content/write.js). Work saves under U.notes (thesis_text, plan2, up, aocheck, drc, timed).
   Shapes and timings are labelled advice: they are not AQA rules. The scan in AO check looks for evidence of each objective; it is not a mark. */
const wqid=()=>{const q=V.wq||nb("wq")||nb("stepsQ")||(PQL[0]&&PQL[0].id)||(PRL[0]&&PRL[0].id)||"";return PQ(q)?q:((PQL[0]||PRL[0]||{}).id||"")};
const keepFocus=id=>{rerender();const e=document.getElementById(id);if(e)try{e.focus({preventScroll:true})}catch(x){}};
const pqLabel=p=>{const q=String(p.q).replace(/\s+/g," ");return (p.year||(p.practice?"Practice":""))+(p.n?" Q"+(+p.n||p.n):"")+": "+(q.length>84?q.slice(0,84).replace(/\s+\S*$/,"")+"…":q)};
function questionPick(id,label){const all=PQL.concat(PRL),cur=wqid();
  return `<label class="qf-f" for="${id}"><span class="lab">${esc(label||"Question")}</span><select id="${id}" data-ch="wqSet">${all.map(p=>`<option value="${esc(p.id)}"${p.id===cur?" selected":""}>${esc(pqLabel(p))}</option>`).join("")}</select></label>`}
CH.wqSet=t=>{V.wq=t.value;nbSet("wq",t.value);keepFocus(t.id)};
const qBlock=()=>{const p=PQ(wqid());return p?`<blockquote class="pq-focus"><p class="pq-q">${rich(p.q)}</p></blockquote>`:""};
/* the question a tool is working on, and the list to change it from, in one bar */
const qBar=(id,label)=>`<div class="q-bar">${qBlock()}<div class="no-print">${questionPick(id,label||"Change the question")}</div></div>`;
const wcount=s=>{s=String(s||"").trim();return s?s.split(/\s+/).length:0};
const WRITE_CARDS=[["thesis","Thesis builder","One sentence that answers the question.",()=>!!THS],["plan","Essay planner","Your view, three paragraphs and another reading.",()=>true],
 ["upgrade","Sentence upgrade","Make a weak sentence strong in two steps.",()=>UPG.length>0],["check","AO check","See what your paragraph does, and what is missing.",()=>true],
 ["worked","Worked examples","Six steps on a real question. The help fades as you go.",()=>STP.length>0],["drc","Draft, revise, compare","Write it, improve it once, compare the two.",()=>true],["timed","45-minute practice","Plan, write and check against the clock.",()=>true],
 ["choose","Choose your question","Two questions, one minute. Which have you more to say about?",()=>true],["slips","Put it in order","A paragraph cut into sentences. Put them back.",()=>true],["ends","Openings and endings","Find the one worth keeping, then write yours.",()=>true],
 ["proof","Proofread it","Tap the mistakes and the red pen puts them right.",()=>true],["mark","Mark a paragraph","Three pens, and one of our paragraphs or one of yours.",()=>true]];
/* three groups, in the order the work is done; pastq and models lead to their own pages */
const WRITE_MORE={pastq:["pastq","Past questions","Choose a real question to work on.",()=>true],models:["models","Model answers","The same question answered at four grades.",()=>true]};
const WRITE_GROUPS=[["Plan it","Decide what you think, then choose the moments that prove it.",["pastq","choose","thesis","plan"]],["Write it","See how a paragraph is made, then make your own better.",["worked","slips","ends","upgrade","drc"]],["Check it","Find what is missing while there is still time to fix it.",["check","proof","mark","models","timed"]]];
/* has this tool anything saved in it? */
const wrBegun=k=>{const v=nb({thesis:"thesis_text",plan:"plan2",worked:"worked",upgrade:"up_text",drc:"drc",check:"aocheck",timed:"timed",slips:"lab.slips",ends:"lab.ends",mark:"lab.mark"}[k]||"none"),some=x=>x&&typeof x==="object"?Object.values(x).some(some):typeof x==="string"?x.trim()!=="":false;return some(v)};
VIEWS.write=(a)=>{
  const f=WRITE_VIEWS[a];if(f)return f();
  const card=([k,t,d,ok])=>`<button type="button" class="wcard" data-go="${WRITE_MORE[k]?k:"write."+k}"${ok()?"":" disabled"}>${artOf("write",k)?`<span class="wc-pic" aria-hidden="true">${artOf("write",k)}</span>`:""}<span class="wc-t"><b>${esc(t)}</b><span>${esc(d)}</span>${k==="timed"&&!timedOn()?`<small>Off for now</small>`:wrBegun(k)?`<small>Begun. Carry on.</small>`:""}</span></button>`;
  return `${head("An Inspector Calls","Write","Plan, write, check. Each tool takes one small step and saves what you type.")}
  <div class="wflow">${WRITE_GROUPS.map(([h,note,ks],i)=>`<section class="wgroup" aria-labelledby="wg-${ks[0]}"><div class="wg-h"><i aria-hidden="true">${i+1}</i><h3 id="wg-${ks[0]}">${h}</h3><p>${note}</p></div><div class="wcards">${ks.map(k=>WRITE_MORE[k]||WRITE_CARDS.find(c=>c[0]===k)).filter(Boolean).map(card).join("")}</div></section>`).join("")}</div>`};
/* the row of tools above a tool: its own group, so that the row stays short */
SUB.write=()=>{const a=typeof ROUTE!=="undefined"&&ROUTE.v==="write"&&ROUTE.a,name=k=>(WRITE_CARDS.find(c=>c[0]===k)||[])[1],all=WRITE_CARDS.map(c=>c[0]);
  const ks=a?(WRITE_GROUPS.find(g=>g[2].includes(a))||[0,0,all])[2].filter(k=>all.includes(k)):typeof ROUTE!=="undefined"&&ROUTE.v==="write"?[]:all;
  return [["write","All the tools"]].concat(ks.map(k=>["write."+k,name(k)]),a||ks.length?[]:[["pastq","Past questions"],["models","Model answers"]])};
const WRITE_VIEWS={};

/* ---------- Thesis builder ---------- */
const thMethods=()=>arr(THS&&THS.methods).map(id=>({id,t:(TERM(id)||{}).term||id}));
function thState(){return V.th||(V.th={frame:"a",kind:"person",focus:"sheila",idea:"R",pi:0,method:(THS&&THS.methods&&THS.methods[0])||""})}
function thSentence(html){
  const s=thState(),F=THS.frames.find(x=>x.k===s.frame)||THS.frames[0];
  const p=s.kind==="person"?PERSON(s.focus):null,i=IDEA(s.kind==="idea"?s.focus:s.idea);
  const focus=s.kind==="person"?(p?p.name:s.focus):(i?i.name:s.focus);
  const role=s.kind==="person"?(THS.roles[p&&p.arc]||THS.roles.between):(THS.ideaRoles[i&&i.id]||"something the play puts on trial");
  const purp=arr(THS.purposes[i&&i.id]);const pu=purp[Math.min(s.pi,purp.length-1)]||"that the play asks us to look at what we do to each other";
  const m=(TERM(s.method)||{}).term||s.method;
  const b=(k,t)=>html?`<span class="tp tp-${k}">${esc(t)}</span>`:t;
  return F.t.replace("{focus}",b("who",focus)).replace("{role}",b("who",role)).replace("{method}",b("how",m.toLowerCase())).replace("{purpose}",b("why",pu))}
WRITE_VIEWS.thesis=()=>{
  if(!THS)return `${labHead("Thesis builder","")}${empty("The thesis builder is not written yet")}`;
  const s=thState(),sent=thSentence(),qid=wqid(),path="notes.thesis_text."+qid;
  return `${labHead("Thesis builder","A thesis is one sentence that answers the question. Choose the parts, read the sentence, then make it your own.")}
  <p class="advice-label"><span class="badge lab-note">A frame, not an AQA rule</span> A frame helps you start. Then change the words until the idea is yours.</p>
  <section class="panel flat thesis">${qBar("th-q")}<div class="th-two"><div class="th-l">
   <div class="row" role="group" aria-label="Frame">${THS.frames.map(f=>`<button type="button" class="tog" data-act="thSet" data-k="frame" data-v="${f.k}" aria-pressed="${s.frame===f.k}">${esc(f.label)}</button>`).join("")}</div>
   <div class="row" role="group" aria-label="What to write about"><span class="seg">${segBtns("thKind",s.kind,[["person","A person"],["idea","An idea"]])}</span>
    <label class="qf-f" for="th-focus"><span class="lab">${s.kind==="person"?"Person":"Theme"}</span><select id="th-focus" data-ch="thFocus">${(s.kind==="person"?PPL.filter(x=>x.id!=="edna"&&x.id!=="eva").map(x=>[x.id,x.name]):IDL.map(x=>[x.id,x.name])).map(([v,l])=>`<option value="${v}"${s.focus===v?" selected":""}>${esc(l)}</option>`).join("")}</select></label>
    ${s.kind==="person"?`<label class="qf-f" for="th-idea"><span class="lab">Idea it carries</span><select id="th-idea" data-ch="thIdea">${IDL.map(x=>`<option value="${x.id}"${s.idea===x.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>`:""}
    <label class="qf-f" for="th-method"><span class="lab">Method</span><select id="th-method" data-ch="thMethod">${thMethods().map(m=>`<option value="${esc(m.id)}"${s.method===m.id?" selected":""}>${esc(m.t)}</option>`).join("")}</select></label></div>
   <div class="row" role="group" aria-label="What it argues">${arr(THS.purposes[s.kind==="person"?s.idea:s.focus]).map((t,i)=>`<button type="button" class="tog" data-act="thSet" data-k="pi" data-v="${i}" aria-pressed="${s.pi===i}">${esc(t)}</button>`).join("")}</div>
   </div><div class="th-r"><p class="thesis-out" aria-live="polite">${thSentence(true)}</p><p class="th-key"><span class="tp tp-who">who or what</span> <span class="tp tp-how">how</span> <span class="tp tp-why">why</span> <button type="button" class="link" data-act="copy" data-t="${esc(sent)}">Copy it</button></p>
   <label class="lab" for="${fid(path)}">Make it yours</label>${ta(path,"Rewrite it in your own words, with a tentative verb (suggests, may show) and one idea only.",4,"Your thesis")}
  </div></div></section>`};
ACT.thSet=b=>{const s=thState();s[b.dataset.k]=b.dataset.k==="pi"?+b.dataset.v:b.dataset.v;rerender()};
ACT.thKind=b=>{const s=thState();s.kind=b.dataset.v;s.focus=s.kind==="person"?"sheila":"R";s.pi=0;rerender()};
CH.thFocus=t=>{const s=thState();s.focus=t.value;s.pi=0;keepFocus(t.id)};CH.thIdea=t=>{const s=thState();s.idea=t.value;s.pi=0;keepFocus(t.id)};CH.thMethod=t=>{thState().method=t.value;keepFocus(t.id)};

/* ---------- Essay planner ---------- */
const PLAN_BOXES=[["stance","Stance","One sentence that answers the question (your thesis)."],["p1","Paragraph 1: a moment and a line","Which moment, which short quotation, and what idea does it prove?"],["p2","Paragraph 2: a different moment","Choose a moment from a different act, so the essay covers the play."],["p3","Paragraph 3: a third moment or the ending","What changes, or what does not?"],["rival","A rival reading","What would someone who disagreed say, and what do they notice?"],["end","Last sentence","Where your argument ends up. Do not retell the story."]];
WRITE_VIEWS.plan=()=>{
  const qid=wqid();
  return `${labHead("Essay planner","Six boxes for one question: a stance, three moments, a rival reading and a last sentence. It saves as you type.")}
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> Three moments from different parts of the play is one good shape. Plan for five minutes, not fifteen.</p>
  <section class="panel flat plan2" data-print="plan">${qBar("pl-q")}
   ${PLAN_BOXES.map(([k,h,p])=>`<div class="plan-box" data-box="${k}"><label class="lab" for="${fid("notes.plan2."+qid+"."+k)}">${esc(h)}</label>${ta("notes.plan2."+qid+"."+k,p,3,h)}</div>`).join("")}
   <div class="row no-print"><button type="button" class="btn" data-act="planCopy">Copy my plan</button><button type="button" class="btn" data-act="printPage" data-what="plan">Print</button>${goBtn("write.thesis","Build a thesis first","sm")}${goBtn("trace","Trace a person for evidence","sm")}</div></section>`};
ACT.planCopy=()=>{const q=wqid(),o=nb("plan2."+q)||{};const p=PQ(q);copyText((p?p.q+"\n\n":"")+PLAN_BOXES.map(([k,h])=>h+"\n"+(o[k]||"")).join("\n\n"))};

/* ---------- Worked examples: the six jobs of an essay, worked through, with the example fading (all of it, half of it, mine first) ---------- */
const WX_FADES=[["full","Worked"],["half","Half covered"],["own","Mine first"]];
const wxFade=()=>{const f=nb("fade");return WX_FADES.some(x=>x[0]===f)?f:"full"};
function wxLine(l,cov){l=String(l);const m=l.match(/^([^:“”«».]{1,30}):\s+([\s\S]+)$/);const f=h=>cov===2?hold(h):cov?cover(h):h;
  if(m)return `<b class="ex-lab">${esc(m[1])}:</b> ${f(rich(m[2]))}`;return f(rich(l))}
function wxExample(s,fade){const ex=s.example;if(!isObj(ex))return "";
  const pq=s.n===STP[0].n&&ex.pq&&PQ(ex.pq),lines=arr(ex.lines),mom=arr(ex.moments).filter(m=>m&&QUOTE(m.q)&&frAllowed(QUOTE(m.q).act)),one=ex.q&&QUOTE(ex.q)&&frAllowed(QUOTE(ex.q).act);
  const setup=!!one||mom.length>0,parts=[];
  if(pq)parts.push(`<h4 class="lh">The question in the example</h4>`+pqBlock(pq));
  if(one)parts.push(`<h4 class="lh">The line</h4>${qcard(ex.q,{themes:false})}`);
  if(mom.length)parts.push(`<h4 class="lh">The three moments</h4><ol class="moments">${mom.map(m=>`<li class="moment">${qcard(m.q,{themes:false})}<p class="moment-why">${wxLine(m.why||"",fade==="full"?true:2)}</p></li>`).join("")}</ol>`);
  if(lines.length)parts.push(`<ul class="list ex-lines">${lines.map((l,i)=>`<li>${wxLine(l,fade==="full"?(i>0||setup):(fade==="own"||i>0||setup?2:false))}</li>`).join("")}</ul>`);
  return parts.join("")}
WRITE_VIEWS.worked=()=>{
  const fade=wxFade(),qid=wqid();
  return `${labHead("Worked examples","The six jobs of an essay on a real question. Read the whole example first. Then cover half of it. Then try each step before you look.")}
  <div class="row fade-row" role="group" aria-label="How much of the example to show"><span class="lab">The example</span><span class="seg">${segBtns("wxFade",fade,WX_FADES)}</span></div>
  ${fade==="own"?`<p class="note">Try each step on your own question first, in the box. Then tap the covered lines to compare.</p>`:""}
  <div class="wx-mine">${qBar("wx-q","The question for your own boxes")}</div>
  ${STP.map(s=>{const body=wxExample(s,fade);return fold(`<b>${esc(s.n+". "+(s.title||""))}</b>${s.tag?` <i>${esc(s.tag)}</i>`:""}`,`${plist(pick(s,"what","do"),"what")}${body}<label class="lab" for="${fid("notes.worked."+qid+"."+s.n)}">Your turn</label>${ta("notes.worked."+qid+"."+s.n,"Try it on your question. It saves as you type.",3,"Your turn: "+(s.title||"step "+s.n))}${s.slip?`<p class="wx-slip"><b>A common slip:</b> ${esc(s.slip)}</p>`:""}${s.teacher&&sbTeachOn()?`<p class="wx-slip"><b>Teaching this step:</b> ${esc(s.teacher)}</p>`:""}`,{open:s.n===STP[0].n,cls:"wx"})}).join("")||empty("No steps written yet")}`};
ACT.wxFade=b=>{nbSet("fade",b.dataset.v);save();rerender()};

/* ---------- Sentence upgrade ---------- */
WRITE_VIEWS.upgrade=()=>{
  if(!UPG.length)return `${labHead("Sentence upgrade","")}${empty("No sentences yet")}`;
  const st=gstate("upg",()=>({i:0}));st.i=Math.max(0,Math.min(st.i,UPG.length-1));const u=UPG[st.i],shown=nb("up."+u.id),stage=+shown||0;
  return `${labHead("Sentence upgrade","Take a weak sentence and make it better in two steps: first add a quotation, then say what it does.")}
  <section class="panel flat upgrade"><div class="up-l"><p class="count">Sentence ${st.i+1} of ${UPG.length}</p>${flame(1)}<p class="up-weak">${esc(u.weak)}</p>
   <label class="lab" for="${fid("notes.up_text."+u.id)}">Your upgrade</label>${ta("notes.up_text."+u.id,"Add a short quotation, then say what it does.",4,"Your upgrade")}
   <div class="row">${st.i>0?`<button type="button" class="btn" data-act="upGo" data-d="-1">← Previous</button>`:""}${st.i<UPG.length-1?`<button type="button" class="btn${stage>=2?" pri":""}" data-act="upGo" data-d="1">Next sentence →</button>`:""}</div></div>
   <ol class="up-r">${[["Step one: add a quotation",u.better,1],["Step two: say what it does",u.best,2]].map(([h,v,n])=>`<li class="up-step${stage>=n?" on":""}">${flame(n+1)}<div><h3 class="lh">${h}</h3>${stage>=n?`<p class="up-t">${rich(v.t)}</p><ul class="up-m">${arr(v.moves).map(m=>`<li>${esc(m)}</li>`).join("")}${arr(v.ao).map(a=>`<li class="ao-tag">${esc(a)}</li>`).join("")}</ul>`:`<p class="note">${n===1?"Try it yourself first.":"Look at step one before this one."}</p>`}
     <button type="button" class="btn sm${stage===n-1?" pri":""}" data-act="upShow" data-s="${n}" aria-pressed="${stage>=n}"${stage<n-1?" disabled":""}>${stage>=n?"Hide it":"Show ours"}</button></div></li>`).join("")}</ol></section>${stage>=2&&st.i===UPG.length-1?nowUse("upgrade"):""}`};
/* the flame grows with the sentence */
const flame=n=>`<span class="up-f f${n}" aria-hidden="true">${ART.symbol&&ART.symbol.flame||""}</span>`;
ACT.upShow=b=>{const u=UPG[GS.upg.i],cur=+nb("up."+u.id)||0,s=+b.dataset.s;nbSet("up."+u.id,cur>=s?s-1:s);save();rerender()};
ACT.upGo=b=>{GS.upg.i+=+b.dataset.d;rerender()};

/* ---------- AO check: a scan for evidence of each objective, not a mark ---------- */
function aoScan(text){
  const t=String(text||""),low=t.toLowerCase(),words=wcount(t),sents=t.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean);
  const quotes=[...t.matchAll(/[“"«]([^”"»]{2,})[”"»]/g)].map(m=>m[1]);
  const has=l=>arr(l).filter(w=>new RegExp("(^|[^a-z])"+w.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i").test(low)).filter((w,i,a)=>!a.some((o,j)=>j!==i&&w.startsWith(o)&&(o.length<w.length||j<i)));
  const terms=termList().map(x=>x.term).filter(x=>x&&new RegExp("(^|[^a-z])"+x.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i").test(low));
  const long=sents.filter(x=>wcount(x)>40).length,lower=sents.filter(x=>/^[a-z]/.test(x)).length;
  return {words,sents:sents.length,quotes,inBank:quotes.filter(q=>!!bankFind(q)).length,hedge:has(AOC.hedge),effect:has(AOC.effect),ctx:has(AOC.context),link:has(AOC.link),terms,long,lower}}
WRITE_VIEWS.check=()=>{
  if(!AOC)return `${labHead("AO check","")}${empty("The AO check is not written yet")}`;
  const text=nb("aocheck.text")||"",r=V.aoScan?aoScan(text):null;
  const row=(ao,label,ok,say,fix)=>`<li class="ao-row ${ok?"yes":"not-yet"}"><span class="ao-tag">${ao}</span> <b>${esc(label)}</b>: ${ok?say:fix}</li>`;
  return `${labHead("AO check","Paste a paragraph and press Scan. It can see your words, but it cannot judge your ideas, so it gives no mark.")}
  <section class="panel flat aocheck"><div><label class="lab" for="${fid("notes.aocheck.text")}">Your paragraph</label>${ta("notes.aocheck.text","Type or paste a paragraph from your own writing.",8,"Your paragraph")}
   <div class="row"><button type="button" class="btn pri" data-act="aoScan">Scan it</button>${goBtn("write.mark","Mark it yourself","sm")}</div></div>
   <div>${r?(r.words<8?`<p class="note">That is a little short to scan.</p>`:`<div class="gfb" role="status"><p><b>${r.words} words in ${r.sents} sentence${r.sents===1?"":"s"}.</b> A scan for evidence of each objective, not a mark.</p><ul class="ao-list">
    ${row("AO1","An argument and evidence",r.quotes.length>0&&r.hedge.length>0,`${r.quotes.length} quotation${r.quotes.length===1?"":"s"}${r.inBank?` (${r.inBank} found in the quotation bank)`:""} and a tentative word (${esc(r.hedge.slice(0,3).join(", "))}).`,`${r.quotes.length?"":"No short quotation found in quotation marks. "}${r.hedge.length?"":"No tentative word found (may, suggests, perhaps). "}Both help an examiner see your own argument.`)}
    ${row("AO2","What the language does",r.effect.length>0&&r.terms.length>0,`${esc(r.effect.slice(0,3).join(", "))} and a named method (${esc(r.terms.slice(0,3).join(", "))}).`,`${r.effect.length?"":"No verb that says what the writing does (suggests, exposes, undercuts). "}${r.terms.length?"":"No method named. A term helps only when it explains an effect."}`)}
    ${row("AO3","Context that changes the reading",r.ctx.length>0,`context words found (${esc(r.ctx.slice(0,3).join(", "))}). Check each one changes how a line reads.`,"No context found. Ask: what did the audience in 1912 or 1945 know that Birling did not?")}
    ${row("Link","A link to the whole play",r.link.length>0,`a linking word (${esc(r.link.slice(0,3).join(", "))}).`,"No link to an earlier or later moment found.")}
    ${row("AO4","Accurate writing",r.long===0&&r.lower===0,"no very long sentences and every sentence starts with a capital.",`${r.long?r.long+" sentence"+(r.long===1?"":"s")+" over 40 words. ":""}${r.lower?r.lower+" sentence"+(r.lower===1?"":"s")+" starting with a small letter.":""}`)}</ul>
    ${r.quotes.length&&r.quotes.length>r.inBank?`<p class="note">${r.quotes.length-r.inBank} quotation${r.quotes.length-r.inBank===1?"":"s"} not found in the bank. Check them against your copy of the play.</p>`:""}</div>`):`<div class="ao-look"><h3 class="lh">What it looks for</h3><ul class="list"><li><b>AO1</b> a short quotation, and a careful word such as may or suggests</li><li><b>AO2</b> the name of a method, and a verb that says what it does</li><li><b>AO3</b> something about 1912, 1945 or the audience</li><li><b>AO4</b> capitals, and sentences that are not too long</li></ul></div>`}</div></section>${r&&r.words>=8?nowUse("check"):""}`};
ACT.aoScan=()=>{V.aoScan=true;rerender()};

/* ---------- Draft, revise, compare ---------- */
WRITE_VIEWS.drc=()=>{
  const qid=wqid(),o=nb("drc."+qid)||{},mv=RVT.find(x=>x.k===o.move);
  const a=o.v1||"",b=o.v2||"";
  const stat=s=>{const q=[...String(s).matchAll(/[“"«]([^”"»]{2,})[”"»]/g)].length;const sc=aoScan(s);return `${wcount(s)} words · ${q} quotation${q===1?"":"s"} · ${sc.hedge.length} tentative word${sc.hedge.length===1?"":"s"} · ${sc.ctx.length} context word${sc.ctx.length===1?"":"s"}`};
  return `${labHead("Draft, revise, compare","Write one paragraph. Make it better with one move. Then compare the two, and say what changed.")}
  <section class="panel flat drc">${qBar("dr-q")}
   <div class="drc-two"><div class="drc-step"><h3 class="lh">1. Draft</h3><label class="lab" for="${fid("notes.drc."+qid+".v1")}">Your first go</label>${ta("notes.drc."+qid+".v1","One paragraph, in about ten minutes.",9,"Your draft")}${a?`<p class="note">${stat(a)}</p>`:""}</div>
   <div class="drc-step"><h3 class="lh">2. Revise with one move</h3><div class="row" role="group" aria-label="A move">${RVT.map(m=>`<button type="button" class="tog" data-act="drcMove" data-k="${m.k}" aria-pressed="${o.move===m.k}">${esc(m.h)}</button>`).join("")}</div>${mv?`<p class="note"><b>${esc(mv.h)}:</b> ${rich(mv.t)}</p>`:`<p class="note">Choose one move and do it properly.</p>`}
    <label class="lab" for="${fid("notes.drc."+qid+".v2")}">Your rewritten paragraph</label>${ta("notes.drc."+qid+".v2","Write it again with the move.",6,"Your rewritten paragraph")}${b?`<p class="note">${stat(b)}</p>`:""}</div></div>
   <div class="drc-step"><h3 class="lh">3. Compare</h3>${a&&b?"":`<p class="note">Write both versions first. They stay side by side, so you can read across.</p>`}
    <label class="lab" for="${fid("notes.drc."+qid+".why")}">What changed, and is it better?</label>${ta("notes.drc."+qid+".why","One or two sentences.",3,"What changed")}
    <div class="row">${goBtn("write.check","Scan the rewritten paragraph","sm")}</div></div></section>${a&&b&&String(o.why||"").trim()?nowUse("drc"):""}`};
ACT.drcMove=b=>{nbSet("drc."+wqid()+".move",b.dataset.k);rerender()};

/* ---------- 45-minute practice: plan, write, check against the clock (timed tasks) ---------- */
WRITE_VIEWS.timed=()=>{
  if(!timedOn())return `${labHead("45-minute practice","")}<section class="panel flat">${empty("Timed tasks are off","Year 10 meets timed writing later. Switch it on when you are ready.")}<div class="row"><button type="button" class="btn pri" data-act="tglTimed">Turn timed tasks on</button>${goBtn("write.plan","Plan an essay instead")}</div></section>`;
  const qid=wqid(),path="notes.timed."+qid+".text",txt=nb("timed."+qid+".text")||"";
  return `${labHead("45-minute practice","One question and 45 minutes. Plan, write, then check.")}
  <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> Five minutes to plan, thirty-five to write and five to check is one way to spend it.</p>
  <section class="panel flat timed">${qBar("tm-q")}<div class="tm-two"><div class="tm-r"><div id="tm-dial">${ART.lab?ART.lab.dial(timedUsed()):""}</div><p class="timed-stage" id="timed-stage" role="status" aria-live="polite">${timedStageText()}</p>${clockHTML("timed45",45,"")}</div>
   <div><label class="lab" for="${fid(path)}">Your essay</label>${ta(path,"Plan in the margin or on paper, then write.",15,"Your essay")}
   <p class="note"><span id="timed-wc">${wcount(txt)}</span> words</p><div class="row">${goBtn("write.check","Scan a paragraph","sm")}${goBtn("write.plan","Open the planner","sm")}</div></div></div></section>`};
const timedUsed=()=>T&&T.id==="timed45"?(45*60-T.left)/60:0;
function timedStageText(){if(!T||T.id!=="timed45")return "Plan first. Press Start when you are ready.";const used=45*60-T.left,m=used/60;
  return T.left<=0?"Time. Put your pen down.":m<5?"Plan (first five minutes).":m<40?"Write (until about forty minutes).":"Check: spelling, punctuation and one sentence you could sharpen."}
setInterval(()=>{const s=document.getElementById("timed-stage");if(s&&T&&T.running&&T.id==="timed45"){const x=timedStageText();if(s.textContent!==x)s.textContent=x;const d=document.getElementById("tm-dial");if(d&&ART.lab&&!document.hidden)d.innerHTML=ART.lab.dial(timedUsed())}},1000);
document.addEventListener("input",e=>{if(e.target.matches&&e.target.matches("textarea.ta[data-store$='.text']")&&e.target.dataset.store.indexOf("notes.timed.")===0){const w=document.getElementById("timed-wc");if(w)w.textContent=wcount(e.target.value)}});
