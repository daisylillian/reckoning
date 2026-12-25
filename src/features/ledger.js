/* ================= THE RESPONSIBILITY LEDGER =================
   games.ledger: an account book open at two pages. The left page has a line for each person, with a slider and their share of a pound
   (twenty shillings, shared out in old money). The right page is the account of the person chosen: what they did, the power they held,
   questions to ask, and two readings. The same five can be weighed by three questions, because "responsible" has more than one meaning
   and a good essay says which it is using.
   Content: LEDGER[] {id (a person), who, did, power, prompts[], rv[{label,text}], share (the kind of harm)} (src/content/games.js).
   Saved: U.notes.ledger.<id> for the first question, U.notes.ledq.<question>.<id> for the others. */
const LED_Q=[["harm","Who did the most harm?","by harm"],["choice","Who was most free to choose differently?","by freedom to choose"],["learn","Who has most still to learn at the end?","by what is still to learn"]];
function ledgerRows(){const rows=LDG&&arr(LDG.rows||LDG.characters||(Array.isArray(LDG)?LDG:null));
  const norm=(rows||[]).map(r=>typeof r==="string"?{id:r}:r).filter(r=>r&&(r.id||r.who)).map(r=>{const id=String(r.id||r.who);
    return Object.assign({},r,{id,name:r.id&&r.who&&!PERSON(r.who)?r.who:whoName(id),prompts:arr(r.prompts||r.prompt),rv:arr(r.rv||r.readings)})});
  if(norm.length)return norm;
  return SUSPECTS.filter(id=>PERSON(id)).map(id=>({id,name:whoName(id),prompts:[],rv:[]}))}
const ledQ=()=>(LED_Q.find(q=>q[0]===V.ledQ)||LED_Q[0])[0];
const ledPath=(id,q)=>(q||ledQ())==="harm"?"ledger."+id:"ledq."+(q||ledQ())+"."+id;
const ledVal=(id,q)=>{const v=nb(ledPath(id,q));return typeof v==="number"?v:50};
const ledSet=q=>ledgerRows().some(r=>typeof nb(ledPath(r.id,q))==="number");
const ledName=id=>{const r=ledgerRows().find(x=>x.id===id);return r?r.name:whoName(id)};
/* shares of 240 pence that always add up to the pound: the odd pennies go to the largest remainders */
function ledPence(ids){const v=ids.map(id=>ledVal(id)),t=v.reduce((a,b)=>a+b,0);if(!t)return ids.map(()=>0);
  const raw=v.map(x=>x/t*240),out=raw.map(Math.floor);let left=240-out.reduce((a,b)=>a+b,0);
  raw.map((x,i)=>[x-out[i],i]).sort((a,b)=>b[0]-a[0]).slice(0,left).forEach(([,i])=>out[i]++);return out}
const ledMoney=d=>d>=240?"£1":(d>=12?Math.floor(d/12)+"s ":"")+(d%12||d<12?(d%12)+"d":"");
const ledTop=q=>{const ids=ledgerRows().map(r=>r.id),v=ids.map(id=>ledVal(id,q)),m=Math.max(...v);return v.every(x=>x===m)?null:ids.filter((_,i)=>v[i]===m)};
/* what the three questions, taken together, say about the pupil's own judgement */
function ledCompare(){const set=LED_Q.filter(q=>ledSet(q[0])).map(q=>[q,ledTop(q[0])]).filter(x=>x[1]);if(set.length<2)return "";
  const line=set.map(([q,t])=>`${q[2]}, ${t.map(id=>`<b>${esc(ledName(id))}</b>`).join(" and ")}`).join("; "),same=new Set(set.map(x=>x[1].join())).size===1;
  return `<p class="led-cmp">You put first: ${line}. ${same?"The answer holds whichever way you ask, which makes it a strong line of argument.":"The answer changes with the question, so say in your essay which kind of responsibility you mean."}</p>`}
