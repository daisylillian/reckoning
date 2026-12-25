/* ================= SECRETS: Edna’s list =================
   The content (EDNA) says which secrets exist: {id, riddle, how (a mechanic id), arg, hint, qid?, reveal}. The engine implements the mechanics:
     type            arg is the word, typed anywhere on the page (not in a box) or into Search and Enter. Several words: arg "a|b"
     bell3           tap the doorbell in the masthead arg times (3); the first ring ever also changes the lighting
     ring-return     take Sheila’s ring on her page, hand it back on Gerald’s page
     photo-each      take the Inspector’s photograph on the People page, show it to each of the five he questions
     phone-last      the telephone rings once every other secret is found; answer it
     edna-corner     Edna comes into the drawing room in the masthead with the tray, a few pages into a visit; tap her
     dim             tap the lamp on the title page: the lighting dims gently and comes back (older content may still say flicker)
     morning         in Settings switch Morning on, then off
     hold-eva        press and hold Eva’s empty mount on her page (about a second and a half; Enter or Space held works too)
     props-all       tap the prop line on arg (6) different people’s pages
     tap             tap the thing named in arg: brand, footer, crest, lamp, glass, hat, bell, prop.<person>, mount.<person>, q.<quote id>, title.<route>
     visit           open the page named in arg (a route key such as act.end)
     look            open Look closer on the quotation named in arg (a quote id)
     evening         open the page after six in the evening
     ledger-equal    in the Responsibility ledger, give everyone the same share and read it two ways
     perfect-who     get every line right in Who said it?
     direct-all      make every choice in Direct it
     quiz-ins        in Which character are you?, lean towards the Inspector
     konami          the Konami code on the keyboard (up up down down left right left right B A): the company take a bow
   Older forms still work: type:<words>, tap:<target>, visit:<route>, look:<quote id>, evening, and an entry with word/words/target.
   Tap targets: brand, footer, lamp, bell, prop.<person>, mount.<person>, q.<quote id>, title.<route>. Found ids are kept in U.eggs. */
