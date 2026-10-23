/* ================= VIEWS: My notebook, classroom, teachers ================= */
const trailRows=()=>arr(U.notes.trail).map(s=>String(s).split("\t")).filter(x=>x[0]&&x[1]);
const ago=iso=>{const d=Date.now()-new Date(iso).getTime();if(!(d>=0))return "";const m=Math.round(d/6e4);return m<2?"just now":m<60?m+" minutes ago":m<1440?Math.round(m/60)+" hours ago":Math.round(m/1440)+" days ago"};
function keptCard(s){const q=QUOTE(s.id);
  return `<article class="quote kept-card kept" data-q="${esc(s.id)}"><blockquote class="q-text"><p>${q?qtext(q):"“"+esc(s.q)+"”"}</p></blockquote><p class="q-meta"><span class="q-who">${q?esc(whoName(q.who)):""}</span><span class="q-where">${q?esc(actLabel(q.act)):""}${s.l?" · "+esc(s.l):""}</span></p>
   <label class="lab" for="${fid("bookNotes."+s.id)}">Your note</label>${ta("bookNotes."+s.id,"Why does this line matter?",2,"Your note on this line")}
   <div class="q-actions">${q?lensBtn(s.id):""}${keepBtn(s.id)}</div></article>`}
const notedEx=()=>Object.keys(U.ex||{}).filter(id=>U.ex[id]&&String(U.ex[id].note||"").trim());
const doneSteps=()=>{let n=0;Object.keys(U.steps||{}).forEach(q=>Object.keys(U.steps[q]||{}).forEach(k=>{if(String(U.steps[q][k]||"").trim())n++}));return n};
VIEWS.book=()=>{
  const kept=U.saved.slice().sort((a,b)=>b.t-a.t);const noted=notedEx();const trail=trailRows();
  const acts=ACTL.filter(a=>U.studied["act."+a.n]).length;const looked=Object.keys(nb("seenEx")||{}).length;
  const answered=Object.keys(nb("interrogate")||{}).filter(k=>String((nb("interrogate")||{})[k]||"").trim()).length;
  const ledgerSet=Object.keys(nb("ledger")||{}).length;
  const w=U.words;
  return `${head("Yours","My notebook","What you keep: lines, notes, words and the pages you have been to. It lives in this browser. Save it to a file from My work below.")}
  ${panel("kept",`Kept lines (${kept.length})`,kept.length?`<div class="quotes">${kept.map(keptCard).join("")}</div>`:`<p class="note">Nothing kept yet. Press the pin beside a quotation to keep it.</p><p class="row">${goBtn("quotes","Find lines to keep","sm")}</p>`)}
  ${panel("notes","Your notes and drafts",(noted.length||doneSteps()||answered?`<ul class="list">${noted.length?`<li>${noted.length} note${noted.length===1?"":"s"} on quotations: ${noted.slice(0,8).map(id=>`<button type="button" class="qchip" data-act="explode" data-q="${esc(id)}">${QUOTE(id)?esc(QUOTE(id).text.slice(0,36))+"…":esc(id)}</button>`).join(" ")}</li>`:""}${doneSteps()?`<li>${doneSteps()} step${doneSteps()===1?"":"s"} written in Step by step. ${goBtn("steps","Open","sm")}</li>`:""}${answered?`<li>${answered} Interrogation answer${answered===1?"":"s"}. ${goBtn("games.interrogate","Open","sm")}</li>`:""}</ul>`:`<p class="note">Notes you write in Look closer, Step by step and the Interrogation will gather here.</p>`)+(ledgerSet?`<p class="note">Your Responsibility ledger is saved. ${goBtn("games.ledger","Open it","sm")}</p>`:""))}
  ${panel("words",`Terms (${w.length})`,w.length?`<ul class="list words">${w.map((x,i)=>`<li><b>${esc(x.w)}</b> ${esc(x.m)} <button type="button" class="link" data-act="dropWord" data-i="${i}">Remove</button></li>`).join("")}</ul>`:`<p class="note">Press “Keep term” next to a method in Look closer to collect it here.</p>`,{d:2})}
  ${panel("progress","Your progress",`<ul class="list progress"><li>Acts read: ${acts} of ${ACTL.length}</li><li>Quotations looked closer at: ${looked} of ${QB.filter(q=>q.ex).length}</li><li>Lines kept: ${kept.length}</li><li>Games: ${[["who","Who said it?"],["tf","True or false"],["order","Order the chain"]].map(([k,l])=>best(k,"best")?l+" best "+best(k,"best"):"").filter(Boolean).join(", ")||"not played yet"}</li><li>Reviews due: ${dueItems().length}</li><li>Edna’s list: ${U.eggs.length} of ${EGGS.length} found ${goBtn("edna","Open","sm")}</li></ul>`)}
  ${panel("trail","Your trail",trail.length?`<ol class="trail">${trail.slice(0,12).map(([k,t,iso])=>`<li><button type="button" class="link" data-go="${esc(k)}">${esc(t)}</button> <span class="note">${esc(ago(iso))}</span></li>`).join("")}</ol>`:`<p class="note">The pages you open will appear here.</p>`)}
  ${panel("mywork","My work",`<div class="bp-sw"><p>Save everything in this notebook to a file, or bring it back from one. Do this before you clear your browser, and to move to another computer.</p><div class="row"><button type="button" class="btn pri" data-sw-open>Save or move my work</button></div></div>`)}`};
