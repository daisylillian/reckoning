/* WHERE EVERYONE STANDS (top of People). ART.standRoom() is the empty dining-room, 1000 x 330 with the floor line at 236; ART.standFig(id) is
   one full-length figure of its own, feet at the bottom edge, facing right. Figures are those of 30-prints.js in stamp inks. Eva is never drawn. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,C,L,G,goole}=ART.lit,A=ART.prints;
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"').replace(/class="sr"/g,'class="f-sr"');
 const who={birling:()=>A.gent({w:1.22,bald:1}),sybil:()=>A.lady({train:1}),sheila:()=>A.lady({young:1}),gerald:()=>A.gent({}),eric:()=>A.youth(),edna:()=>A.maid({tray:true}),inspector:()=>goole(0,0,100)};
 const tall={birling:.97,sybil:.94,sheila:.92,gerald:1,eric:.96,edna:.9,inspector:1.06};
 /* the same figure as loose shapes, feet at 0 0, for a picture that holds several (65-beats.js) */
 ART.figIn=(id,x,y,s,flip)=>who[id]?G(`translate(${x} ${y}) scale(${(flip?-s:s)*tall[id]} ${s*tall[id]})`,ink(who[id]())):"";
 ART.standFig=id=>who[id]?`<svg xmlns="http://www.w3.org/2000/svg" class="st stn-svg" viewBox="-34 -108 68 110" aria-hidden="true" focusable="false">${G(`scale(${tall[id]})`,ink(who[id]()))}</svg>`:"";
 const glass=(x,y)=>P("qr",`M${x-4} ${y-13}H${x+4}Q${x+3.4} ${y-6} ${x} ${y-6}Q${x-3.4} ${y-6} ${x-4} ${y-13}Z`)+R("qk",x-.7,y-6,1.4,5)+R("qk",x-3.6,y-1.4,7.2,1.4);
 ART.standRoom=()=>`<svg xmlns="http://www.w3.org/2000/svg" class="st st-plate stn-room" viewBox="0 0 1000 330" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">`
  +R("stn-wall",0,0,1000,236)
  +[...Array(26)].map((_,i)=>L("qa1",`M${20+i*38.4} 0V178`,.8)).join("")
  +R("stn-dado",0,178,1000,58)+R("qk",0,176,1000,2.4)+[...Array(13)].map((_,i)=>`<rect class="stn-pan" x="${14+i*76}" y="188" width="62" height="38"/>`).join("")
  +R("stn-floor",0,236,1000,94)+R("qk",0,234,1000,3)
  +[...Array(9)].map((_,i)=>L("qa1",`M${120+i*95} 237L${i*125} 330`,.8)).join("")
  /* the fire, on the left */
  +P("stn-wood","M44 236V112H34V102H176V112H166V236H146V146Q105 126 64 146V236Z")+P("stn-hearth","M64 236V146Q105 126 146 146V236Z")
  +`<g class="fl">${P("qr","M80 236C74 214 92 208 90 190C104 198 104 210 111 206C120 214 126 222 120 236Z")+P("qg","M92 236C89 224 99 220 98 209C107 215 112 224 108 236Z")}</g>`
  +R("qk",70,40,70,50)+R("qp",76,46,58,38)+P("qr","M76 84V70L96 58L112 68L134 54V84Z")+R("qk",50,88,6,14)+R("qk",154,88,6,14)
  /* the sideboard, with the decanter and the telephone */
  +R("stn-wood",690,166,132,6)+R("stn-wood",698,172,116,56)+R("stn-wood",702,228,6,10)+R("stn-wood",804,228,6,10)+R("qsp stn-line",706,178,46,42)+R("qsp stn-line",760,178,46,42)
  +`<g data-egg="decanter">${P("qr","M716 166C708 160 710 148 718 146V136H726V146C734 148 736 160 728 166Z")+R("qk",717,130,10,7)}<rect x="702" y="124" width="40" height="44" fill="transparent"/></g>`+glass(746,166)+glass(760,166)
  +G("translate(792 157)",P("qk","M-9 0H9L11 9H-11ZM-3-12H3V0H-3Z")+P("qk","M-16-18C-10-25 10-25 16-18L14-11H7L5-15H-5L-7-11H-14Z")+C("qp",0,4,2.8))
  /* the door, on the right */
  +R("qk",884,74,90,162)+P("qg stn-door","M892 82H966V236H892Z")+P("qk","M892 82L914 92V236H892Z")+C("qg",909,166,2.6)
  /* the lamp and the table, behind everyone */
  +L("qs","M500 0V72",2)+P("qr","M500 68L552 102H448Z")+[...Array(13)].map((_,i)=>R("qk",450+i*8,102,1.4,5)).join("")+P("stn-glow","M448 107H552L760 330H240Z")
  +P("qk","M330 202H640V208H330ZM346 208H354V250H346ZM616 208H624V250H616Z")+P("qp","M322 194H648L654 220Q620 212 588 220T524 220T460 220T396 220T316 220Z")+[372,420,468,536,590].map(x=>glass(x,194)).join("")
  +`</svg>`;
})();
