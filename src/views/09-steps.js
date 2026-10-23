/* ================= VIEW: step by step =================
   Six steps from a past question to an essay. #steps (choose a question) · #steps.<n>.<question id>. The question is a past question (PASTQ) or a
   practice question (PRACTICE, ids pr-01 …). Each step's work is saved under U.steps.<question id>.<n>.
   STEPS[]: {n, id, title, tag, what[], example:{pq, lines[] | moments[{q, why}] | q}, slip, teacher}. */
const stepOf=n=>STP.find(s=>String(s.n)===String(n));
/* "Claim: text" keeps its label showing and covers the rest in Recall; a line with no label is covered whole */
function exLine(l,cov){l=String(l);const m=l.match(/^([^:“”«».]{1,30}):\s+([\s\S]+)$/);
  if(m)return `<b class="ex-lab">${esc(m[1])}:</b> ${cov?cover(rich(m[2])):rich(m[2])}`;
  return cov?cover(rich(l)):rich(l)}
function stepExample(s,mine){const ex=s.example;if(!isObj(ex))return "";
  const pq=ex.pq&&PQ(ex.pq),lines=arr(ex.lines),mom=arr(ex.moments).filter(m=>m&&QUOTE(m.q));
  const setup=!!(ex.q&&QUOTE(ex.q))||mom.length>0;
  const parts=[];
  if(pq)parts.push(`<p class="note">${mine&&mine.id===pq.id?"The worked example uses the question you chose.":"A worked example on a real past question. Your own question is above."}</p>${mine&&mine.id===pq.id?"":pqBlock(pq)}`);
  if(ex.q&&QUOTE(ex.q))parts.push(`<h4 class="lh">The line</h4>${qcard(ex.q,{themes:false})}`);
  if(mom.length)parts.push(`<h4 class="lh">The three moments</h4><ol class="moments">${mom.map(m=>`<li class="moment">${qcard(m.q,{themes:false})}<p class="moment-why">${exLine(m.why||"",true)}</p></li>`).join("")}</ol>`);
  if(lines.length)parts.push(`${mom.length||ex.q?`<h4 class="lh">${s.id==="closer"?"The explosion, lens by lens":"In short"}</h4>`:""}<ul class="list ex-lines">${lines.map((l,i)=>`<li>${exLine(l,i>0||setup)}</li>`).join("")}</ul>${S.recall?"":`<p class="note">Turn on Recall to cover the answers and say them first.</p>`}`);
  return parts.join("")}
/* where each step sends you for more help */
const STEP_HELP={read:[["decode","Question decoder","Take a question apart, part by part."]],
 stance:[["exam..frames","Sentence frames","Support for putting a stance into words."]],
 moments:[["quotes","Quotations","Find the lines that prove your stance."],["pastq","Past questions","See which moments other questions ask for."]],
 closer:[["exam..lenses","Five lenses","The same five questions, in one place."],["quotes","Quotations","Pick a line and look closer."]],
 write:[["exam..frames","Sentence frames","Support, not a formula."],["models","Model answers","A full essay, and paragraphs at four grades."]],
 stretch:[["ideas..debates","Debates","What the play supports, and what it leaves open."],["models","Model answers","See how a rival reading is used."]]};
const stepQBtn=q=>goBtn("steps.1."+q.id,"Start this one","sm pri");
VIEWS.steps=(a,b)=>{
  const n=+a||0,qid=b||nb("stepsQ")||"",p=PQ(qid);
  if(!n||!p){
    const years=yearsOf(PQL);
    return `${head("Paper 2, Section A","Step by step","Six steps, one job at a time. Choose a question and work down the list. Your answers are saved as you type.")}
    ${panel("past","Past paper questions",PQL.length?years.map(y=>fold(`<b>${esc(y==="Specimen"?"Specimen paper":y)}</b> (${PQL.filter(q=>String(q.year)===y).length})`,`<ul class="pastqs">${PQL.filter(q=>String(q.year)===y).map(q=>pqCard(q,stepQBtn(q))).join("")}</ul>`,{open:y===(years.find(isNumYear)||years[0])})).join(""):empty("No past questions written yet"))}
    ${PRL.length?panel("practice","Practice questions",`<p class="advice-label"><span class="badge pend">Practice, not AQA past questions</span> ${esc((PRC&&PRC.note)||"Written for Reckoning to practise on.")}</p>${pracGroups().map(g=>fold(`<b>${esc(g.g)}</b> (${g.list.length})`,`<ul class="pastqs">${g.list.map(q=>pqCard(q,stepQBtn(q))).join("")}</ul>`)).join("")}`):""}
    ${panel("overview","The six steps",STP.length?`<ol class="steps-ov">${STP.map(s=>`<li><b>${esc(s.title||"")}</b>${s.tag?` <i>${esc(s.tag)}</i>`:""} ${rich(arr(pick(s,"what","do"))[0]||"")}</li>`).join("")}</ol>`:"")}`}
  const s=stepOf(n),i=STP.indexOf(s),prev=STP[i-1],next=STP[i+1];
  const done=sn=>{const o=(U.steps[qid]||{})[sn];return !!(o&&String(o).trim())};
  const recap=STP.filter(x=>done(x.n)&&String(x.n)!==String(n));
  const help=s&&STEP_HELP[s.id]||[];
  return `${head("Step "+n+" of "+Math.max(STP.length,6),(s&&s.title)||"Step "+n,(s&&s.tag)||"")}
  <nav class="stepnav" aria-label="Steps">${STP.map(x=>`<button type="button" class="stepdot${String(x.n)===String(n)?" cur":""}${done(x.n)?" done":""}" data-go="steps.${x.n}.${qid}" aria-current="${String(x.n)===String(n)}" title="${esc(x.title||"")}"><span>${esc(x.n)}</span></button>`).join("")}</nav>
  ${panel("question","Your question",`${pqBlock(p)}<p class="row">${goBtn("steps","Choose another","sm")}${goBtn("decode."+p.id,"Decode it","sm")}</p>`)}
  ${s?panel("do","What to do",plist(pick(s,"what","do","todo","how"),"what"))+panel("example","A worked example",stepExample(s,p))+panel("slip","A common slip",para(pick(s,"slip","mistake","trap")))+panel("help","More help for this step",help.length?`<div class="cards tools">${help.map(([go_,t,d])=>`<button type="button" class="card" data-go="${go_}"><b>${esc(t)}</b><span>${esc(d)}</span></button>`).join("")}</div>`:"")+panel("teacher","Teacher note",para(pick(s,"teacher","teach","note")),{d:2}):empty("This step is not written yet")}
  ${panel("yours","Your turn",`<label class="lab" for="${fid("steps."+qid+"."+n)}">Your work for step ${esc(n)}</label>${ta("steps."+qid+"."+n,"Write here. It saves as you type.",5,"Your work for step "+n)}${recap.length?`<h4 class="lh">So far</h4><ul class="list recap">${recap.map(x=>`<li><b>${esc(x.title||"Step "+x.n)}:</b> ${esc(String(U.steps[qid][x.n]).slice(0,220))}</li>`).join("")}</ul>`:""}`)}
  <div class="row step-nav-row">${prev?goBtn("steps."+prev.n+"."+qid,"← "+(prev.title||"Previous"),"sm"):""}${next?goBtn("steps."+next.n+"."+qid,(next.title||"Next")+" →","sm pri"):goBtn("models"+(MOD.some(m=>m.qid===qid)?"."+qid:""),"See models","sm pri")}</div>`};
AFTER.steps=(a,b)=>{if(+a&&b&&nb("stepsQ")!==b){nbSet("stepsQ",b)}};
