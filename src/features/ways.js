/* ================= THE STRETCH QUESTION, TO ARGUE =================
   The last panel on every act, person and theme page at Stretch. A red thread runs between the possible answers (two or three, from WAYS,
   src/content/ways.js); the pupil moves the knot to where they stand, sees the lines each side would use, writes, and can then read one
   good answer. Saved as U.notes.way_at.<key> (0 to 4) and U.notes.way_text.<key>; a key is the page with a dash, act-1 or person-sheila. */
const WAYS_=typeof WAYS!=="undefined"?WAYS:{};
const wayKey=page=>page.replace(".","-");
/* five stops on the thread: with two answers they are sure, leaning, middle, leaning, sure; with three, each answer and the space between */
function waySay(w,at){const [a,b,c]=w.on.map(x=>`‘${x}’`);
  if(at==null)return "Move the knot to where you stand.";
  return (c?[`You say ${a}.`,`You are between ${a} and ${b}.`,`You say ${b}.`,`You are between ${b} and ${c}.`,`You say ${c}.`]
    :[`You are sure of ${a}.`,`You lean towards ${a}.`,"You are in the middle: there is something in both.",`You lean towards ${b}.`,`You are sure of ${b}.`])[at]}
const wayStart=(w,at)=>at==null?"I think that …":w.on.length>2?"The best word is … because … The other words leave out …":at===2?"There is something in both. On the one hand … However …":at===0||at===4?"I am sure that … because … The strongest case against me is …":"On balance I think that … because … It is true that … but …";
const wayNear=(w,at,i)=>at==null||(w.on.length>2?Math.abs(i*2-at)<=1:Math.abs(i*4-at)<=2);
function wayHTML(page,question){
  const w=WAYS_[page],q=question?`<p class="xb-q tk-q">${rich(question)}</p>`:"";if(!w)return q;
  const k=wayKey(page),saved=nb("way_at."+k),at=typeof saved==="number"?saved:null,say=esc(waySay(w,at));
  return `<div class="tk${at==null?" unset":""}" data-way="${esc(page)}" style="--at:${at==null?2:at}">${q}
   <div class="tk-line"><div class="tk-ends" aria-hidden="true">${w.on.map(x=>`<span>${esc(x)}</span>`).join("")}</div>
    <div class="tk-th"><svg viewBox="0 0 400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 12C60 3 130 20 200 12S340 4 400 12"/></svg><i class="tk-knot" aria-hidden="true"></i>
     <input type="range" min="0" max="4" step="1" value="${at==null?2:at}" data-in="way" aria-label="${esc("Where you stand: "+w.on.join(", or "))}" aria-valuetext="${say}"></div>
    <p class="tk-say" role="status">${say}</p></div>
   <div class="tk-ev">${w.on.map((x,i)=>`<div class="tk-s${wayNear(w,at,i)?"":" far"}"><h4 class="lh">For ‘${esc(x)}’</h4><ul>${w.ev[i].filter(e=>QUOTE(e[0])).map(([id,t])=>`<li>${qchip(id)} <span class="tk-w">${rich(t)}</span></li>`).join("")}</ul></div>`).join("")}</div>
   <label class="lab" for="${fid("notes.way_text."+k)}">Make your case. Use a line from your side, and answer one from the other.</label>
   ${ta("notes.way_text."+k,wayStart(w,at),5,"Your answer to the harder question")}
   ${V.wayM===page?`<div class="tk-m"><h4 class="lh">One good answer</h4><p>${rich(w.m)}</p><p class="note">Yours can disagree with it. Look at how it uses the words of the play, and where it answers the other side.</p></div>`:`<p class="row"><button type="button" class="btn sm" data-act="wayModel">Compare with one good answer</button></p>`}</div>`}
IN.way=b=>{const box=b.closest(".tk"),page=box.dataset.way,w=WAYS_[page],at=+b.value,s=waySay(w,at);nbSet("way_at."+wayKey(page),at);
  box.classList.remove("unset");box.style.setProperty("--at",at);$(".tk-say",box).textContent=s;b.setAttribute("aria-valuetext",s);
  $$(".tk-s",box).forEach((d,i)=>d.classList.toggle("far",!wayNear(w,at,i)));$(".ta",box).placeholder=wayStart(w,at)};
/* the good answer comes after the pupil's own; a second press shows it anyway */
ACT.wayModel=b=>{const box=b.closest(".tk"),n=$(".ta",box).value.trim().split(/\s+/).filter(Boolean).length;
  if(n<12&&!b.dataset.sure){b.dataset.sure="1";b.textContent="Show it anyway";b.insertAdjacentHTML("afterend",`<span class="note" role="status">Write a sentence or two of your own first, so that you have something to compare.</span>`);return}
  V.wayM=box.dataset.way;const d=document.createElement("div");d.innerHTML=wayHTML(box.dataset.way,"");const m=$(".tk-m",d);b.closest(".row").replaceWith(m);m.tabIndex=-1;m.focus({preventScroll:true})};
