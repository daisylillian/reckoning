/* ================= LOOK CLOSER: the explosion dialog =================
   Reads QUOTES[].ex: says · method (TERMS ids) · how (AO2) · context (AO3) · arg (AO1) · earlier / later (quote ids) · into ·
   and at Stretch rv (two readings), w (a word to zoom on) and st (a question to argue). Each part has a level (data-d) so Show works inside the dialog. */
const exList=()=>QB.filter(q=>q.ex);
function exBox(cls,label,ao,body,d){return body?`<section class="ex-box ${cls}"${d?` data-d="${d}"`:""}><h3 class="ex-h">${esc(label)}${ao?` <span class="ao-tag">${ao}</span>`:""}${d>1?" "+lvlChip(d):""}</h3>${body}</section>`:""}
function exHTML(id){
  const q=QUOTE(id);if(!q||!q.ex)return "";const e=q.ex,list=exList(),i=list.findIndex(x=>x.id===id),prev=list[i-1],next=list[i+1];
  const methods=arr(e.method).map(m=>{const t=TERM(m);return t?`<li><b>${esc(t.term||m)}</b> ${rich(t.def||"")} <button type="button" class="link" data-act="addWord" data-w="${esc(t.term||m)}" data-m="${esc(t.def||"")}">Keep term</button></li>`:`<li><b>${esc(m)}</b></li>`}).join("");
  const link=(ids,cls)=>arr(ids).filter(x=>QUOTE(x)).map(x=>`<button type="button" class="xb-lk" data-act="exGo" data-q="${x}">${QUOTE(x).sd?"<i>":"“"}${esc(QUOTE(x).text.length>80?QUOTE(x).text.slice(0,78)+"…":QUOTE(x).text)}${QUOTE(x).sd?"</i>":"”"}<small>${esc(actLabel(QUOTE(x).act))}</small></button>`).join("");
  const earlier=link(e.earlier),later=link(e.later);
  const chain=earlier||later?`<div class="xb-chain">${earlier?`<div><p class="mono">Earlier: what sets it up</p>${earlier}</div>`:""}<div class="xb-here"><p class="mono">Here · ${esc(actLabel(q.act))}</p><p>${q.sd?"<i>":"“"}${esc(q.text.length>80?q.text.slice(0,78)+"…":q.text)}${q.sd?"</i>":"”"}</p></div>${later?`<div><p class="mono">Later: where it pays off</p>${later}</div>`:""}</div>`:"";
  const rv=arr(e.rv).length?`<div class="xb-rv">${arr(e.rv).map(r=>`<div><p class="mono">${esc(r.label||"One reading")}</p><p>${rich(r.text||"")}</p></div>`).join("")}</div><p class="note">Which has more evidence? The best answers choose one and still say what the other notices.</p>`:"";
  const w=e.w&&e.w.word?`<p class="xb-zoom"><span class="mono">Zoom on one word</span> <b>${esc(e.w.word)}</b>${e.w.note?`: ${rich(e.w.note)}`:""}</p>`:"";
  const st=e.st?`<p class="xb-q"><span class="mono">Argue it</span> ${rich(e.st)}</p>`:"";
  return `<div class="dlg-top"><div><p class="mono">Look closer · ${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</p><h2 class="h2s" id="ex-title" tabindex="-1">${esc(whoName(q.who))}</h2></div><button type="button" class="x" data-act="closeDlg">Close</button></div>
  <div class="ex-lvl"><span class="lab" id="ex-lab">Show</span><span class="seg" role="group" aria-labelledby="ex-lab">${showBtns()}</span><button type="button" class="tog" data-act="setRecall" aria-pressed="${!!S.recall}">Recall</button></div>
  <blockquote class="ex-q" data-who="${esc(q.who)}"><p>${qtext(q)}</p></blockquote>
  <div class="ex-meta">${themeChips(q.themes)}</div>
  <div class="explode">
   ${exBox("ex-says","What it says","",e.says?`<p>${cover(rich(e.says,{plain:true}))}</p>`:"",1)}
   ${exBox("ex-method","Name the method","AO2",methods?`<ul class="xb-terms">${methods}</ul><p class="note">Name a method only to explain what it does here.</p>`:"",1)}
   ${exBox("ex-how","How it works","AO2",e.how?`<p>${cover(rich(e.how,{plain:true}))}</p>`:"",1)}
   ${exBox("ex-context","Context","AO3",e.context?`<p>${rich(e.context,{plain:true})}</p>`:"",2)}
   ${exBox("ex-arg","It helps prove","AO1",e.arg?`<p class="xb-claim">${cover(rich(e.arg,{plain:true}))}</p>`:"",1)}
   ${exBox("ex-chain","Link it up","AO1",chain,2)}
   ${exBox("ex-into","Into writing","AO1",e.into?`<button type="button" class="xb-rev" data-act="showModel" data-lab="Tap to compare with a model" aria-expanded="false"><span class="mono">Try it first</span> Turn your notes into two or three sentences. Then tap to compare with a model.</button><div class="xb-into" hidden><p class="lab">A model to adapt, not the only answer</p><p>${rich(e.into,{plain:true})}</p></div>`:"",2)}
   ${exBox("ex-stretch","Two readings, a word, a question","AO1",rv+w+st,3)}
  </div>
  ${EXL.length?fold("Five questions for any line",`<ol class="lenses">${EXL.map(x=>`<li class="lens-item"><b class="lens-n">${esc(x.lens)}</b> <span>${rich(x.ask||"",{plain:true})}</span></li>`).join("")}</ol>`,{cls:"ex-lenses"}):""}
  <div class="ex-notes"><label class="lab" for="${fid("ex."+id+".note")}">Your notes on this quotation</label>${ta("ex."+id+".note","What would you say about it in your own words?",3,"Your notes on this quotation")}</div>
  <div class="dlg-foot"><span class="row">${keepBtn(id)}<button type="button" class="btn" data-go="${q.act!=null&&ACTN(q.act)?"act."+q.act:"play"}">See it in ${esc(actLabel(q.act))}</button></span><span class="row">
   <button type="button" class="btn sm" data-act="exStep" data-q="${prev?prev.id:""}" ${prev?"":"disabled"} aria-label="Previous quotation">← Previous</button><button type="button" class="btn sm" data-act="exStep" data-q="${next?next.id:""}" ${next?"":"disabled"} aria-label="Next quotation">Next →</button></span></div>`}
