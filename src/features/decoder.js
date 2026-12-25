/* ================= THE QUESTION DECODER =================
   #decode.<question id>: the question itself, large, with each part that matters underlined. Tap a part and a red thread runs from it to what it
   means. Under the question are the jobs that are not in its words but still have to be done. The parts are DECODE (n 1 to 7), found in the
   question by dcParts; ASKS gives the plain words, and the who and idea of a past question. Answers stay under notes.decode.<question id>.<n>. */
const DC_ASK=typeof ASKS!=="undefined"?ASKS:{};
const DC_NAME={1:"Priestley",2:"The person",3:"The idea",4:"How far",5:"The method word",6:"The bullets",7:"The whole play"};
const DC_LEFT={1:"The question leaves Priestley out. Put him back in your first sentence.",3:"The question names no idea. Choose one, and argue it all the way through.",7:""};
const DC_WHO=/(?:the character of )?(?:the relationship between .+? and .+?(?= to | in An|\?)|Gerald and Sheila|Mr Birling|Mrs Birling|Sheila|Eric(?: Birling)?|Gerald(?: Croft)?|(?:the )?(?<!An )Inspector(?: Goole)?|Eva(?: Smith)?|characters who are learning)/;
/* each part as {n, at, end}, in the order of the words; two parts never overlap, and an authored part goes first */
function dcParts(p){
  const q=p.q,a=DC_ASK[p.id]||{},out=[],from=Math.max(0,q.search(/How (far|does|and why)/)),free=(i,e)=>i>=0&&!out.some(x=>i<x.end&&e>x.at);
  const add=(n,i,len)=>{if(i>=0&&len&&free(i,i+len))out.push({n,at:i,end:i+len})},re=(n,r,g)=>{const m=r.exec(q.slice(from));if(m)add(n,from+m.index+(g?m[0].lastIndexOf(m[g]):0),(g?m[g]:m[0]).length)};
  const far=q.indexOf("How far");if(far>=0)add(4,far,7);
  add(1,q.indexOf("Priestley",a.who||a.idea?0:from),9);
  if(a.who)add(2,q.lastIndexOf(a.who),a.who.length);else re(2,DC_WHO);
  if(a.idea)add(3,q.lastIndexOf(a.idea),a.idea.length);
  else{const r=[/ as (?:an? )?(.+?)(?= in An| in the play| during|\?|\.$)/,/ to (?:explore|suggest|present|promote|encourage) (.+?)(?= in An| in the play| during|\?|\.$)/,/(?:present|explore) (.+?)(?= in An| in the play| during|\?|\.$)/];for(const x of r){if(out.some(o=>o.n===3))break;re(3,x,1)}}
  re(5,/\b(presents?|explores?|uses?|shows)\b/);
  re(7,/An Inspector Calls|(?:in|during) the play/);
  return out.sort((x,y)=>x.at-y.at)}
/* the parts to work through: those in the words, then those that are not but still count. A question that names nobody has no part for a person */
const dcList=p=>{const l=dcParts(p),has=n=>l.some(x=>x.n===n);return l.concat([1,3,7,6].filter(n=>!has(n)).map(n=>({n})))};
/* spans, because a button cannot run on from one line to the next; the keys are at the foot of this file */
function dcQ(p,list,cur){let out="",at=0;list.filter(x=>x.end).forEach(x=>{out+=esc(p.q.slice(at,x.at))+`<span role="button" tabindex="0" class="dc-w" data-act="dcGo" data-n="${x.n}" aria-pressed="${x.n===cur}">${esc(p.q.slice(x.at,x.end))}</span>`;at=x.end});return out+esc(p.q.slice(at))}
const dcStep=(p,x)=>{const d=decItem(DEC.find(d=>d.n===x.n)||{},x.n-1),w=x.end?p.q.slice(x.at,x.end):"";
  return `<div class="dc-i"><h4 class="dc-h"><span>${esc(DC_NAME[x.n])}</span>${w&&x.n!==1&&x.n!==4?` ‘${esc(w)}’`:""}</h4>${!w&&DC_LEFT[x.n]?`<p><b>${esc(DC_LEFT[x.n])}</b></p>`:""}<p>${rich(d.t)}</p>${d.ask?`<p class="note"><b>Ask:</b> ${rich(d.ask)}</p>`:""}${ta("notes.decode."+p.id+"."+x.n,"Your answer for this question",2,DC_NAME[x.n]+": your answer for this question")}${d.slip?`<p class="note"><b>A common slip:</b> ${cover(rich(d.slip))}</p>`:""}</div>`};
