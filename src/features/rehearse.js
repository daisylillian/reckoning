/* ================= DRESS REHEARSAL =================
   games.rehearse: twelve stages, each with one thing wrong. Tap it in the picture or choose it from the list, choose the line that proves it, and
   the stage is put right, with why it matters. Every right thing says why it is right. A footlight comes on for each stage put right
   (U.notes.rehearsed). At Stretch a director makes the mistake on purpose, and the answer is kept in U.notes.rehearse_text.<id>. Also a Classroom
   board. Content: REHEARSE; pictures: ART.rehearse. */
const RH=typeof REHEARSE!=="undefined"&&typeof ART!=="undefined"&&ART.rehearse?REHEARSE.filter(x=>ART.rehearse[x.id]):[];
const rhPool=()=>RH.filter(x=>frAllowed(x.act)),rhGot=()=>isObj(nb("rehearsed"))?nb("rehearsed"):{};
const rhNew=id=>{const x=RH.find(x=>x.id===id)||rhPool().find(x=>!rhGot()[x.id])||rhPool()[0];return GS.rehearse={id:x.id,step:0,seen:[],bad:[],proofs:shuffle(x.proof),say:""}};
const rhPic=(x,bad,tap)=>`<div class="rh-stage"><div class="rh-pic">${ART.rehearse[x.id](bad)}${tap?`<svg class="rh-hit" viewBox="0 0 300 190" aria-hidden="true">${x.things.map((t,i)=>`<rect data-act="rhTap" data-i="${i}" x="${t[1]}" y="${t[2]}" width="${t[3]}" height="${t[4]}"/>`).join("")}</svg>`:""}</div></div>`;
VIEW_GAMES.rehearse=()=>{
  const pool=rhPool(),st=GS.rehearse&&pool.some(x=>x.id===GS.rehearse.id)?GS.rehearse:rhNew(),x=RH.find(y=>y.id===st.id),got=rhGot(),i=pool.indexOf(x),next=pool.slice(i+1).concat(pool.slice(0,i)).find(y=>!got[y.id])||pool[(i+1)%pool.length],n=pool.filter(y=>got[y.id]).length,done=st.step===2;
  return `${gameHead("Dress rehearsal","The curtain goes up tomorrow, and one thing on each stage is wrong. Find it, prove it from the play, and put it right.")}
  <section class="panel flat rh"><div class="rh-two"><div class="rh-l">${rhPic(x,!done,st.step===0)}
   <div class="rh-foot" role="group" aria-label="The scenes">${pool.map((y,k)=>`<button type="button" class="${got[y.id]?"lit":""}" data-act="rhGo" data-k="${y.id}" aria-current="${y===x}" aria-label="Scene ${k+1}: ${esc(y.t)}${got[y.id]?", put right":""}"><i aria-hidden="true"></i></button>`).join("")}</div>
   <p class="rh-n">${n?`${n} of ${pool.length} put right.`:"A light comes on for each stage that you put right."}</p></div>
  <div class="rh-side"><p class="rh-t">${esc(actLabel(x.act))}: ${esc(x.t)}</p><div role="status">
   ${st.step===0?`<p class="rh-task">What is wrong on this stage? Tap it in the picture, or choose it here.</p>`:st.step===1?`<p class="rh-task">Yes: ${esc(x.things[x.wrong][0].replace(/^(The|What)\b/,m=>m.toLowerCase()))}. Which line proves it?</p>`:""}${st.say?`<p class="rh-say">${esc(st.say)}</p>`:""}</div>
   ${st.step===0?`<div class="rh-list">${x.things.map((t,k)=>`<button type="button" class="opt${st.seen.includes(k)?" rh-seen":""}" data-act="rhTap" data-i="${k}"${st.seen.includes(k)?" disabled":""}>${esc(t[0])}</button>`).join("")}</div>`:""}
   ${st.step===1?`<div class="rh-proofs">${st.proofs.map(q=>`<button type="button" class="rl-card${st.bad.includes(q)?" no":""}" data-act="rhProof" data-q="${q}"${st.bad.includes(q)?" disabled":""}><small>${esc(whoName(QUOTE(q).who)||"Stage direction")}</small><span>${qtext(QUOTE(q))}</span></button>`).join("")}</div>`:""}
   ${done?`<p class="rh-fix"><b>Put right.</b> ${esc(x.fix)}</p>${qchip(x.proof[0])}<p>${esc(x.why)}</p>${S.show>=3?`<label class="rh-q" for="${fid("notes.rehearse_text."+x.id)}"><b>And if it were on purpose?</b> ${esc(x.whatif)}</label>${ta("notes.rehearse_text."+x.id,"It would make the audience …",3,"If it were on purpose")}`:""}
    <div class="row"><button type="button" class="btn pri" data-act="rhGo" data-k="${next.id}">${n>=pool.length?"Look at another":"Next stage"}</button>${goBtn("act."+x.act,"Open "+actLabel(x.act),"btn")}</div>${n>=pool.length?`<p class="rh-end">Every stage is right. The curtain can go up.</p>`:""}`:""}</div></div></section>`};
