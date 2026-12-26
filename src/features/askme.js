/* ================= ASK ME ABOUT IT =================
   #askme[.<set>]: five questions for somebody who has not read the play (a parent, a carer, a friend) to read out. They tap each thing they hear, so
   the marking is done for them, then one harder question opens. Nothing is stored. It also prints as a sheet to take home (PS.askme).
   Content: ASKME (src/content/askme.js). It sits under Test soon. */
const AM=typeof ASKME!=="undefined"?ASKME:{cards:[],sets:[],story:[]};
const amOk=c=>(!c.act||frAllowed(c.act))&&(!c.qid||QUOTE(c.qid));
const amPool=set=>arr(AM.cards).filter(c=>amOk(c)&&(set==="mix"||c.set===set));
const amNew=set=>GS.askme={set,list:(set==="mix"?shuffle(amPool(set)):amPool(set)).slice(0,5).map(c=>c.id),i:0,heard:{},more:false};
const amHead=()=>head("Test soon","Ask me about it","");
const amLine=c=>c.qid?`<p class="am-q">${qtext(QUOTE(c.qid))}</p>`:"";
VIEWS.askme=a=>{
  const sets=AM.sets.filter(s=>amPool(s.id).length),st=GS.askme;
  if(!a||!(a==="mix"||sets.some(s=>s.id===a)))return `${head("Test soon","Ask me about it","Give this screen to somebody else: a parent, a carer, a friend. They ask the questions, and they do not need to have read the play.")}
   <div class="am-two"><div>${ART.askme?ART.askme(2,5):""}</div><section class="panel flat"><h3 class="lh">For the person asking</h3><ol class="sn-six am-how">${["Read each question aloud. Do not show the screen.","Listen, and tap each thing that you hear. The idea is enough. The words can be different.","Say what was missed, then ask the harder question."].map((t,i)=>`<li><i aria-hidden="true">${i+1}</i><p>${t}</p></li>`).join("")}</ol>
    ${fold("Never read it? The play in five sentences",`<ol class="list">${AM.story.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>`)}<p class="note">The play deals with suicide, and with how badly a young woman is treated. Leave out any question that is hard to talk about.</p></section></div>
   <h3 class="lh">What shall we talk about?</h3><div class="am-sets"><button type="button" class="am-set mix" data-go="askme.mix"><b>A mixture</b><span>Five questions from anywhere</span></button>${sets.map(s=>`<button type="button" class="am-set" data-go="askme.${s.id}"><b>${esc(s.t)}</b><span>${esc(s.d)}</span></button>`).join("")}</div>
   <p class="row">${goBtn("classroom.print.askme","Print it as a sheet","sm")}</p>
   ${nextStep([["Review today","The same facts, on your own.",`data-go="games.review"`],["Test soon","Ten minutes, thirty, or the night before.",`data-go="soon"`]])}`;
  const s=st&&st.set===a?st:amNew(a),name=a==="mix"?"A mixture":sets.find(x=>x.id===a).t,all=s.list.map(id=>AM.cards.find(c=>c.id===id)),n=x=>arr(s.heard[x.id]).length;
  if(s.i>=all.length){const got=all.reduce((t,c)=>t+n(c),0),of=all.reduce((t,c)=>t+c.hear.length,0),gaps=all.filter(c=>n(c)<c.hear.length);
   return `${amHead()}<section class="panel flat rd-end gend${gaps.length?" side":""}"><div class="rd-res">${ART.askme?`<span class="am-end">${ART.askme(got,of)}</span>`:""}<p class="big">${got} of ${of}</p><p>${gaps.length?"That is how many things came up. Now give the screen back, and look at what was missed.":"Everything came up. Give the screen back, and ask what was hardest to put into words."}</p><div class="row"><button type="button" class="btn pri" data-act="amAgain" data-k="${a}">Ask again</button>${goBtn("askme","Something else")}</div></div>
   ${gaps.length?`<div class="am-gaps"><h3 class="lh">What was missed</h3><ul class="list">${gaps.map(c=>`<li><b>${esc(c.q)}</b><br>${c.hear.filter((_,i)=>!s.heard[c.id]||!s.heard[c.id].includes(i)).map(esc).join(". ")}. <button type="button" class="link" data-go="${esc(c.go)}">Read about it</button></li>`).join("")}</ul></div>`:""}</section>`}
  const c=all[s.i],h=s.heard[c.id]||[];
  return `${amHead().replace("</header>",`<div class="rd-top"><p class="count">${esc(name)}. Question ${s.i+1} of ${all.length}</p></div></header>`).replace('class="head','class="rd-h head')}
  <section class="panel flat am"><div class="am-two"><div class="am-pic">${ART.askme?ART.askme(h.length,c.hear.length):""}<p class="note">Answering? Look at the lamp and not at the list. It gets brighter with each thing you say.</p></div>
  <div class="am-card"><p class="am-h">Read this aloud</p>${amLine(c)}<h3 class="am-ask" tabindex="-1">${rich(c.q,{plain:true})}</h3>
   <p class="am-h" id="am-hear">Tap what you hear</p><div class="am-hear" role="group" aria-labelledby="am-hear">${c.hear.map((t,i)=>`<button type="button" data-act="amHear" data-i="${i}" aria-pressed="${h.includes(i)}"><i aria-hidden="true">${h.includes(i)?"✓":""}</i>${esc(t)}</button>`).join("")}</div>
   ${s.more?`<div class="am-more"><p class="am-h">Then ask</p><p class="am-ask2">${rich(c.more.q,{plain:true})}</p><p class="note"><b>A good answer:</b> ${rich(c.more.a,{plain:true})}</p></div>`:""}
   <div class="row">${s.i?`<button type="button" class="btn" data-act="amStep" data-v="-1">Back</button>`:""}${s.more?"":`<button type="button" class="btn" data-act="amMore">A harder question</button>`}<button type="button" class="btn pri" data-act="amStep" data-v="1">${s.i<all.length-1?"Next question":"Finish"}</button></div></div></div></section>`};
ACT.amHear=b=>{const s=GS.askme,id=s.list[s.i],h=s.heard[id]||(s.heard[id]=[]),i=+b.dataset.i,at=h.indexOf(i);if(at>=0)h.splice(at,1);else{h.push(i);tone(440+h.length*70,0,.12,.04)}rerender();const e=$(`.am-hear [data-i="${i}"]`);if(e)e.focus({preventScroll:true})};
ACT.amMore=()=>{GS.askme.more=true;rerender();const e=$('.am [data-act="amStep"][data-v="1"]');if(e)e.focus({preventScroll:true})};
ACT.amStep=b=>{const s=GS.askme;s.i=Math.max(0,s.i+ +b.dataset.v);s.more=false;if(s.i>=s.list.length)bump("askme");rerender();const e=$("#main .am-ask")||$("#main .rd-end .btn.pri");if(e)e.focus({preventScroll:true})};
ACT.amAgain=b=>{amNew(b.dataset.k);rerender()};
{const _s=SUB.soon;SUB.soon=()=>_s().concat([["askme","Ask me about it"]])}
/* the sheet: five questions on a page, one from each set, for a bag or a parents' evening */
PS.askme={t:"Ask me about it",d:"To take home. Questions for somebody who has not read the play.",help:null,
  make:o=>{const pick=["story","people","lines","ideas","exam"].flatMap(k=>{const l=o.r(arr(AM.cards).filter(c=>c.set===k&&(!c.act||upOk({act:c.act}))&&amOk(c)));return l.slice(0,1)});
   return [`<p class="ps-inst">You do not need to have read the play. Read each question aloud, and tick what you hear. The idea is enough: the words can be different. The play deals with suicide and with how badly a young woman is treated, so leave out any question that is hard to talk about.</p><section class="ps-box"><h3>The play in five sentences</h3><p>${AM.story.map(esc).join(" ")}</p></section><ol class="ps-ol ps-am">${pick.map(c=>`<li><p class="ps-big">${c.qid?psQ(QUOTE(c.qid))+" ":""}${rich(c.q,{plain:true})}</p><ul>${c.hear.map(t=>`<li><i></i>${esc(t)}</li>`).join("")}</ul><p class="ps-st">Then ask: ${rich(c.more.q,{plain:true})} <span>(${rich(c.more.a,{plain:true})})</span></p></li>`).join("")}</ol>`]}};
