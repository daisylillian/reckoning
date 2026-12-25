/* ================= TIMELINE: the text as a line of moments =================
   As Hereafter's Timeline shows Macbeth (Daisy, 12 Dec 2026): the whole text on one line at the top, then the act or stave
   with its big question, a row of moment cards, and the open moment (what happens, the lines from it, what changes).
   #play.<n>.<i> opens moment i of act or stave n; #play opens the last moment opened this visit, or the first.
   TL_GROUPS() is the one place that knows where the moments come from (see the adapter at the foot of this file). */
const tlRoman=n=>["","I","II","III","IV","V","VI"][n]||String(n);
function tlPick(a,b){const G=TL_GROUPS();if(!G.length)return null;
  let g=G.find(x=>String(x.n)===String(a));if(!g&&V.tl)g=G.find(x=>String(x.n)===String(V.tl.n));if(!g)g=G[0];
  let i=parseInt(b,10);if(!(i>=1&&i<=g.ms.length))i=(!a&&V.tl&&String(V.tl.n)===String(g.n))?V.tl.i:1;
  V.tl={n:g.n,i};return {G,g,m:g.ms[i-1],i}}
function timelineHTML(a,b){
  const P=tlPick(a,b);if(!P)return "";const {G,g,m,i}=P;
  const all=G.flatMap(x=>x.ms),at=all.indexOf(m),prev=all[at-1],next=all[at+1],x=ACTN(g.n)||{};
  const line=`<section class="tl" aria-label="${esc(TL_WHOLE)}"><p class="tl-l">${esc(TL_WHOLE)}</p><div class="tl-line"><svg class="tl-run" aria-hidden="true" focusable="false"><path pathLength="1" d=""/></svg>${G.map(gr=>`<div class="tl-g${gr===g?" on":""}" style="flex:${gr.ms.length}">
     <button type="button" class="tl-gh" data-go="play.${gr.n}.1"><span class="tl-r">${tlRoman(gr.n)}</span> ${esc(gr.tag||"")}</button>
     <div class="tl-dots">${gr.ms.map(mm=>`<button type="button" class="tl-d${mm===m?" on":""}" data-go="play.${mm.n}.${mm.i}" title="${esc(mm.n+"."+mm.i+" "+mm.t)}" aria-label="${esc(mm.n+"."+mm.i+", "+mm.t)}"${mm===m?' aria-current="step"':""}><i></i><span>${mm.n}.${mm.i}</span></button>`).join("")}</div></div>`).join("")}</div></section>`;
  const card=mm=>`<button type="button" class="tl-card${mm===m?" on":""}" data-go="play.${mm.n}.${mm.i}"${mm===m?' aria-current="true"':""}>${mm.pic?`<span class="tl-pic" aria-hidden="true">${mm.pic}</span>`:mm.sym&&artOf("symbol",mm.sym)?`<span class="tl-sym" aria-hidden="true">${artOf("symbol",mm.sym)}</span>`:""}<span class="tl-no">${mm.n}.${mm.i}</span><b>${esc(mm.t)}</b>${mm.sum?`<span class="tl-s">${esc(tlShort(mm.sum))}</span>`:""}${mm===m?`<span class="tl-open">Open</span>`:""}</button>`;
  const qs=arr(m.q).filter(id=>QUOTE(id));
  const mo=`<article class="tl-mo" aria-labelledby="tl-t">
   <div class="tl-main"><p class="tl-meta">${esc(actLabel(g.n))} · Moment ${i} of ${g.ms.length}</p>
    <div class="tl-th"><h3 id="tl-t">${esc(m.t)}</h3>${m.sym&&artOf("symbol",m.sym)?`<span class="tl-big" aria-hidden="true">${artOf("symbol",m.sym)}</span>`:""}</div>
    ${m.sum?`<p class="tl-lab">What happens</p><p class="tl-sum">${rich(m.sum)}</p>`:""}
    ${qs.length?`<p class="tl-lab">${qs.length>1?"Lines from this moment":"The line from this moment"}</p>${qcards(qs,{limit:3})}`:""}
    ${m.look?`<p class="tl-lab">Look closer</p><p class="tl-look">${rich(m.look)}</p>`:""}
    <p class="tl-go">${m.read?goBtn(m.read,TL_READ,"sm pri"):""}${goBtn("act."+g.n,"Open the "+actLabel(g.n)+" page","sm")}</p></div>
   <aside class="tl-side">${m.scene||m.pic?`<div class="tl-fig" aria-hidden="true">${m.scene||m.pic}</div>`:""}${x.turning?`<p class="tl-lab">Where ${esc(actLabel(g.n))} turns</p><p>${rich(x.turning)}</p>`:""}${x.reveals?`<p class="tl-lab" data-d="2">What we learn</p><p data-d="2">${rich(x.reveals)}</p>`:""}</aside>
   <nav class="tl-pn" aria-label="Moments">${prev?`<button type="button" class="tl-pv" data-go="play.${prev.n}.${prev.i}"><span>Previous · ${prev.n}.${prev.i}</span><b>${esc(prev.t)}</b></button>`:"<span></span>"}${next?`<button type="button" class="tl-nx" data-go="play.${next.n}.${next.i}"><span>Next · ${next.n}.${next.i}</span><b>${esc(next.t)}</b></button>`:"<span></span>"}</nav>
  </article>`;
  return `${line}${head(actLabel(g.n),(x.title||actLabel(g.n))+".",x.summary||"")}${g.bigQ?`<p class="tl-bq"><span>Big question</span> ${rich(g.bigQ)}</p>`:""}
   <div class="tl-cards" style="--n:${g.ms.length}">${g.ms.map(card).join("")}</div>${mo}`}
