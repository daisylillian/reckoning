/* ================= LOOK CLOSER: the five-lens explosion dialog =================
   The department’s quote explosion: five lenses around the quotation, each with an icon: ? Meaning, eye Imagery, heart Feeling, dartboard Writer’s aims,
   chain Link. Pupils choose how much scaffold they want and it fades: 1 Guided (a prompt, a note box and a model note per lens), 2 Prompted,
   3 Icons, 4 Alone (the quotation and one box). The level is remembered in Settings (S.exl). A zoom control moves between a word,
   the passage and the whole text. Notes save under U.notes.lens.<quote id>.<m|i|f|a|l|solo>.
   Per quotation the content may give lens:{m,i,f,a,l} (model notes) and ask:{m,i,f,a,l} (guided prompts), on the entry or inside ex;
   when they are missing the engine falls back to the older ex fields and to the default prompts below.
   Below the five lenses sits “Beyond the five”: name the method, context, it helps prove, earlier and later, into writing, and at Stretch
   two readings, a word and a question. Reads QUOTES[].ex: says · method · how · context · arg · earlier · later · into · rv · w · st. */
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
function exHTML(id){
  const q=QUOTE(id);if(!q||!q.ex)return "";const e=q.ex,list=exList(),i=list.findIndex(x=>x.id===id),prev=list[i-1],next=list[i+1];
  const lvl=exLvl(),z=exZoom();
  const methods=arr(e.method).map(m=>{const t=TERM(m);return t?`<li><b>${esc(t.term||m)}</b> ${rich(t.def||"")} <button type="button" class="link" data-act="addWord" data-w="${esc(t.term||m)}" data-m="${esc(t.def||"")}">Keep term</button></li>`:`<li><b>${esc(m)}</b></li>`}).join("");
  const chain=exChainHTML(q,e);
  const rv=arr(e.rv).length?`<div class="xb-rv">${arr(e.rv).map(r=>`<div><p class="mono">${esc(r.label||"One reading")}</p><p>${rich(r.text||"")}</p></div>`).join("")}</div><p class="note">Which has more evidence? The best answers choose one and still say what the other notices.</p>`:"";
  const w=e.w&&e.w.word?`<p class="xb-zoom"><span class="mono">Zoom on one word</span> <b>${esc(e.w.word)}</b>${e.w.note?`: ${rich(e.w.note)}`:""}</p>`:"";
  const st=e.st?`<p class="xb-q"><span class="mono">Argue it</span> ${rich(e.st)}</p>`:"";
  const zoomLine={word:e.w&&e.w.word?`Take one word: <b>${esc(e.w.word)}</b>. What does it mean, suggest and do here?`:"Pick one word. What does it mean, suggest and do here?",passage:"Take the whole line. What is it doing, and how?",whole:"Step back to the whole play. Where else does this idea, image or choice appear?"}[z];
  const nums=EX_LVLS.map(([v,l])=>[v,l]);
  return `<div class="dlg-top">${PERSON(q.who)?`<span class="ex-cameo" aria-hidden="true">${personArt(q.who,"ex-m")}</span>`:""}<div><p class="mono">Look closer · ${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</p><h2 class="h2s" id="ex-title" tabindex="-1">${esc(whoName(q.who))}</h2></div><button type="button" class="x" data-act="closeDlg">Close</button></div>
  <details class="ex-set"${V.exSet?" open":""}><summary><span class="ex-set-h">Show, help and zoom</span><span class="ex-set-now">${esc(["","Must know","Useful","Stretch"][S.show]||"")} · ${esc((EX_LVLS.find(x=>x[0]===lvl)||[,""])[1])} · ${esc({word:"A word",passage:"The passage",whole:"The whole text"}[z]||"")}</span></summary>
  <div class="ex-lvl"><span class="lab" id="ex-lab">Show</span><span class="seg" role="group" aria-labelledby="ex-lab">${showBtns()}</span><button type="button" class="tog" data-act="setRecall" aria-pressed="${!!S.recall}">Recall</button></div>
  <div class="ex-help"><span class="lab" id="ex-help-lab">How much help</span><span class="seg xp-lvls" role="group" aria-labelledby="ex-help-lab">${nums.map(([v,l])=>`<button type="button" data-act="exLvl" data-v="${v}" aria-pressed="${lvl===v}">${l}</button>`).join("")}</span>
   <span class="lab" id="ex-zoom-lab">Zoom</span><span class="seg xp-zoom" role="group" aria-labelledby="ex-zoom-lab">${segBtns("exZoom",z,[["word","A word"],["passage","The passage"],["whole","The whole text"]])}</span></div>
  </details>
  <div class="xp" data-lvl="${lvl}" data-zoom="${z}">
   <div class="xp-q" data-who="${esc(q.who)}"><blockquote class="ex-q"><p>${exQuoteHTML(q,e)}</p></blockquote><p class="xp-zoomline note">${zoomLine}</p>${z==="whole"?chain:""}<div class="ex-meta">${themeChips(q.themes)}</div></div>
   ${LENSES.map(L=>lensBox(q,L[0])).join("")}
   <div class="xp-solo">${ta("ex."+id+".note","Explode it your own way: what does it mean, what does it show, how does it feel, what is Priestley doing, and where does it link?",7,"Your explosion of this quotation")}
    <button type="button" class="showm" data-act="showAllModels" aria-expanded="false">Show the five model notes</button><div class="lmodel xp-models" hidden>${LENSES.map(L=>lensModel(q,L[0])?`<p><b>${esc(L[1])}.</b> ${rich(lensModel(q,L[0]),{plain:true})}</p>`:"").join("")}</div></div>
  </div>
  <p class="note xp-note-all">You do not need all five every time. Use the lenses that help, and spend longest where the line is richest. Then let the notes turn into an argument.</p>
  <h3 class="ex-h ex-beyond-h">Beyond the five</h3>
  <div class="explode">
   ${exBox("ex-method","Name the method","AO2",methods?`<ul class="xb-terms">${methods}</ul><p class="note">Name a method only to explain what it does here.</p>`:"",1)}
   ${exBox("ex-context","Context","AO3",e.context?`<p>${rich(e.context,{plain:true})}</p>`:"",2)}
   ${exBox("ex-arg","It helps prove","AO1",e.arg?`<p class="xb-claim">${cover(rich(e.arg,{plain:true}))}</p>`:"",1)}
   ${exBox("ex-chain","Earlier and later","AO1",z==="whole"?"":chain,2)}
   ${exBox("ex-into","Into writing","AO1",e.into?`<button type="button" class="xb-rev" data-act="showModel" data-lab="Tap to compare with a model" aria-expanded="false"><span class="mono">Try it first</span> Turn your notes into two or three sentences. Then tap to compare with a model.</button><div class="xb-into" hidden><p class="lab">A model to adapt, not the only answer</p><p>${rich(e.into,{plain:true})}</p><p class="row"><button type="button" class="btn sm" data-act="copyInto" data-q="${esc(q.id)}">Copy this sentence</button></p></div>`:"",2)}
   ${exBox("ex-stretch","Two readings, a word, a question","AO1",rv+w+st,3)}
  </div>
  <div class="dlg-foot"><span class="row">${keepBtn(id)}<button type="button" class="btn" data-go="${q.act!=null&&ACTN(q.act)?"act."+q.act:"play"}">See it in ${esc(actLabel(q.act))}</button></span><span class="row">
   <button type="button" class="btn sm" data-act="exStep" data-q="${prev?prev.id:""}" ${prev?"":"disabled"} aria-label="Previous quotation">← Previous</button><button type="button" class="btn sm" data-act="exStep" data-q="${next?next.id:""}" ${next?"":"disabled"} aria-label="Next quotation">Next →</button></span></div>`}