ACT.dropWord=b=>{const i=+b.dataset.i;if(U.words[i]){U.words.splice(i,1);save();rerender()}};
ACT.addWord=b=>{const w=b.dataset.w;if(!U.words.some(x=>x.w.toLowerCase()===w.toLowerCase())){U.words.push({w,m:b.dataset.m||"",h:""});save();toast("Added to your terms")}else toast("Already in your terms")};

/* ---------- classroom: boards for the front of the room ---------- */
const BOARDS=[["donow","Do Now"],["quote","A line"],["argue","Argue it"],["cold","Cold call"],["chain","The chain"],["pastq","A question"],["timer","Timer"]];
function boardBody(k){
  if(k==="donow"){const dn=V.clsDn||(V.clsDn=soonDoNow());return `<ol class="board-q">${dn.map(x=>`<li><p>${rich(x.q)}</p>${x.a?`<p>${hold(rich(x.a))}</p>`:""}</li>`).join("")}</ol><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="donow">New Do Now</button></p>`}
  if(k==="quote"){const pool=QB.filter(q=>q.ex);const id=V.clsQ&&QUOTE(V.clsQ)?V.clsQ:(pool[0]&&pool[0].id);if(!id)return empty("No quotations yet");
    return `<label class="qf-f" for="cls-q"><span class="lab">Line</span><select id="cls-q" data-ch="clsQ">${pool.map(q=>`<option value="${q.id}"${q.id===id?" selected":""}>${esc((whoName(q.who)+": "+q.text).slice(0,80))}</option>`).join("")}</select></label><figure class="quote board-quote"><blockquote class="q-text"><p>${qtext(QUOTE(id))}</p></blockquote><figcaption class="q-meta"><span class="q-who">${esc(whoName(QUOTE(id).who))}</span><span class="q-where">${esc(actLabel(QUOTE(id).act))}</span></figcaption></figure><p class="row">${lensBtn(id)}<button type="button" class="btn" data-act="clsNew" data-k="quote">A different line</button></p>`}
  if(k==="argue"){const pool=QB.filter(q=>q.ex&&q.ex.st);if(!pool.length)return empty("No questions to argue yet");const q=V.clsA&&QUOTE(V.clsA)&&QUOTE(V.clsA).ex.st?QUOTE(V.clsA):pool[0];
    return `<p class="board-big">${rich(q.ex.st)}</p><figure class="quote"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>${arr(q.ex.rv).length?`<div class="xb-rv">${arr(q.ex.rv).map(r=>`<div><p class="mono">${esc(r.label||"One reading")}</p><p>${hold(rich(r.text||""))}</p></div>`).join("")}</div>`:""}<p class="row"><button type="button" class="btn" data-act="clsNew" data-k="argue">Another question</button></p>`}
  if(k==="cold"){const p=V.clsC&&PERSON(V.clsC)?PERSON(V.clsC):PPL[0];if(!p)return empty("No people yet");
    return `<p class="board-big">Tell me one thing about <b>${esc(p.name)}</b>.</p><p>${hold(rich(p.tag||p.role||""))}</p><p class="row"><button type="button" class="btn" data-act="clsNew" data-k="cold">Next person</button></p>`}
  if(k==="chain")return `<p class="note">Ask: what comes next, and why does Priestley hold it back?</p>${chainWrap()}`;
  if(k==="pastq"){const p=PQ(V.clsP)||PQL[0];if(!p)return empty("No past questions yet");
    return `<label class="qf-f" for="cls-p"><span class="lab">Question</span><select id="cls-p" data-ch="clsP">${PQL.map(x=>`<option value="${esc(x.id)}"${x.id===p.id?" selected":""}>${esc((x.year||"")+" "+(x.n?"Q"+x.n:"")+": "+x.q.slice(0,60))}</option>`).join("")}</select></label><blockquote class="pq-focus board-big"><p class="pq-q">${rich(p.q)}</p></blockquote><ol class="board-q">${DEC.map((d,i)=>`<li><p>${rich(decItem(d,i).h)}</p><p class="note">${rich(decItem(d,i).t)}</p></li>`).join("")}</ol>`}
  if(k==="timer")return `<div class="board-timers">${[1,3,5,10].map(m=>clockHTML("cls"+m,m,m+" minute"+(m>1?"s":""))).join("")}</div>`;
  return ""}
