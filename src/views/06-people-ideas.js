/* ================= VIEWS: people and ideas ================= */
const ARC_NOTE={changes:"The evening changes them. Look for the moment when it starts.",unchanged:"The same at the end as at the start. Why might Priestley want us to notice?",between:"They change, but not all the way. You decide how far.",unseen:"We know her only from what other people say about her."};
const photoDone=()=>nb("photo")||{};
const photoGot=()=>SUSPECTS.filter(id=>PERSON(id)&&photoDone()[id]).length;
/* one word for each act: PEOPLE[].path */
const pathHTML=(p,big)=>{const w=arr(p.path);return w.length?`<span class="path${big?" big":""}" role="img" aria-label="${esc("One word for each act: "+w.join(", then "))}">${w.map((x,i)=>`<span class="pw">${big?`<small>Act ${i+1}</small>`:""}${esc(x)}</span>`).join("")}</span>`:""};
function personCard(p){
  const showBtn=eggHas("photo")&&V.photo&&SUSPECTS.includes(p.id)?`<button type="button" class="btn sm photo-show${photoDone()[p.id]?" done":""}" data-act="showPhoto" data-p="${p.id}">${art("photo")}<span>${photoDone()[p.id]?"Seen it":"Show the photograph"}</span></button>`:"";
  return `<article class="card person-card" data-p="${p.id}" data-who="${p.id}"><button type="button" class="pc-main" data-go="person.${p.id}">${personArt(p.id)}<b>${esc(p.name)}</b><span class="tag">${rich(p.tag||"",{plain:true})}</span><span class="role">${rich(p.role||"",{plain:true})}</span>${pathHTML(p)}${p.arc?`<span class="chip arc arc-${pcls(p.arc)}">${esc(arcLabel[p.arc]||p.arc)}</span>`:""}</button>${showBtn}</article>`}
const foilPairs=()=>PPL.map(p=>({p,f:foilOf(p)})).filter(x=>x.f);
VIEWS.people=()=>{
  const photoBar=eggHas("photo")?`<div class="row photo-bar"><button type="button" class="btn sm" data-act="takePhoto" aria-pressed="${!!V.photo}">${art("photo")}<span>${V.photo?"Put the photograph away":"Take the Inspector’s photograph"}</span></button>${V.photo?`<span class="note">Show it to each of the family: ${photoGot()} of ${SUSPECTS.filter(id=>PERSON(id)).length}.</span>`:""}</div>`:"";
  const groups=["changes","between","unchanged","unseen"].map(k=>({k,list:PPL.filter(p=>p.arc===k)})).filter(g=>g.list.length);
  return `${head("An Inspector Calls","People","Everyone in the play, and how each of them changes or refuses to. Follow the evening in the picture, or open a person’s own page below.")}
  ${typeof stnPanel==="function"?stnPanel():""}
  ${panel("cast","The cast",PPL.length?`${photoBar}<div class="album"><div class="cards people">${PPL.map(personCard).join("")}</div></div>`:empty("No people written yet"))}
  ${REL.length&&typeof relationMap==="function"?panel("map","Who is tied to whom",peopleMapHTML()):""}
  ${panel("arcs","Who changes?",groups.length?`<p class="row">${goBtn("arcs","See how far each of them changes","sm pri")}${goBtn("trace","Trace a person through the play","sm")}</p><div class="chg">${groups.map(g=>`<section class="chg-g"><div><h4 class="lh">${esc(arcLabel[g.k])}</h4><p class="note">${esc(ARC_NOTE[g.k])}</p></div><ul>${g.list.map(p=>`<li><button type="button" class="chg-p" data-go="person.${p.id}">${faceArt(p.id)}<span><b>${esc(p.name)}</b>${arr(p.path).length&&g.k!=="unseen"?`<small>${esc(p.path[0])} <i aria-label="to">→</i> ${esc(p.path[p.path.length-1])}</small>`:""}</span></button></li>`).join("")}</ul></section>`).join("")}</div>`:"")}
  ${panel("foils","Pairs that set each other off",foilPairs().length?`<ul class="list foils">${foilPairs().map(({p,f})=>`<li class="foil-item"><p><button type="button" class="link" data-go="person.${p.id}">${esc(p.name)}</button> and <button type="button" class="link" data-go="person.${f.id}">${esc(f.person.name)}</button></p>${f.why?`<p>${rich(f.why)}</p>`:""}</li>`).join("")}</ul><p class="note">A foil is a character who shows up another by contrast.</p>`:"",{d:2})}
  ${nextStep([["Play Who said it?","Match the line to the person.",`data-go="games.who"`],["See the chain of events","Who did what to Eva, and when.",`data-go="chain"`]])}`};
