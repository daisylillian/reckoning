/* ================= ALWAYS IN REACH (22 Dec 2026) =================
   Phones and tablets (wherever the tabs fold into the Menu): once the header has scrolled away, a slim strip holds the Menu (with the page's name), Search and Top.
   Menu goes up to the real menu; closing it again without choosing goes back to the same place on the page.
   Wider screens: the tabs and tools stay put (the header is pinned by its brand row's height) and a Top button appears after a screen or so. Nothing is stored. */
const RC_MQ=matchMedia("(max-width:1179px),(max-height:480px)");
{const el=document.createElement("div");el.className="reach";el.id="reach";el.hidden=true;el.setAttribute("role","group");el.setAttribute("aria-label","Menu, search and top of page");
 el.innerHTML='<button type="button" class="rc-menu" data-reach="menu"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6H21M3 12H21M3 18H21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg><span class="rc-m">Menu</span><span class="rc-now"></span></button>'+
  '<button type="button" class="rc-ib" data-reach="search" aria-label="Search"><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12.8 12.8 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>'+
  '<button type="button" class="rc-ib rc-top" data-reach="top" aria-label="Back to the top"><svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M4 3H16M10 18V7M5 11.5L10 6.5L15 11.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="rc-t">Top</span></button>';
 document.body.append(el);
 const bar=()=>$("#mast"),btn=()=>$("#menu-btn"),menu=()=>$("#menu"),seen=e=>!!e&&e.getClientRects().length>0,find=()=>[...document.querySelectorAll('[data-act="openSearch"]')].find(seen);
 const still=()=>S.calm||matchMedia("(prefers-reduced-motion:reduce)").matches;
 let tk=0,from=null,back=false;
 const sync=()=>{tk=0;const b=bar();if(!b)return;const slim=RC_MQ.matches,m=menu(),show=slim?b.getBoundingClientRect().bottom<=0&&!(m&&!m.hidden):scrollY>innerHeight*1.4;
  if(show){const has=seen(btn()),n=el.querySelector(".rc-now"),t=$(".mb-now").textContent||routeTitle(ROUTE)||"This page";if(n.textContent!==t)n.textContent=t;
   el.toggleAttribute("data-nomenu",!has);el.querySelector('[data-reach="search"]').hidden=!find();
   el.querySelector(".rc-menu").setAttribute("aria-label",has?"Menu. This page: "+t:"Back to the top of "+t)}
  if(el.hidden===show)el.hidden=!show};
 const soon=()=>{if(!tk){tk=1;requestAnimationFrame(sync)}};
 window.addEventListener("scroll",soon,{passive:true});window.addEventListener("resize",soon);window.addEventListener("hashchange",soon);
 el.addEventListener("click",e=>{const x=e.target.closest("[data-reach]");if(!x)return;e.stopPropagation();const k=x.dataset.reach;
  if(k==="search"){const f=find();if(f)f.click();return}
  if(k==="menu"&&seen(btn())){from=scrollY;window.scrollTo({top:0,behavior:"instant"});btn().click();back=false;return}
  window.scrollTo({top:0,behavior:still()?"auto":"smooth"});const m=$("#main");if(m)try{m.focus({preventScroll:true})}catch(_){}});
 /* closed with the Menu button or Escape, nothing chosen: back to where they were */
 const onBtn=e=>!!(e.target instanceof Element&&e.target.closest("#menu-btn"));
 window.addEventListener("pointerdown",e=>{back=onBtn(e)},true);
 window.addEventListener("keydown",e=>{back=e.key==="Escape"||((e.key==="Enter"||e.key===" ")&&onBtn(e))},true);
 const m0=menu();if(m0)new MutationObserver(()=>setTimeout(()=>{if(m0.hidden){if(from!=null&&back){const y=from;window.scrollTo({top:y,behavior:"instant"});sync();const b=el.querySelector(".rc-menu");if(!el.hidden)b.focus({preventScroll:true})}from=null}soon()},0)).observe(m0,{attributes:true,attributeFilter:["hidden"]})}
/* how much of the header goes out of sight before it sticks: everything above the tabs (or above the Menu button where the tabs are folded away) */
function headPin(h){const t=[$("#tabs"),$("#menu-btn")].find(e=>e&&e.getClientRects().length);if(!h||!t)return 0;return Math.max(0,Math.round(t.getBoundingClientRect().top-h.getBoundingClientRect().top)-2)}
/* paper is always light: a page printed from the dark lighting would come out in pale ink, so it borrows the bright one until the printing is done */
{let was;const on=()=>{if(was!==undefined)return;const c=getComputedStyle(document.body).color.match(/[\d.]+/g)||[0,0,0],t=R.getAttribute("data-theme");
  if(/black|dark|curtain/.test(t||"")||+c[0]+ +c[1]+ +c[2]>380||(!t&&matchMedia("(prefers-color-scheme:dark)").matches)){was=t;R.setAttribute("data-theme","hard")}};
 const off=()=>{if(was===undefined)return;if(was===null)R.removeAttribute("data-theme");else R.setAttribute("data-theme",was);was=undefined};
 /* closed sections open for the printer and close again after it; a sheet with its own print button prints as it stands */
 let shut=[];const all=()=>{on();if(R.dataset.printing||shut.length)return;shut=$$("#main details.panel:not([open])");shut.forEach(d=>{d.open=true})};
 const back=()=>{off();shut.forEach(d=>{d.open=false});shut=[]};
 window.addEventListener("beforeprint",all);window.addEventListener("afterprint",back);
 const q=matchMedia("print");if(q.addEventListener)q.addEventListener("change",e=>e.matches?on():off())}
