/* ================= LOOK CLOSER: the five-lens explosion dialog =================
   The department’s quote explosion: five lenses around the quotation, each with an icon: ? Meaning, eye Imagery, heart Feeling, dartboard Writer’s aims,
   chain Link. Pupils choose how much scaffold they want and it fades: 1 Guided (a prompt, a note box and a model note per lens), 2 Prompted,
   3 Icons, 4 Alone (the quotation and one box). The level is remembered in Settings (S.exl). A zoom control moves between a word,
   the passage and the whole text. Notes save under U.notes.lens.<quote id>.<m|i|f|a|l|solo>.
   Per quotation the content may give lens:{m,i,f,a,l} (model notes) and ask:{m,i,f,a,l} (guided prompts), on the entry or inside ex;
   when they are missing the engine falls back to the older ex fields and to the default prompts below.
   The dialog has three parts (V.exPart): Five lenses; Method and context (the method, 1912 and 1945, earlier and later); Write about it
   (what it helps prove, a box to write in under U.notes.lens.<id>.w, a model, and at Stretch two readings, a word and a question).
   The small stage under the quotation shows who is in the room (HEARS, src/content/hears.js). Reads QUOTES[].ex: says · method · context · arg · earlier · later · into · rv · w · st. */
const LENSES=[
 ["m","Meaning","?","What does it mean?","What does it mean, literally and figuratively? Is there a device? Does the wording allow more than one reading?"],
 ["i","Imagery","👁","What does it make us picture?","What does it make us picture or imagine? Is the image literal, metaphorical or an idea made visible?"],
 ["f","Feeling","♥","What feelings are created?","How does the character feel? What is the tone and the mood? How does the play position the audience?"],
 ["a","Writer’s aims","🎯","Why present it like this?","What is Priestley doing here? What is he criticising, exposing or asking the audience to notice?"],
 ["l","Link","🔗","How does it connect beyond this line?","Where does this idea appear again? Does it link to a theme, to the structure, or to context that changes how we read it?"]];
const EX_LVLS=[[1,"Guided"],[2,"Prompted"],[3,"Icons"],[4,"Alone"]];
/* the marks each lens earns, as on Hereafter and Tidings */
const LENS_AO={m:["AO1","AO2"],i:["AO2"],f:["AO1","AO2"],a:["AO2","AO1"],l:["AO1","AO3"]};
const exLvl=()=>{const n=+S.exl;return n>=1&&n<=4?n:1};
const exZoom=()=>V.exZoom||"passage";
/* an icon from the look (ART.lens5, or ART.lens used as an object), else a plain character */
const lensIcon=k=>{const A=typeof ART!=="undefined"&&(ART.lens5||ART.lens);const v=A&&typeof A==="object"||A instanceof String?A[k]:"";const L=LENSES.find(x=>x[0]===k);return v?String(v):`<span class="ic-txt" aria-hidden="true">${L[2]}</span>`};
const lensModel=(q,k)=>{const e=q.ex||{};const m=(q.lens&&q.lens[k])||(e.lens&&e.lens[k]);if(m)return m;
  return {m:e.says,i:e.w&&e.w.note,f:"",a:e.arg,l:e.context}[k]||""};