VIEWS.decode=a=>{
  const p=PQ(a)||PQL[0],top=head("Paper 2, Section A","Question decoder","Take the question apart before you write a word, so that you answer the one on the paper.");
  if(!p||!DEC.length)return top+empty("The decoder is not written yet");
  const l=dcList(p),s=V.dc&&V.dc.q===p.id?V.dc:(V.dc={q:p.id,n:l[0].n,all:false}),i=Math.max(0,l.findIndex(x=>x.n===s.n)),left=l.filter(x=>!x.end),k=DC_ASK[p.id];
  return `${top}<div class="row dc-bar no-print">${pqSelect("dec-q",p.id,false,true)}<button type="button" class="btn sm" data-act="dcAll" aria-pressed="${s.all}">${s.all?"One at a time":"Show them all"}</button></div>
  <div class="dc${s.all?" all":""}"><svg class="dc-th" aria-hidden="true" focusable="false"><path pathLength="1" d=""/></svg>
   <section class="dc-p" aria-label="The question"><p class="pq-meta">${esc(pqLine(p))} ${pqBadge(p)}</p><p class="dc-q">${dcQ(p,l,s.all?0:l[i].n)}</p>
    ${left.length?`<p class="dc-left"><span>Also remember:</span> ${left.map(x=>`<button type="button" class="dc-w" data-act="dcGo" data-n="${x.n}" aria-pressed="${!s.all&&x.n===l[i].n}">${esc(DC_NAME[x.n].toLowerCase().replace("priestley","Priestley"))}</button>`).join(" ")}</p>`:""}
    ${k?`<div class="dc-plain"><b>In plain words:</b> ${cover(esc(k.plain))}</div>`:""}${p.note?`<p class="note">${esc(p.note)}</p>`:""}</section>
   <section class="dc-e" aria-label="What this part means">${s.all?l.map(x=>dcStep(p,x)).join(""):`${dcStep(p,l[i])}<p class="row dc-nav"><button type="button" class="btn sm" data-act="dcStep" data-v="-1"${i?"":" disabled"}>← Back</button><span role="status">${i+1} of ${l.length}</span><button type="button" class="btn sm" data-act="dcStep" data-v="1"${i<l.length-1?"":" disabled"}>Next →</button></p>`}</section></div>
  ${nextStep([["Plan this question","Take it through Step by step.",`data-go="steps.essay.${p.id}"`],["See the models","How a question is answered at different grades.",`data-go="models${MOD.some(m=>m.qid===p.id)?"."+p.id:""}"`]])}`};
CH["dec-q"]=t=>go("decode."+t.value);
const dcAt=(n,sel)=>{V.dc.n=n;V.dc.all=false;const y=scrollY;rerender();scrollTo(0,y);const b=$(sel);if(b)b.focus({preventScroll:true})};
ACT.dcGo=b=>dcAt(+b.dataset.n,`#main .dc-w[data-n="${b.dataset.n}"]`);
ACT.dcStep=b=>{const l=dcList(PQ(V.dc.q)),i=l.findIndex(x=>x.n===V.dc.n)+(+b.dataset.v);if(l[i])dcAt(l[i].n,`#main [data-act="dcStep"][data-v="${l[i+(+b.dataset.v)]?b.dataset.v:-b.dataset.v}"]`)};
ACT.dcAll=()=>{V.dc.all=!V.dc.all;rerender()};
/* the thread: along under the words to the edge of the paper, then across to the explanation. Only where the two stand side by side */
function dcThread(){const x=$("#main .dc"),w=x&&$(".dc-w[aria-pressed=true]",x),t=x&&$(".dc-th path",x),h=x&&$(".dc-h",x);if(!t)return;
  if(!w||!h||innerWidth<1101){t.setAttribute("d","");return}
  const o=x.getBoundingClientRect(),r=[...w.getClientRects()].pop(),c=$(".dc-p",x).getBoundingClientRect(),e=h.getBoundingClientRect(),X=c.right-o.left,y=r.bottom-o.top+1,y2=e.top-o.top+e.height/2,x2=e.left-o.left-8;
  t.setAttribute("d",`M${r.left-o.left} ${y}H${X-18}C${X+14} ${y} ${X-6} ${y2} ${x2} ${y2}`)}
AFTER.decode=()=>{dcThread();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(dcThread)};
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("span.dc-w")){e.preventDefault();e.target.click()}});
addEventListener("resize",()=>{if(ROUTE.v==="decode")dcThread()});
