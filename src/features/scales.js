/* ================= THE SCALES =================
   games.scales[.<id>]: a question that asks how far, six lines, and a pair of scales. The pupil puts each line on the side it helps,
   may make one of them the heaviest, and the beam tips. Then the guide says where it would put each line and why, and the tilt gives
   the opening of a judgement. Content: SCALES (src/content/scales.js).
   Kept under U.notes.scales.<id> {p:{quote id: "f"|"a"}, h: heaviest quote id, done, line}, so saved work covers it. */
const SC_L=typeof SCALES!=="undefined"?SCALES:[];
const scState=id=>nb("scales."+id)||{};
const scLines=q=>arr(q.lines).filter(l=>QUOTE(l.q)&&frAllowed(QUOTE(l.q).act));
const scOpen=()=>SC_L.filter(q=>scLines(q).length>=4);
const scDone=()=>SC_L.filter(q=>scState(q.id).done).length;
const scOn=(q,st,side)=>scLines(q).filter(l=>(st.p||{})[l.q]===side);
const scWeigh=(q,st,side)=>scOn(q,st,side).reduce((n,l)=>n+(st.h===l.q?2:1),0);
const scQuestion=q=>`How far does Priestley present ${q.claim}?`;
const upFirst=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* the beam: 8 degrees for each line of difference, up to 20 */
const scTilt=(q,st)=>Math.max(-20,Math.min(20,(scWeigh(q,st,"a")-scWeigh(q,st,"f"))*7));
function scSVG(q,st){
  const t=scTilt(q,st),r=Math.PI*t/180,L=150,cx=300,cy=44;
  const pan=(side,sx)=>{const x=cx+sx*L*Math.cos(r),y=cy+sx*L*Math.sin(r),ls=scOn(q,st,side);let h=0;
    const slips=ls.map((l,i)=>{const heavy=st.h===l.q,hh=heavy?15:8;h+=hh+1.5;return `<rect class="${heavy?"qr":"qk"}" x="${-30+(i%2?3:-2)}" y="${-h}" width="60" height="${hh}" rx="1"/><path class="qln" d="M${-20+(i%2?3:-2)} ${-h+hh/2}h${heavy?40:30}"/>`}).join("");
    return `<g class="sc-pan" style="transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px)"><path class="qt" d="M0 0L-46 92M0 0L46 92"/><g transform="translate(0 92)">${slips}</g><path class="qk" d="M-54 92H54Q46 112 0 112Q-46 112 -54 92Z"/></g>`};
  return `<svg class="st sc-svg" viewBox="60 14 480 196" aria-hidden="true" focusable="false"><path class="qk" d="M296 40h8v150h-8z"/><path class="qk" d="M244 204q4-14 56-16q52 2 56 16z"/>
   <g class="sc-beam" style="transform:rotate(${t}deg)"><path class="qk" d="M144 42Q300 32 456 42V47Q300 41 144 47Z"/><circle class="qk" cx="150" cy="44" r="5"/><circle class="qk" cx="450" cy="44" r="5"/></g>${pan("f",-1)}${pan("a",1)}<circle class="qg" cx="300" cy="40" r="9"/><circle class="qk" cx="300" cy="40" r="3"/></svg>`}
function scVerdict(q,st){
  const d=scWeigh(q,st,"f")-scWeigh(q,st,"a"),h=st.h&&QUOTE(st.h),lead=h?`The line that weighs most is “${h.text}”`:"The line that weighs most is …";
  if(d>=2)return {t:"Tipped well towards the claim.",s:`To a large extent, ${q.yes}. ${lead} However, ${q.no}.`};
  if(d===1)return {t:"Tipped slightly towards the claim.",s:`To some extent, ${q.yes}, although ${q.no}. ${lead}`};
  if(d===0)return {t:"Level. An examiner will want to know which side you would choose if you had to.",s:`${upFirst(q.yes)}, and yet ${q.no}. ${lead} because …`};
  if(d===-1)return {t:"Tipped slightly against the claim.",s:`Only to some extent: although ${q.yes}, ${q.no}. ${lead}`};
  return {t:"Tipped well against the claim.",s:`Only to a small extent: ${q.no}. ${lead} Even so, ${q.yes}.`}}
