/* MOMENTS: a stamp for each of the seventeen moments on The play, in the house rules of 45-stamps.js (one ink, gaslight
   gold where there is light). The red thread crosses every picture and leaves each one at the height it enters the next,
   so along a row of moments it is one line: Eva's story, running under everybody else's. 240 by 132; keys are act.moment. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS,P,C,E,R,L,G,TH,S,at}=ART.kit;
 const Y=110,mo=(body,th,o)=>`<svg ${NS} class="st st-mo" viewBox="0 0 240 132" aria-hidden="true" focusable="false"><g filter="url(#st-p)">${C("qgl an-gl",(o&&o.x)||120,(o&&o.y)||60,(o&&o.r)||52)}${body}${[].concat(th).map((d,i)=>TH(d,3,i)).join("")}</g></svg>`;
 const bust=(id,x,y,s,flip)=>{const m=String(ART.person&&ART.person[id]||"").match(/<g class="cut">([\s\S]*)<\/g><\/svg>/);return m?`<g class="qk" transform="translate(${x} ${y}) scale(${flip?-s:s} ${s}) translate(-60 -80)">${m[1].replace(/ class="[^"]*"/g,"")}</g>`:""};
 /* a luggage label: the name Eva used, struck out; and the one she took, with its flower */
 const label=(x,y,r,b)=>`<g transform="translate(${x} ${y}) rotate(${r})">${P("qk","M-30 -16L-22 -24H30V24H-22L-30 16Z")}${C("qp",-21,0,3.4)}${b}</g>`;
 const daisy=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,1,2,3,4,5,6,7].map(i=>E("qp",0,-8.4,3.3,6.4,`rotate(${i*45})`)).join("")}${C("qg",0,0,4.2)}</g>`;
 ART.moment={
  /* Act 1 */
  "1.1":mo(at(74,58,1.35,S.coupe(),-9)+at(166,58,1.35,S.coupe(),9)+at(120,64,1.15,S.ring()),`M0 ${Y}C40 112 84 116 104 98S116 74 122 82S128 112 160 113S220 109 240 ${Y}`),
  "1.2":mo(at(150,57,1.62,S.ship())+at(52,66,1.05,S.hat()),`M0 ${Y}Q14 100 28 ${Y}T56 ${Y}T84 ${Y}T112 ${Y}T140 ${Y}T168 ${Y}T196 ${Y}T224 ${Y}Q232 105 240 ${Y}`,{x:152}),
  "1.3":mo(C("qg",120,58,46)+at(120,60,1.45,S.bell())+L("qsr","M64 34Q52 58 64 82M176 34Q188 58 176 82",3.6)+L("qsr","M48 24Q32 58 48 92M192 24Q208 58 192 92",2.6),`M0 ${Y}C50 114 84 112 120 112S196 113 240 ${Y}`),
  "1.4":mo(at(98,58,1.5,S.photo())+at(166,68,1.05,S.notebook(),9),`M0 ${Y}C36 108 62 70 88 16M88 16C120 40 134 60 152 40S214 106 240 ${Y}`,{x:98}),
  "1.5":mo(at(66,58,1.45,S.factory())+E("qk",172,66,38,8.6)+P("qk","M152 64Q150 34 172 33Q194 34 192 64Z")+P("qr","M151.6 52H192.4V60.4H151.6Z")+P("qr","M190 50Q206 36 204 54Q202 62 191 59Z")+R("qk",169.6,74,4.8,26)+R("qk",156,98,32,5,1.5),`M0 ${Y}H22C70 112 96 116 118 98S146 60 156 56M190 56C206 74 208 106 240 ${Y}`,{x:172,y:58,r:42}),
  "1.6":mo(label(72,52,-8,R("qp",-8,-12,30,3.4)+R("qp",-8,-3,30,3.4)+R("qp",-8,6,18,3.4)+L("qsr","M-14 14L28 -16",4.4))+label(164,66,7,daisy(8,0,1.35)),`M0 ${Y}C24 104 34 70 51 55M51 55C84 86 110 88 143 64M143 64C130 96 190 116 240 ${Y}`,{x:172,y:66,r:44}),
  /* Act 2 */
  "2.1":mo(at(74,58,1.5,S.stage())+at(172,58,1.35,S.key(),-28),`M0 ${Y}C50 112 104 116 124 100S138 74 150 70S176 112 240 ${Y}`,{x:74}),
  "2.2":mo(at(146,56,1.55,S.ring()),[`M0 ${Y}C46 110 84 104 112 88Q124 80 134 84`,`M172 94C190 104 212 109 240 ${Y}`],{x:146}),
  "2.3":mo(at(82,62,1.5,S.gavel())+`<g transform="rotate(7 172 58)">${R("qk",146,20,52,74,2)}${[30,38,46].map(y=>R("qp",154,y,36,3.2)).join("")}${L("qsr","M156 58L188 84M188 58L156 84",5.4)}</g>`,`M0 ${Y}C60 114 126 112 160 112S214 111 240 ${Y}`,{x:172,y:58,r:46}),
  "2.4":mo(at(76,60,1.3,S.tumbler())+at(160,60,1.75,S.lens()),`M0 ${Y}C36 112 60 113 92 112C132 110 118 60 146 50S168 108 240 ${Y}`,{x:150,y:50,r:46}),
  "2.5":mo(P("qk","M70 6H170V108H70Z")+R("qg",84,18,72,90)+C("qn",120,44,9.4)+P("qn","M103 108L107 66Q109 56 120 56T133 66L137 108Z")+P("qgl","M84 108H156L186 130H54Z")+P("qk","M156 18L176 30V114L156 108Z")+C("qp",171,72,2),`M0 ${Y}C40 110 60 112 86 111S180 114 240 ${Y}`,{r:1}),
  /* Act 3 */
  "3.1":mo(at(80,62,1.4,S.tumbler())+at(166,58,1.35,S.coins()),`M0 ${Y}C44 113 84 113 116 111S186 112 240 ${Y}`,{x:80}),
  "3.2":mo(bust("birling",70,62,.92,true)+bust("eric",172,62,.92,false),[`M0 ${Y}C36 112 84 116 110 108L116 101`,`M127 103C140 114 200 112 240 ${Y}`],{r:46}),
  "3.3":mo(at(150,54,1.7,S.flame())+at(70,70,1.25,S.trilby()),`M0 ${Y}C40 113 88 112 120 112S200 112 240 ${Y}`,{x:150}),
  "3.4":mo(at(120,38,1.35,S.trilby())+at(120,80,1.35,S.mask()),`M0 ${Y}C30 110 56 92 78 74M162 74C184 92 210 110 240 ${Y}`),
  "3.5":mo(at(120,58,1.7,S.masks()),`M0 ${Y}C48 114 88 108 120 112S190 112 240 ${Y}`),
  "3.6":mo(at(120,54,1.6,S.phone())+L("qsr","M66 26Q54 48 66 70M174 26Q186 48 174 70",3.6)+L("qsr","M50 16Q34 48 50 80M190 16Q206 48 190 80",2.6),`M0 ${Y}C34 112 52 116 74 112S94 98 104 100`)};
})();
