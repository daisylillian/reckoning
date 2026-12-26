/* ================= THE QUOTATION STAYS IN SIGHT =================
   In the Look closer pop-up the five boxes run past the bottom of the screen, so by the third one the quotation has scrolled away.
   Once it has, a slim copy sits along the top edge of the pop-up; tapping it goes back up. Nothing is stored. */
{const d=$("#dlg");
 if(d){let pin=null,tick=0;
  const words=()=>{const q=[...d.querySelectorAll(".ex-q,.ex-line")].find(x=>x.getClientRects().length);return q&&(q.matches("blockquote")?q:q.querySelector("blockquote")||q)};
  const place=()=>{tick=0;if(!pin||!pin.isConnected)return;const q=words();if(!q||!d.open){pin.hidden=true;return}
   const R=d.getBoundingClientRect(),vv=window.visualViewport,edge=R.top+d.clientTop,top=Math.max(edge,vv?vv.offsetTop:0),show=q.getBoundingClientRect().bottom<top+30;
   if(show){pin.style.top=top+"px";pin.style.left=R.left+d.clientLeft+"px";pin.style.width=d.clientWidth+"px"}
   if(pin.hidden===show)pin.hidden=!show};
  const soon=()=>{if(!tick){tick=1;requestAnimationFrame(place)}};
  const fit=()=>{const q=words();if(!q||d.querySelector(".ex-pin"))return;
   const t=q.innerText.replace(/\s*\n+\s*/g," / ").replace(/\s+/g," ").trim();if(!t)return;
   pin=document.createElement("button");pin.type="button";pin.className="ex-pin";pin.hidden=true;pin.setAttribute("aria-label","Back up to the quotation: "+t);
   pin.innerHTML='<span></span><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M10 16V5M5 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
   pin.firstChild.textContent=t;
   pin.addEventListener("click",e=>{e.stopPropagation();const still="calm" in document.documentElement.dataset||matchMedia("(prefers-reduced-motion:reduce)").matches;
    d.scrollTo({top:0,behavior:still?"auto":"smooth"});const x=d.querySelector(".dlg-top button");if(x)x.focus({preventScroll:true})});
   d.append(pin);soon()};
  new MutationObserver(fit).observe(d,{childList:true});
  d.addEventListener("scroll",soon,{passive:true});window.addEventListener("resize",soon);
  if(window.visualViewport){visualViewport.addEventListener("resize",soon);visualViewport.addEventListener("scroll",soon)}
  try{new ResizeObserver(soon).observe(d)}catch(e){}}}