const lensAsk=(q,k)=>{const e=q.ex||{};return (q.ask&&q.ask[k])||(e.ask&&e.ask[k])||LENSES.find(x=>x[0]===k)[4]};
/* the five lenses as a list (the Exam room, Step by step and Classroom use it) */
const lensStrip=()=>`<ol class="lenses lens-strip">${LENSES.map(L=>`<li class="lens-item" data-lens="${L[0]}"><span class="xp-ic" aria-hidden="true">${lensIcon(L[0])}</span> <b class="lens-n">${esc(L[1])}</b> <p class="lens-q">${esc(L[3])}</p> <p class="lens-m">${esc(L[4])}</p></li>`).join("")}</ol><p class="note">You do not need all five every time. Move between three sizes as you go: a word, the passage, the whole text.</p>`;
const exList=()=>QB.filter(q=>q.ex);
function exBox(cls,label,ao,body,d){return body?`<section class="ex-box ${cls}"${d?` data-d="${d}"`:""}><h4 class="ex-h">${esc(label)}${ao?` <span class="ao-tag">${ao}</span>`:""}${d>1?" "+lvlChip(d):""}</h4>${body}</section>`:""}
const exShort=q=>(q.text.length>80?q.text.slice(0,78)+"…":q.text);
function exQuoteHTML(q,e){
  const z=exZoom();let t=esc(q.text);
  if(z==="word"&&e.w&&e.w.word){const w=esc(e.w.word),i=t.toLowerCase().indexOf(w.toLowerCase());if(i>=0)t=t.slice(0,i)+`<mark class="zw">${t.slice(i,i+w.length)}</mark>`+t.slice(i+w.length)}
  return q.sd?`<i>${t}</i>`:`“${t}”`}
function exChainHTML(q,e){
  const link=ids=>arr(ids).filter(x=>QUOTE(x)).map(x=>`<button type="button" class="xb-lk" data-act="exGo" data-q="${x}">${QUOTE(x).sd?"<i>":"“"}${esc(exShort(QUOTE(x)))}${QUOTE(x).sd?"</i>":"”"}<small>${esc(actLabel(QUOTE(x).act))}</small></button>`).join("");
  const earlier=link(e.earlier),later=link(e.later);
  return earlier||later?`<div class="xb-chain">${earlier?`<div><p class="mono">Earlier: what sets it up</p>${earlier}</div>`:""}<div class="xb-here"><p class="mono">Here · ${esc(actLabel(q.act))}</p><p>${q.sd?"<i>":"“"}${esc(exShort(q))}${q.sd?"</i>":"”"}</p></div>${later?`<div><p class="mono">Later: where it pays off</p>${later}</div>`:""}</div>`:""}
function lensBox(q,k){
  const L=LENSES.find(x=>x[0]===k),model=lensModel(q,k),id=q.id;
  return `<section class="xp-l" data-lens="${k}" aria-label="${esc(L[1])}"><span class="xp-ic" title="${esc(L[1])}">${lensIcon(k)}</span><h4 class="xp-h">${esc(L[1])}</h4><span class="xp-ao">${(LENS_AO[k]||[]).map(a=>`<span class="ao-tag">${a}</span>`).join("")}</span>
   <p class="xp-core">${esc(L[3])}</p><p class="xp-p">${esc(lensAsk(q,k))}</p>
   <div class="xp-note">${ta("notes.lens."+id+"."+k,"Your note",3,L[1]+": your note")}
   ${model?`<button type="button" class="showm" data-act="showModel" data-lab="Show a model note" aria-expanded="false">Show a model note</button><p class="lmodel" hidden>${rich(model,{plain:true})}</p>`:""}</div></section>`}
const EX_PARTS=[["lens","Five lenses"],["method","Method and context"],["write","Write about it"]];
/* context notes are written "1912: … 1945: …": each date gets its own line */
const exContext=t=>t?`<dl class="ex-when">${t.split(/\s*(?=\b19\d\d(?:–\d\d)?(?: and 19\d\d–\d\d)?: )/).filter(Boolean).map(s=>{const m=/^(19[^:]*): (.*)$/s.exec(s);return m?`<div><dt>${esc(m[1])}</dt><dd>${rich(m[2][0].toUpperCase()+m[2].slice(1),{plain:true})}</dd></div>`:`<div><dd>${rich(s,{plain:true})}</dd></div>`}).join("")}</dl>`:"";
/* who is on stage for the line (HEARS): the speaker under the lamp, the listeners, and why it matters */
const HR=typeof HEARS!=="undefined"?HEARS:{};
const nameList=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1];
const hearsWho=id=>({birling:"Mr Birling",sybil:"Mrs Birling",inspector:"the Inspector"}[id]||whoName(id).split(" ")[0]);
function exHears(q){const h=HR[q.id];if(!h||typeof ART==="undefined"||!ART.hears)return "";
  const who=q.sd?h.sp||"":q.who,list=nameList(h.on.map(hearsWho)),i=QB.findIndex(x=>x.id==="q17"),n=QB.findIndex(x=>x.id===q.id);
  return `<figure class="hr">${ART.hears({who,on:h.on,hard:n>=i})}<figcaption><b>${q.sd?"In the room":"Who hears it"}:</b> ${esc(q.sd&&who?nameList([hearsWho(who),...h.on.map(hearsWho)]):list).replace(/^t/,"T")}.${h.n?` <span data-d="2">${rich(h.n,{plain:true})}</span>`:""}</figcaption></figure>`}