function openExplode(id,opener){
  const q=QUOTE(id);if(!q||!q.ex){toast("There is nothing to look closer at here yet");return}
  const d=$("#dlg");V.exId=id;if(opener)V.exOpener=opener;d.innerHTML=exHTML(id);d.className="ex-dlg";d.dataset.who=q.who;d.dataset.actn=q.act;
  openDlg(d);d.scrollTop=0;const h=$("#ex-title");if(h)h.focus({preventScroll:true});
  try{const k="ex."+id;U.notes.seenEx=U.notes.seenEx||{};if(!U.notes.seenEx[id]){U.notes.seenEx[id]=1;saveSoon()}}catch(e){}
  try{eggCheckEx()}catch(e){}
}
function exRedraw(){const d=$("#dlg");if(d.open&&V.exId){const y=d.scrollTop,ae=document.activeElement,k=ae&&d.contains(ae)&&ae.dataset&&ae.dataset.act?[ae.dataset.act,ae.dataset.v]:null;
  d.innerHTML=exHTML(V.exId);d.scrollTop=y;if(k){const el=$$(`#dlg [data-act="${k[0]}"]`).find(x=>x.dataset.v===k[1]);if(el)try{el.focus({preventScroll:true})}catch(e){}}}}
ACT.explode=b=>{openExplode(b.dataset.q,b)};
/* the dialog's controls fold into one line under the title, so the quotation comes first; open or shut is kept for the visit */
document.addEventListener("toggle",e=>{const t=e.target;if(t&&t.matches&&t.matches("#dlg .ex-set"))V.exSet=t.open},true);
ACT.exGo=b=>{openExplode(b.dataset.q)};
ACT.exStep=b=>{if(b.dataset.q&&!b.disabled)openExplode(b.dataset.q)};
ACT.showModel=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));
  if(b.classList.contains("xb-rev")){if(m.hidden)b.innerHTML=`<span class="mono">Try it first</span> Turn your notes into two or three sentences. Then tap to compare with a model.`;else b.innerHTML=`<span class="mono">Hide the model</span>`}
  else b.textContent=m.hidden?(b.dataset.lab||"Show a model note"):"Hide the model note"};
ACT.showAllModels=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));b.textContent=m.hidden?"Show the five model notes":"Hide the model notes"};
ACT.exLvl=b=>{S.exl=+b.dataset.v;save();exRedraw();try{boardRefresh()}catch(e){}};
ACT.exZoom=b=>{V.exZoom=b.dataset.v;exRedraw();try{boardRefresh()}catch(e){}};
document.addEventListener("keydown",e=>{const d=$("#dlg");if(!d||!d.open||/input|textarea|select/i.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const bs=$$('#dlg [data-act="exStep"]');const t=e.key==="ArrowRight"?bs[1]:bs[0];if(t&&!t.disabled){e.preventDefault();ACT.exStep(t)}}});
/* dialogs close on a click on their backdrop; focus goes back to what opened them */
["dlg","sdlg","edlg"].forEach(id=>{const d=document.getElementById(id);if(!d)return;
  d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
  d.addEventListener("close",()=>{if(id==="dlg"){V.exId=null;const o=V.exOpener;V.exOpener=null;if(o&&o.isConnected&&o.getClientRects().length)try{o.focus()}catch(e){}}})});
