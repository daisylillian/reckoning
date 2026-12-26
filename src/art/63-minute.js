/* SIXTY SECONDS (games.minute): one person across a table from whoever is asking, and a candle between them. ART.minute(who, by) is the picture;
   the candle's height and the light come from --c on the element around it (1 is a new candle, 0 is out), set by src/features/minute.js. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,C,E,L,G,plate}=ART.lit,A=ART.prints,W=640,H=300,T=206;
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"');
 const WHO={sheila:()=>A.lady({young:1}),sybil:()=>A.lady({train:1}),birling:()=>A.gent({w:1.22,bald:1}),gerald:()=>A.gent({}),eric:()=>A.youth(),inspector:()=>A.inspector({}),edna:()=>A.maid({tray:false})};
 const fig=(k,x,y,s,flip)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,ink((WHO[k]||WHO.inspector)()));
 /* the candle burns down and its flame sways, so it stands outside the printed edge (a filter would be worked out again for every frame): cut by hand */
 const WAX=`M311 ${T+4}L311.6 ${T-9} 310.5 ${T-22} 311.3 ${T-37} 310.7 ${T-51} 311.7 ${T-64} 310.6 ${T-79} 311 ${T-92}Q320 ${T-97} 329 ${T-92}L328.5 ${T-80} 329.5 ${T-66} 328.6 ${T-52} 329.4 ${T-38} 328.7 ${T-25} 329.6 ${T-11} 329 ${T+4}`;
 ART.minute=(who,by)=>plate(W,H,"st-scene st-min",
  P("qa","M12 12H628V288H12Z")+[...Array(20)].map((_,i)=>L("qa1",`M${32+i*31} 14V250`,.7)).join("")+`<g class="mi-glow"><circle class="qgl" cx="320" cy="132" r="118"/></g>`,
  R("qk",12,252,616,36)+R("qk",44,40,58,74)+R("qp",51,47,44,60)+P("qk","M73 58c8 0 10 9 6 14c9 3 10 13 10 26h-32c0-13 1-23 10-26c-4-5-2-14 6-14Z")+R("qk",538,40,58,74)+R("qp",545,47,44,60)+P("qk","M551 101V82L560 74L568 82L577 70L583 78V101Z")
  +fig(who,196,272,1.86,0)+fig(by||"inspector",446,272,1.86,1)
  +P("qp",`M232 ${T}H408L424 ${T+22}H216Z`)+P("qk",`M216 ${T+22}H424V${T+32}H216ZM232 ${T+32}H242V288H232ZM398 ${T+32}H408V288H398Z`)
  +P("qk",`M296 ${T+10}Q320 ${T+18} 344 ${T+10}L338 ${T+2}H302Z`),
  `<g class="mi-wax">${P("qp",WAX+"Z")}${L("qs",WAX,1.4)}${P("qk",`M326 ${T-91}V${T+3}H329V${T-92}Z`,' opacity=".35"')}</g>`
  +`<g class="mi-top">${L("qs",`M320 ${T-94}V${T-104}`,2)}<g class="mi-flame">${P("qg",`M320 ${T-134}C332 ${T-118} 331 ${T-102} 320 ${T-101}C309 ${T-102} 308 ${T-118} 320 ${T-134}Z`)}${P("qr",`M320 ${T-116}C325 ${T-109} 325 ${T-102} 320 ${T-102}C315 ${T-102} 315 ${T-109} 320 ${T-116}Z`)}</g>${`<path class="mi-smoke" d="M320 ${T-104}C312 ${T-118} 330 ${T-126} 321 ${T-142}S330 ${T-160} 320 ${T-176}" fill="none"/>`}</g>`
  +`<rect class="mi-dark" x="12" y="12" width="616" height="276"/>`)
})();