const EGG_HINTS={type:"A word. You can type it anywhere on the page, or into Search and press Enter.",doorbell:"Something at the top of the page wants ringing, more than once.",ring:"A ring belongs to one person and should go back to another.",photo:"The Inspector has something to show everyone he questions.",telephone:"Not yet. Find everything else first, then listen.",hold:"Some things on a page only answer if you stay with them.",props:"Objects on the pages of the people. Not all of them are needed.",corner:"Wander about the pages for a while. Somebody may look in.",tap:"Something on a page can be tapped: a name, a prop, a line, a mount.",visit:"There is a page you have not opened yet.",look:"One line is worth looking closer at.",morning:"It depends on when you open the page.",evening:"It depends on when you open the page.","ledger-equal":"Share the blame out fairly, then read it two ways.","perfect-who":"A game of names, played perfectly.","direct-all":"A director has a lot of decisions to make. Make all of them.","quiz-ins":"One character is never on offer. Lean towards him anyway.",dim:"The lamp on the title page is there to be touched."};
const EGG_IDS={"konami":"konami","ledger-equal":"ledger-equal","perfect-who":"perfect-who","direct-all":"direct-all","quiz-ins":"quiz-ins","bell3":"doorbell","ring-return":"ring","photo-each":"photo","phone-last":"telephone","edna-corner":"corner","morning":"morning","hold-eva":"hold","props-all":"props"};
function eggMech(e){
  const how=String(e.how||"").trim(),low=how.toLowerCase();let m;
  const words=arr(e.words||e.word).map(String);
  if(words.length)return {mech:"type",words};
  if(low==="type"&&e.arg!=null&&String(e.arg).trim()!=="")return {mech:"type",words:String(e.arg).split("|").map(s=>s.trim()).filter(Boolean)};
  if(low==="dim"||low==="flicker")return {mech:"tap",target:"lamp"};
  if(low==="tap"&&e.arg)return {mech:"tap",target:String(e.arg)};
  if(low==="visit"&&e.arg)return {mech:"visit",target:String(e.arg)};
  if(low==="look"&&e.arg)return {mech:"look",target:String(e.arg)};
  if(low==="evening")return {mech:"evening"};
  if(EGG_IDS[low]){const need=parseInt(e.arg,10);return Object.assign({mech:EGG_IDS[low]},need>0?{need}:{})}
  if((m=how.match(/^(?:type[d]?|word|say)\s*[:=]\s*(.+)$/i)))return {mech:"type",words:m[1].split("|").map(s=>s.trim().replace(/^["“‘']|["”’']$/g,"")).filter(Boolean)};
  if((m=how.match(/^tap\s*[:=]\s*(.+)$/i)))return {mech:"tap",target:m[1].trim()};
  if(e.target&&/tap|click|touch|press|find/i.test(low||"tap"))return {mech:"tap",target:String(e.target)};
  if((m=how.match(/^visit\s*[:=]\s*(.+)$/i)))return {mech:"visit",target:m[1].trim()};
  if((m=how.match(/^(?:look|explode|lens)\s*[:=]\s*(\w+)$/i)))return {mech:"look",target:m[1]};
  if(/typ|search|word|say/.test(low)&&!/doorbell|photo|telephone/.test(low)){const q=how.match(/["“‘']([^"”’']+)["”’']/)||how.match(/[:=]\s*(.+)$/);if(q)return {mech:"type",words:q[1].split("|").map(s=>s.trim()).filter(Boolean)}}
  if(/doorbell|door bell|bell/.test(low))return {mech:"doorbell"};
  if(/\bring\b|ring returned|return the ring/.test(low))return {mech:"ring"};
  if(/photo/.test(low))return {mech:"photo"};
  if(/telephone|phone/.test(low))return {mech:"telephone"};
  if(/corner|peek|appears/.test(low))return {mech:"corner"};
  if(/dim|flicker|lamp|light/.test(low))return {mech:"tap",target:"lamp"};
  if(/morning/.test(low))return {mech:"morning"};
  if(/evening/.test(low))return {mech:"evening"};
  return {mech:"type",words:[String(e.id||"")]}
}
/* how a secret is found, in words, for Teachers */
function eggHowText(e){const n=e.need;
  switch(e.mech){
   case "type":return "type “"+arr(e.words).join("” or “")+"” anywhere on the page, or into Search";
   case "doorbell":return "tap the doorbell "+(n||3)+" times";
   case "ring":return "take Sheila’s ring on her page and hand it back on Gerald’s page";
   case "photo":return "take the Inspector’s photograph on the People page and show it to each of the five";
   case "telephone":return "find every other secret, then answer the telephone";
   case "corner":return "wait for Edna to come into the drawing room at the top of the page, then tap her";
   case "hold":return "press and hold Eva’s empty frame on her page";
   case "props":return "tap the prop line on "+(n||"each")+" different people’s pages";
   case "morning":return "in Settings, switch Morning on, then off again";
   case "evening":return "open the page after six in the evening";
   case "konami":return "press up, up, down, down, left, right, left, right, B, A";
   case "ledger-equal":return "give everyone the same share in the Responsibility ledger, then press Read it two ways";
   case "perfect-who":return "get all eight right in Who said it?";
   case "direct-all":return "make all six choices in Direct it";
   case "quiz-ins":return "lean every answer towards the Inspector in Which character are you?";
   case "tap":return e.target==="lamp"?"tap the lamp on the title page":"tap “"+e.target+"”";
   case "visit":return "open the page “"+e.target+"”";
   case "look":return "open Look closer on “"+e.target+"”";
   default:return String(e.how||e.mech||"")}}
const EGGS=EDL.filter(e=>e&&e.id).map(e=>Object.assign({},e,eggMech(e)));
const eggDo=(mech,quiet)=>EGGS.filter(e=>e.mech===mech&&!eggFound(e.id)).forEach(e=>eggFind(e,quiet));
const eggHas=mech=>EGGS.some(e=>e.mech===mech);
const eggFound=id=>U.eggs.includes(id);
const eggNorm=s=>String(s).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9 ]+/g," ").replace(/\s+/g," ").trim();
const eggsLeft=()=>EGGS.filter(e=>!eggFound(e.id));
/* a found secret: no big pop-up. The thing you found gives a soft gilt ripple where it is, and Edna's calling card slides
   in at the foot of the page with the secret and a way to look closer. It waits while the pointer is over it and goes by
   itself; nothing flashes. The full riddle and reveal stay on Edna's list. */
let EGGT=null,EGGAT=0;
function eggPop(el){if(!el||!el.isConnected)return;el.classList.remove("egg-pop");void el.offsetWidth;el.classList.add("egg-pop");setTimeout(()=>el.classList.remove("egg-pop"),2400)}
function eggReveal(e,quiet){
  const c=$("#eggcard");if(!c)return;const q=e.qid&&QUOTE(e.qid);
  c.innerHTML=`<span class="ec-art" aria-hidden="true">${art("ednaCard")}</span><div class="ec-body"><p class="ec-top">Secret found · ${U.eggs.length} of ${EGGS.length} on Edna’s list</p><h3 class="ec-h">${esc(e.riddle||"You found one.")}</h3><p class="ec-t">${rich(e.reveal||"")}</p>
   <p class="ec-row">${q?`<button type="button" class="btn sm" data-act="explode" data-q="${q.id}">Look closer</button>`:""}<button type="button" class="btn sm" data-go="edna">Her list</button></p></div><button type="button" class="x ec-x" data-act="closeE" aria-label="Put the card away">×</button>`;
  c.hidden=false;c.classList.remove("in");void c.offsetWidth;c.classList.add("in");EGGAT=Date.now();
  clearTimeout(EGGT);const go=()=>{EGGT=setTimeout(()=>{c.classList.remove("in");setTimeout(()=>{if(!c.classList.contains("in"))c.hidden=true},500)},quiet?7000:11000)};go();
  c.onmouseenter=()=>clearTimeout(EGGT);c.onmouseleave=go;c.onfocusin=()=>clearTimeout(EGGT)}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const c=$("#eggcard");if(c&&!c.hidden)ACT.closeE()}});
