/* ================= EVA'S WEEK =================
   games.week: a budget on 22s 6d. Choose how to live, then four weeks go by, each with something to decide, and what is left goes in
   the tin. Then half a crown more, then no wage at all. Content: WEEK (src/content/week.js), in old pence.
   Kept under U.notes.week {p:{pick id: option}, ev:[event numbers], c:[choices], line}, so saved work covers it. */
const WK=typeof WEEK!=="undefined"?WEEK:null;
const money=d=>{const n=Math.abs(Math.round(d)),l=Math.floor(n/240),s=Math.floor(n%240/12),p=n%12;return (d<0?"minus ":"")+([l?"£"+l:"",s?s+"s":"",p?p+"d":""].filter(Boolean).join(" ")||"nothing")};
const wkState=()=>nb("week")||{};
const wkFixed=()=>WK.fixed.reduce((n,x)=>n+x[1],0);
const wkCost=(p,ids)=>WK.pick.reduce((n,k)=>n+(p&&p[k.id]!=null?k.o[p[k.id]][1]:0),0)+wkFixed();
/* what a week leaves, given its event and what was chosen; the clubs you pay into look after their own trouble */
const wkCover=(st,e)=>e.skip&&(st.p||{})[e.skip[0]]>=e.skip[1];
function wkRun(st){const base=WK.wage-wkCost(st.p),rows=[];let tin=0;
  arr(st.ev).forEach((n,i)=>{const e=WK.events[n],c=arr(st.c)[i];if(c==null)return;const cov=wkCover(st,e),o=cov?null:e.o[c],lost=o&&o[3]==="day"?WK.day:0,cost=(o?o[1]:0)+lost;tin+=base-cost;rows.push({e,o,cov,cost,lost,left:base-cost,tin,note:cov?e.skip[2]:o[2]})});return {base,rows,tin}}
