/* MY NOTEBOOK: an empty evidence board with three pins and one thread waiting, and a small door for each act that opens when it is read. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS,S,at}=ART.kit;
 const slip=(x,y,w,h,r,b)=>`<g transform="translate(${x} ${y}) rotate(${r})"><rect class="nb-pa" x="${-w/2}" y="0" width="${w}" height="${h}"/>${b||""}<circle class="nb-pin" cx="0" cy="7" r="4"/></g>`;
 const lines=(n,w,y)=>Array.from({length:n},(_,i)=>`<path class="nb-ln" d="M${-w/2} ${y+i*11}H${w/2-(i===n-1?w*.4:0)}"/>`).join("");
 ART.notebook={
  empty:`<svg ${NS} class="nb-art st" viewBox="0 0 420 260" aria-hidden="true" focusable="false"><rect class="nb-fr" width="420" height="260" rx="3"/><rect class="nb-co" x="11" y="11" width="398" height="238"/>
   ${slip(92,42,104,72,-4,lines(4,78,24))}${slip(224,66,96,118,3,at(0,46,.9,S.photo())+lines(2,66,92))}${slip(342,46,86,88,-2,lines(5,62,24))}${slip(116,152,120,66,4,lines(4,92,22))}${slip(330,168,110,58,3,lines(3,84,22))}
   <path class="qt an-th" pathLength="1" style="stroke-width:2.6;--i:1" d="M92 49C140 78 178 84 224 73C270 62 300 60 342 53C352 98 344 138 330 175C260 196 180 190 116 159"/></svg>`,
  door:o=>`<svg ${NS} viewBox="0 0 40 56" aria-hidden="true" focusable="false"><path class="nd-fr" d="M2 56V3H38V56Z"/><path class="nd-li" d="M7 56V8H33V56Z"/>${o?`<path class="nd-do" d="M7 8L17 13V56H7Z"/><circle class="nd-kn" cx="14.4" cy="35" r="1.5"/>`:`<path class="nd-do" d="M7 8H33V56H7Z"/><path class="nd-pa" d="M11.5 13H28.500V28H11.5ZM11.500 33H28.5V50H11.5Z"/><circle class="nd-kn" cx="29.500" cy="32" r="1.6"/>`}</svg>`
 };
})();