ACT.closeE=()=>{const c=$("#eggcard");if(c){c.classList.remove("in");c.hidden=true}clearTimeout(EGGT)};
ACT.eggShow=b=>{const e=EGGS.find(x=>x.id===b.dataset.id);$("#toast").hidden=true;if(e)eggReveal(e)};
function eggFind(e,quiet){
  if(eggFound(e.id)){toast("You have found that one already");return false}
  U.eggs.push(e.id);save();playChime();
  eggReveal(e,quiet);eggPhone();try{curtainCallCheck()}catch(x){}
  if($("#v-edna"))rerender();
  return true}
function eggType(v,fromSearch){const n=eggNorm(v);if(!n)return false;
  const hit=EGGS.find(e=>e.mech==="type"&&e.words.some(w=>eggNorm(w)===n));
  if(!hit)return false;
  if(eggFound(hit.id)){toast("You have found that one already");return true}
  eggFind(hit);return true}
function eggTap(target,el){
  if(/^prop\./.test(target))propSeen(target.slice(5));
  EGGS.filter(e=>e.mech==="tap"&&e.target===target&&!eggFound(e.id)).forEach(e=>{if(target==="lamp"||/dim|flicker/i.test(e.how||""))dim();eggPop(el);eggFind(e)})}
/* the Konami code: up, up, down, down, left, right, left, right, B, A */
const KONAMI=["arrowup","arrowup","arrowdown","arrowdown","arrowleft","arrowright","arrowleft","arrowright","b","a"];let KN=0;
document.addEventListener("keydown",e=>{const k=String(e.key||"").toLowerCase();KN=k===KONAMI[KN]?KN+1:(k===KONAMI[0]?1:0);
  if(KN===KONAMI.length){KN=0;R.dataset.konami="";setTimeout(()=>delete R.dataset.konami,4200);EGGS.filter(x=>x.mech==="konami"&&!eggFound(x.id)).forEach(x=>eggFind(x))}});
function eggVisit(r){
  EGGS.filter(e=>e.mech==="visit"&&!eggFound(e.id)&&(e.target===r.key||e.target===r.v+(r.a?"."+r.a:""))).forEach(e=>eggFind(e,true));
  eggCorner()}
function eggCheckEx(){EGGS.filter(e=>e.mech==="look"&&e.target===V.exId&&!eggFound(e.id)).forEach(e=>eggFind(e,true))}
function eggTime(){const h=new Date().getHours();EGGS.filter(e=>!eggFound(e.id)&&e.mech==="evening"&&h>=18).forEach(e=>setTimeout(()=>eggFind(e,true),1800))}
/* Morning: a setting (Settings, How it looks). Switch it on, then off again, and the secret is found. html[data-morning] is the look’s hook. */
function eggMorning(on){if(on){V.morning=true;toast("It is morning on the page. In the play, it is still the same evening.");return}
  if(V.morning){V.morning=false;EGGS.filter(e=>e.mech==="morning"&&!eggFound(e.id)).forEach(e=>eggFind(e))}}
/* props: tapping a person’s prop line is remembered (U.notes.props); enough different ones finds the secret */
function propSeen(id){const o=isObj(nb("props"))?nb("props"):{};if(!o[id]){o[id]=true;nbSet("props",o)}
  const have=PPL.filter(p=>p.prop&&o[p.id]).length;
  EGGS.filter(e=>e.mech==="props"&&!eggFound(e.id)).forEach(e=>{if(have>=Math.min(e.need||99,PPL.filter(p=>p.prop).length))eggFind(e)})}