VIEW_GAMES.ledger=()=>{
  const rows=ledgerRows(),ids=rows.map(r=>r.id),st=gstate("ledger",()=>({shown:false,who:ids[0]})),q=ledQ();
  const cur=rows.find(r=>r.id===st.who)||rows[0],d=ledPence(ids);
  return `${gameHead("The Responsibility ledger","One pound of blame, shared between five people. Choose a question, slide each name, and read the account of anyone you are unsure about.")}
  <div class="choices led-q" role="group" aria-label="The question you are asking">${LED_Q.map(x=>`<button type="button" class="qchipf" data-act="ledAsk" data-k="${x[0]}" aria-pressed="${x[0]===q}">${esc(x[1])}</button>`).join("")}</div>
  <section class="ledger led-book">
   <div class="led-page led-l"><div class="led-hd" aria-hidden="true"><span>Name</span><span>How much of it is theirs</span><span>Share</span></div>
    ${rows.map((r,i)=>{const id=r.id,on=r===cur;return `<div class="slider-row led-row${on?" on":""}" data-p="${esc(id)}"><button type="button" class="led-n" data-act="ledWho" data-p="${esc(id)}" aria-pressed="${on}">${personArt(id)}<span>${esc(r.name)}</span></button>
     <input type="range" id="led-${esc(id)}" data-in="ledSlide" data-p="${esc(id)}" min="0" max="100" step="5" value="${ledVal(id)}" aria-label="${esc(r.name)}: ${esc(LED_Q.find(x=>x[0]===q)[1])} From 0 to 100"><output class="mono" id="out-${esc(id)}" for="led-${esc(id)}">${ledMoney(d[i])}</output></div>`}).join("")}
    <div class="led-sum"><span>Shared out in full</span><b>£1</b></div>
    <div id="led-cmp" aria-live="polite">${ledCompare()}</div>
    <div class="row"><button type="button" class="btn pri" data-act="ledShow" aria-pressed="${st.shown}">${st.shown?"Hide the two readings":"Read it two ways"}</button><button type="button" class="btn" data-act="ledReset">Start this question again</button></div></div>
   <div class="led-page led-r" aria-live="polite"><h3 class="lh">The account of ${esc(cur.name)}</h3>
    ${cur.did?`<p><b>What they did:</b> ${rich(cur.did)}</p>`:""}${cur.power?`<p><b>The power they held:</b> ${rich(cur.power)}</p>`:""}
    ${st.shown?`<div class="gfb">${cur.share?`<p><b>The kind of harm:</b> ${rich(cur.share)}</p>`:""}${readingsHTML(cur.rv)}<p class="note">The harms are not all of one kind, so a number can start an argument but cannot settle it.</p></div>`
      :cur.prompts.length?`<p class="lab">Ask before you slide</p>${plist(cur.prompts)}`:""}</div></section>`};
IN.ledSlide=t=>{nbSet(ledPath(t.dataset.p),+t.value);const ids=ledgerRows().map(r=>r.id),d=ledPence(ids);ids.forEach((id,i)=>{const o=$("#out-"+id);if(o)o.textContent=ledMoney(d[i])});
  const c=$("#led-cmp"),h=ledCompare();if(c&&c.innerHTML!==h)c.innerHTML=h};
ACT.ledWho=b=>{GS.ledger.who=b.dataset.p;rerender()};
ACT.ledAsk=b=>{V.ledQ=b.dataset.k;rerender()};
ACT.ledShow=()=>{GS.ledger.shown=!GS.ledger.shown;if(GS.ledger.shown){const v=ledgerRows().map(r=>ledVal(r.id));if(v.length>1&&ledSet()&&v.every(x=>x===v[0]))eggDo("ledger-equal")}rerender()};
ACT.ledReset=()=>{ledgerRows().forEach(r=>nbSet(ledPath(r.id),50));save();rerender()};
