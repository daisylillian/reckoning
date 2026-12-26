/* THINGS TO PRINT: a small picture of each sheet, so the list can be read at a glance. One page shape, one arrangement for each. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS}=ART.kit,ln=(x,y,w)=>`<path class="px-l" d="M${x} ${y}h${w}"/>`,bx=(x,y,w,h,c)=>`<rect class="px-b${c?" "+c:""}" x="${x}" y="${y}" width="${w}" height="${h}"/>`,head=ln(9,10,20);
 const IN={
  cards:[0,1,2,3].map(i=>bx(7,7+i*13,32,13)).join("")+`<path class="px-d" d="M23 7V59"/>`+[0,1,2,3].map(i=>ln(27,13.5+i*13,8)+(i%2?ln(11,13.5+i*13,6):"")).join(""),
  gaps:head+[19,28,37,46,55].map((y,i)=>ln(9,y,8)+`<path class="px-r" d="M${19} ${y+1}h9"/>`+ln(30,y,i%2?5:8)).join(""),
  quiz:head+[19,28,37,46,55].map(y=>`<circle class="px-f" cx="11" cy="${y}" r="2.2"/>`+ln(16,y,21)).join(""),
  look:bx(14,26,18,13,"r")+[[7,7,14,15],[25,7,14,15],[7,43,9,15],[18.5,43,9,15],[30,43,9,15]].map(a=>bx(...a)).join(""),
  plan:ln(9,11,28)+bx(8,16,30,8)+[27,38,49].map(y=>bx(8,y,30,9)+`<path class="px-l" d="M23 ${y}v9"/>`).join(""),
  paper:bx(8,8,5,5)+bx(13,8,5,5)+ln(21,11,16)+bx(8,20,5,5)+bx(13,20,5,5)+ln(21,23,16)+bx(8,31,30,27,"r"),
  board:[[8,8],[28,8],[8,44],[28,44],[18,26]].map(([x,y],i)=>bx(x,y,10,13)).join("")+`<path class="px-r" d="M13 14L33 14L23 32L13 50L33 50"/>`,
  frames:[0,1,2].map(i=>[8,24].map((x,j)=>bx(x,7+i*18,14,9,(i+j)%2?"":"r")+ln(x,20+i*18,12)).join("")).join(""),
  stairs:`${[0,1,2,3,4].map(i=>bx(8+i*6,52-i*9,6,6+i*9,i<3?"r":"")).join("")}${ln(8,11,18)}`,
  askme:`<path class="px-m" d="M8 9h30v13H22l-5 5v-5H8Z"/>`+ln(13,15.5,18)+[34,42,50,58].map((y,i)=>bx(9,y-3,5,5,i<2?"r":"")+ln(18,y,i%2?14:19)).join(""),
  post:`<path class="px-m" d="M8 11h30"/>`+ln(8,17,30)+ln(8,24,13)+ln(8,29,13)+ln(8,34,13)+bx(25,23,13,13,"r")+ln(8,43,30)+ln(8,49,30)+ln(8,55,18)
 };
 ART.press=k=>`<svg ${NS} class="px" viewBox="0 0 46 66" aria-hidden="true" focusable="false"><rect class="px-p" x="2" y="2" width="42" height="62"/>${IN[k]||""}</svg>`;
})();
