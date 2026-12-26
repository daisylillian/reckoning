/* ================= NEW YEAR RESOLUTIONS =================
   games.resolve: seven made-up cards for 1 January 1913. Whose card is it, and will they keep it? The second question is the one that essays ask
   (who changes?), so it has a line to argue from and a reading, never a right answer. It is on the Games page from Boxing Day to the end of January,
   and in Edna's list all year. Content: RESOLVE. */
const RZ=typeof RESOLVE!=="undefined"?RESOLVE:[],rzOf=id=>RZ.find(x=>x.id===id);
const rzSeason=()=>{const t=new Date(),n=(t.getMonth()+1)*100+t.getDate();return n>=1226||n<=131};
const RZ_KEEP=[["yes","Yes"],["maybe","It could go either way"],["no","No"]];
if(RZ.length){
 rdDef("resolve",{title:"New Year resolutions",each:"Card",say:()=>"Made-up cards, written about nine months after the play. Whose is this one?",
  list:()=>shuffle(RZ.map(x=>x.id)),right:id=>rzOf(id).who,
  q:(id,st)=>{const x=rzOf(id),done=st.log.length>st.i,said=(st.keep||{})[id],o=st.opts[id]||(st.opts[id]=shuffle(RZ.map(y=>y.who)));
   return `<div class="rz-card"><p class="rz-d">1 January 1913</p><p class="rz-t">${esc(x.t)}</p><p class="rz-s">${done?esc(whoName(x.who)):"&nbsp;"}</p></div>
    ${done?"":`<div class="rz-who" role="group" aria-label="Who wrote it?">${o.map(w=>`<button type="button" class="opt" data-act="rdAns" data-k="${w}"><span class="opt-f" aria-hidden="true">${faceArt(w)}</span><span>${esc(whoName(w))}</span></button>`).join("")}</div>`}
    ${done?rdFb(st,`${esc(whoName(x.who))}. ${esc(x.clue)}`,"",`<div class="rz-keep"><p class="rz-ask">Will ${x.who==="inspector"?"he":esc(whoFirst(x.who))} keep it?</p>${said?`<p><b>You said: ${esc(RZ_KEEP.find(k=>k[0]===said)[1].toLowerCase())}.</b> ${said===x.keep?"This guide thinks so too.":`This guide would say: ${esc(RZ_KEEP.find(k=>k[0]===x.keep)[1].toLowerCase())}.`} ${esc(x.why)}</p><p>A line to argue from: ${qchip(x.qid)}</p>`:`<div class="row">${RZ_KEEP.map(([k,t])=>`<button type="button" class="btn" data-act="rzKeep" data-k="${k}">${t}</button>`).join("")}</div>`}</div>`):""}`},
  miss:id=>{const x=rzOf(id);return `${esc(x.t)} <b>${esc(whoName(x.who))}.</b>`},
  end:()=>"There is no card from Eva Smith. She did not live to see the new year.",more:goBtn("people","Who changes?")});
 ACT.rzKeep=b=>{const st=GS.resolve;if(!st)return;(st.keep=st.keep||{})[st.list[st.i]]=b.dataset.k;rerender();const n=$("#main .rd [data-act='rdNext']");if(n)n.focus({preventScroll:true})};
 if(rzSeason())gameCards.push(["resolve","New Year resolutions","Whose card is it, and will they keep it?",()=>true,()=>{const p=nb("play.resolve");return p&&p.best?`Best: ${p.best}`:""}]);
 /* the way in from the charm that hangs at New Year, and from Edna's list all year round */
 const _yc=ACT.yrDay;ACT.yrDay=b=>{_yc(b);if(/^(christmas|newyear)$/.test(b.dataset.k)&&rzSeason()){const r=$("#eggcard .ec-row");if(r)r.insertAdjacentHTML("afterbegin",`<button type="button" class="btn sm" data-go="games.resolve">The family’s resolutions</button>`)}};
 const _ye=VIEWS.edna;VIEWS.edna=(a,b)=>_ye(a,b)+`<p class="row rz-in">${goBtn("games.resolve","The family’s New Year resolutions","sm")}</p>`;
}
