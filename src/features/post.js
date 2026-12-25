/* ================= THE BRUMLEY EVENING POST =================
   games.post[.<story id>]: an invented newspaper that gets the play wrong on purpose. A new story each day, the same for everybody.
   Some facts are underlined; four are wrong. Tap one: an error is struck out and corrected in red, a sound fact is ticked and counts as
   a false alarm. Then the story as it should have been, what the paper left out, and a result to copy that gives nothing away.
   Content: POST, ADS (src/content/post.js). Kept under U.notes.post.<id> {t:[taps], up}, so saved work covers it. */
const EP_L=typeof POST!=="undefined"?POST:[],EP_ADS=typeof ADS!=="undefined"?ADS:[];
const epOpen=()=>EP_L.filter(p=>frAllowed(p.a));
const epToday=()=>{const l=epOpen();return l.length?l[dayIndex()%l.length]:null};
const epOf=id=>epOpen().find(p=>p.id===id);
const epState=id=>nb("post."+id)||{};
/* a story as pieces: text, or {i, t, fix, why} for an underlined fact */
const epParts=p=>{let i=0;return p.t.split(/(\[[^\]]+\])/).filter(Boolean).map(s=>{if(s[0]!=="[")return s;
  const b=s.slice(1,-1),j=b.indexOf(">");if(j<0)return {i:i++,t:b};const [fix,why]=b.slice(j+1).split("|");return {i:i++,t:b.slice(0,j),fix,why}})};
const epFacts=p=>epParts(p).filter(isObj);
const epScore=p=>{const st=epState(p.id),t=arr(st.t),f=epFacts(p),bad=f.filter(x=>x.fix);
  return {bad:bad.length,got:bad.filter(x=>t.includes(x.i)).length,miss:t.filter(i=>f[i]&&!f[i].fix).length,up:!!st.up}};
const epEnd=p=>{const s=epScore(p);return s.up||s.got===s.bad};
const epDone=()=>EP_L.filter(epEnd).length;
const epDate=()=>new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long"});
VIEW_GAMES.post=(a,b)=>{
  const list=epOpen(),day=epToday();if(!day)return gameHead("The Brumley Evening Post","")+empty("No paper yet");
  const p=epOf(b)||day,s=epScore(p),end=epEnd(p),t=arr(epState(p.id).t),parts=epParts(p),n=EP_L.indexOf(p)+1;
  const fact=x=>{const hit=t.includes(x.i);
    if(hit&&x.fix)return `<span class="ep-bad"><s>${esc(x.t)}</s> <ins>${esc(x.fix)}</ins></span>`;
    if(end&&x.fix)return `<span class="ep-bad missed"><s>${esc(x.t)}</s> <ins>${esc(x.fix)}</ins></span>`;
    if(hit)return `<span class="ep-ok">${esc(x.t)}<span aria-hidden="true">✓</span><span class="sr"> (this is right)</span></span>`;
    return end||arr(epState(p.id).out).includes(x.i)?esc(x.t):`<button type="button" class="ep-f" data-act="epTap" data-i="${x.i}">${esc(x.t)}</button>`};
  const fixes=parts.filter(x=>isObj(x)&&x.fix&&(end||t.includes(x.i)));
  const ads=EP_ADS.length?[0,9,18].map(k=>EP_ADS[(dayIndex()+k)%EP_ADS.length]):[];
  return `${gameHead("The Brumley Evening Post","An invented paper that gets the play wrong on purpose. Four of the underlined facts are errors. Tap the ones you would correct.")}
  <article class="ep" aria-label="${esc(p.h)}">
   <header class="ep-mast"><p class="ep-ear" aria-hidden="true">Late<br>edition</p><p class="ep-name">Brumley Evening Post</p><p class="ep-ear" aria-hidden="true">One<br>halfpenny</p></header>
   <p class="ep-date"><span>No. ${n}</span><span>${p===day?esc(epDate()):"Back number"}</span><span>${esc(p.sec)}</span></p>
   <div class="ep-cols"><div class="ep-main"><h3 class="ep-h">${esc(p.h)}</h3>
     <p class="ep-t">${parts.map(x=>typeof x==="string"?esc(x):fact(x)).join("")}</p>
     <p class="ep-count" role="status">${end?(s.up?`You found ${s.got} of ${s.bad}. The rest are corrected above.`:s.miss?`All ${s.bad} errors found, with ${s.miss} false alarm${s.miss===1?"":"s"}.`:`All ${s.bad} errors found, and no false alarms.`):`${s.got} of ${s.bad} errors found${s.miss?`, ${s.miss} false alarm${s.miss===1?"":"s"}`:""}.`}</p>
     ${end?"":`<p class="row"><button type="button" class="btn sm" data-act="epUp" data-k="${esc(p.id)}">Show me the rest</button>${epSound(p).length>1?`<button type="button" class="btn sm quiet" data-act="epOut" data-k="${esc(p.id)}">Rule out two sound facts</button>`:""}</p>`}</div>
    ${ads.length?`<aside class="ep-ads" aria-label="Small ads"><h4>Small ads</h4>${ads.map(x=>`<p>${esc(x)}</p>`).join("")}</aside>`:""}</div>
  </article>
  ${fixes.length?`<section class="panel flat ep-desk"><h4 class="lh">Corrections</h4><ul class="ep-fix">${fixes.map(x=>`<li><b>${esc(upFirst(x.fix))}</b>, not ${esc(x.t)}. ${esc(x.why||"")}</li>`).join("")}</ul>
   ${end?`<p class="ep-left"><b>What the paper left out.</b> ${esc(p.left)}</p>
   <div class="row"><button type="button" class="btn" data-act="epCopy" data-k="${esc(p.id)}">Copy my result</button><button type="button" class="btn quiet" data-act="epAgain" data-k="${esc(p.id)}">Clear and try again</button>${list.some(x=>!epEnd(x))?`<button type="button" class="btn pri" data-act="epNext">Another edition</button>`:""}</div>`:""}</section>`:""}
  ${fold(`Back numbers (${list.length})`,`<p class="note">${epDone()} of ${EP_L.length} editions corrected. A new one is on the front page each day.</p><ul class="ep-back">${list.map(x=>{const y=epScore(x),e=epEnd(x);return `<li><button type="button" class="ep-bk${x===p?" on":""}" data-go="games.post.${x.id}"${x===p?' aria-current="page"':""}><b>${esc(x.h)}</b><span>${esc(x.sec)}, ${esc(actLabel(x.a))}${e?`. ${y.got} of ${y.bad}`:t&&x===day?". Today’s":""}</span></button></li>`}).join("")}</ul>${list.length<EP_L.length?`<p class="note">${EP_L.length-list.length} more are held back while First reading is on.</p>`:""}`)}`};