function exHTML(id){
  const q=QUOTE(id);if(!q||!q.ex)return "";const e=q.ex,list=exList(),i=list.findIndex(x=>x.id===id),prev=list[i-1],next=list[i+1];
  const lvl=exLvl(),z=exZoom();
  const methods=arr(e.method).map(m=>{const t=TERM(m);return t?`<li><b>${esc(t.term||m)}</b> ${rich(t.def||"")} <button type="button" class="link" data-act="addWord" data-w="${esc(t.term||m)}" data-m="${esc(t.def||"")}">Keep term</button></li>`:`<li><b>${esc(m)}</b></li>`}).join("");
  const chain=exChainHTML(q,e);
  const rv=arr(e.rv).length?`<div class="xb-rv">${arr(e.rv).map(r=>`<div><p class="mono">${esc(r.label||"One reading")}</p><p>${rich(r.text||"")}</p></div>`).join("")}</div><p class="note">Which has more evidence? The best answers choose one and still say what the other notices.</p>`:"";
  const w=e.w&&e.w.word?`<p class="xb-zoom"><span class="mono">Zoom on one word</span> <b>${esc(e.w.word)}</b>${e.w.note?`: ${rich(e.w.note)}`:""}</p>`:"";
  const st=e.st?`<p class="xb-q"><span class="mono">Argue it</span> ${rich(e.st)}</p>`:"";
  const zoomLine={word:e.w&&e.w.word?`Take one word: <b>${esc(e.w.word)}</b>. What does it mean, suggest and do here?`:"Pick one word. What does it mean, suggest and do here?",passage:"Take the whole line. What is it doing, and how?",whole:"Step back to the whole play. Where else does this idea, image or choice appear?"}[z];
  const line=`<blockquote class="ex-line"><p>${exQuoteHTML(q,e)}</p></blockquote>`;
  const nums=EX_LVLS.map(([v,l])=>[v,l]);
  const part=EX_PARTS.some(p=>p[0]===V.exPart)?V.exPart:"lens",pt=k=>`class="ex-part" id="exp-${k}"${part===k?"":" hidden"}`;
  return `<div class="dlg-top">${PERSON(q.who)?`<span class="ex-cameo" aria-hidden="true">${personArt(q.who,"ex-m")}</span>`:""}<div><p class="mono">Look closer · ${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</p><h2 class="h2s" id="ex-title" tabindex="-1">${esc(whoName(q.who))}</h2></div><button type="button" class="x" data-act="closeDlg">Close</button></div>
  <div class="ex-bar"><div class="ex-tabs" role="group" aria-label="Look closer in three parts">${EX_PARTS.map(([k,l])=>`<button type="button" data-act="exPart" data-v="${k}" aria-pressed="${part===k}">${l}</button>`).join("")}</div>
  <details class="ex-set"${V.exSet?" open":""}><summary><span class="ex-set-h">Show, help and zoom</span><span class="ex-set-now">${esc(["","Must know","Useful","Stretch"][S.show]||"")} · ${esc((EX_LVLS.find(x=>x[0]===lvl)||[,""])[1])} · ${esc({word:"A word",passage:"The passage",whole:"The whole text"}[z]||"")}</span></summary>
  <div class="ex-lvl"><span class="lab" id="ex-lab">Show</span><span class="seg" role="group" aria-labelledby="ex-lab">${showBtns()}</span><button type="button" class="tog" data-act="setRecall" aria-pressed="${!!S.recall}">Recall</button></div>
  <div class="ex-help"><span class="lab" id="ex-help-lab">How much help</span><span class="seg xp-lvls" role="group" aria-labelledby="ex-help-lab">${nums.map(([v,l])=>`<button type="button" data-act="exLvl" data-v="${v}" aria-pressed="${lvl===v}">${l}</button>`).join("")}</span>
   <span class="lab" id="ex-zoom-lab">Zoom</span><span class="seg xp-zoom" role="group" aria-labelledby="ex-zoom-lab">${segBtns("exZoom",z,[["word","A word"],["passage","The passage"],["whole","The whole text"]])}</span></div>
  </details></div>
  <div ${pt("lens")}><div class="xp" data-lvl="${lvl}" data-zoom="${z}">
   <div class="xp-q" data-who="${esc(q.who)}"><blockquote class="ex-q"><p>${exQuoteHTML(q,e)}</p></blockquote>${sbSayTwo(q.text)}${exHears(q)}${e.says?`<div class="xp-plain"><button type="button" class="showm" data-act="showModel" data-lab="Say it in plain words" data-hide="Hide the plain words" aria-expanded="false">Say it in plain words</button><p class="lmodel" hidden>${rich(e.says,{plain:true})}</p></div>`:""}<p class="xp-zoomline note">${zoomLine}</p>${z==="whole"?chain:""}<div class="ex-meta">${themeChips(q.themes)}</div></div>
   ${LENSES.map(L=>lensBox(q,L[0])).join("")}
   <div class="xp-solo">${ta("ex."+id+".note","Explode it your own way: what does it mean, what does it show, how does it feel, what is Priestley doing, and where does it link?",7,"Your explosion of this quotation")}
    <button type="button" class="showm" data-act="showAllModels" aria-expanded="false">Show the five model notes</button><div class="lmodel xp-models" hidden>${LENSES.map(L=>lensModel(q,L[0])?`<p><b>${esc(L[1])}.</b> ${rich(lensModel(q,L[0]),{plain:true})}</p>`:"").join("")}</div></div>
  </div>
  <p class="note xp-note-all">You do not need all five every time. Use the lenses that help, and spend longest where the line is richest. Then let the notes turn into an argument.</p>
  </div>
  <div ${pt("method")}>${line}<div class="explode"><div class="ex-col">
   ${exBox("ex-method","Name the method","AO2",methods?`<ul class="xb-terms">${methods}</ul><p class="note">Name a method only to explain what it does here.</p>`:"",1)}
   </div><div class="ex-col">
   ${exBox("ex-context","Context","AO3",exContext(e.context),2)}
   ${exBox("ex-chain","Earlier and later","AO1",z==="whole"?"":chain,2)}
  </div></div></div>
  <div ${pt("write")}>${line}<div class="explode"><div class="ex-col">
   ${exBox("ex-arg","It helps prove","AO1",e.arg?`<p class="xb-claim">${cover(rich(e.arg,{plain:true}))}</p>`:"",1)}
   ${exBox("ex-stretch","Two readings, a word, a question","AO1",rv+w+st,3)}
   </div><section class="ex-box ex-try"><h4 class="ex-h">Now you</h4><p>Turn your notes into two or three sentences. Quote a word or two, say what it suggests, then say why Priestley might want us to notice.</p>
    ${ta("notes.lens."+id+".w","Priestley …",4,"Your two or three sentences")}
    <p class="ex-start note">Stuck? Try: “Priestley presents …”, then “The word … suggests …”, then “This matters because …”.</p>
   ${e.into?`<div data-d="2"><button type="button" class="showm" data-act="showModel" data-lab="Compare with a model" data-hide="Hide the model" aria-expanded="false">Compare with a model</button><div class="xb-into" hidden><p class="lab">A model to adapt, not the only answer</p><p>${rich(e.into,{plain:true})}</p><p class="row"><button type="button" class="btn sm" data-act="copyInto" data-q="${esc(q.id)}">Copy this model</button></p></div></div>`:""}</section>
  </div></div>
  <div class="dlg-foot"><span class="row">${keepBtn(id)}<button type="button" class="btn" data-go="${q.act!=null&&ACTN(q.act)?"act."+q.act:"play"}">See it in ${esc(actLabel(q.act))}</button><button type="button" class="btn" data-go="quotes.learn.${q.id}">Learn it</button></span><span class="row">
   <button type="button" class="btn sm" data-act="exStep" data-q="${prev?prev.id:""}" ${prev?"":"disabled"} aria-label="Previous quotation">← Previous</button><button type="button" class="btn sm" data-act="exStep" data-q="${next?next.id:""}" ${next?"":"disabled"} aria-label="Next quotation">Next →</button></span></div>`}
