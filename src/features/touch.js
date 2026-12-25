/* The big picture on an act page can be set going once by the button under it: what moves, the line it comes from, and what to notice.
   Under calmer motion nothing moves and the words still appear. Content: TOUCH in src/content/touch.js. */
const ptHTML=k=>{const t=(typeof TOUCH!=="undefined"?TOUCH:{})[k],art=coverArt(k);if(!t||!art)return art;
  return `<div class="pt" data-k="${esc(k)}">${art}<button type="button" class="btn sm pt-btn" data-act="ptGo" aria-describedby="pt-say">${esc(t.btn)}</button>
   <div class="pt-say" id="pt-say" aria-live="polite"></div></div>`};
ACT.ptGo=b=>{const box=b.closest(".pt"),t=TOUCH[box.dataset.k],fig=box.querySelector(".cover-art"),say=box.querySelector(".pt-say");
  fig.classList.remove("go");void fig.offsetWidth;fig.classList.add("go");
  if(!say.innerHTML)say.innerHTML=`<p>${esc(t.happen)}</p>${qchip(t.q)}<p>${rich(t.see)}</p><p data-d="3"><b>Stretch</b> ${rich(t.far)}</p>`;
  b.textContent="Again"};
