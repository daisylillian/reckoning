/* ================= THE WIRELESS =================
   "Read this page to me": the browser's own voice reads any page, a sentence at a time, with the sentence tinted and the word lit as it is
   said (CSS highlights, so nothing in the page changes). The list of what to read is made afresh from the page at every step, so opening a
   section or answering a question while it reads is fine. It leaves out controls, pictures, closed sections and anything still covered.
   Tap a paragraph while it is on and it goes on from there. The pace is S.rate, an old setting; nothing else is kept. */
const WL={on:false,play:false,cur:null,s:0,turn:0,hand:0,key:""};
const wlCan=()=>"speechSynthesis" in window&&"SpeechSynthesisUtterance" in window;
const WL_SKIP="svg,nav,sup,.kick,.btn,textarea,input,select,label,script,style,[aria-hidden=true],[hidden],.sr,.chip,.badge,.otp,.pn-all,.pn-n,.q-actions,.seg,.wl-go,.act-bar,.ribbon,.sdir,.qf-count,.cover:not(.shown),.runfoot";
const WL_PACE=[[.75,"Slow"],[.95,"Steady"],[1.15,"Quick"]];
const wlPace=()=>Math.max(0,WL_PACE.findIndex(r=>r[0]===(+S.rate||.95)));
/* is this piece of text on show, and meant to be read? A button is read when it is a line of the play, a card, or part of a sentence */
function wlReads(t,root){
  for(let e=t.parentElement;e&&e!==root;e=e.parentElement){
    if(e.matches(WL_SKIP)||(S.recall&&e.matches(".kw:not(.shown)")))return false;
    if(e.tagName==="BUTTON"&&!e.matches(".qchip,.pc-main,.opt")){const p=e.closest("p,li,dd,blockquote,figcaption,td,h3,h4");if(!p||p.matches(".row")||p.textContent.trim().length<e.textContent.trim().length+12)return false}
    if(e.tagName==="DETAILS"&&!e.open){const s=e.querySelector(":scope>summary");if(!s||!s.contains(t))return false}}
  const p=t.parentElement;return p.getClientRects().length>0&&getComputedStyle(p).visibility!=="hidden"}
/* the page as paragraphs: {el, text, at:[[node, offset] for each letter of text]} */
function wlGather(){
  const root=$("#main .view");if(!root)return [];const out=[],inline=new Map();let g=null,n;
  const block=x=>{let e=x.parentElement;for(;e&&e!==root;e=e.parentElement){if(!inline.has(e))inline.set(e,/^(inline|contents)/.test(getComputedStyle(e).display)&&!e.matches(".opt"));if(!inline.get(e))break}return e||root};
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  while(n=w.nextNode()){
    if(!/\S/.test(n.data)){if(g&&g.text&&!/\s$/.test(g.text)){g.text+=" ";g.at.push([n,0])}continue}
    if(!wlReads(n,root))continue;const b=block(n);if(!g||g.el!==b){g={el:b,text:"",at:[]};out.push(g)}
    for(let i=0;i<n.data.length;i++){const sp=/\s/.test(n.data[i]);if(sp&&(!g.text||/\s$/.test(g.text)))continue;g.text+=sp?" ":n.data[i];g.at.push([n,i])}}
  const L=out.filter(x=>/[\p{L}\d]/u.test(x.text)),h=L.findIndex(x=>x.el.matches(".h2"));return h>0?L.slice(h):L}
/* sentences, with where each begins. A very long one is cut at a comma, because some voices stop after a quarter of a minute */
function wlSentences(t){const out=[],re=/(?:[^.!?]|\.(?=\d))+(?:[.!?]+[”’)]*|$)\s*/g;let m;
  while(m=re.exec(t)){let s=m[0],a=m.index;const last=out[out.length-1];if(last&&/\b(?:Mr|Mrs|Dr|St|J|B)\.\s*$/.test(last.t)){last.t+=s;continue}
    while(s.length>240){const k=s.slice(0,240).search(/[;,:–][^;,:–]*$/);if(k<60)break;out.push({t:s.slice(0,k+1),a});s=s.slice(k+1);a+=k+1}
    out.push({t:s,a})}
  return out.filter(x=>/[\p{L}\d]/u.test(x.t))}