function openExplode(id,opener){
  const q=QUOTE(id);if(!q||!q.ex){toast("There is nothing to look closer at here yet");return}
  const d=$("#dlg");V.exId=id;if(opener)V.exOpener=opener;d.innerHTML=exHTML(id);wordHelp(d);d.className="ex-dlg";d.dataset.who=q.who;d.dataset.actn=q.act;
  openDlg(d);d.scrollTop=0;const h=$("#ex-title");if(h)h.focus({preventScroll:true});
  try{const k="ex."+id;U.notes.seenEx=U.notes.seenEx||{};if(!U.notes.seenEx[id]){U.notes.seenEx[id]=1;saveSoon();if(QB.every(q=>!q.ex||U.notes.seenEx[q.id]))setTimeout(()=>eggDo("town-lit"),900)}}catch(e){}
  try{eggCheckEx()}catch(e){}
}
function exRedraw(){const d=$("#dlg");if(d.open&&V.exId){const y=d.scrollTop,ae=document.activeElement,k=ae&&d.contains(ae)&&ae.dataset&&ae.dataset.act?[ae.dataset.act,ae.dataset.v]:null;
  d.innerHTML=exHTML(V.exId);wordHelp(d);d.scrollTop=y;if(k){const el=$$(`#dlg [data-act="${k[0]}"]`).find(x=>x.dataset.v===k[1]);if(el)try{el.focus({preventScroll:true})}catch(e){}}}}