/* hold: press and keep pressing an element marked data-hold="<milliseconds>" */
let HOLD=null;
function holdStop(){if(HOLD){clearTimeout(HOLD.t);delete HOLD.el.dataset.holding;HOLD=null}}
function holdStart(el){if(HOLD&&HOLD.el===el)return;holdStop();el.dataset.holding="";
  HOLD={el,t:setTimeout(()=>{const el2=el;holdStop();delete el2.dataset.holding;EGGS.filter(e=>e.mech==="hold"&&!eggFound(e.id)).forEach(e=>eggFind(e))},+el.dataset.hold||1500)}}
document.addEventListener("pointerdown",e=>{const h=e.target.closest&&e.target.closest("[data-hold]");if(h&&(e.button||0)===0)holdStart(h)});
["pointerup","pointercancel"].forEach(t=>document.addEventListener(t,holdStop));
document.addEventListener("contextmenu",e=>{if(e.target.closest&&e.target.closest("[data-hold]"))e.preventDefault()});
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&!e.repeat&&e.target.dataset&&e.target.dataset.hold){e.preventDefault();holdStart(e.target)}});
document.addEventListener("keyup",e=>{if(e.key==="Enter"||e.key===" ")holdStop()});
/* tag each page's title as a tap target: tap:title.<route key>, for example tap:title.act.2 */
function eggTag(){const h=$("#main .h2");if(h&&!h.dataset.egg)h.dataset.egg="title."+ROUTE.key}
/* typed words, anywhere outside a box */
let EGGBUF="";
document.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;
  if(t&&(/input|textarea|select/i.test(t.tagName)||t.isContentEditable))return;
  if(e.key==="Escape"||e.key==="Enter"){EGGBUF="";return}
  if(e.key.length!==1)return;
  EGGBUF=(EGGBUF+e.key.toLowerCase()).slice(-30);
  const n=eggNorm(EGGBUF);
  const hit=EGGS.find(g=>g.mech==="type"&&!eggFound(g.id)&&g.words.some(w=>{const x=eggNorm(w);return x&&n.endsWith(x)}));
  if(hit){EGGBUF="";eggFind(hit)}
});
/* the doorbell */
let bellTaps=[];
/* a gentle dimming of the lamp: html[data-dim] for 2.4s, set once and removed once (never toggled repeatedly, so nothing can flash) */
function dim(){if(S.calm||window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;R.dataset.dim="";setTimeout(()=>{delete R.dataset.dim},2400)}
ACT.bell=()=>{
  playBell();const now=Date.now();bellTaps=bellTaps.filter(t=>now-t<3000);bellTaps.push(now);
  R.dataset.bell="";setTimeout(()=>{delete R.dataset.bell},700);
  if(!S.rung){S.rung=true;S.theme=S.theme==="hard"?"pink":"hard";R.dataset.fade="";applySettings();setTimeout(()=>{delete R.dataset.fade},1700);toast(S.theme==="hard"?"The Inspector has arrived: brighter and harder. Settings changes the lighting back.":"The lighting is pink and intimate again.")}
  EGGS.filter(e=>e.mech==="doorbell"&&!eggFound(e.id)&&bellTaps.length>=(e.need||3)).forEach(e=>{bellTaps=[];eggFind(e)})};
/* the ring and the photograph */
ACT.takeRing=()=>{V.ring=!V.ring;toast(V.ring?"You are holding Sheila’s ring. Someone should have it back.":"You put the ring down.");rerender()};
ACT.giveRing=()=>{if(!V.ring)return;V.ring=false;EGGS.filter(e=>e.mech==="ring"&&!eggFound(e.id)).forEach(e=>eggFind(e));rerender()};
ACT.takePhoto=()=>{V.photo=!V.photo;rerender()};
ACT.showPhoto=b=>{const id=b.dataset.p;nbSet("photo."+id,true);save();const need=SUSPECTS.filter(x=>PERSON(x));
  if(need.every(x=>photoDone()[x])){V.photo=false;EGGS.filter(e=>e.mech==="photo"&&!eggFound(e.id)).forEach(e=>eggFind(e))}else toast(whoName(id)+" has seen the photograph. "+need.filter(x=>!photoDone()[x]).length+" to go.");rerender()};
/* Edna comes into the drawing room at the top of the page with the tray, waits to be asked, and goes out again. She never
   stands over the page itself (Dec 2026). */
let CORNER={shown:0,at:0,t:0};
function eggCorner(){const e=eggsLeft().find(x=>x.mech==="corner"),b=$("#edna-peek");if(!b||!b.hidden||!e||RENDERS<4||RENDERS-CORNER.at<(CORNER.shown>=3?12:5))return;
  CORNER.shown++;CORNER.at=RENDERS;const A=ART.prints;b.innerHTML=A&&A.maid?`<svg class="lp" viewBox="-24 -104 66 106" aria-hidden="true" focusable="false">${A.maid()}</svg>`:art("edna");
  b.hidden=false;void b.offsetWidth;b.classList.add("in");R.dataset.edna="";clearTimeout(CORNER.t);CORNER.t=setTimeout(ednaOut,16000)}
function ednaOut(){const b=$("#edna-peek");if(!b)return;b.classList.remove("in");delete R.dataset.edna;setTimeout(()=>{if(!b.classList.contains("in"))b.hidden=true},1400)}
ACT.ednaPeek=()=>{clearTimeout(CORNER.t);ednaOut();EGGS.filter(e=>e.mech==="corner"&&!eggFound(e.id)).forEach(e=>eggFind(e))};
/* the telephone: rings once every other secret has been found */
function eggPhone(){const t=EGGS.find(e=>e.mech==="telephone");if(!t||eggFound(t.id))return;
  if(EGGS.filter(e=>e.id!==t.id).every(e=>eggFound(e.id))){const b=$("#phone-ring");if(b.hidden){b.hidden=false;playPhone();toast("The telephone is ringing.")}}}
ACT.phoneAnswer=()=>{$("#phone-ring").hidden=true;const t=EGGS.find(e=>e.mech==="telephone");if(t)eggFind(t)};
/* sound: off by default (Settings → Sound); synthesised, no files */
let AC=null;
function tone(f,t0,dur,vol,type){try{if(!S.sound)return;AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();
  const o=AC.createOscillator(),g=AC.createGain();o.type=type||"sine";o.frequency.value=f;const t=AC.currentTime+t0;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol||.15,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+dur+.05)}catch(e){}}