const tlShort=s=>{s=String(s).replace(/<[^>]+>/g,"");const c=s.search(/[.;:](\s|$)/);return (c>20&&c<110?s.slice(0,c):s.length>96?s.slice(0,92).replace(/\s+\S*$/,"")+" …":s)};

/* The red thread is Eva's story, so it travels the way the play does. Along the row of moments one pen draws it: each picture
   starts as the one before it finishes, at an even speed, however many pieces the thread is in. It is drawn once for each act
   you open, and stays put while you move about inside that act. On the line above, it runs from the first moment to the open one. */
const TL_PEN=330;   /* picture units a second */
function tlThread(){
  const row=$(".tl-cards"),run=$(".tl-run");if(!row||!run||!V.tl)return;
  const key=String(V.tl.n),v=$("#main .view"),fresh=V.tlDrawn!==key||!(v.classList.contains("within")||v.classList.contains("still"));V.tlDrawn=key;
  if(fresh){let t=.25;$$(".tl-card",row).forEach(c=>$$(".an-th",c).forEach(p=>{let l=260;try{l=p.getTotalLength()}catch(e){}
    p.style.setProperty("--s",t.toFixed(2)+"s");p.style.setProperty("--d",(l/TL_PEN).toFixed(2)+"s");t+=l/TL_PEN}))}
  row.classList.toggle("drawing",fresh);
  const on=$(".tl-card.on",row);if(on&&row.scrollWidth>row.clientWidth+4)row.scrollLeft=Math.max(0,on.offsetLeft-row.offsetLeft-(row.clientWidth-on.offsetWidth)/2);
  tlRun(true)}
/* the thread on the line of moments: a little slack between one dot and the next */
function tlRun(move){
  const line=$(".tl-line"),run=$(".tl-run");if(!line||!run)return;
  const L=line.getBoundingClientRect(),dots=$$(".tl-d i",line).map(i=>{const b=i.getBoundingClientRect();return [b.left-L.left+b.width/2,b.top-L.top+b.height/2]});
  const at=$$(".tl-d",line).findIndex(d=>d.classList.contains("on"));if(at<0)return;
  run.setAttribute("viewBox",`0 0 ${Math.round(L.width)} ${Math.round(L.height)}`);
  const pts=dots.slice(0,at+1),seg=(a,b)=>{const m=(a[0]+b[0])/2,sag=Math.min(9,(b[0]-a[0])*.14);return `Q${m.toFixed(1)} ${(a[1]+sag*2).toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`};
  const p=$("path",run);p.setAttribute("d",pts.length?`M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`+pts.slice(1).map((b,i)=>seg(pts[i],b)).join(""):"");
  const was=V.tlAt==null?0:V.tlAt;V.tlAt=at;
  const still=S.calm||(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
  if(!move||still||at<=was||!p.animate)return;
  const x0=dots[0][0],from=(dots[was][0]-x0)/Math.max(1,dots[at][0]-x0);
  p.animate([{strokeDasharray:"1 1",strokeDashoffset:1-from},{strokeDasharray:"1 1",strokeDashoffset:0}],{duration:Math.min(1600,500+(at-was)*160),easing:"cubic-bezier(.4,0,.3,1)"})}
addEventListener("resize",()=>tlRun(false),{passive:true});
AFTER.play=()=>tlThread();

/* adapter: the acts and their moments come from MOMENTS (content/moments.js), what happens from ACTS[n].onstage */
const TL_WHOLE="The whole play · tap a moment",TL_READ="";
function TL_GROUPS(){const M=typeof MOMENTS!=="undefined"?MOMENTS:{};return ACTL.filter(a=>M[a.n]).map(a=>{const g=M[a.n];
  return {n:a.n,tag:g.tag,bigQ:g.bigQ,ms:arr(g.moments).map((m,k)=>({n:a.n,i:k+1,t:m.t,sum:arr(a.onstage)[m.beat]||"",pic:artOf("moment",a.n+"."+(k+1)),scene:(ART.beat||{})[a.n+"."+(m.beat+1)]||"",q:arr(m.q)}))}})}