/* the people map at the top of People: tap a figure to see only their ties, then open their page */
const peopleMapHTML=()=>{const sel=V.mapSel||"eva",rels=REL.filter(r=>r.a===sel||r.b===sel);
  /* as on Hereafter and Tidings: one person chosen, and their ties listed beside the map */
  return `<div class="pmap"><div class="map-wrap">${relationMap(sel)}</div><div class="pmap-side" role="status"><p class="kick">Ties</p><p class="pmap-who">${personArt(sel,"pmap-mount")}<b class="pmap-name">${esc(whoName(sel))}</b></p><ul class="rel-list rl2">${rels.map(r=>`<li class="rel-item" data-kind="${esc(r.kind)}"><i class="rl-swatch" aria-hidden="true"></i><span><b>${esc(whoName(r.a===sel?r.b:r.a))}</b><small>${esc(r.label)}</small></span></li>`).join("")||`<li class="note">No ties drawn for ${esc(whoFirst(sel))} yet.</li>`}</ul><p class="row">${PERSON(sel)?goBtn("person."+sel,"Open "+whoFirst(sel)+"’s page","sm pri"):""}${goBtn("arcs","Arcs and the full key","sm")}</p></div></div>`};
/* other names for a person, without repeating the nickname printed just above */
const alsoOf=p=>String(p.also||"").trim();
VIEWS.person=a=>{
  const p=PERSON(a);if(!p)return `${head("People","Not found")}${empty("That person is not in the guide yet","Try the list of people.")}${goBtn("people","People")}`;
  const i=PPL.indexOf(p),prev=PPL[i-1],next=PPL[i+1],foil=foilOf(p);
  const byAct=p.byAct&&(Array.isArray(p.byAct)?p.byAct.map((t,k)=>[k+1,t]):Object.keys(p.byAct).map(k=>[k,p.byAct[k]])).filter(([k])=>frAllowed(k));
  const events=CHN.filter(c=>c.who===p.id);
  const themes=[...new Set(arr(p.key).flatMap(id=>QUOTE(id)?arr(QUOTE(id).themes):[]))];
  const first=p.first&&QUOTE(p.first);
  const ringTok=p.id==="sheila"&&eggHas("ring")?`<button type="button" class="btn sm ring-tok" data-act="takeRing" aria-pressed="${!!V.ring}">${art("ring")}<span>${V.ring?"You are holding the ring":"Take off the ring"}</span></button>`:p.id==="gerald"&&eggHas("ring")?`<button type="button" class="btn sm ring-tok" data-act="giveRing"${V.ring?"":" disabled"}>${art("ring")}<span>${V.ring?"Hand the ring back":"Hold out your hand"}</span></button>`:"";
  return `${head(arcLabel[p.arc]||"Person",p.name,p.tag)}
  <div class="person-top">${personArt(p.id,"big")}<div><p class="role">${rich(p.role||"")}</p>${p.path?`<p class="path-row"><span class="lab">One word for each act:</span> ${pathHTML(p,true)}</p>`:""}${alsoOf(p)?`<p class="note">Also called: ${esc(alsoOf(p))}</p>`:""}${p.arc&&ARC_NOTE[p.arc]?`<p class="note">${esc(ARC_NOTE[p.arc])}</p>`:""}${p.prop?`<p class="prop" data-egg="prop.${p.id}"><span class="lab">On stage with them:</span> ${rich(p.prop)}</p>`:""}${ringTok}</div>${sceneArt(p.id)}</div>
  <div class="row act-bar">${prev?goBtn("person."+prev.id,"← "+prev.name,"sm"):""}${next?goBtn("person."+next.id,next.name+" →","sm"):""}</div>
  ${dossierHTML(p,byAct)}
  ${hatPegHTML(p.id)}${panel("about","How Priestley first presents "+(p.id==="eva"||p.id==="sheila"||p.id==="sybil"||p.id==="edna"?"her":"him"),(first?qcard(first.id):"")+`<div${p.plain?` data-d="2"`:""}><h4 class="lh">What Priestley uses ${p.id==="inspector"?"the Inspector":esc(whoFirst(p.id))} for</h4>${spoilGate(para(p.summary),"This summary may give away what happens later.")}</div>`)}
  ${panel("byact","Act by act",byAct&&byAct.length?`<dl class="byact by3">${byAct.map(([k,t])=>`<div class="ba"><dt>${esc(actLabel(k))}</dt><dd>${rich(t)}</dd></div>`).join("")}</dl>`:"",{d:2})}
  ${panel("quotes","Lines to know",qcards(arr(p.key).filter(k=>!first||k!==first.id)))}
  ${panel("chain","Their part in Eva’s story",events.length?`${loomArt(p.id)}<ol class="chain happened">${events.map((c,k)=>chainItem(c,k,"happened")).join("")}</ol>`:"")}
  ${panel("readings","Readings",readingsHTML(p.readings)+(themes.length?`<p class="note">Ideas this person helps to carry: ${themes.map(k=>`<button type="button" class="link" data-go="idea.${k}">${esc(themeName(k))}</button>`).join(", ")}.</p>`:""),{d:2})}
  ${panel("foil","Set beside",foil?`<p>${esc(p.name)} is set against <b>${esc(foil.person.name)}</b>${foil.why?": "+rich(foil.why):""}</p>${foil.person.tag?`<p class="note">${rich(foil.person.name+": "+foil.person.tag)}</p>`:""}${goBtn("person."+foil.id,"See "+foil.person.name,"sm")}`:"",{d:2})}
  ${panel("stretch","A harder question",p.stretch?wayHTML("person."+p.id,p.stretch):"",{d:3})}
  ${nextStep([["Play Who said it?","Test yourself on "+p.name+" and the rest.",`data-go="games.who"`],p.key&&QUOTE(arr(p.key)[0])?["Look closer at a line","Take apart "+p.name+"’s key line.",`data-act="explode" data-q="${arr(p.key)[0]}"`]:null])}`};