ACT.explode=b=>{openExplode(b.dataset.q,b)};
/* the dialog's controls fold into one line under the title, so the quotation comes first; open or shut is kept for the visit */
document.addEventListener("toggle",e=>{const t=e.target;if(t&&t.matches&&t.matches("#dlg .ex-set"))V.exSet=t.open},true);
ACT.exGo=b=>{openExplode(b.dataset.q)};
ACT.exStep=b=>{if(b.dataset.q&&!b.disabled)openExplode(b.dataset.q)};
ACT.showModel=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));
  b.textContent=m.hidden?(b.dataset.lab||"Show a model note"):(b.dataset.hide||"Hide the model note")};
ACT.exPart=b=>{V.exPart=b.dataset.v;exRedraw();$("#dlg").scrollTop=0};
ACT.showAllModels=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));b.textContent=m.hidden?"Show the five model notes":"Hide the model notes"};
ACT.exLvl=b=>{S.exl=+b.dataset.v;save();exRedraw();try{boardRefresh()}catch(e){}};
ACT.exZoom=b=>{V.exZoom=b.dataset.v;exRedraw();try{boardRefresh()}catch(e){}};
document.addEventListener("keydown",e=>{const d=$("#dlg");if(!d||!d.open||/input|textarea|select/i.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const bs=$$('#dlg [data-act="exStep"]');const t=e.key==="ArrowRight"?bs[1]:bs[0];if(t&&!t.disabled){e.preventDefault();ACT.exStep(t)}}});
/* dialogs close on a click on their backdrop; focus goes back to what opened them */
["dlg","sdlg","edlg"].forEach(id=>{const d=document.getElementById(id);if(!d)return;
  d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
  d.addEventListener("close",()=>{if(id==="dlg"&&!d.open){V.exId=null;const o=V.exOpener;V.exOpener=null;if(o&&o.isConnected&&o.getClientRects().length)try{o.focus()}catch(e){}}})});