function openExplode(id,opener){
  const q=QUOTE(id);if(!q||!q.ex){toast("There is nothing to look closer at here yet");return}
  const d=$("#dlg");V.exId=id;if(opener)V.exOpener=opener;d.innerHTML=exHTML(id);d.className="ex-dlg";d.dataset.who=q.who;d.dataset.actn=q.act;
  openDlg(d);d.scrollTop=0;const h=$("#ex-title");if(h)h.focus({preventScroll:true});
  try{const k="ex."+id;U.notes.seenEx=U.notes.seenEx||{};if(!U.notes.seenEx[id]){U.notes.seenEx[id]=1;saveSoon()}}catch(e){}
  try{eggCheckEx()}catch(e){}
}
function exRedraw(){const d=$("#dlg");if(d.open&&V.exId){const y=d.scrollTop;d.innerHTML=exHTML(V.exId);d.scrollTop=y}}
ACT.explode=b=>{openExplode(b.dataset.q,b)};
ACT.exGo=b=>{openExplode(b.dataset.q)};
ACT.exStep=b=>{if(b.dataset.q&&!b.disabled)openExplode(b.dataset.q)};
ACT.showModel=b=>{const m=b.nextElementSibling;m.hidden=!m.hidden;b.setAttribute("aria-expanded",String(!m.hidden));if(m.hidden)b.innerHTML=`<span class="mono">Try it first</span> Turn your notes into two or three sentences. Then tap to compare with a model.`;else b.innerHTML=`<span class="mono">Hide the model</span>`};
document.addEventListener("keydown",e=>{const d=$("#dlg");if(!d||!d.open||/input|textarea|select/i.test(document.activeElement.tagName))return;
  if(e.key==="ArrowRight"||e.key==="ArrowLeft"){const bs=$$('#dlg [data-act="exStep"]');const t=e.key==="ArrowRight"?bs[1]:bs[0];if(t&&!t.disabled){e.preventDefault();ACT.exStep(t)}}});
/* dialogs close on a click on their backdrop; focus goes back to what opened them */
["dlg","sdlg","edlg"].forEach(id=>{const d=document.getElementById(id);if(!d)return;
  d.addEventListener("click",e=>{if(e.target!==d)return;const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()});
  d.addEventListener("close",()=>{if(id==="dlg"){V.exId=null;const o=V.exOpener;V.exOpener=null;if(o&&o.isConnected&&o.getClientRects().length)try{o.focus()}catch(e){}}})});
