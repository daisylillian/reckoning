/* ================= ONE GIRL OR FIVE? =================
   games.photo: what ties each of the five to the dead girl, what the family can prove, and whether it matters. Content: PHOTO
   (src/content/photo.js). A thread runs from each portrait to the one photograph: solid for a photograph, dashed for a name, dotted for a
   story. In the last part the pupil can pull it apart into five, Gerald's way. The answer is kept in U.notes.photo_text. */
const VW=typeof PHOTO!=="undefined"?PHOTO:null;
const vwState=()=>gstate("photo",()=>({link:{},proof:{},part:0,view:""}));
const vwEva=n=>`<span class="vw-card">${personArt("eva","vw-eva")}<small>${esc(n)}</small></span>`;
function vwPicture(st){
  const L=VW.links,five=st.part===2&&st.view==="five",at=L.findIndex(x=>st.link[x.who]==null);
  const x=i=>10+i*20;
  return `<div class="vw-pic${five?" five":""}"><ol class="vw-who">${L.map((l,i)=>{const got=st.link[l.who]!=null;return `<li class="${i===at&&st.part===0?"now":""}${got?" got":""}">${personArt(l.who,"vw-face")}<b>${esc((PERSON(l.who)||{}).name.split(" ")[0])}</b><small>${got?esc(VW.ways[l.how][1]):"?"}</small></li>`}).join("")}</ol>
   <svg class="vw-ropes" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">${L.map((l,i)=>st.link[l.who]!=null?`<path class="w-${l.how}${st.last===l.who?" new":""}" d="M${x(i)} 0C${x(i)} 22 ${five?x(i):50} 18 ${five?x(i):50} 40"/>`:"").join("")}</svg>
   <div class="vw-cards">${five?L.map(l=>vwEva(l.name)).join(""):vwEva(st.part===2?"the photograph":"")}</div></div>`}
VIEW_GAMES.photo=()=>{
  const head=gameHead("One girl or five?","In Act 3 Gerald says that the Inspector may have talked about a different girl each time. Test the evidence.");
  if(!VW||!frAllowed(3))return head+empty("Nothing here yet","This opens when you have read to the end of the play.");
  const st=vwState(),L=VW.links,done0=L.every(l=>st.link[l.who]!=null),done1=VW.proof.every((p,i)=>st.proof[i]!=null);
  const nav=`<ol class="vw-nav">${["The links","The proof","Does it matter?"].map((t,i)=>`<li><button type="button" data-act="vwPart" data-k="${i}"${st.part===i?' aria-current="step"':""}${i&&!(i===1?done0:done1)?" disabled":""}><i>${i+1}</i> ${t}</button></li>`).join("")}</ol>`;
  let body="";
  if(st.part===0){
    const now=L.find(l=>st.link[l.who]==null),last=L.find(l=>l.who===st.last),nm=l=>whoName(l.who);
    const fb=last?`<div class="gfb" role="status"><p><b>${st.link[last.who]===last.how?"Yes.":"Not quite."}</b> ${esc(last.why)}</p></div>`:"";
    body=`${fb}${now?`<h3 class="lh vw-ask">What ties ${esc(nm(now))} to the dead girl?</h3>${choices(["photo","name","told"].map(k=>[k,VW.ways[k][0].replace("He or she",["sheila","sybil"].includes(now.who)?"She":"He")]),null,now.how,"vwLink")}`
      :`<p class="vw-sum">Three photographs, one name and one story. Nobody checks one against another while the Inspector is there.</p><div class="row vw-go"><button type="button" class="btn pri" data-act="vwPart" data-k="1">What can they prove?</button></div>`}`}
  else if(st.part===1){
    const n=VW.proof.filter((p,i)=>st.proof[i]!=null).length,right=VW.proof.filter((p,i)=>st.proof[i]===p.sure).length;
    body=`<h3 class="lh vw-ask">Just before the last telephone call, what can the family be sure of?</h3><ul class="vw-proof">${VW.proof.map((p,i)=>{const a=st.proof[i],d=a!=null;return `<li class="${d?(a===p.sure?"right":"wrong"):""}"><p>${esc(p.t)}</p><div class="seg" role="group" aria-label="${esc(p.t)}">${[[1,"Sure"],[0,"Not sure"]].map(([v,t])=>`<button type="button" data-act="vwProof" data-i="${i}" data-v="${v}" aria-pressed="${d&&a===!!v}"${d?" disabled":""}>${t}</button>`).join("")}</div>${d?`<p class="vw-why" role="status"><b>${a===p.sure?"Yes.":p.sure?"They can be sure of this.":"They cannot be sure."}</b> ${esc(p.why)}</p>`:""}</li>`}).join("")}</ul>
     ${n===VW.proof.length?`<div class="row vw-go"><p>${right} of ${n}. ${right===n?"Better than Gerald.":"Read the reasons again."}</p><button type="button" class="btn pri" data-act="vwPart" data-k="2">Does it matter?</button></div>`:""}`}
  else{
    const v=VW.views.find(x=>x.k===st.view)||VW.views[1];
    body=`<div class="seg vw-seg" role="group" aria-label="Two ways to see it">${VW.views.map(x=>`<button type="button" data-act="vwView" data-k="${x.k}" aria-pressed="${x===v}">${esc(x.label)}</button>`).join("")}</div>
     <div class="vw-two"><div role="status"><blockquote class="vw-line"><p>${rich(qtext(QUOTE(v.q)))}</p><footer>${esc(whoName(v.who))}, Act 3</footer></blockquote><p>${esc(v.text)}</p><p>${rich(v.so)}</p><p data-d="2"><b>Worth using.</b> ${esc(VW.use)}</p><p data-d="3"><b>Push further:</b> ${esc(VW.push)}</p></div>
     <div><label class="lab" for="${fid("notes.photo_text")}">${esc(VW.ask)}</label>${ta("notes.photo_text",VW.start,5,"Your answer")}<div class="row"><button type="button" class="btn" data-act="vwAgain">Start again</button></div></div></div>`}
  return `${head}<section class="panel flat vw">${nav}${vwPicture(st)}<div class="vw-body">${body}</div></section>`};
ACT.vwPart=b=>{const st=vwState();st.part=+b.dataset.k;st.last="";if(st.part===2&&!st.view)st.view="five";rerender()};
ACT.vwLink=b=>{const st=vwState(),l=VW.links.find(x=>st.link[x.who]==null);if(!l)return;st.link[l.who]=b.dataset.k;st.last=l.who;toastQ(b.dataset.k===l.how?"right":"wrong");rerender();
  if(VW.links.every(x=>st.link[x.who]!=null)){const n=VW.links.filter(x=>st.link[x.who]===x.how).length;nbSet("play.photo",{best:Math.max(n,(nb("play.photo")||{}).best||0)});save()}};
ACT.vwProof=b=>{const st=vwState(),i=+b.dataset.i;st.proof[i]=b.dataset.v==="1";toastQ(st.proof[i]===VW.proof[i].sure?"right":"wrong");rerender()};
ACT.vwView=b=>{vwState().view=b.dataset.k;rerender()};
ACT.vwAgain=()=>{delete GS.photo;rerender()};
gameCards.push(["photo","One girl or five?","Gerald has a theory about the photograph. Test it.",()=>!!VW&&frAllowed(3),()=>{const o=nb("play.photo");return o&&o.best?`Best: ${o.best} of 5`:""}]);
