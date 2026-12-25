/* ================= WHAT KIND OF PLAY IS IT? =================
   #kind and #kind.<id>: a playbill for each kind of play that An Inspector Calls borrows from. The pupil says which of four expectations Priestley
   keeps and which he changes; the bill fills in as they decide (a changed one is ruled through in red). Then a line about why, kept in
   U.notes.kind_text.<id>. At Stretch, what reviewers wrote: agree or not (U.notes.said.<id>, 1 agree, 2 not), and the lines on each side.
   Content: KINDS and SAID in src/content/kinds.js. Also a Classroom board. */
const KI=typeof KINDS!=="undefined"?KINDS:[],SAY=typeof SAID!=="undefined"?SAID:[];
TABOF.kind="play";SECTION.kind="play";PAGE_TITLES.kind="What kind of play is it?";
{const _p=SUB.play;SUB.play=()=>_p().concat(KI.length?[["kind","What kind of play?"]]:[])}
const kiSeen=()=>KI.filter(k=>k.d<=S.show),kiSt=id=>{const g=gstate("kind",()=>({}));return g[id]=g[id]||[]};
/* the playbill: a sheet of letterpress, one line for each expectation */
const kiBill=k=>{const st=kiSt(k.id),done=st.filter(x=>x!=null).length===k.ex.length;
  return `<div class="kb-bill"><p class="kb-top">Tonight, at the Birlings’</p><p class="kb-name">An Inspector<br>Calls</p><span class="kb-pic" aria-hidden="true">${ART.symbol&&ART.symbol[k.sym]||""}</span><p class="kb-kind">${esc(k.name)}</p><p class="kb-sub">${esc(k.bill)}</p>
   <ul>${k.ex.map((x,i)=>`<li class="${st[i]==null?"":x.keep?"kept":"cut"}">${st[i]==null?`<span class="kb-gap" aria-label="Not decided yet"></span>`:`<span>${esc(x.t)}</span>`}</li>`).join("")}</ul>
   <p class="kb-foot">${done?`Priestley keeps ${k.ex.filter(x=>x.keep).length} of the ${k.ex.length} and changes the rest`:"Which of these will the audience get?"}</p></div>`};
const kiAsk=(k,board)=>{const st=kiSt(k.id);
  return `<ol class="kb-ex">${k.ex.map((x,i)=>{const got=st[i],right=got===(x.keep?1:0);
    return `<li class="${got==null?"":"done"}"><p class="kb-t">${esc(x.t)}</p>${got==null?`<div class="row"><button type="button" class="btn sm" data-act="kiPick" data-k="${k.id}" data-i="${i}" data-v="1">Priestley does this</button><button type="button" class="btn sm" data-act="kiPick" data-k="${k.id}" data-i="${i}" data-v="0">Priestley changes this</button></div>`
      :`<p class="kb-why"><b>${right?"Yes.":"Look again."} ${x.keep?"He does this.":"He changes this."}</b> ${rich(x.why,board?{plain:true}:undefined)}</p>`}</li>`}).join("")}</ol>`};
const kiHTML=(id,board)=>{const list=board?KI:kiSeen(),k=list.find(x=>x.id===id)||list[0],st=kiSt(k.id),done=st.filter(x=>x!=null).length===k.ex.length;
  return `<nav class="kb-tabs" aria-label="Kinds of play">${list.map(x=>`<button type="button" data-act="${board?"kiBoard":"kiGo"}" data-k="${x.id}" aria-pressed="${x===k}"><span aria-hidden="true">${ART.symbol&&ART.symbol[x.sym]||""}</span>${esc(x.name.replace(/^An? /,"").replace(/^./,c=>c.toUpperCase()))}</button>`).join("")}</nav>
  <div class="kb-two">${kiBill(k)}<div class="kb-side"><h3 class="kb-h">${esc(k.name)}</h3><p class="kb-what">${esc(k.what)}</p>${kiAsk(k,board)}
   ${done&&!board?`<div class="kb-end"><p class="kb-q">Why might Priestley have changed what he changed?</p>${ta("notes.kind_text."+k.id,k.from,3,"Your sentence")}<details class="kb-see"><summary>See one way to say it</summary><p>${esc(k.claim)}</p><p class="kb-lines">${k.use.map(q=>qchip(q)).join(" ")}</p></details></div>`:""}</div></div>`};
const kiSaid=()=>SAY.length?panel("said","What reviewers wrote",`<p>You do not need reviewers in the exam. They are here to argue with. Decide what you think first, then use the lines to prove it.</p>
  <div class="kb-said">${SAY.map(s=>{const v=nb("said."+s.id);return `<article class="kb-cut"><blockquote>“${esc(s.words)}”</blockquote><p class="kb-by">${esc(s.who)}, <i>${esc(s.where)}</i></p><p>${esc(s.plain)}</p>
   <div class="row" role="group" aria-label="What do you think?"><button type="button" class="btn sm" data-act="kiSay" data-k="${s.id}" data-v="1" aria-pressed="${v===1}">I agree</button><button type="button" class="btn sm" data-act="kiSay" data-k="${s.id}" data-v="2" aria-pressed="${v===2}">I don’t agree</button></div>
   ${v?`<p class="kb-lab">Lines that help you</p><p class="kb-lines">${(v===1?s.yes:s.no).map(q=>qchip(q)).join(" ")}</p><p class="kb-lab">Lines you will have to answer</p><p class="kb-lines">${(v===1?s.no:s.yes).map(q=>qchip(q)).join(" ")}</p><p class="kb-push">${esc(s.ask)}</p>${ta("notes.said_text."+s.id,v===1?"I agree, because…":"I don’t agree, because…",2,"Your answer to "+s.who)}`:""}</article>`}).join("")}</div>`,{d:3}):"";
VIEWS.kind=a=>KI.length?`${head("The play","What kind of play is it?","Priestley borrows from several kinds of play, and changes each of them. Pick one and decide what he keeps.")}
  <section class="panel flat kb">${kiHTML(a)}</section>${kiSaid()}
  ${nextStep([["Pink or hard?","How the lighting tells the story.",`data-go="games.pink"`],["Direct it","Make the choices yourself: light, sound and where people stand.",`data-go="games.direct"`]])}`:empty("Not written yet","Try the acts.");
ACT.kiGo=b=>go("kind."+b.dataset.k);
ACT.kiPick=b=>{const st=kiSt(b.dataset.k),k=KI.find(x=>x.id===b.dataset.k),i=+b.dataset.i;st[i]=+b.dataset.v;if(st[i]===(k.ex[i].keep?1:0)&&st.filter(x=>x!=null).length===k.ex.length&&k.ex.every((x,j)=>st[j]===(x.keep?1:0)))toastQ("right");rerender()};
ACT.kiSay=b=>{nbSet("said."+b.dataset.k,+b.dataset.v);rerender()};
let KIB="detective";ACT.kiBoard=b=>{KIB=b.dataset.k;rerender()};