VIEW_GAMES.week=()=>{
  if(!WK)return gameHead("Eva’s week","")+empty("Nothing here yet");
  const st=wkState(),p=st.p||{},ev=arr(st.ev),R_=wkRun(st),wk=R_.rows.length,going=ev.length>0,over=going&&wk>=ev.length;
  const intro=gameHead("Eva’s week","At Birling’s works Eva Smith earned about 22s 6d a week, and asked for 25s. Try living on it.");
  const left=WK.wage-wkCost(p),all=WK.pick.every(k=>p[k.id]!=null);
  const ledger=`<table class="wk-t"><caption class="sr">Your week</caption><tbody><tr class="wk-in"><th scope="row">Wages</th><td>22s 6d</td></tr>${WK.fixed.map(([t,d])=>`<tr><th scope="row">${esc(t)}</th><td>${money(d)}</td></tr>`).join("")}${WK.pick.map(k=>p[k.id]==null?`<tr class="none"><th scope="row">${esc(k.t)}</th><td>?</td></tr>`:`<tr><th scope="row">${esc(k.t)}</th><td>${money(k.o[p[k.id]][1])}</td></tr>`).join("")}<tr class="wk-left"><th scope="row">Left over</th><td>${money(left)}</td></tr></tbody></table>`;
  if(!going)return `${intro}
  <section class="wk"><div class="wk-side"><div class="wk-purse"><p class="lab">What is left of the wage</p><p class="wk-coins" role="img" aria-label="${money(left)} left">${ART.coins?ART.coins(left):""}</p></div>${ledger}</div>
   <div class="wk-main">${WK.pick.map(k=>`<fieldset class="wk-pick"><legend>${esc(k.t)}</legend>${k.o.map(([t,d,n],i)=>`<button type="button" class="opt wk-o${p[k.id]===i?" on":""}" data-act="wkPick" data-k="${k.id}" data-v="${i}" aria-pressed="${p[k.id]===i}"><span class="wk-ot">${esc(t)}</span><span class="wk-od">${d?money(d):"nothing"}</span>${p[k.id]===i?`<span class="wk-on">${esc(n)}</span>`:""}</button>`).join("")}</fieldset>`).join("")}
    <div class="row"><button type="button" class="btn pri" data-act="wkStart"${all?"":" disabled"}>Live on it for four weeks</button>${all?"":`<span class="note">Choose one from each.</span>`}</div>
    <p class="note">There were twelve pence (12d) in a shilling (1s) and twenty shillings in a pound. Prices are rounded from surveys made between 1910 and 1914, so they are about right, not exact. Rents and wages varied from town to town.</p></div></section>`;
  const cur=over?null:WK.events[ev[wk]],cov=cur&&wkCover(st,cur);
  const days=over?Math.max(0,Math.floor(R_.tin/((wkFixed()+WK.pick[0].o[0][1])/7))):0,more=(WK.rise-WK.wage)*ev.length;
  return `${intro}
  <section class="wk go"><div class="wk-side"><div class="wk-tin">${ART.tin?ART.tin(R_.tin/240):""}<p><span class="lab">In the tin</span><b>${R_.tin<0?"Nothing. You owe "+money(-R_.tin):money(R_.tin)}</b></p></div>
     <ol class="wk-log">${R_.rows.map((r,i)=>`<li><b>Week ${i+1}</b> <span>${esc(r.e.t)} <i>${esc(r.o?r.o[0]:"Covered")}</i></span><em>${r.left<0?"minus "+money(-r.left):"plus "+money(r.left)}</em></li>`).join("")}</ol></div>
   <div class="wk-main">${wk?`<p class="wk-note" role="status">${esc(R_.rows[wk-1].note)}${R_.rows[wk-1].cost?` <b>That cost ${money(R_.rows[wk-1].cost)}.</b>`:""}</p>`:`<p class="wk-note">After rent, food and the rest, you have ${money(R_.base)} a week to spare.</p>`}
   ${over?`<h3 class="lh">Four weeks later</h3><p>${R_.tin>0?`You have saved ${money(R_.tin)}. On 25s you would have had another ${money(more)}.`:`You have saved nothing. On 25s you would have had another ${money(more)}.`}</p>
     <h3 class="lh">${esc(WK.after.t)}</h3>${WK.after.p.map(x=>`<p>${rich(x)}</p>`).join("")}
     <p class="wk-days"><b>${days} day${days===1?"":"s"}</b> <span>is how long your tin would last with no wage, paying only for the room, the fire and the plainest food.</span></p>
     <h4 class="lh">Now listen to them argue about it</h4><ul class="wk-q">${WK.q.map(id=>{const q=QUOTE(id);return q?`<li>${qtext(q)} <span class="pk-who">${esc(whoName(q.who))}</span> ${lensBtn(id)}</li>`:""}).join("")}</ul>
     <h4 class="lh">Use it in an essay</h4><p class="sc-frame">${rich(WK.use)}</p><p data-d="3"><b>Push it further.</b> ${rich(WK.push)}</p>
     ${ta("notes.week.line","Half a crown a week meant … so when Birling …",2,"Your sentence")}
     <div class="row"><button type="button" class="btn pri" data-act="wkAgain">Try a different week</button>${goBtn("person.eva","Eva’s page")}</div>`
   :`<h3 class="lh">Week ${wk+1} of ${ev.length}</h3><p class="wk-ev">${esc(cur.t)}</p><div class="choices wk-c">${cov?`<button type="button" class="opt" data-act="wkDo" data-v="0"><span class="opt-n">Go to the club</span></button>`:cur.o.map(([t,d],i)=>`<button type="button" class="opt" data-act="wkDo" data-v="${i}"><span class="opt-n">${esc(t)}</span><span class="wk-od">${d?money(d):cur.o[i][3]?"a day’s pay, perhaps":"nothing"}</span></button>`).join("")}</div>`}</div></section>`};
const wkPut=o=>{nbSet("week",Object.assign({},wkState(),o));save();rerender()};
ACT.wkPick=b=>wkPut({p:Object.assign({},wkState().p,{[b.dataset.k]:+b.dataset.v})});
ACT.wkStart=()=>{wkPut({ev:shuffle(WK.events.map((_,i)=>i)).slice(0,WK.weeks),c:[]});render(false)};
ACT.wkDo=b=>{const st=wkState();if(arr(st.c).length>=arr(st.ev).length)return;wkPut({c:arr(st.c).concat(+b.dataset.v)});if(arr(wkState().c).length>=WK.weeks){const P_=nb("play.week")||{};nbSet("play.week",{n:(+P_.n||0)+1});save()}const n=$(".wk-c .opt")||$(".wk-main");if(n)n.focus({preventScroll:true})};
ACT.wkAgain=()=>{wkPut({ev:[],c:[]});render(false)};
gameCards.push(["week","Eva’s week","Live on 22s 6d for a month, and see what half a crown would have meant.",()=>!!WK,()=>{const n=+(nb("play.week")||{}).n||0;return n?`Lived it ${n===1?"once":n+" times"}`:""}]);