VIEW_GAMES.scales=(a,b)=>{
  const list=scOpen();if(!list.length)return gameHead("The scales","")+empty("Nothing here yet");
  const q=list.find(x=>x.id===b)||list.find(x=>x.id===V.sc)||list[0];V.sc=q.id;
  const st=scState(q.id),p=st.p||{},ls=scLines(q),left=ls.filter(l=>!p[l.q]),done=!!st.done,vd=scVerdict(q,st);
  const hidden=arr(q.lines).length-ls.length;
  const slip=l=>{const x=QUOTE(l.q),side=p[l.q],heavy=st.h===l.q;
    const fit=!done?"":l.s==="e"?"either":l.s===side?"same":"other";
    return `<li class="sc-li${heavy?" heavy":""}"><p class="sc-q">${qtext(x)}</p><p class="pk-who">${esc(whoName(x.who))}, ${esc(actLabel(x.act))}</p>
     ${done?`<p class="sc-why"><b>${fit==="either"?"This one could go on either side.":fit==="same"?"We put it here too.":"We put it on the other side."}</b> ${rich(l.why)}</p><div class="row">${lensBtn(l.q)}${keepBtn(l.q)}</div>`
     :!side?`<div class="sc-put"><button type="button" class="btn sm" data-act="scPut" data-k="${l.q}" data-v="f">Supports the claim</button><button type="button" class="btn sm" data-act="scPut" data-k="${l.q}" data-v="a">Challenges it</button></div>`
     :`<div class="sc-put"><button type="button" class="tog" data-act="scHeavy" data-k="${l.q}" aria-pressed="${heavy}">Heaviest</button><button type="button" class="btn sm quiet" data-act="scPut" data-k="${l.q}" data-v="">Take it off</button></div>`}</li>`};
  const col=(side,h)=>{const on=scOn(q,st,side);return `<section class="sc-col" aria-label="${h}"><h4 class="lh">${h}</h4>${on.length?`<ul class="sc-ul">${on.map(slip).join("")}</ul>`:`<p class="note">Nothing here yet.</p>`}</section>`};
  const path="notes.scales."+q.id+".line";
  return `${gameHead("The scales","For questions that ask how far. Put each line on the side it helps, choose the one that weighs most, and see which way you lean.")}
  <section class="panel flat sc">
   <div class="ask-row"><label class="qf-f" for="sc-pick"><span class="lab">Question</span><select id="sc-pick" data-ch="sc-pick">${list.map(x=>`<option value="${x.id}"${x===q?" selected":""}>${esc(x.t)}${scState(x.id).done?" (weighed)":""}</option>`).join("")}</select></label>
   <blockquote class="pq-focus"><p class="pq-q">${esc(scQuestion(q))}</p><p class="note">A practice question, in the style of the paper.</p></blockquote></div>
   <div class="sc-bench"><div class="sc-stand">
   <div class="sc-pic">${scSVG(q,st)}<p class="sc-ends" aria-hidden="true"><span>Supports</span><span>Challenges</span></p></div>
   <p class="sr" aria-live="polite">${left.length===ls.length?"The scales are empty.":esc(vd.t)}</p></div><div class="sc-table">
   ${left.length?`<h4 class="lh">${left.length===ls.length?"Six lines to weigh":left.length+" left to weigh"}</h4><ul class="sc-ul sc-wait">${left.map(slip).join("")}</ul>`:""}
   ${left.length<ls.length?`<div class="sc-cols">${col("f","Supports the claim")}${col("a","Challenges it")}</div>`:""}
   ${hidden?`<p class="note">${hidden} more line${hidden===1?" is":"s are"} under wraps while First reading is on.</p>`:""}</div></div>
   ${!left.length&&!done?`<div class="row"><button type="button" class="btn pri" data-act="scDone"${st.h?"":" disabled"}>Read the scales</button>${st.h?"":`<span class="note">First choose the line that weighs most.</span>`}</div>`:""}
   ${done?`<div class="sc-end" role="status"><h4 class="lh">Which way you lean</h4><p>${esc(vd.t)}</p><p class="sc-frame">${rich(vd.s)}</p>
     <p data-d="2">${rich(q.judge)}</p><p data-d="3"><b>Push it further.</b> Move your heaviest line to the other pan. Could you still argue for it there? If you could, it is worth a whole paragraph.</p>
     <label class="lab" for="${fid(path)}">Your judgement, in your own words</label>${ta(path,"To some extent … However … What matters most is …",3,"Your judgement")}
     <p class="advice-label"><span class="badge lab-note">Advice, not an AQA rule</span> You do not have to sit in the middle. Say how far, say why, and let your heaviest line do the most work.</p>
     <div class="row"><button type="button" class="btn" data-act="scAgain">Weigh it again</button><button type="button" class="btn pri" data-act="scNext">Another question</button></div></div>`:""}
  </section>`};
const scSave=(id,o)=>{nbSet("scales."+id,Object.assign({},scState(id),o));save();rerender()};
ACT.scPut=b=>{const id=V.sc,st=scState(id);if(st.done)return;const p=Object.assign({},st.p),k=b.dataset.k,v=b.dataset.v;
  if(v)p[k]=v;else delete p[k];scSave(id,{p,h:!v&&st.h===k?"":st.h||""});
  const n=$(v?".sc-wait button":`.sc-wait [data-k="${k}"]`)||$('.sc [data-act="scHeavy"]');if(n)n.focus({preventScroll:true})};
ACT.scHeavy=b=>{const id=V.sc,st=scState(id),k=b.dataset.k;scSave(id,{h:st.h===k?"":k});const n=$(`.sc [data-act="scHeavy"][data-k="${k}"]`);if(n)n.focus({preventScroll:true})};
ACT.scDone=()=>{const id=V.sc;scSave(id,{done:true});toastQ("done");const e=$(".sc-end");if(e)e.scrollIntoView({block:"nearest"})};
ACT.scAgain=()=>scSave(V.sc,{p:{},h:"",done:false});
ACT.scNext=()=>{const l=scOpen(),i=l.findIndex(x=>x.id===V.sc),n=l.slice(i+1).concat(l.slice(0,i+1)).find(x=>!scState(x.id).done)||l[(i+1)%l.length];go("games.scales."+n.id)};
CH["sc-pick"]=t=>go("games.scales."+t.value);
/* the beam and pans swing from where they were: the page is redrawn each time, so the last tilt is set first and then let go */
let SC_WAS={};
AFTER.games=(a=>(x,y)=>{if(a)a(x,y);if(x!=="scales")return;const beam=$(".sc-beam");if(!beam)return;
  const pans=$$(".sc-pan"),now=[beam,...pans].map(e=>e.style.transform),was=SC_WAS.id===V.sc?SC_WAS.t:null;SC_WAS={id:V.sc,t:now};
  if(!was)return;[beam,...pans].forEach((e,i)=>{e.style.transition="none";e.style.transform=was[i];void e.getBoundingClientRect();e.style.transition="";e.style.transform=now[i]})})(AFTER.games);
gameCards.push(["scales","The scales","Weigh six lines for a question that asks how far, then write your judgement.",()=>scOpen().length>0,()=>{const n=scDone();return n?n+" of "+SC_L.length+" weighed":""}]);
