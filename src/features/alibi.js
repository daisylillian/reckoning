/* ================= SPOT THE LIE =================
   games.alibi: a made-up statement of five sentences. One is false to the play: find it, then choose the line that proves it. At Stretch, find a
   sentence that is true and hides something, and rewrite it so that it tells the whole truth (U.notes.alibi_text.<id>). A true sentence says why it is
   true, so a wrong tap still teaches something. Solved statements are kept in U.notes.alibis. Content: ALIBI in src/content/alibi.js. */
const AL=typeof ALIBI!=="undefined"?ALIBI:[];
const alNew=id=>{const a=AL.find(x=>x.id===id)||AL[0];return GS.alibi={id:a.id,step:0,seen:[],proofs:shuffle(a.proof),bad:[],halfBad:[],say:""}};
VIEW_GAMES.alibi=()=>{
  const st=GS.alibi||alNew(AL[0].id),a=AL.find(x=>x.id===st.id),got=isObj(nb("alibis"))?nb("alibis"):{},end=st.step===2&&S.show<3||st.step===3,next=AL[(AL.indexOf(a)+1)%AL.length];
  const task=st.step===0?`Four of these sentences are true. Tap the one that is not.${S.show===1?` Think about ${actLabel(a.act)}.`:""}`:st.step===1?"Which line from the play proves that it is a lie?":st.step===2&&S.show>=3?"Now find the sentence that is true but hides something.":"";
  return `${gameHead("Spot the lie","A statement for the police, made up for this game. One sentence in it is false. Find it and prove it.")}
  <section class="panel flat al"><nav class="mi-who" aria-label="Whose statement">${AL.map(x=>`<button type="button" data-act="alGo" data-k="${x.id}" aria-pressed="${x===a}">${x.who?personArt(x.who,"mi-face"):`<span class="mi-face al-fam" aria-hidden="true">${ART.symbol&&ART.symbol.house||""}</span>`}<span>${esc(x.who?miFirst(x.who):"The family")}${got[x.id]?" ✓":""}</span></button>`).join("")}</nav>
  <div class="al-two"><div class="al-sheet"><p class="al-head"><span>Brumley, spring 1912</span><b>${esc(a.name)}</b></p>
   <ol>${a.say.map((x,i)=>{const lie=i===a.lie&&st.step>0,half=i===a.half&&st.step===3,seen=st.seen.includes(i);
     return `<li class="${lie?"lie":half?"half":seen?"true":""}"><button type="button" data-act="alTap" data-i="${i}"${lie||half||end||st.step===1?" disabled":""}><span class="al-s">${esc(x[0])}</span></button>${lie||seen?`<p class="al-note">${esc(x[1])}</p>`:""}${half?`<p class="al-note">${esc(a.hides)}</p>`:""}</li>`}).join("")}</ol>
   <p class="al-sign" aria-hidden="true">${a.who?esc(whoName(a.who)):"The Birlings"}</p></div>
  <div class="al-side" role="status">${task?`<p class="al-task">${esc(task)}</p>`:""}${st.say?`<p class="al-say">${esc(st.say)}</p>`:""}
   ${st.step===1?`<div class="al-proofs">${st.proofs.map(q=>`<button type="button" class="rl-card${st.bad.includes(q)?" no":""}" data-act="alProof" data-q="${q}"${st.bad.includes(q)?" disabled":""}><small>${esc(whoName(QUOTE(q).who)||"Stage direction")}</small><span>${qtext(QUOTE(q))}</span></button>`).join("")}</div>`:""}
   ${st.step>=2?`<div class="al-proved"><p class="mi-h">The proof</p>${qchip(a.proof[0])}<p>${esc(a.why)}</p></div>`:""}
   ${st.step===3?`<label class="mi-h" for="${fid("notes.alibi_text."+a.id)}">Rewrite that sentence so that it tells the whole truth.</label>${ta("notes.alibi_text."+a.id,a.say[a.half][0].replace(/\.$/,"")+", but…",3,"The whole truth")}`:""}
   ${end?`<div class="row"><button type="button" class="btn pri" data-act="alGo" data-k="${next.id}">Next: ${esc(next.who?miFirst(next.who):"The family")}</button></div>`:""}</div></div></section>`};
ACT.alGo=b=>{alNew(b.dataset.k);rerender()};
ACT.alTap=b=>{const st=GS.alibi,a=AL.find(x=>x.id===st.id),i=+b.dataset.i;st.say="";
  if(st.step===0){if(i===a.lie)st.step=1;else if(!st.seen.includes(i)){st.seen.push(i);st.say="That one is true. Look at the note beside it, then try again."}}
  else if(st.step===2&&S.show>=3){if(i===a.half)st.step=3;else st.say=st.seen.includes(i)?"That one is plain enough. What does another sentence leave out?":"That one hides very little. Which sentence would Eva Smith want to add to?",st.seen.includes(i)||st.seen.push(i)}
  rerender()};
ACT.alProof=b=>{const st=GS.alibi,a=AL.find(x=>x.id===st.id),q=b.dataset.q;if(q===a.proof[0]){st.step=2;st.say="";toastQ("right");bump("alibi");const n=isObj(nb("alibis"))?nb("alibis"):{};n[a.id]=1;nbSet("alibis",n);if(AL.every(x=>n[x.id]))eggDo("alibi-all")}
  else{st.bad.push(q);st.say="That line is in the play, but it does not show that the sentence is false."}rerender()};
if(AL.length)gameCards.push(["alibi","Spot the lie","A statement for the police with one false sentence in it. Find the lie, then prove it.",()=>QB.length>0,()=>{const n=Object.keys(nb("alibis")||{}).length;return n?n+" of "+AL.length+" proved":""}]);
