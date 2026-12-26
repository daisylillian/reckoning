/* THE MODEL STAGE for Direct it (Christmas round, 25 Dec 2026). A director's model box: a small proscenium with the dining-room
   set inside it. ART.model(cue, picks) draws one cue of the evening with the choices made so far: the light chosen stays on for
   every later cue, and an Inspector who stays for the telephone is still there when it rings. Until a choice is made the cue
   shows the set waiting for it. Figures are those of 30-prints.js in stamp inks; Eva is only ever the back of a photograph. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,C,E,L,G,goole}=ART.lit,A=ART.prints,W=640,H=360;
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"').replace(/class="sr"/g,'class="f-sr"');
 const fig=(b,x,y,s,flip)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,ink(b));
 const who={birling:o=>A.gent({w:1.22,bald:1,...(o||{})}),sybil:()=>A.lady({train:1}),sheila:()=>A.lady({young:1}),gerald:()=>A.gent({}),eric:()=>A.youth()};
 /* the set: walls, fireplace, picture, wall telephone, door */
 const OPEN="M56 44H584V318H56Z";
 const set=door=>P("md-side","M56 44L122 58V216L56 318ZM584 44L518 58V216L584 318Z")+P("md-floor","M56 318L122 216H518L584 318Z")
  +L("qa1","M122 58V216H518V58M56 318L122 216M584 318L518 216",1.2)+L("qa1","M160 318L200 216M268 318L280 216M372 318L360 216M480 318L440 216",.7)
  +P("qk","M142 216V142H136V134H220V142H214V216H198V160H158V216Z")+P("qg","M164 216C160 200 172 200 172 186C182 194 180 200 186 198C194 206 192 212 190 216Z")
  +R("qk",150,76,56,46)+R("qp",155,81,46,36)+P("qb","M155 117V104L168 96L178 104L190 92L201 100V117Z")
  +R("qk",146,126,5,9)+R("qk",205,126,5,9)
  +(door==="open"?P("qk","M432 216V86H498V216H490V94H440V216Z")+R("qg",440,94,50,122)+P("qk","M440 94L416 86V230L440 216Z")+C("qg",421,160,2.4)
   :R("qk",432,86,66,130)+R("qp",440,95,22,50,0,' opacity=".2"')+R("qp",468,95,22,50,0,' opacity=".2"')+R("qp",440,154,22,54,0,' opacity=".2"')+R("qp",468,154,22,54,0,' opacity=".2"')+C("qg",490,152,2.6));
 const phone=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,P("qk","M-9 0H9L11 14H-11ZM-3-14H3V0H-3Z")+P("qk","M-16-20C-10-27 10-27 16-20L14-13H7L5-17H-5L-7-13H-14Z")+C("qp",0,6,3.6));
 const phoneShelf=big=>big?"":R("qk",352,176,42,4)+R("qk",356,180,3,36)+R("qk",387,180,3,36)+phone(373,162,1);
 const bell=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,P("qg","M-11 0C-8-3-8-8-7-13C-6-20 6-20 7-13C8-8 8-3 11 0Z")+C("qk",0,2.6,2.8)+P("qk","M-1.4-22H1.4V-17H-1.4Z"));
 const table=(stuff)=>P("qk","M148 246H352L362 292H354L350 262V296H344V262H156V296H150V262L146 292H138Z")+P("qp","M150 238H350L354 250H146Z")+P("qp","M146 250H354L356 268Q330 262 304 268T250 268T196 268T144 268Z",' opacity=".9"')+L("qa1","M146 250H354",1)
  +(stuff==null?[174,212,250,288,326].map(x=>P("qk",`M${x-4} 226H${x+4}Q${x+4} 233 ${x} 234Q${x-4} 233 ${x-4} 226Z`)+P("qr",`M${x-3.2} 229H${x+3.2}Q${x+2.6} 233 ${x} 233Q${x-2.6} 233 ${x-3.2} 229Z`)+R("qk",x-.8,234,1.6,6)+R("qk",x-4,240,8,1.6)).join(""):stuff);
 const SEAT={birling:[166,0],sheila:[208,0],eric:[250,1],gerald:[292,1],sybil:[334,1]};
 const seated=ids=>ids.map(k=>fig(who[k](),SEAT[k][0],292,1.06,SEAT[k][1])).join("");
 const ins=(x,y,h)=>goole(x,y,h);
 /* light. pink: the room before. hard: brighter, with an edge to it. creep: the pink going */
 const light=(p,at)=>{const k=at==="bell"?"none":p.light||"none";
  return `<path class="md-l ${k==="none"?"pink":"hard"}" d="${OPEN}"/>`+(k==="none"?P("md-glow","M222 108H278L370 318H130Z"):"")+(k==="snap"?`<path class="md-cone" d="M470 44L590 318H150Z"/>`:k==="creep"?`<path class="md-creep" d="${OPEN}" fill="url(#md-cr)"/>`:"")};
 const lamp=p=>L("qs","M250 44V84",1.8)+P("qr","M250 82L280 108H220Z");
 const rays=(x,y,r1,r2,n,w,cls)=>[...Array(n)].map((_,i)=>{const a=i/n*Math.PI*2-.3,c=Math.cos(a),s=Math.sin(a),k=i%2?.8:1;return L(cls||"qsr",`M${(x+c*r1).toFixed(1)} ${(y+s*r1).toFixed(1)}L${(x+c*r2*k).toFixed(1)} ${(y+s*r2*k).toFixed(1)}`,w)}).join("");
 const pop=b=>`<g class="md-pop">${b}</g>`;
 const query=(x,y,s,i)=>`<g class="md-q" style="--i:${i}">${G(`translate(${x} ${y}) scale(${s})`,L("qsr","M-6-10C-6-20 8-20 8-10C8-3 0-4 0 4",3.4)+C("qr",0,11,2.4))}</g>`;
 const photoBack=(x,y,s,r)=>G(`translate(${x} ${y}) rotate(${r||0}) scale(${s})`,R("qk",-8,-10.6,16,21)+R("qp",-6.8,-9.4,13.6,18.6)+L("qa1","M-4-4H4M-4 0H2",.9));
 const CUE={
  bell:p=>set("shut")+phoneShelf()+lamp({})+seated(["gerald","eric"])+fig(who.birling({arm:"glass"}),112,300,1.34)+table()
   +(p.bell==="sharp"?pop(rays(404,112,21,48,14,3.8))+bell(404,122,1.6):p.bell==="soft"?pop(L("qsr","M389 120Q385 113 389 106M419 120Q423 113 419 106",1.6))+bell(404,119,.8):bell(404,120,1.1)),
  light:p=>set("open")+phoneShelf()+lamp(p)+ins(465,222,112)+seated(["gerald","eric"])+fig(who.birling(),112,300,1.34)+table(),
  ins:p=>set("shut")+phoneShelf()+lamp(p)+seated(["gerald","eric"])+table()+fig(who.sheila(),408,304,1.4)+goole(508,306,154)
   +(p.ins==="long"?pop(L("qsr","M494 171L428 182",2.2)+C("qr",428,182,3.6)):p.ins==="quick"?[[424,150,1,0],[404,116,1.25,1],[372,98,1.05,2],[340,112,.8,3]].map(a=>query(...a)).join(""):""),
  photo:p=>p.photo==="pass"?set("shut")+phoneShelf()+lamp(p)+goole(430,300,150)+seated(["birling","gerald","eric"])+table("")
    +pop(L("qsr","M166 232Q208 206 250 230T334 230",1.8)+[[196,214],[292,239]].map(([x,y],i)=>P("qr",i?`M${x} ${y}L${x-9} ${y-5}L${x-8} ${y+4}Z`:`M${x} ${y}L${x-10} ${y-1}L${x-4} ${y+7}Z`)).join(""))+photoBack(250,246,.9,82)
   :set("shut")+phoneShelf()+lamp(p)+seated(["gerald","eric"])+table()+fig(who.birling(),p.photo==="close"?408:392,306,1.5)+goole(p.photo==="close"?486:506,306,154)+(p.photo==="close"?pop(photoBack(447,214,1.3,-6)):photoBack(483,232,1,8)),
  exit:p=>set(p.exit==="walk"?"open":"shut")+phoneShelf()+lamp(p.exit==="fade"?{light:"snap"}:p)+seated(["birling","sheila","eric","sybil"])+table()
   +(p.exit==="walk"?`<path class="qgl" d="M440 216H490L560 318H400Z"/>`+goole(465,222,112):p.exit==="fade"?`<path class="md-dark" d="${OPEN}"/><path class="md-spot" d="M452 44H478L516 306H412Z"/><g class="md-gone">${goole(464,300,152)}</g>`:p.exit==="stay"?"":goole(464,300,152)),
  call:p=>set("shut")+(p.call==="quiet"?phoneShelf():"")+lamp(p)
   +fig(who.sybil(),142,304,1.36)+fig(who.gerald(),186,304,1.42)+fig(who.sheila(),228,304,1.36)+fig(who.eric(),268,304,1.4)+fig(who.birling(),314,304,1.42)
   +(p.call==="loud"?R("qk",357,238,72,6)+R("qk",364,244,5,62)+R("qk",417,244,5,62)+pop(rays(393,196,42,72,16,4))+phone(393,212,1.9):p.call==="quiet"?pop(L("qsr","M352 146Q346 154 351 163M396 146Q402 154 397 163",1.5)):R("qk",357,238,72,6)+R("qk",364,244,5,62)+R("qk",417,244,5,62)+phone(393,212,1.7))};
 /* the front of the theatre stands over the set: arch, curtains, footlights */
 const front=P("md-front","M12 12H628V348H12ZM56 318H584V60Q584 44 568 44H72Q56 44 56 60Z",' fill-rule="evenodd"')
  +L("md-gilt","M56 318V60Q56 44 72 44H568Q584 44 584 60V318",2.4)+L("md-gilt","M20 20H620V340H20Z",1)
  +P("md-curt","M56 60Q56 44 72 44H128C124 110 104 178 60 214Q64 268 58 318H56ZM584 60Q584 44 568 44H512C516 110 536 178 580 214Q576 268 582 318H584Z")
  +L("md-fold","M74 44C76 100 70 160 60 196M92 44C92 96 82 150 64 190M110 44C108 96 94 146 70 186M566 44C564 100 570 160 580 196M548 44C548 96 558 150 576 190M530 44C532 96 546 146 570 186",1.2)
  +P("md-curt","M72 44H568V58Q537 72 506 58Q475 72 444 58Q413 72 382 58Q351 72 320 58Q289 72 258 58Q227 72 196 58Q165 72 134 58Q103 72 72 58Z")+L("md-gilt","M72 58Q103 72 134 58Q165 72 196 58Q227 72 258 58Q289 72 320 58Q351 72 382 58Q413 72 444 58Q475 72 506 58Q537 72 568 58",1.4)
  +[...Array(12)].map((_,i)=>P("qg",`M${92+i*41.4} 322A7 7 0 0 1 ${106+i*41.4} 322Z`)).join("");
 /* one member of the household and the Inspector across a bare table, under one lamp: the picture beside an Interrogation question */
 ART.interview=w=>`<svg xmlns="http://www.w3.org/2000/svg" class="st st-plate iv-pic" viewBox="0 22 520 296" aria-hidden="true" focusable="false">${R("iv-room",0,0,520,330)}${P("iv-cone","M238 74H282L432 296H88Z")}<ellipse class="iv-pool" cx="260" cy="296" rx="176" ry="17"/>${L("qg-l","M260 0V48",2)}${P("qr","M260 44L296 76H224Z")}${E("qg",260,77,11,4)}
  ${w==="inspector"?goole(260,306,214):`${G("translate(286 0) scale(-1 1)",goole(146,304,204))}${who[w]?fig(who[w](),372,302,1.92,1):""}${P("qk","M190 214H330V222H190ZM198 222H205V300H198ZM315 222H322V300H315Z")}${G("translate(222 211) rotate(-4)",R("qp",-13,-3,26,5)+R("qk",-13,1.4,26,1.4))}${photoBack(296,204,.9,82)}`}</svg>`;
 ART.model=(at,p,small)=>`<svg xmlns="http://www.w3.org/2000/svg" class="st st-plate md-stage md-${at}${small?" sm":""}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false"><defs><linearGradient id="md-cr" x1="0" x2="1"><stop offset="0" stop-color="#e9a9a2"/><stop offset=".5" stop-color="#efc6b6" stop-opacity=".7"/><stop offset="1" stop-color="#fff6df" stop-opacity="0"/></linearGradient><clipPath id="md-clip"><path d="${OPEN}"/></clipPath></defs><g clip-path="url(#md-clip)">${light(p,at)}${CUE[at](p)}</g>${front}${p.exit==="stay"&&(at==="exit"||at==="call")?goole(76,346,214):""}</svg>`;
})();