const epPut=(id,o)=>{nbSet("post."+id,Object.assign({},epState(id),o));save();rerender()};
const epCur=()=>epOf(ROUTE.b)||epToday();
ACT.epTap=b=>{const p=epCur(),i=+b.dataset.i;if(!p||epEnd(p))return;const x=epFacts(p)[i],t=arr(epState(p.id).t);if(!x||t.includes(i))return;
  epPut(p.id,{t:t.concat(i)});const e=epEnd(p);toastQ(e?"done":x.fix?"right":"wrong");
  const f=$$(".ep-f"),n=f[Math.min(epFacts(p).filter(y=>y.i<i&&!arr(epState(p.id).t).includes(y.i)).length,f.length-1)];if(n)n.focus({preventScroll:true})};
/* the easier route: two sound facts lose their underline, and are not counted as false alarms */
const epSound=p=>{const s=epState(p.id),t=arr(s.t),o=arr(s.out);return epFacts(p).filter(x=>!x.fix&&!t.includes(x.i)&&!o.includes(x.i)).map(x=>x.i)};
ACT.epOut=b=>{const p=epOf(b.dataset.k);if(p)epPut(p.id,{out:arr(epState(p.id).out).concat(shuffle(epSound(p)).slice(0,2))})};
ACT.epUp=b=>epPut(b.dataset.k,{up:true});
ACT.epAgain=b=>epPut(b.dataset.k,{t:[],out:[],up:false});
ACT.epNext=()=>{const l=epOpen(),i=l.indexOf(epCur()),n=l.slice(i+1).concat(l.slice(0,i+1)).find(x=>!epEnd(x));if(n)go("games.post."+n.id)};
/* a result that spoils nothing: a filled square for each error found, a hollow one for each missed, a cross for a false alarm */
ACT.epCopy=b=>{const p=epOf(b.dataset.k);if(!p)return;const s=epScore(p);
  copyText(`Brumley Evening Post, No. ${EP_L.indexOf(p)+1}\n${"■".repeat(s.got)}${"□".repeat(s.bad-s.got)}${s.miss?" "+"×".repeat(s.miss):""}\n${s.got} of ${s.bad} errors found, ${s.miss} false alarm${s.miss===1?"":"s"}`)};
gameCards.push(["post","The Brumley Evening Post","A newspaper that gets the play wrong. Find the four errors.",()=>epOpen().length>0,()=>{const n=epDone();return n?n+" corrected":""}]);