VIEWS.classroom=()=>`${head("For teachers","Classroom","Big, plain boards for the front of the room. Press Present in the bar for larger text. Answers stay covered until you tap them.")}
  <div class="row cls-pick" role="group" aria-label="Boards">${BOARDS.map(([k,l])=>`<button type="button" class="tog" data-act="clsPick" data-k="${k}" aria-pressed="${V.cls===k}">${l}</button>`).join("")}<button type="button" class="tog" data-act="tglS" data-k="present" aria-pressed="${!!S.present}">Present</button></div>
  <section class="board" id="board">${boardBody(V.cls)}</section>`;
ACT.clsPick=b=>{V.cls=b.dataset.k;rerender()};
ACT.clsNew=b=>{const k=b.dataset.k;
  if(k==="donow")V.clsDn=soonDoNow();
  if(k==="quote"){const p=QB.filter(q=>q.ex&&q.id!==V.clsQ);if(p.length)V.clsQ=p[Math.floor(Math.random()*p.length)].id}
  if(k==="argue"){const p=QB.filter(q=>q.ex&&q.ex.st&&q.id!==V.clsA);if(p.length)V.clsA=p[Math.floor(Math.random()*p.length)].id}
  if(k==="cold"){const p=PPL.filter(x=>x.id!==V.clsC);if(p.length)V.clsC=p[Math.floor(Math.random()*p.length)].id}
  rerender()};
CH.clsQ=t=>{V.clsQ=t.value;rerender()};CH.clsP=t=>{V.clsP=t.value;rerender()};

/* ---------- teachers ----------
   TEACH[] {k, h, note, items:[{t, how}]}. Anything that is for adults (adaptations, sensitive content) lives here and nowhere else. */
const teachItem=it=>typeof it==="string"?`<li>${rich(it)}</li>`:`<li>${it.t?`<b>${rich(it.t)}</b>`:""}${it.how?` ${rich(it.how)}`:""}${!it.t&&!it.how?loose(it):""}</li>`;
function teachPanel(x,i){
  if(typeof x==="string")return panel("t-"+i,"Notes "+(i+1),para(x));
  const title=pick(x,"h","title","name","head")||"Notes "+(i+1),items=arr(x.items);
  const body=(x.note?`<p class="note">${rich(x.note)}</p>`:"")+(items.length?`<ul class="list teach-items">${items.map(teachItem).join("")}</ul>`:"");
  return panel("t-"+(x.k||i),title,body||loose(Object.assign({},x,{h:undefined,title:undefined,k:undefined})))}
VIEWS.teachers=()=>{
  const t=TCH;let ps="";
  if(Array.isArray(t))ps=t.map(teachPanel).join("");
  else if(isObj(t))ps=Object.keys(t).map((k,i)=>panel("t"+i,niceKey(k),loose(t[k]))).join("");
  const secrets=EGGS.length?panel("secrets","Edna’s list, with answers",`<p class="note">Spoilers. How each secret is found.</p><ul class="list">${EGGS.map(e=>`<li>${rich(e.riddle||"")} <span class="note">Found by: ${esc(eggHowText(e))}</span></li>`).join("")}</ul>`,{d:2}):"";
  return `${head("For teachers","For teachers","Practical ideas for using the guide in a lesson. Everything in the guide is free of marks and logins: pupils’ work stays in their own browser.")}
  ${ps||empty("Teacher notes are not written yet")}
  ${panel("use","Using the guide with a class",`<ul class="list"><li>The <button type="button" class="link" data-go="classroom">Classroom</button> page has boards for the front of the room.</li><li>Show levels: Must know for everyone, Useful for most, Stretch for those arguing about readings.</li><li>Pupils can save their work to a file from My notebook and bring it back on another device.</li><li>The <button type="button" class="link" data-go="planner">planner</button> turns a test date into a day-by-day plan.</li></ul>`)}
  ${secrets}`};