const playBell=()=>{tone(659,0,.7,.16);tone(523,.38,1.1,.16)};
const playChime=()=>{tone(784,0,.25,.08);tone(1047,.14,.45,.08)};
const playStrike=()=>{for(let i=0;i<3;i++)tone(196,i*1.1,1.4,.14,"triangle")};
function playPhone(){for(let i=0;i<4;i++){tone(440,i*.9,.18,.1,"square");tone(480,i*.9,.18,.1,"square");tone(440,i*.9+.22,.18,.1,"square");tone(480,i*.9+.22,.18,.1,"square")}}
/* ---------- Edna’s list ---------- */
const eggHint=e=>e.hint||EGG_HINTS[e.mech]||"";
VIEWS.edna=()=>{
  const n=U.eggs.filter(id=>EGGS.some(e=>e.id===id)).length,tot=EGGS.length;
  const found=EGGS.filter(e=>eggFound(e.id)),left=EGGS.filter(e=>!eggFound(e.id));
  return `${head("Below stairs","Edna’s list",`Edna brings in the port, clears the glasses and notices everything. She has left a list of small things about the play, each one real. Solve the riddle, and what it points to is yours to keep.`)}
  <div class="meter" role="img" aria-label="${n} of ${tot} found"><span class="meter-bar"><i style="width:${tot?Math.round(n/tot*100):0}%"></i></span><span class="mono">${n} of ${tot} found</span></div>
  ${!tot?empty("Edna has not written her list yet"):""}
  ${panel("found","Found",found.length?`<ul class="secrets">${found.map(e=>`<li class="secret found"><p class="riddle">${rich(e.riddle||"")}</p><p class="reveal">${rich(e.reveal||"")}</p>${e.qid&&QUOTE(e.qid)?`<div class="row">${qchip(e.qid)}</div>`:""}</li>`).join("")}</ul>`:(tot?`<p class="note">Nothing yet. Read the riddles below.</p>`:""))}
  ${left.length?EGG_KINDS.map(([k,t,has])=>{const ls=left.filter(e=>has(e.mech));return ls.length?panel(k,`${t} (${ls.length})`,leftList(ls)):""}).join(""):tot?`<p class="note">That is the whole list. Edna would like a word, but she is far too polite.</p>`:""}`};
/* what is still to find, by what your hands have to do */
const EGG_KINDS=[["do","Things to do",m=>m!=="type"&&m!=="tap"],["tap","Things to tap",m=>m==="tap"],["word","Words to type",m=>m==="type"]];
const leftList=ls=>`<ul class="secrets">${ls.map(e=>`<li class="secret"><p class="riddle">${rich(e.riddle||"")}</p><details class="hint"><summary>A hint</summary><p>${rich(eggHint(e))}</p></details></li>`).join("")}</ul>`;
