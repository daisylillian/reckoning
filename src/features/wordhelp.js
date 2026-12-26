/* ================= WORD HELP =================
   The first time a hard word comes up on a page it has a fine dotted line under it; press it for a plain meaning, to hear it, or to keep it
   in My notebook. Words: PLAIN (src/content/plainwords.js) and the one-word names in the glossary. Settings turns it off (S.words).
   It only wraps text that is already on the page, never text inside a button, a heading, a drawing, a field or a sheet to print, and not
   while a game or a covered answer would be given away. */
const WH={};
if(typeof PLAIN!=="undefined")arr(PLAIN).forEach(([w,m])=>(/ state$/.test(w)?[w]:w.split(" ")).forEach(x=>{WH[x]={w:x,m}}));
Object.keys(TRM).forEach(k=>{const t=TERM(k);if(t&&t.term&&/^[a-z]{7,}$/.test(t.term)&&t.def&&!WH[t.term]&&!["lighting","staging","address","repetition","contrast","listing","punctuation","interruption","structure","absence","pronoun"].includes(t.term))WH[t.term]={w:t.term,m:t.def.split(/(?<=[.!?])\s/)[0],id:k}});
const WH_RE=new RegExp("(?<![\\p{L}’'-])("+Object.keys(WH).sort((a,b)=>b.length-a.length).join("|")+")(?![\\p{L}’'-])","iu");
const WH_NOT="button,summary,a,h1,h2,h3,h4,label,svg,textarea,select,.wh,.cover,.ps-sheet,.org-print,.nextstep,.sdir,.head,.gl-item,.ln-card,.lot-strips,.rd,.panel.flat.rd,.note,.subnav";
function wordHelp(box){
  if(!box||S.words===false||!Object.keys(WH).length)return;const seen=new Set(),list=[],w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.data.length>5&&WH_RE.test(n.data)?1:2});
  while(w.nextNode())list.push(w.currentNode);
  list.forEach(n=>{let at=n;if(!n.parentElement||!n.parentElement.closest("p,li,dd,td")||n.parentElement.closest(WH_NOT))return;
    for(let k=0;k<3;k++){const m=at.data.match(WH_RE);if(!m)return;const key=m[1].toLowerCase(),hit=at.splitText(m.index),rest=hit.splitText(m[1].length),e=WH[key];
      if(!seen.has(e.m)){seen.add(e.m);const s=document.createElement("span");s.className="wh";s.tabIndex=0;s.setAttribute("role","button");s.setAttribute("aria-haspopup","dialog");s.dataset.act="wordHelp";s.dataset.w=key;hit.replaceWith(s);s.append(hit)}
      at=rest}})}
let WH_AT=null;
const whClose=back=>{const p=$("#whp");if(p)p.remove();if(WH_AT){WH_AT.removeAttribute("aria-expanded");if(back)WH_AT.focus({preventScroll:true});WH_AT=null}};
ACT.wordHelp=b=>{const was=WH_AT===b;whClose();if(was)return;const e=WH[b.dataset.w];if(!e)return;WH_AT=b;b.setAttribute("aria-expanded","true");
  const p=document.createElement("div"),has=U.words.some(x=>x.w.toLowerCase()===e.w);p.id="whp";p.className="whp";p.setAttribute("role","dialog");p.setAttribute("aria-label","What "+e.w+" means");
  p.innerHTML=`<p><b>${esc(b.textContent)}</b> ${esc(e.m)}</p><p class="row">${sbSay(e.w)}<button type="button" class="btn sm" data-act="whKeep" data-w="${esc(e.w)}" data-m="${esc(e.m)}"${has?" disabled":""}>${has?"In your notebook":"Keep it"}</button><button type="button" class="btn sm" data-act="whShut">Close</button></p>`;
  const host=b.closest("dialog")||document.body;host.append(p);
  const r=b.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight,low=r.bottom+h+12>innerHeight&&r.top>h+12,fix=host!==document.body,x=Math.max(10,Math.min(innerWidth-w-10,r.left+r.width/2-w/2)),y=low?r.top-h-8:r.bottom+8;
  p.style.left=x+"px";p.style.top=y+"px";if(!fix){p.style.position="absolute";p.style.left=x+scrollX+"px";p.style.top=y+scrollY+"px"}
  $("button",p).focus({preventScroll:true})};
ACT.whKeep=b=>{ACT.addWord(b);whClose(true)};ACT.whShut=()=>whClose(true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#whp")){e.preventDefault();e.stopPropagation();whClose(true)}},true);
document.addEventListener("click",e=>{if($("#whp")&&!e.target.closest("#whp,.wh"))whClose()});
