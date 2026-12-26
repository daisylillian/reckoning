/* TEST SOON: four small scenes for the four routes (the tram, the desk, the night window, the street at sunrise), the ring clock that
   fills as the minutes go, and the two orders of Eva's story with a thread from each event to the moment it is told. The scenes are
   pictures with their own light, so their colours do not follow the page's lighting (src/styles/zz-66-soon.css). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS}=ART.kit;
 const p=(c,d)=>`<path class="${c}" d="${d}"/>`,r=(c,x,y,w,h,q)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${q?` rx="${q}"`:""}/>`,c=(k,x,y,q)=>`<circle class="${k}" cx="${x}" cy="${y}" r="${q}"/>`;
 /* u: what lies behind and keeps moving (the lamp's glow, the stars), outside the printed edge */
 const sc=(k,b,u="")=>`<svg ${NS} class="sn-pic sn-${k}" viewBox="0 0 280 118" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">${u}<g class="pe">${b}</g></svg>`;
 /* terraced roofs with a chimney on each ridge, joined to the roof below it */
 const roofs=(y,lit)=>{let d="",w="";for(let i=0;i<7;i++){const x=i*42-7;d+=`M${x} 118V${y+16}L${x+21} ${y}L${x+42} ${y+16}V118Z`+`M${x+27} ${y+7}V${y-9}H${x+34}V${y+12}Z`;w+=r(lit.includes(i)?"s-g":"s-w",x+9,y+25,8,11)+r(lit.includes(i+10)?"s-g":"s-w",x+25,y+25,8,11)}return p("s-k",d)+w};
 const tram=`<g class="sn-go">${p("s-k","M66 88H214V96H66Z")}${r("s-r",70,58,140,30)}${r("s-c",70,55,140,3.5)}${[80,101,122,143,164,185].map(x=>r("s-g",x,62,15,15,1)).join("")}${p("s-r","M74 34H206V50H74Z")}${r("s-c",74,33,132,2.6)}${r("s-k",74,50,132,5)}${[82,104,126,148,170,192].map(x=>r("s-k",x,24,2,10)).join("")}${r("s-k",74,23,132,2)}${p("s-l","M140 24L164 5")}${r("s-k",60,56,10,34)}${r("s-k",210,56,10,34)}${r("s-c",122,39,36,7)}${[92,188].map(x=>`<g class="sn-wh" style="transform-origin:${x}px 97px">${c("s-k",x,97,8.5)}${c("s-c",x,97,3)}${p("s-lc",`M${x-6} 97H${x+6}M${x} 91V103`)}</g>`).join("")}</g>`;
 ART.soon={
  bell:`<svg ${NS} class="st pl-bell" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ART.kit.S.bell()}</svg>`,
  ten:sc("ten",r("s-sky",0,0,280,118)+`<g class="sn-far">${roofs(56,[1,4,13])}</g>`+r("s-road",0,104,280,14)+p("s-l","M0 5H280")+p("s-lc","M0 106.5H280")+tram),
  thirty:sc("thirty",p("s-r","M76 22H108L122 52H62Z")+p("s-k","M62 52H122V56H62ZM89 56H95V88H89ZM74 88H110V94H74Z")+r("s-k",0,94,280,24)+`<g transform="translate(180 78) rotate(-4)">${p("s-c","M-46 14L-40 -14Q-20 -20 0 -12Q20 -20 40 -14L46 14Q22 8 0 15Q-22 8 -46 14Z")}${p("s-lk","M0 -12V15M-34 -8Q-18 -12 -6 -7M-36 -1Q-19 -5 -6 0M-38 6Q-20 2 -6 7M6 -7Q18 -12 34 -8M6 0Q19 -5 36 -1")}<g class="sn-pen">${p("s-r","M8 6L38 -30L43 -26L13 10Z")}${p("s-k","M8 6L13 10L5 13Z")}</g></g>`,r("s-sky",0,0,280,118)+c("s-glow sn-br",92,46,58)),
  night:sc("night",c("s-glow",196,34,34)+c("s-g",196,34,15)+c("s-sky",203,29,13.5)+roofs(74,[3]),r("s-sky",0,0,280,118)+[[40,22],[74,40],[112,16],[146,34],[238,18],[254,52]].map(([x,y],i)=>`<path class="s-g sn-st" style="--i:${i}" d="M${x} ${y-3.4}L${x+1} ${y-1}L${x+3.4} ${y}L${x+1} ${y+1}L${x} ${y+3.4}L${x-1} ${y+1}L${x-3.4} ${y}L${x-1} ${y-1}Z"/>`).join("")),
  morning:sc("morning",r("s-sky",0,0,280,118)+c("s-glow",140,84,66)+`<g class="sn-up">${c("s-g",140,76,24)}${Array.from({length:9},(_,i)=>`<path class="s-ray" d="M140 42V30" transform="rotate(${-80+i*20} 140 76)"/>`).join("")}</g>`+roofs(80,[0,5]))
 };
 /* the ring: one piece for each step, as long as its minutes; what is done is red, and the piece in hand fills with the timer */
 ART.soonRing=(mins,cur,used)=>{const all=mins.reduce((a,b)=>a+b,0)||1,RR=52,pt=f=>[(64+RR*Math.sin(2*Math.PI*f)).toFixed(2),(64-RR*Math.cos(2*Math.PI*f)).toFixed(2)],arc=(a,b)=>`M${pt(a)}A${RR} ${RR} 0 ${b-a>.5?1:0} 1 ${pt(b)}`;let at=0;
  return `<svg ${NS} class="sn-ring" viewBox="0 0 128 128" aria-hidden="true" focusable="false">${mins.map((m,i)=>{if(!m)return "";const a=at/all+.006,b=(at+m)/all-.006;at+=m;const u=i<cur?1:i===cur?Math.min(1,used||0):0;return `<path class="rg${i===cur?" now":""}" d="${arc(a,b)}"/>${u>.01?`<path class="rg-on" d="${arc(a,a+(b-a)*u)}"/>`:""}`}).join("")}</svg>`};
 /* two rows of five: the order it happened, the order we are told, and the threads between */
 ART.twoOrders=(top,bottom,name)=>{const x=i=>58+i*114,bx=(n,y,t)=>`<g transform="translate(${n} ${y})"><rect class="to-box" x="-52" y="-22" width="104" height="44" rx="2"/><text class="to-t" y="7">${t}</text></g>`;
  return `<svg ${NS} class="sn-two" viewBox="0 0 572 250" role="img" aria-label="What happened: ${top.map(name).join(", ")}. What we are told: ${bottom.map(name).join(", ")}.">${top.map((w,i)=>{const j=bottom.indexOf(w);return `<path class="to-th${i===j?"":" x"}" pathLength="1" style="--i:${i}" d="M${x(i)} 46C${x(i)} 120 ${x(j)} 130 ${x(j)} 204"/>`}).join("")}${top.map((w,i)=>bx(x(i),24,name(w))).join("")}${bottom.map((w,i)=>bx(x(i),226,name(w))).join("")}</svg>`};
})();
