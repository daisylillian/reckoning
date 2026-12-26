/* ================= ONE AT A TIME =================
   A job with several parts shows one part, with a row of named steps above it, Back and Next below, and Show them all for
   anyone who would rather scroll. Everything is on the page the whole time (the rest is only hidden), so Search, Print and
   what a pupil has typed are never lost. Used by Model answers, the full essay and the Question decoder.
   items: [{t: a short name, h: HTML}]. The place is kept for this visit in V.oa. */
V.oa={};
function oneAt(key,items,o){
  o=o||{};items=items.filter(Boolean);if(!items.length)return "";if(items.length===1)return items[0].h;
  const st=V.oa[key]||(V.oa[key]={i:o.start||0,all:false});st.i=Math.max(0,Math.min(st.i,items.length-1));
  const tabs=items.map((x,i)=>`<button type="button" class="oa-t" data-act="oaGo" data-i="${i}"${i===st.i?' aria-current="step"':""}>${o.num?`<i aria-hidden="true">${i+1}</i>`:""}<span>${esc(x.t)}</span></button>`).join("");
  return `<div class="oa${st.all?" all":""}${o.cls?" "+o.cls:""}" data-oa="${esc(key)}" data-n="${items.length}">
   <div class="oa-bar"><div class="oa-tabs" role="group" aria-label="${esc(o.label||"Steps")}">${tabs}</div><button type="button" class="link oa-all" data-act="oaAll" aria-pressed="${st.all}">${st.all?"One at a time":"Show them all"}</button></div>
   ${items.map((x,i)=>`<div class="oa-i${i===st.i?" on":""}" data-i="${i}">${x.h}</div>`).join("")}
   <div class="oa-nav"><button type="button" class="btn sm" data-act="oaStep" data-d="-1"${st.i?"":" disabled"}>← Back</button><span class="oa-n" role="status">${st.i+1} of ${items.length}</span><button type="button" class="btn sm" data-act="oaStep" data-d="1"${st.i<items.length-1?"":" disabled"}>Next →</button></div></div>`}
const oaKids=(box,sel)=>[...box.children].filter(c=>c.matches(sel));
function oaShow(box,i){
  const n=+box.dataset.n,st=V.oa[box.dataset.oa]||(V.oa[box.dataset.oa]={});st.i=i=Math.max(0,Math.min(i,n-1));
  oaKids(box,".oa-i").forEach((d,k)=>d.classList.toggle("on",k===i));
  const bar=oaKids(box,".oa-bar")[0],nav=oaKids(box,".oa-nav")[0];
  $$(".oa-t",bar).forEach((b,k)=>{if(k===i)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current")});
  const [bk,nx]=$$("[data-act=oaStep]",nav);bk.disabled=!i;nx.disabled=i>=n-1;$(".oa-n",nav).textContent=(i+1)+" of "+n;
  const cur=$("[aria-current]",bar),row=cur&&cur.parentElement;if(row&&row.scrollWidth>row.clientWidth)row.scrollLeft=cur.offsetLeft-row.clientWidth/2+cur.offsetWidth/2;
  if(st.all){const d=oaKids(box,".oa-i")[i];if(d)d.scrollIntoView({block:"start",behavior:S.calm?"auto":"smooth"});return}
  const y=box.getBoundingClientRect().top;if(y<0)window.scrollBy(0,y-100)}
ACT.oaGo=b=>oaShow(b.closest(".oa"),+b.dataset.i);
ACT.oaStep=b=>{const x=b.closest(".oa");oaShow(x,(V.oa[x.dataset.oa].i||0)+(+b.dataset.d))};
ACT.oaAll=b=>{const x=b.closest(".oa"),st=V.oa[x.dataset.oa];st.all=!st.all;x.classList.toggle("all",st.all);b.setAttribute("aria-pressed",String(st.all));b.textContent=st.all?"One at a time":"Show them all"};
