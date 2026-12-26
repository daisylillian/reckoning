/* ================= THE AO CHECK =================
   write.check: a paragraph comes back with the words that do each job marked in the pens Mark a paragraph uses, then one thing to do next. It finds
   words and cannot judge ideas, so it never gives a mark. The writer's own paragraph (U.notes.aocheck.text) or one of the models at each grade.
   aoScan is also used by Draft, revise, compare. Content: AOCHECK (src/content/write.js), and the glossary's names for methods. */
const AO_OPEN={ctx:1,method:1};
const aoRe=(w,open)=>new RegExp("(?<![a-z])"+w.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+(open?"[a-z]*":"(?![a-z])"),"gi");
const aoTerms=()=>termList().filter(t=>!/^(Ideas|Precise words)$/.test(t.g||"")).map(t=>t.term).filter(Boolean);
function aoScan(text){
  const t=String(text||""),sents=t.split(/(?<=[.!?][”"’]?)\s+/).map(x=>x.trim()).filter(Boolean),marks=[],C_=AOC||{};
  const quotes=[...t.matchAll(/[“"«]([^”"»]{2,})[”"»]/g)].map(m=>{marks.push([m.index,m.index+m[0].length,"quote"]);return m[1].trim()});
  const inQ=i=>marks.some(m=>m[2]==="quote"&&i>=m[0]&&i<m[1]),free=(a,b)=>!marks.some(m=>a<m[1]&&b>m[0]);
  const find=(k,l)=>{const out=[];arr(l).slice().sort((a,b)=>b.length-a.length).forEach(w=>{for(const m of t.matchAll(aoRe(w,AO_OPEN[k])))if(!inQ(m.index)&&free(m.index,m.index+m[0].length)){marks.push([m.index,m.index+m[0].length,k]);const x=m[0].toLowerCase();if(!out.some(o=>o.toLowerCase()===x))out.push(m[0])}});return out};
  const terms=find("method",aoTerms().concat(arr(C_.method))),ctx=find("ctx",C_.context),link=find("link",C_.link),effect=find("effect",C_.effect),hedge=find("hedge",C_.hedge).concat(effect.filter(x=>arr(C_.hedge).includes(x.toLowerCase())));
  return {words:wcount(t),sents:sents.length,quotes,inBank:quotes.filter(q=>!!bankFind(q)).length,hedge,effect,ctx,link,terms,marks:marks.sort((a,b)=>a[0]-b[0]),
   aud:/\baudience/i.test(t),long:sents.filter(x=>wcount(x)>40).length,lower:sents.filter(x=>/^[a-z]/.test(x)).length}}
const AO_PEN={quote:"AO1",method:"AO2",effect:"AO2",ctx:"AO3",hedge:"more",link:"more"};
const aoMarked=(t,ms)=>{let at=0,o="";ms.forEach(([a,b,k])=>{o+=esc(t.slice(at,a))+`<mark class="aos-m ${AO_PEN[k]}">${esc(t.slice(a,b))}</mark>`;at=b});return o+esc(t.slice(at))};
/* one thing to do next: the first gap in the order a paragraph is built */
const aoNext=r=>!r.quotes.length?["Add a short quotation","Put it inside your own sentence, in quotation marks. If you cannot remember one, name the exact moment."]
 :!r.effect.length?["Say what your evidence does","After the quotation, write: This suggests … Then finish the sentence."]
 :!r.terms.length?["Look at how it is written","Choose one word from the quotation, or something on the stage, and say why Priestley chose it."]
 :!r.ctx.length?[r.aud?"Say what the audience knew":"Bring in 1912 or 1945",r.aud?"You mention the audience. Add one thing that people in 1945 knew and the Birlings do not.":"What would somebody watching in 1945 know that the Birlings do not? Add it to a point you have made."]
 :!r.link.length?["Reach across the play","Set this moment beside an earlier or a later one. Begin: By the end of the play, …"]
 :!r.hedge.length?["Leave room for another reading","Change one certain word to a careful one, such as may or suggests."]
 :r.long||r.lower?["Read it aloud for full stops","Check each sentence begins with a capital, and split any that goes on too long."]
 :["Read it once more for the idea","Every job has some words doing it. Now ask what this check cannot: is the point worth making?"];
/* our paragraphs all answer the same question, so that only the grade changes */
const aoSet=()=>{const by={};gradePool().forEach(m=>{(by[m.qid]=by[m.qid]||[]).push(m)});return Object.values(by).sort((a,b)=>b.length-a.length)[0]||[]};
const aoOurs=()=>V.aoG?aoSet().find(m=>+m.grade===+V.aoG)||null:null;
WRITE_VIEWS.check=()=>{
  if(!AOC)return `${labHead("AO check","")}${empty("The AO check is not written yet")}`;
  const ours=aoOurs(),text=ours?ours.text:nb("aocheck.text")||"",r=ours||V.aoScan?aoScan(text):null,ok=r&&r.words>=8,l=x=>x.slice(0,4).map(w=>`‘${esc(w)}’`).join(", "),lt=x=>l(x.map(w=>w.toLowerCase()));
  const row=(ao,label,on,say,no)=>`<li class="aos-r${on?" on":""}"><i class="${ao}" aria-hidden="true">${on?"✓":""}</i><div><b>${label}</b><span>${on?say:no}</span></div></li>`;
  const nx=ok&&aoNext(r),pq=ours&&PQ(ours.qid);
  return `${labHead("AO check","Paste a paragraph and see which words do each job. It can find words, but it cannot judge ideas, so it gives no mark.")}
  <section class="panel flat aos"><div class="aos-bar"><span class="seg" role="group" aria-label="Whose paragraph"><button type="button" data-act="aoWho" data-v="" aria-pressed="${!ours}">Yours</button>${[...new Set(aoSet().map(m=>+m.grade))].sort((a,b)=>a-b).map(g=>`<button type="button" data-act="aoWho" data-v="${g}" aria-pressed="${!!ours&&+ours.grade===g}">Ours, grade ${g}</button>`).join("")}</span></div>
  <div class="aos-two"><div>${ours?`<p class="aos-q"><b>${pq?esc(pq.q):"One of the models"}</b></p>`:`<label class="lab" for="${fid("notes.aocheck.text")}">Your paragraph</label>${ta("notes.aocheck.text","Type or paste a paragraph from your own writing.",ok?6:9,"Your paragraph")}
    <div class="row"><button type="button" class="btn pri" data-act="aoScan">${r?"Check it again":"Check it"}</button>${goBtn("write.mark","Mark it yourself","sm")}</div>`}
    ${ok?`<div class="aos-p"><p class="aos-key" aria-hidden="true"><span class="aos-m AO1">evidence</span><span class="aos-m AO2">how it is written</span><span class="aos-m AO3">1912 and 1945</span><span class="aos-m more">careful and linking words</span></p><p class="aos-t">${aoMarked(text,r.marks)}</p></div>`:r?`<p class="note" role="status">Write at least eight words first.</p>`:""}</div>
   <div role="status">${ok?`${ours?`<p class="aos-n"><b>${r.words} words.</b> Try another grade and watch which colours fill up.</p>`:`<div class="aos-next"><p>Do this next</p><h3>${nx[0]}</h3><p>${nx[1]}</p></div>`}`:""}
    <ul class="aos-l">${row("AO1","AO1: your answer, with evidence",ok&&r.quotes.length,ok?`${r.quotes.length} quotation${r.quotes.length===1?"":"s"}.${r.quotes.length>r.inBank?` ${r.quotes.length-r.inBank===1?"One is":r.quotes.length-r.inBank+" are"} not among the lines in this guide, so check the wording.`:""}`:"","A short quotation, or an exact moment")}
     ${row("AO2","AO2: how it is written",ok&&r.terms.length&&r.effect.length,ok?`You name ${lt(r.terms)} and say what it does (${l(r.effect)}).`:"",ok&&r.terms.length?`You name ${lt(r.terms)}. Now say what it does.`:ok&&r.effect.length?`You say what something does (${l(r.effect)}). Now say which word or method does it.`:"A word or a method, and what it does")}
     ${row("AO3","AO3: 1912, 1945 and the audience",ok&&r.ctx.length,ok?`${l(r.ctx)}. Does it change how we hear the line?`:"",ok&&r.aud?"You mention the audience, but not what they knew.":"Something people knew or believed at the time")}
     ${row("AO4","AO4: accurate writing",ok&&!r.long&&!r.lower,"Capitals are in place, and no sentence is too long.",ok?`${r.long?`${r.long===1?"One sentence has":r.long+" sentences have"} more than 40 words. `:""}${r.lower?`${r.lower===1?"One sentence starts":r.lower+" sentences start"} with a small letter.`:""}`:"Capitals, and sentences that are not too long")}
     ${row("more","Reaching further",ok&&r.link.length&&r.hedge.length,ok?`Careful words (${l(r.hedge)}), and a link across the play (${l(r.link)}).`:"",ok&&r.link.length?`A link across the play (${l(r.link)}). A careful word, such as may, leaves room for another reading.`:ok&&r.hedge.length?`Careful words (${l(r.hedge)}). A link to an earlier or later moment would help.`:"A careful word such as may, and a link to another moment")}</ul>
    <p class="note">An examiner gives marks for ideas and for how well they are explained. Having a word in every colour is not enough by itself.</p></div></div></section>${ok&&!ours?nowUse("check"):""}`};
ACT.aoScan=()=>{V.aoScan=true;V.aoG="";rerender();const e=$(".aos-next");if(e&&innerWidth<900)e.scrollIntoView({block:"center"})};
ACT.aoWho=b=>{V.aoG=b.dataset.v;rerender();const e=$(`.aos-bar [data-v="${b.dataset.v}"]`);if(e)e.focus({preventScroll:true})};
