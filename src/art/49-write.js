/* WRITING TOOLS: a stamp for each card on the Write page, in the house rules of 45-stamps.js: one ink, the red thread for
   the argument, gaslight gold where something is lit. Drawn 96 by 96 and doubled, so that the printed edge stays fine; keys are the tool's name in the route (write.<key>), with
   pastq and models for the two cards that lead to other pages. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS,P,C,E,R,L,TH,S,at}=ART.kit;
 const tool=(body,g)=>`<svg ${NS} class="st st-wr" viewBox="0 0 192 192" aria-hidden="true" focusable="false"><g filter="url(#st-p)"><g transform="scale(2)">${g?C("qgl",g[0],g[1],g[2]):""}${body}</g></g></svg>`;
 const sheet=(x,y,r,b)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P("qk","M-21 -28H12L21 -19V28H-21Z")}${P("qp","M11 -27V-18H20Z")}${b}</g>`;
 const lines=(ys,w)=>ys.map((y,i)=>R("qp",-14,y,i===ys.length-1?w*.62:w,3)).join("");
 ART.write={
  /* one question, sealed */
  pastq:tool(at(48,48,1.34,S.envelope?S.envelope():S.paper()),[48,46,38]),
  /* a visiting card with one sentence on it, and its full stop */
  thesis:tool(R("qk",8,36,72,44,2.5)+R("qp",17,48,46,3.6)+R("qp",17,57,34,3.6)+C("qr",59,59,4.2)+at(74,28,.82,S.nib(),24)),
  /* three moments pinned to a page and joined by one thread */
  plan:tool(P("qk","M16 8H80V88H16Z")+R("qp",25,18,24,3)+[36,54,72].map((y,i)=>R("qp",[42,28,46][i],y-1.5,[28,30,22][i],3)).join("")+TH("M33 36C52 40 70 46 68 54S46 62 37 72",3.2,0)+C("qg",33,36,4.4)+C("qg",68,54,4.4)+C("qg",37,72,4.4)),
  /* somebody else's page, under a good light */
  worked:tool(P("qgl","M34 34H62L84 84H12Z")+at(48,24,.86,S.lamp())+P("qk","M8 66C22 60 36 60 48 67C60 60 74 60 88 66V86C74 81 60 81 48 88C36 81 22 81 8 86Z")+L("qsp","M48 68V86M17 71Q28 68 39 72M17 77Q28 74 39 78M57 72Q68 68 79 71M57 78Q68 74 79 77",2.2)),
  /* the same flame, turned up */
  upgrade:tool(at(24,62,.56,S.flame())+at(64,44,1.18,S.flame()),[64,42,30]),
  /* the first go crossed through, the second one clean */
  drc:tool(sheet(32,46,-10,lines([-14,-5,4,13],27)+L("qsr","M-16 -12L14 -2M-16 2L14 12",3.6))+`<g transform="translate(62 52) rotate(7)">${R("qp",-24,-31,48,62,1)}</g>`+sheet(62,52,7,lines([-14,-5,4,13],27))),
  check:tool(at(48,48,1.3,S.scales()),[48,48,36]),
  models:tool(at(48,48,1.3,S.rosette())),
  /* the forty-five minutes, in red */
  timed:tool(C("qk",48,52,34)+R("qk",42,8,12,12,2)+C("qp",48,52,27)+P("qr","M48 52V28A24 24 0 1 1 24 52Z")+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path class="qs" d="M48 28.6V32.4" style="stroke-width:2.4" transform="rotate(${i*30} 48 52)"/>`).join("")+L("qs","M48 52V34M48 52L59 60",3.4)+C("qk",48,52,3.6))};
})();