const wlFind=L=>{const c=WL.cur;if(!c)return 0;for(const same of [x=>x.el===c.el&&x.text===c.text,x=>x.text===c.text,x=>x.el===c.el]){const i=L.findIndex(same);if(i>=0)return i}return Math.min(c.i,L.length-1)};
/* light letters a to b of a paragraph; false where the browser has no highlights, and then the whole paragraph is tinted */
function wlLight(name,g,a,b){try{if(!CSS.highlights)return false;if(!g){CSS.highlights.delete(name);return true}
  const A=g.at[a],B=g.at[Math.min(b,g.at.length)-1];if(!A||!B||!A[0].isConnected)return true;
  const r=document.createRange();r.setStart(A[0],Math.min(A[1],A[0].length));r.setEnd(B[0],Math.min(B[1]+1,B[0].length));CSS.highlights.set(name,new Highlight(r));return r}catch(e){return false}}
const wlDark=()=>{wlLight("wl-s");wlLight("wl-w");$$(".wl-on").forEach(e=>e.classList.remove("wl-on"))};
const wlQuiet=()=>{WL.turn++;try{speechSynthesis.cancel()}catch(e){}};
const wlStill=()=>S.calm||matchMedia("(prefers-reduced-motion:reduce)").matches;
function wlSay(){
  wlQuiet();const L=wlGather();if(!L.length)return wlStop();
  const i=wlFind(L),g=L[i],ss=wlSentences(g.text),turn=WL.turn;WL.cur={el:g.el,text:g.text,i};WL.s=Math.min(WL.s,ss.length-1);wlBar(i,L.length);
  const s=ss[WL.s];wlDark();const r=wlLight("wl-s",g,s.a,s.a+s.t.trimEnd().length);if(!r)g.el.classList.add("wl-on");
  if(Date.now()-WL.hand>3500){const q=(r&&r.getBoundingClientRect?r:g.el).getBoundingClientRect();if(q.top<110||q.bottom>innerHeight-150)scrollTo({top:scrollY+q.top-innerHeight*.3,behavior:wlStill()?"auto":"smooth"})}
  if(!WL.play)return;
  const u=new SpeechSynthesisUtterance(s.t.replace(/_{2,}/g,m=>"blank".padEnd(m.length)).replace(/[·›→←◆✓✗]/g,","));u.lang="en-GB";u.rate=+S.rate||.95;
  u.onboundary=e=>{if(turn!==WL.turn||(e.name&&e.name!=="word"))return;const w=/^\S+/.exec(s.t.slice(e.charIndex));if(w)wlLight("wl-w",g,s.a+e.charIndex,s.a+e.charIndex+(e.charLength||w[0].length))};
  u.onend=()=>{if(turn!==WL.turn)return;if(WL.s<ss.length-1){WL.s++;wlSay()}else wlStep(1)};
  u.onerror=e=>{if(turn!==WL.turn||/cancel|interrupt/.test(e.error||""))return;WL.play=false;wlBar(i,L.length);toast("This browser could not read that aloud. Check that the sound is on, or try another browser.")};
  WL.u=u;speechSynthesis.speak(u)}
function wlStep(d){const L=wlGather(),i=wlFind(L)+d,g=L[Math.max(0,i)];if(i>=L.length)return wlStop(true);if(!g)return wlStop();WL.cur={el:g.el,text:g.text,i:Math.max(0,i)};WL.s=0;wlSay()}
const wlStart=()=>{if(!wlCan())return;Object.assign(WL,{on:true,play:true,cur:null,s:0,hand:0,key:LASTKEY});wlSay()};
function wlStop(end){const was=WL.on,bar=$("#wl"),go=$("#main .wl-go");wlQuiet();WL.on=WL.play=false;WL.cur=null;wlDark();
  if(bar){const had=bar.contains(document.activeElement);bar.hidden=true;if(had&&go)go.focus({preventScroll:true})}
  wlMark();if(end&&was)toast("That is the end of the page.")}
