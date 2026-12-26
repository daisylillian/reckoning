/* ================= THE RUNNING ORDER =================
   Classroom: the boards for one lesson, in the teacher's own order, drawn as the row of cue lights a stage manager works from. Each board stays
   as it was left, so a lesson can be set up beforehand. While the board on show is in the order, Board mode's arrows (and a clicker) follow it:
   the covered answers first, then any steps the board has, then the next board. Kept as a list of board names in U.notes.running. */
const RO_MIN={donow:5,gas:6,word:8,dip:5,cold:5,hinge:4,quote:5,explode:10,argue:10,freeze:10,rehearse:6,debate:10,stairs:10,minute:5,stand:8,kind:6,chain:5,bingo:12,pastq:5,model:10,grade:6,exit:4,timer:5};
const RO_READY=[["What do we remember?",["donow","gas","dip","hinge","exit"]],["One line, closely",["cold","quote","explode","argue","exit"]],["Talk it through",["hinge","stand","debate","minute","exit"]],["Ready to write",["donow","pastq","model","grade","exit"]]];
const roName=k=>(BOARDS.find(x=>x[0]===k)||["",""])[1];
function roList(){const l=nb("running");return Array.isArray(l)?l.filter((k,i)=>roName(k)&&l.indexOf(k)===i):[]}
const roMins=l=>l.reduce((a,k)=>a+(RO_MIN[k]||5),0);
/* the place of the board on show, or -1 when it is not in the order */
const roAt=()=>roList().indexOf(V.cls);
function roStep(d){const l=roList(),n=roAt()+d;if(n<0||n>=l.length)return toast(n<0?"This is the first board.":"That was the last board in the order.");V.cls=l[n];rerender()}
function roStrip(){const l=roList(),at=roAt();
  if(!l.length)return `<div class="ro ro-0"><p><b class="ro-h">Running order</b> Line up the boards for a lesson, then move through them with the arrow keys or a clicker.</p><div class="row"><button type="button" class="btn sm" data-act="roAdd">Begin with ${esc(roName(V.cls))}</button>${RO_READY.map(([t,ks],i)=>`<button type="button" class="link" data-act="roReady" data-i="${i}" title="${esc(ks.map(roName).join(", "))}">${t}</button>`).join("")}</div></div>`;
  return `<section class="ro" aria-label="Running order"><div class="ro-top"><b class="ro-h">Running order</b><small>about ${roMins(l)} minutes</small><button type="button" class="link" data-act="roClear">Clear</button></div>
  <ol class="ro-l">${l.map((k,i)=>`<li class="${at<0?"":i<at?"done":i===at?"now":i===at+1?"next":""}"><button type="button" data-act="roGo" data-k="${k}"${i===at?' aria-current="step"':""}><i aria-hidden="true"></i><b>${esc(roName(k))}</b><small>${RO_MIN[k]||5} min</small></button></li>`).join("")}</ol>
  <div class="row ro-t">${at<0?`<button type="button" class="btn sm" data-act="roAdd"${l.length>9?" disabled":""}>Add ${esc(roName(V.cls))}</button>`:`<button type="button" class="btn sm" data-act="roMove" data-v="-1"${at?"":" disabled"}>Earlier</button><button type="button" class="btn sm" data-act="roMove" data-v="1"${at<l.length-1?"":" disabled"}>Later</button><button type="button" class="btn sm" data-act="roOut">Take out ${esc(roName(V.cls))}</button>`}<button type="button" class="btn sm pri" data-act="roRun">Run it from the start</button></div></section>`}
/* in Board mode: where the lesson has got to, and what is coming */
function roBar(){const l=roList(),at=roAt();return at<0?"":`<p class="ro-bar"><span class="ro-dots" aria-hidden="true">${l.map((_,i)=>`<i class="${i<at?"done":i===at?"now":""}"></i>`).join("")}</span><span>${at+1} of ${l.length}</span>${l[at+1]?`<small>Next: ${esc(roName(l[at+1]))}</small>`:""}</p>`}
const roSet=(l,f)=>{nbSet("running",l);rerender();const e=$(f);if(e&&!e.disabled)e.focus({preventScroll:true})};
ACT.roAdd=()=>{const l=roList();if(!l.includes(V.cls))roSet(l.concat(V.cls),`.ro-l [data-k="${V.cls}"]`)};
ACT.roReady=b=>{const l=RO_READY[+b.dataset.i][1];V.cls=l[0];roSet(l.slice(),".ro-l button")};
ACT.roGo=b=>{V.cls=b.dataset.k;rerender();const e=$(`.ro-l [data-k="${V.cls}"]`);if(e)e.focus({preventScroll:true})};
ACT.roMove=b=>{const l=roList(),i=roAt(),n=i+ +b.dataset.v;if(i<0||n<0||n>=l.length)return;[l[i],l[n]]=[l[n],l[i]];roSet(l,`.ro-t [data-v="${b.dataset.v}"]`)};
ACT.roOut=()=>{const l=roList(),i=roAt();if(i<0)return;V.roWas=l.slice();l.splice(i,1);roSet(l,'.ro [data-act="roAdd"]');toastUndo(`${roName(V.cls)} is out of the order.`,"roBack")};
ACT.roClear=()=>{V.roWas=roList();roSet([],'.ro [data-act="roAdd"]');toastUndo("The order is cleared.","roBack")};
ACT.roBack=()=>{if(V.roWas)roSet(V.roWas,".ro-l button")};
ACT.roRun=()=>{V.cls=roList()[0];rerender();if(!bdOn())ACT.clsBoardMode()};
