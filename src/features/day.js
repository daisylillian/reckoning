/* ================= THE DAY ITSELF =================
   #day: when to leave each question. The pupil gives the start time, any extra time and the order they mean to answer in; four clock
   faces show the minutes for each question and the time to move on. Minutes are advice (45 for this play, as on the Exam room page):
   the marks and the length of the paper are facts. Kept in U.notes.day {t, x, o}. Prints on one page. */
const DAY_Q={a:["Section A","An Inspector Calls",34,45],b:["Section B","Two anthology poems",30,45],c:["Section C, first question","An unseen poem",24,30],d:["Section C, second question","Comparing two unseen poems",8,15]};
const DAY_ORDERS={a:["In the order of the paper","abcd"],b:["Unseen poems first","cdab"],c:["Anthology poems first","bacd"]};
const DAY_X=[["0","None"],["25","25%"],["50","50%"]];
const dayNow=()=>{const d=nb("day")||{};return {t:/^\d\d:\d\d$/.test(d.t)?d.t:"09:00",x:DAY_X.some(k=>k[0]===String(d.x))?String(d.x):"0",o:DAY_ORDERS[d.o]?d.o:"a"}};
const dayAt=m=>{m=((Math.round(m)%1440)+1440)%1440;const h=Math.floor(m/60);return (h%12||12)+"."+String(m%60).padStart(2,"0")};
/* one clock: the minutes for this question shaded round the dial, the hands at the time to move on */
function dayDial(from,to){const p=(m,r)=>{const a=m/60*2*Math.PI;return (50+r*Math.sin(a)).toFixed(1)+" "+(50-r*Math.cos(a)).toFixed(1)},len=to-from,h=(to%720)/12;
  const arc=len>=60?`<circle cx="50" cy="50" r="36"/>`:`<path d="M50 50L${p(from,36)}A36 36 0 ${len>30?1:0} 1 ${p(to,36)}Z"/>`;
  return `<svg class="dy-dial" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle class="dy-rim" cx="50" cy="50" r="47"/><circle class="dy-face" cx="50" cy="50" r="42.5"/><g class="dy-arc">${arc}</g><path class="dy-tick" d="${[...Array(12)].map((_,i)=>`M${p(i*5,i%3?39:36.5)}L${p(i*5,42)}`).join("")}"/><path class="dy-h" d="M50 50L${p(h,20)}"/><path class="dy-m" d="M50 50L${p(to,33)}"/><circle class="dy-pin" cx="50" cy="50" r="2.8"/></svg>`}
function dayPlan(){const s=dayNow(),k=1+(+s.x)/100,start=+s.t.slice(0,2)*60+ +s.t.slice(3);let run=0;
  const rows=[...DAY_ORDERS[s.o][1]].map(id=>{const q=DAY_Q[id],from=start+Math.round(run*k);run+=q[3];return {id,q,from,to:start+Math.round(run*k)}});
  return {s,k,rows,start,end:start+Math.round(135*k)}}
VIEWS.day=()=>{const {s,k,rows,start,end}=dayPlan(),me=rows.find(r=>r.id==="a"),w1=me.from+Math.round(5*k),w2=me.to-Math.round(5*k),len=end-start;
  return `${head("Exam room","The day itself","Put in when your paper starts, and see when to move on from each question.")}
  <div class="dy no-print"><label class="dy-f" for="dy-t"><span class="lab">The paper starts at</span><input class="inp" type="time" id="dy-t" data-ch="dayT" value="${s.t}"></label>
   <div class="dy-f"><span class="lab" id="dy-xl">Extra time</span><span class="seg" role="group" aria-labelledby="dy-xl">${segBtns("dayX",s.x,DAY_X)}</span></div>
   <div class="dy-f"><span class="lab" id="dy-ol">Your order</span><span class="seg" role="group" aria-labelledby="dy-ol">${segBtns("dayO",s.o,Object.entries(DAY_ORDERS).map(([i,v])=>[i,v[0]]))}</span></div>
   <button type="button" class="btn" data-act="printPage" data-what="day">Print this page</button></div>
  <section class="dy-sheet" data-print="day"><h3 class="dy-print">Paper 2: when to move on</h3>
   <ol class="dy-run">${rows.map(r=>`<li class="${r.id==="a"?"on":""}">${dayDial(r.from,r.to)}<div><p class="dy-s">${esc(r.q[0])}</p><h4>${esc(r.q[1])}</h4><p class="dy-to">${r.to===end?"Finish at":"Move on at"} <b>${dayAt(r.to)}</b></p><p class="note">Start at ${dayAt(r.from)}. ${r.to-r.from} minutes for ${r.q[2]} marks.</p></div></li>`).join("")}</ol>
   <p class="dy-line">The paper runs from ${dayAt(start)} to ${dayAt(end)}: ${Math.floor(len/60)} hours${len%60?` ${len%60} minutes`:""}. The marks and the length are fixed. How you split the minutes is advice, so change it if your teacher suggests another way.</p>
   <div class="dy-two"><section><h3 class="lh">Your ${me.to-me.from} minutes on An Inspector Calls</h3><ol class="dy-steps"><li><b>${dayAt(me.from)}</b><span>Read both questions. Choose the one you have more to say about. Write a short plan.</span></li><li><b>${dayAt(w1)}</b><span>Start writing. The question’s own words go in your first sentence.</span></li><li><b>${dayAt(w2)}</b><span>Finish your sentence and read it through. Four of the marks are for spelling, punctuation and grammar.</span></li><li><b>${dayAt(me.to)}</b><span>Move on, even in the middle of a point. Leave a gap in case you can come back.</span></li></ol></section>
   <section><h3 class="lh">If it goes wrong</h3><ul class="list"><li><b>You forget a quotation.</b> Write what happens at that moment instead. A detail from the play counts as evidence too.</li><li><b>You run over.</b> Stop at the time anyway. The first few marks on a new question are easier to win than the last few on this one.</li><li><b>Your mind goes blank.</b> Write down one moment from each act. Your paragraphs are usually there.</li></ul>
    <h3 class="lh">Before you go in</h3><ul class="list"><li>Two black pens that work.</li><li>No notes and no copy of the play: this is a closed-book exam.</li><li>Ask your school what you may take into the room.</li></ul></section></div></section>
  ${nextStep([["Time yourself","Write one answer against the clock.",`data-go="write.timed"`],["Test soon","Short plans for ten minutes, thirty minutes or the night before.",`data-go="soon"`]])}`};
ACT.dayX=b=>daySet({x:b.dataset.v});ACT.dayO=b=>daySet({o:b.dataset.v});
const daySet=o=>{nbSet("day",Object.assign({},dayNow(),o));save();rerender()};
CH.dayT=t=>{if(/^\d\d:\d\d/.test(t.value))daySet({t:t.value.slice(0,5)})};