/* the way on is the next thing in reach: the lines when it is found, then Next stage */
const rhTo=q=>{const e=$("#main .rh "+q);if(e)e.focus({preventScroll:true})};
ACT.rhGo=b=>{rhNew(b.dataset.k);rerender()};
ACT.rhTap=b=>{const st=GS.rehearse,x=RH.find(y=>y.id===st.id),i=+b.dataset.i;if(st.step)return;
  if(i===x.wrong){st.step=1;st.say="";rerender();return rhTo(".rh-proofs button")}
 else{if(!st.seen.includes(i))st.seen.push(i);st.say=x.things[i][0]+": "+x.things[i][5]}rerender()};
ACT.rhProof=b=>{const st=GS.rehearse,x=RH.find(y=>y.id===st.id),q=b.dataset.q;
  if(q===x.proof[0]){st.step=2;st.say="";toastQ("right");bump("rehearse");nbSet("rehearsed",Object.assign({},rhGot(),{[x.id]:1}));rerender();return rhTo(".row .btn.pri")}
  else{st.bad.push(q);st.say="That line is in the play, but it does not settle this. Which one would you read out to the director?"}rerender()};
/* the class board: talk first, then the stage put right */
const rhBoard=()=>{const l=rhPool();if(!l.length)return empty("Nothing here yet");const x=l.find(y=>y.id===V.rh)||l[0];V.rh=x.id;const on=V.rhShow===x.id;
  return `<div class="fz fz-b"><span class="fz-pic" role="img" aria-label="${esc(x.t)}, with ${on?"the mistake put right":"one thing wrong: "+esc(x.things.map(t=>t[0]).join("; "))}">${ART.rehearse[x.id](!on)}</span><div class="fz-side"><h4 class="fz-t">${esc(x.t)}</h4>${on?`<p><b>${esc(x.things[x.wrong][0])}.</b> ${esc(x.fix)}</p><p>${qtext(QUOTE(x.proof[0]))}</p><p class="fz-why">${esc(x.why)}</p>`:`<ol class="fz-q"><li>One thing on this stage is wrong. What is it?</li><li>Which line from the play proves it?</li><li>Why does it matter?</li></ol>`}
   <div class="row">${on?"":`<button type="button" class="btn pri" data-act="rhShow">Put it right</button>`}<button type="button" class="btn" data-act="rhMove">Next stage →</button></div></div></div>`};
ACT.rhShow=()=>{V.rhShow=V.rh;rerender()};
ACT.rhMove=()=>{const l=rhPool();V.rh=l[(l.findIndex(x=>x.id===V.rh)+1)%l.length].id;V.rhShow=null;rerender()};
if(RH.length){gameCards.push(["rehearse","Dress rehearsal","One thing on each stage is wrong. Find it, and prove it from the play.",()=>rhPool().length>0,()=>{const n=Object.keys(rhGot()).length;return n?`${n} of ${RH.length} put right`:""}]);
 BOARDS.push(["rehearse","Dress rehearsal"]);const _bb=boardBody;boardBody=k=>k==="rehearse"?rhBoard():_bb(k)}
