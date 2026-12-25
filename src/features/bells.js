/* ================= BELOW STAIRS: Edna’s list as a board of servants’ bells =================
   #edna: a bell for every secret (EGGS, in the order of the content file). A bell that has been answered is bright and has its line on the
   card; the rest hang dull until you find what they ring for. Choose a bell to read its riddle. V.bell is the chosen id; with nothing chosen
   the card shows one that is still to find, a different one each day. The bell rings aloud only when Sound is on. */
const BL_KINDS=[["","All"],["left","Still to find"],["do","Do"],["tap","Tap"],["word","Type"]];
const blKind=e=>e.mech==="type"?"word":e.mech==="tap"?"tap":"do";
const BL_SAY={word:"A word to type",tap:"Something to tap",do:"Something to do"};
const blOn=e=>{const k=V.blK||"";return !k||(k==="left"?!eggFound(e.id):blKind(e)===k)};
function blToday(){const l=eggsLeft().filter(e=>e.mech!=="telephone"),d=new Date();return l.length?l[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%l.length]:eggsLeft()[0]||EGGS[EGGS.length-1]}
/* one bell on its curled spring, the same drawing for every place on the board */
const BL_SVG=`<svg class="bl-s" viewBox="0 0 48 62" aria-hidden="true" focusable="false"><path class="bl-c" d="M24 2C10 2 7 15 17 19S35 13 27 8 15 17 24 26"/><g class="bl-b"><path class="bl-m" d="M9 52C12 47 13 43 13 38C13 30 18 25 24 25S35 30 35 38C35 43 36 47 39 52Z"/><path class="bl-r" d="M8 50H40V54H8Z"/><circle class="bl-t" cx="24" cy="57" r="3.6"/><path class="bl-gl" d="M18 40C18 34 20 31 23 29"/></g></svg>`;
function blCard(e){
  if(!e)return "";const i=EGGS.indexOf(e),ok=eggFound(e.id),q=ok&&e.qid&&QUOTE(e.qid),n=EGGS.length;
  return `<p class="bl-no">Bell ${i+1}${V.bell||ok?"":": today’s"}<span>${ok?"Found":esc(BL_SAY[blKind(e)])}</span></p>
   <p class="riddle">${rich(e.riddle||"")}</p>
   ${ok?`<p class="reveal">${rich(e.reveal||"")}</p>${q?`<div class="row">${qchip(q.id)}</div>`:""}`:`${e.mech==="type"?`<div class="bl-say"><label class="lab" for="bl-w">Your word</label><div class="row"><input class="inp" id="bl-w" data-in="blWord" data-k="${esc(e.id)}" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="done"><button type="button" class="btn sm" data-act="blTell">Tell Edna</button></div><p class="note" id="bl-no" role="status"></p></div>`:""}<details class="hint"><summary>A hint</summary><p>${rich(eggHint(e))}</p></details>`}
   <p class="row bl-nav"><button type="button" class="btn sm" data-act="blRing" data-k="${esc(EGGS[(i-1+n)%n].id)}">← Bell ${(i-1+n)%n+1}</button><button type="button" class="btn sm" data-act="blRing" data-k="${esc(EGGS[(i+1)%n].id)}">Bell ${(i+1)%n+1} →</button></p>`}
VIEWS.edna=()=>{
  const tot=EGGS.length,n=EGGS.filter(e=>eggFound(e.id)).length,cur=EGGS.find(e=>e.id===V.bell)||blToday();
  const intro="Edna answers the bells in this house. Each one rings for something small about the play, hidden somewhere in this guide. Choose a bell and read what she wrote.";
  if(!tot)return `${head("Below stairs","Edna’s list",intro)}${empty("Edna has not written her list yet")}`;
  return `${head("Below stairs","Edna’s list",intro)}
  <div class="bl"><section class="bl-w" aria-label="The bells"><div class="bl-top"><div class="meter" role="img" aria-label="${n} of ${tot} found"><span class="mono">${n} of ${tot} found</span></div><div class="seg bl-f" role="group" aria-label="Show">${segBtns("blKind",V.blK||"",BL_KINDS)}</div></div>
   <ol class="bl-g">${EGGS.map((e,i)=>{const ok=eggFound(e.id);return `<li><button type="button" class="secret${ok?" found":""}${blOn(e)?"":" off"}" data-act="blRing" data-k="${esc(e.id)}" aria-pressed="${e===cur}" aria-label="Bell ${i+1}, ${ok?"found":"still to find"}">${BL_SVG}<span>${i+1}</span></button></li>`}).join("")}</ol></section>
  <aside class="bl-card" id="bl-card" aria-live="polite">${blCard(cur)}</aside></div>
  ${n===tot?`<p class="note">Every bell has been answered. Edna can sit down.</p>`:""}`};
ACT.blRing=b=>{V.bell=b.dataset.k;const c=$("#bl-card"),e=EGGS.find(x=>x.id===V.bell);if(!c||!e)return;c.innerHTML=blCard(e);
  let at=null;$$("#main .secret").forEach(x=>{const on=x.dataset.k===V.bell;x.setAttribute("aria-pressed",on);x.classList.remove("rung");if(on)at=x});
  if(at){void at.offsetWidth;at.classList.add("rung")}
  tone(eggFound(e.id)?784:587,0,.8,.12);tone(eggFound(e.id)?1175:880,.02,.5,.05);
  if(!at)return;
  /* on a narrow screen the card opens under the row you tapped; on a wide one it stays at the side */
  const wide=matchMedia("(min-width:861px)").matches,g=$("#main .bl-g"),li=$(".bl-in",g)||document.createElement("li");
  if(wide){$("#main .bl").append(c);li.remove();return}
  li.className="bl-in";li.remove();
  const n=getComputedStyle(g).gridTemplateColumns.split(" ").length,cells=$$(".bl-g>li"),i=cells.indexOf(at.closest("li"));
  cells[Math.min(cells.length-1,(Math.floor(i/n)+1)*n-1)].after(li);li.append(c);
  c.scrollIntoView({block:"nearest",behavior:"smooth"})};
ACT.blKind=b=>{V.blK=b.dataset.v;const s=scrollY;rerender();scrollTo(0,s)};
/* a word can be typed anywhere on the page, but a phone has no keyboard until there is a box: so the card has one. The right word counts as
   soon as it is there; Enter or the button answers a wrong one */
const blTry=i=>{const e=EGGS.find(x=>x.id===i.dataset.k),n=eggNorm(i.value);if(!e||!n||eggFound(e.id)||!e.words.some(w=>eggNorm(w)===n))return false;i.blur();V.bell=e.id;eggFind(e);return true};
IN.blWord=t=>{const m=$("#bl-no");if(m)m.textContent="";blTry(t)};
ACT.blTell=()=>{const i=$("#bl-w"),m=$("#bl-no");if(!i||blTry(i))return;if(m)m.textContent=i.value.trim()?"That is not the word she wrote down. The hint may help.":"Type a word first.";i.focus()};
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target&&e.target.id==="bl-w"){e.preventDefault();ACT.blTell()}});
