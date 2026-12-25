/* ================= SIXTY SECONDS =================
   games.minute, and a Classroom board: take a part, answer the charge aloud until the candle burns out, then step out of the part and say what
   Priestley is doing. Content: MINUTE (src/content/minute.js). How much help there is follows Show: a first few words at Must know, a word you
   may not say from Useful, and at Stretch the three things to get in stay covered until the end. The last answer is U.notes.minute_text.<id>.
   The clock changes only the parts of the page that move, so nothing is redrawn while somebody is talking. */
const MIN=typeof MINUTE!=="undefined"?MINUTE:[];
const MI_T=60;
const miNew=id=>GS.minute={id,left:MI_T,run:false,done:false,back:false,got:{}};
const miS=()=>GS.minute||miNew((MIN.find(m=>m.who==="sheila")||MIN[0]).id);
const miFirst=id=>id==="sybil"?"Mrs Birling":id==="birling"?"Mr Birling":id==="inspector"?"The Inspector":whoName(id).split(" ")[0];
const miYou=id=>miFirst(id).replace(/^The /,"the ");
function miHTML(){
  const st=miS(),m=MIN.find(x=>x.id===st.id),whos=[...new Set(MIN.map(x=>x.who))],mine=MIN.filter(x=>x.who===m.who),by=m.by||"inspector",cover=S.show>=3&&!st.done;
  const list=(tick)=>`<ul class="mi-get">${m.get.map((g,i)=>`<li>${tick?`<button type="button" class="mi-tick" data-act="miGot" data-k="${i}" aria-pressed="${!!st.got[i]}">${esc(g)}</button>`:esc(g)}</li>`).join("")}${tick?`<li><button type="button" class="mi-tick" data-act="miGot" data-k="part" aria-pressed="${!!st.got.part}">You spoke as ${esc(miYou(m.who))} all the way through</button></li><li><button type="button" class="mi-tick" data-act="miGot" data-k="ban" aria-pressed="${!!st.got.ban}">You never said the word ${esc(m.ban)}</button></li>`:""}</ul>`;
  return `<div class="mi${st.run?" on":""}${st.done?" out":""}" style="--c:${st.left/MI_T}">
   <nav class="mi-who" aria-label="Whose part">${whos.map(w=>`<button type="button" data-act="miWho" data-k="${w}" aria-pressed="${w===m.who}">${personArt(w,"mi-face")}<span>${esc(miFirst(w))}</span></button>`).join("")}</nav>
   <div class="mi-pic">${ART.minute?ART.minute(m.who,by):""}<p class="mi-clock" role="timer" aria-label="Seconds left"><b>${st.left}</b></p></div>
   <div class="mi-card"><p class="mi-you">You are ${esc(miYou(m.who))}. ${esc(miFirst(by))} says:</p><p class="mi-charge">${esc(m.charge)}</p>
   ${st.done?`<p class="mi-h">What did you manage?</p>${list(true)}<label class="mi-h" for="${fid("notes.minute_text."+m.id)}">Now be yourself again. ${esc(m.after)}</label>${ta("notes.minute_text."+m.id,"In the play, …",3,"Your answer")}`
    :`${cover?`<p class="mi-h">Choose for yourself what to say. Three things you could have used will be here at the end.</p>`:`<p class="mi-h">Get these in</p>${list(false)}`}
      ${S.show===1?`<p class="mi-start"><b>You could begin:</b> ${esc(m.start)}</p>`:`<p class="mi-start"><b>A word you may not say:</b> <span class="mi-ban">${esc(m.ban)}</span></p>`}
      ${cover?"":`<p class="mi-use">${m.use.map(i=>qchip(i)).join(" ")}</p>`}`}
   <div class="mi-back" role="status">${st.back&&!st.done?`<p><b>${esc(miFirst(by))}:</b> ${esc(m.back)}</p>`:""}</div>
   <div class="row">${st.done?`<button type="button" class="btn pri" data-act="miAgain">Have another go</button><button type="button" class="btn" data-act="miNext">A different charge</button>`
     :`<button type="button" class="btn pri" data-act="miGo">${st.run?"Stop":"Light the candle"}</button>${mine.length>1?`<button type="button" class="btn" data-act="miOther"${st.run?" disabled":""}>${esc(miFirst(m.who))}’s other charge</button>`:""}`}</div></div></div>`}
VIEW_GAMES.minute=()=>MIN.length?`${gameHead("Sixty seconds","Take a part and answer the charge aloud before the candle burns out. Work with a partner, or talk to the wall.")}<section class="panel flat">${miHTML()}</section>
   <p class="note">The charges and questions here are made up from what happens in the play.</p>`:"";
gameCards.push(["minute","Sixty seconds","Take a part. Answer the charge aloud before the candle burns out.",()=>MIN.length>0,()=>{const n=filledN(nb("minute_text"));return n?n+" of "+MIN.length+" written up":""}]);
/* the clock. It stops by itself when the page is left */
let miT=null;
const miOff=()=>{clearInterval(miT);miT=null};
function miTick(){const st=GS.minute,el=$("#main .mi");if(!st||!st.run||!el){miOff();if(st)st.run=false;return}
  st.left--;el.style.setProperty("--c",st.left/MI_T);const b=$(".mi-clock b",el);if(b)b.textContent=st.left;
  if(st.left===MI_T/2){st.back=true;const m=MIN.find(x=>x.id===st.id),w=$(".mi-back",el);if(w)w.innerHTML=`<p><b>${esc(miFirst(m.by||"inspector"))}:</b> ${esc(m.back)}</p>`}
  if(st.left<=0)miEnd()}
function miEnd(){miOff();const st=GS.minute;st.run=false;st.done=true;st.left=0;tone(440,0,1.2,.08);rerender();eggDo("candle");const h=$("#main .mi-tick");if(h)h.focus({preventScroll:true})}
ACT.miGo=()=>{const st=miS();if(st.run){miEnd();return}st.run=true;miOff();miT=setInterval(miTick,1000);rerender()};
ACT.miWho=b=>{miOff();const st=miS(),l=MIN.filter(m=>m.who===b.dataset.k);miNew((l.find(m=>m.id!==st.id)||l[0]).id);rerender()};
ACT.miOther=()=>{const st=miS(),m=MIN.find(x=>x.id===st.id),l=MIN.filter(x=>x.who===m.who);miNew(l[(l.indexOf(m)+1)%l.length].id);rerender()};
ACT.miNext=()=>{const st=miS();miNew(MIN[(MIN.findIndex(x=>x.id===st.id)+1)%MIN.length].id);rerender()};
ACT.miAgain=()=>{miNew(miS().id);rerender()};
ACT.miGot=b=>{const st=miS();st.got[b.dataset.k]=!st.got[b.dataset.k];b.setAttribute("aria-pressed",!!st.got[b.dataset.k])};