const wlMark=()=>$$("#main .wl-go").forEach(b=>{b.setAttribute("aria-pressed",String(WL.on));$("span",b).textContent=WL.on?"Stop reading":"Read this page to me"});
/* the set and its buttons, at the foot of the window */
function wlBar(i,n){let e=$("#wl");
  if(!e){e=document.createElement("div");e.id="wl";e.className="wl";e.setAttribute("role","group");e.setAttribute("aria-label","Reading this page aloud");
    e.innerHTML=`<div class="wl-p">${ART.wireless||""}</div><div class="wl-in"><p class="wl-t"><b></b><span></span></p><div class="wl-r"><button type="button" class="wl-main" data-wl="play"></button><button type="button" data-wl="back" aria-label="Back a paragraph"><i aria-hidden="true">◀</i><span> Back</span></button><button type="button" data-wl="next" aria-label="Next paragraph"><span>Next </span><i aria-hidden="true">▶</i></button><button type="button" data-wl="rate"><span>Pace: </span><b></b></button><button type="button" data-wl="stop">Stop</button></div></div>`;
    e.addEventListener("click",x=>{const b=x.target.closest("[data-wl]");if(!b)return;x.stopPropagation();const k=b.dataset.wl;WL.hand=0;
      if(k==="stop")return wlStop();if(k==="next")return wlStep(1);if(k==="back"){if(WL.s>0){WL.s=0;return wlSay()}return wlStep(-1)}
      if(k==="rate"){S.rate=WL_PACE[(wlPace()+1)%3][0];saveSoon()}else WL.play=!WL.play;
      wlSay()});
    document.body.append(e)}
  e.hidden=false;e.classList.toggle("on",WL.play);e.style.setProperty("--n",n>1?(i/(n-1)).toFixed(3):0);
  const put=(q,t)=>{const x=$(q,e);if(x.textContent!==t)x.textContent=t};
  put(".wl-t b",WL.play?"On the air":"Paused");put(".wl-t span",`Part ${i+1} of ${n}. Tap a paragraph to hear it.`);put('[data-wl="play"]',WL.play?"Pause":"Go on");put('[data-wl="rate"] b',WL_PACE[wlPace()][1]);wlMark()}
ACT.wlGo=()=>{WL.on?wlStop():wlStart()};
{const _say=ACT.sbSay;ACT.sbSay=b=>{if(WL.on)wlStop();_say(b)};
 /* a button at the head of every page of reading. Leaving the page stops it; the same page drawn again does not */
 const _crumbs=crumbs;crumbs=function(r){_crumbs(r);if(WL.on&&WL.key!==r.key)wlStop();
  if(!wlCan()||/^(home|games|classroom|help|write)$/.test(r.v)||(r.v==="askme"&&r.a))return;const h=$("#main .head");if(!h||$(".wl-go",h))return;
  const b=document.createElement("button");b.type="button";b.className="wl-go";b.dataset.act="wlGo";b.setAttribute("aria-pressed",String(WL.on));b.innerHTML=(ART.wave||"")+`<span>${WL.on?"Stop reading":"Read this page to me"}</span>`;(matchMedia("(min-width:1101px)").matches&&$(".kick",h)||h).append(b)};
 for(const k of ["wheel","touchmove"])addEventListener(k,()=>{WL.hand=Date.now()},{passive:true});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&WL.on&&!$("dialog[open]"))wlStop()});
 addEventListener("pagehide",()=>{if(WL.on)wlStop()});
 document.addEventListener("click",e=>{const t=e.target;if(!WL.on||!(t instanceof Element)||!t.closest("#main")||t.closest("button,a,summary,input,textarea,select,label,[role=button],#main [data-act],#main [data-go]")||String(getSelection()))return;
  const g=wlGather().find(x=>x.el===t||(x.el!==$("#main .view")&&x.el.contains(t))||(t.matches("li,p,blockquote,td,dd")&&t.contains(x.el)));if(!g)return;
  Object.assign(WL,{cur:{el:g.el,text:g.text,i:0},s:0,hand:0,play:true});wlSay()})}
