/* ================= FREEZE FRAME =================
   A scene from the play, stopped. Say what is happening; on Harder, choose the picture that comes next. The pictures are ART.beat
   (src/art/65-beats.js), the titles are MOMENTS, what happens is ACTS[n].onstage, and what to notice is TABLEAUX. Also a Classroom board,
   where the words wait until somebody asks for them. Scores are U.notes.play.freeze, as in every round. */
const FZ=typeof TABLEAUX!=="undefined"&&typeof ART!=="undefined"&&ART.beat?TABLEAUX:{};
const fzAt=id=>{const [n,k]=id.split("."),x=ACTN(n)||{},m=arr(((typeof MOMENTS!=="undefined"?MOMENTS:{})[n]||{}).moments).find(m=>m.beat===k-1)||{};return {id,n,t:m.t||"",say:arr(x.onstage)[k-1]||"",more:arr(x.detail)[k-1]||"",see:FZ[id].see,why:FZ[id].why}};
const fzPool=()=>Object.keys(FZ).filter(id=>frAllowed(+id[0])&&ART.beat[id]&&fzAt(id).t);
const fzPic=id=>`<span class="fz-pic" role="img" aria-label="${esc(FZ[id].see)}">${ART.beat[id]}</span>`;
const fzNext=id=>{const l=fzPool();return l[l.indexOf(id)+1]};
/* three choices that stay put while the question is open: titles, or on Harder the next picture with two from elsewhere in the play */
const fzOpts=(id,st)=>{const right=st.hard?fzNext(id):id,l=fzPool().filter(x=>x!==right&&x!==id);
  return st.opts[id]||(st.opts[id]=shuffle([right].concat(shuffle(l).slice(0,st.hard?2:3))))};
if(fzPool().length>5){rdDef("freeze",{title:"Freeze frame",each:"Scene",say:()=>"The play has been stopped. Look at who is there, where they stand and the light, then say what is happening.",hard:"Look at the scene, then choose the picture that comes next.",
  list:h=>{const l=fzPool();return shuffle(h?l.slice(0,-1):l).slice(0,6)},right:(id,st)=>st.hard?fzNext(id):id,
  q:(id,st)=>{const a=fzAt(id),done=st.log.length>st.i,nx=st.hard&&fzAt(fzNext(id)),o=fzOpts(id,st);
    return `<div class="fz">${fzPic(id)}<div class="fz-side"><p class="fz-ask">${st.hard?`${esc(a.t)}${/[?!.]$/.test(a.t)?"":"."} What comes next?`:"What is happening here?"}</p>
     ${st.hard?`<div class="fz-three" role="group">${o.map(k=>`<button type="button" class="fz-o${done?k===nx.id?" right":k===st.ans?" wrong":"":""}" data-act="rdAns" data-k="${k}"${done?" disabled":""}>${fzPic(k)}${done?`<b>${esc(fzAt(k).t)}</b>`:""}</button>`).join("")}</div>`:choices(o.map(k=>[k,fzAt(k).t]),st.ans,id,"rdAns")}
     ${done?rdFb(st,rich(st.hard?nx.say:a.say),"",`<p class="fz-why"><b>In the picture:</b> ${rich(st.hard?nx.why:a.why)}</p>`):""}</div></div>`},
  miss:id=>{const a=fzAt(id);return `${esc(a.t)} (${esc(actLabel(a.n))}): ${rich(a.say.split(". ")[0].replace(/\.$/,"")+".")}`},
  end:()=>"If you can picture who is in the room, you can place almost any line in the play.",more:goBtn("act.1","The scenes, act by act")});
 gameCards.push(["freeze","Freeze frame","The play has been stopped. What is happening, and what comes next?",()=>fzPool().length>5,()=>{const b=best("freeze","best");return b?`Best: ${b}`:""}]);
 BOARDS.push(["freeze","Freeze frame"])}
/* the class board: the picture large, three things to ask, and the answer when you want it */
const fzBoard=()=>{const l=fzPool();if(!l.length)return empty("Nothing here yet");if(!l.includes(V.fz))V.fz=l[0];const a=fzAt(V.fz),i=l.indexOf(V.fz);
  return `<div class="fz fz-b">${fzPic(a.id)}<div class="fz-side">${V.fzShow?`<h4 class="fz-t">${esc(a.t)}</h4><p>${rich(a.say)}</p><p class="fz-why"><b>In the picture:</b> ${rich(a.why)}</p>`:`<ol class="fz-q"><li>Who is in the room, and who is not?</li><li>What has just happened?</li><li>What does the light tell you?</li></ol>`}
   <div class="row">${V.fzShow?"":`<button type="button" class="btn pri" data-act="fzShow">Show the answer</button>`}<button type="button" class="btn" data-act="fzGo" data-v="-1"${i<1?" disabled":""}>← Back</button><button type="button" class="btn" data-act="fzGo" data-v="1"${i>=l.length-1?" disabled":""}>Next scene →</button><button type="button" class="btn" data-act="fzGo" data-v="0">Any scene</button></div></div></div>`};
ACT.fzShow=()=>{V.fzShow=true;rerender()};
ACT.fzGo=b=>{const l=fzPool(),v=+b.dataset.v;V.fz=v?l[l.indexOf(V.fz)+v]||V.fz:shuffle(l.filter(x=>x!==V.fz))[0];V.fzShow=false;rerender()};
{const _bb=boardBody;boardBody=k=>k==="freeze"?fzBoard():_bb(k)}