const debateHTML=d=>fold(rich(d.q,{plain:true}),`<dl class="debate"><dt>What the evidence supports</dt><dd>${rich(d.known||"")}</dd><dt>What it does not settle, or what complicates it</dt><dd>${rich(d.unknown||"")}</dd><dt>A line you can defend</dt><dd>${cover(rich(d.best||""))}</dd></dl>`,{cls:"debate-fold"});
VIEWS.ideas=()=>`${head("An Inspector Calls","Themes","Five themes run through the play. Whatever the question, your essay will be arguing about at least one of them.")}
  ${panel("five","The five themes",`<div class="cards ideas">${IDL.map(i=>`<button type="button" class="card idea-card th-${pcls(i.id)}" data-go="idea.${i.id}"><span class="idea-k">${esc(i.id)}</span>${artOf("idea",i.id)?`<span class="idea-sym" aria-hidden="true">${artOf("idea",i.id)}</span>`:""}${artOf("scene",i.id)?`<span class="idea-pl" aria-hidden="true">${artOf("scene",i.id)}</span>`:""}<b>${esc(i.name)}</b><span>${rich(i.line||"",{plain:true})}</span></button>`).join("")||empty("No ideas written yet")}</div>`)}
  ${panel("matrix","How the themes connect",IDL.length?`<p class="note">Most quotations carry more than one idea. Numbers show how many lines in the quotation bank carry each idea in each act.</p><div class="matrix-wrap"><table class="matrix"><thead><tr><th scope="col">Idea</th>${[1,2,3].map(n=>`<th scope="col">Act ${n}</th>`).join("")}</tr></thead><tbody>${IDL.map(i=>`<tr><th scope="row"><button type="button" class="link" data-go="idea.${i.id}">${esc(i.name)}</button></th>${[1,2,3].map(n=>`<td>${QB.filter(q=>String(q.act)===String(n)&&arr(q.themes).includes(i.id)).length||""}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`:"",{d:2})}
  ${panel("debates","Debates the play leaves open",DBT.length?`<p class="note">Questions the play leaves open. Each one separates what the text supports from what it cannot settle, then gives a position you can argue. Open one at a time.</p>${DBT.map(debateHTML).join("")}`:"")}
  ${nextStep([["Quotations by theme","Every line, sorted by theme.",`data-go="quotes"`],["Past questions on these themes","Pick one and plan it.",`data-go="pastq"`]])}`;
/* a line on its own, smaller than a quotation card: tap it to look closer */
const lineBtn=id=>{const q=QUOTE(id);return `<button type="button" class="line-b" data-act="explode" data-q="${id}"><span>${q.sd?`<i>${esc(q.text)}</i>`:`“${esc(q.text)}”`}</span><small>${esc(q.sd?"Stage direction":whoName(q.who))}</small></button>`};
/* a theme's thread through the play: whoever speaks at each stop, hung on one red thread (across on a laptop, down on a phone) */
const throughThread=n=>{let d="M50 6";for(let i=1;i<n;i++)d+=`Q${i*100} ${i%2?26:20} ${i*100+50} 6`;return `<svg class="thr-line" viewBox="0 0 ${n*100} 24" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" pathLength="1"/></svg>`};
const throughFace=t=>{const q=t.qid&&QUOTE(t.qid);return `<span class="thr-face" aria-hidden="true">${q&&PERSON(q.who)?personArt(q.who):`<span class="thr-em">${artOf("emblem","play")}</span>`}</span>`};
VIEWS.idea=a=>{
  const i=IDEA(a);if(!i)return `${head("Themes","Not found")}${empty("That theme is not in the guide yet","Try the list of themes.")}${goBtn("ideas","Themes")}`;
  const tagged=QB.filter(q=>arr(q.themes).includes(i.id)).map(q=>q.id);
  const through=arr(i.through).filter(t=>t&&(t.qid||t.moment));
  const pqs=arr(i.pastq).map(PQ).filter(Boolean);
  return `${head("Theme",i.name,i.line)}
  <div class="row act-bar">${IDL.map(x=>`<button type="button" class="btn sm${x.id===i.id?" pri":""}" data-go="idea.${x.id}">${esc(x.name)}</button>`).join("")}</div>
  ${panel("about","What the idea is",sceneArt(i.id,"side")+(i.plain?para(i.plain,"plain-lead")+`<div data-d="2">${para(i.summary)}</div>`:para(i.summary)))}
  ${panel("through","Through the play",through.length?`<div class="thr-w" style="--n:${through.length}">${throughThread(through.length)}<ol class="through">${through.map(t=>`<li class="through-item">${throughFace(t)}<span class="act-no">${esc(actLabel(t.act))}</span><div><p>${rich(t.moment||"")}</p>${t.qid&&QUOTE(t.qid)?lineBtn(t.qid):""}</div></li>`).join("")}</ol></div>`:"")}
  ${panel("quotes","Every line that carries it",tagged.length?qcards(tagged):"",{d:2})}
  ${panel("readings","Readings",readingsHTML(i.readings),{d:2})}
  ${panel("pastq","Past questions on it",pqs.length?`<ul class="list pastq">${pqs.map(p=>`<li><span class="pq-yr">${esc(p.year||"")}</span> ${rich(p.q)} ${goBtn("steps.essay."+p.id,"Plan it","sm")}</li>`).join("")}</ul>`:"")}
  ${panel("stretch","A harder question",i.stretch?wayHTML("idea."+i.id,i.stretch):"",{d:3})}
  ${nextStep([pqs[0]?["Plan a question on "+i.name.toLowerCase(),"Take it through Step by step.",`data-go="steps.essay.${pqs[0].id}"`]:null,["Look at the quotations","Filter by this idea.",`data-act="qfIdea" data-k="${i.id}"`]])}`};
ACT.qfIdea=b=>{V.qf.th=b.dataset.k;go("quotes")};

const DOS_WRITER="Priestley";
/* the top of a character's page, in Hereafter's shape (Daisy, 12 Dec 2026): what the writer uses them for and two ways to
   read them on the left; their journey down the right, act by act, each step with its word and a line to explode */
const sentences=(t,n)=>{const s=String(t||"").match(/[^.!?]+[.!?]+(\s|$)/g)||[String(t||"")];return s.slice(0,n).join("").trim()};
function dossierHTML(p,byAct){
  const firstName=whoFirst(p.id),reads=arr(p.readings).slice(0,2);
  const keyIn=k=>arr(p.key).map(QUOTE).find(q=>q&&String(q.act)===String(k));
  const steps=arr(byAct).map(([k,t],i)=>{const q=keyIn(k),w=arr(p.path)[i];
    return `<li><span class="dos-a">${esc(actLabel(k))}${w?` · <b>${esc(w)}</b>`:""}</span>${q?`<button type="button" class="dos-q" data-act="explode" data-q="${q.id}">“${esc(q.text)}”</button>`:""}<span class="dos-t">${rich(sentences(t,1))}</span></li>`}).join("");
  const use=p.plain||sentences(p.summary,2);
  return `<section class="dos" aria-label="${esc(p.name)} at a glance"><div class="dos-main">
    ${use?`<p class="dos-lab">Who ${p.id==="inspector"?"the Inspector":esc(firstName)} is, and why ${DOS_WRITER} put ${p.id==="eva"||p.id==="sheila"||p.id==="sybil"||p.id==="edna"?"her":"him"} in the play</p><div class="dos-use">${spoilGate(`<p>${rich(use)}</p>`,"This may give away what happens later.")}</div>`:""}
    ${reads.length?`<p class="dos-lab">${reads.length>1?"Two ways":"One way"} to read ${p.id==="inspector"?"the Inspector":esc(firstName)}</p><div class="dos-reads">${reads.map((r,i)=>`<div class="dos-r"><span class="dos-rl">Reading ${"AB"[i]}</span><b>${esc(String(r.label||"").replace(/^(One|Another) reading:\s*/i,"").replace(/^./,c=>c.toUpperCase()))}</b><p>${rich(r.text||"")}</p></div>`).join("")}</div>`:""}
   </div>${steps?`<aside class="dos-j"><p class="dos-lab">Their journey</p><ol>${steps}</ol></aside>`:""}</section>`}
