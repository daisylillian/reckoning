/* Before and after (games.before): one room under two lights, and the same person in each. The first act's light is the pink shade;
   by the end it is the hard light of the Inspector's visit. ART.turn(who, turn): turn is "" until the pupil has worked it out, then
   "turned" (the later figure has turned round), "same" (it has not moved) or "back" (it looks away, then back). Moved by zz-94-before.css. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,C,E,L,G,plate,lampAt}=ART.lit,A=ART.prints,W=1100,H=190,F=158;
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"').replace(/class="sr"/g,'class="f-sr"');
 const WHO={sheila:()=>A.lady({young:1}),sybil:()=>A.lady({train:1}),birling:()=>A.gent({w:1.2,bald:1,arm:"glass"}),gerald:()=>A.gent({}),eric:()=>A.gent({arm:"glass"}),inspector:()=>A.inspector({})};
 const chair=(x,s)=>G(`translate(${x} ${F}) scale(${s})`,P("qk","M-22-104H22V-97H18V-58H24V-49H17V0H11V-40H-11V0H-17V-49H-24V-58H-18V-97H-22Z")+P("qp","M-11-96H-5V-60H-11ZM-2.4-96H2.4V-60H-2.4ZM5-96H11V-60H5Z"));
 const M=W/2,XE=300,XL=790;
 const room=x=>R("qk",x+12,F,M-12,20)+R("qk",x+12,F-20,M-12,2.4)+[...Array(11)].map((_,i)=>L("qa1",`M${x+44+i*48} 14V${F-22}`,.8)).join("");
 const table=x=>P("qk",`M${x} ${F-46}h124v7h-10v39h-7v-39h-90v39h-7v-39h-10Z`);
 const door=(x,open)=>R("qk",x-4,34,62,F-34)+(open?P("qg",`M${x+2} 40H${x+52}V${F}H${x+2}Z`)+P("qk",`M${x+52} 40L${x+36} 48V${F+5}L${x+52} ${F}Z`):P("qr",`M${x+2} 40H${x+52}V${F}H${x+2}Z`)+C("qg",x+46,100,2.4));
 const pic=(x,y)=>R("qk",x,y,40,50)+R("qp",x+5,y+5,30,40)+P("qk",`M${x+20} ${y+11}c5 0 6 6 4 9c5 2 6 8 6 14h-20c0-6 1-12 6-14c-2-3-1-9 4-9Z`);
 ART.turn=(who,turn)=>{const f=()=>ink((WHO[who]||WHO.sheila)()),s=1.2;
  const early=P("qr",`M12 12H${M}V${F}H12Z`,' opacity=".3"')+C("qgl an-gl",XE-24,70,96)+`<g class="lt" style="--i:0">${P("qg",`M${XE-38} 42H${XE-10}L${XE+110} ${F}H${XE-158}Z`,' opacity=".55"')}</g>`+room(0)
   +lampAt(XE-24,40,1.05)+pic(130,36)+door(446,0)+table(84)+[108,146,184].map(x=>P("qr",`M${x-5} ${F-66}H${x+5}Q${x+5} ${F-56} ${x} ${F-55}Q${x-5} ${F-56} ${x-5} ${F-66}Z`)+R("qk",x-.7,F-56,1.4,8)+R("qk",x-5,F-48.4,10,2.4)).join("")+chair(392,.78)
   +G(`translate(${XE} ${F+5}) scale(${s})`,f());
  const late=`<path d="M${M} 12H${W-12}V${F}H${M}Z" fill="#c9c6bd"/><path d="M${XL-18} 12H${XL+18}L${XL+150} ${F}H${XL-150}Z" fill="#fffef8"/>`+room(M-12)+R("qk",XL-3,8,6,14)+P("qk",`M${XL-22} 30L${XL-12} 20H${XL+12}L${XL+22} 30Z`)+C("qg",XL,32,5)
   +pic(690,36)+door(996,1)+table(596)+P("qr",`M628 ${F-52}h10q1 5 6 4l8-1v3l-10 1q-8 1-10-1t-4-6ZM676 ${F-50}h12v3h-12Z`)+chair(934,.78)
   +G(`translate(${XL} ${F+5}) scale(${s})`,`<g class="tn-fig">${f()}</g>`);
  return `<span class="tn${turn?" is-"+turn:""}">${plate(W,H,"st-scene st-turn",early,late+R("qk",M-3,8,6,H-16)+L("qs",`M${XE} ${F+10}C${XE+130} ${F+22} ${XL-130} ${F+22} ${XL} ${F+10}`,2.4))}</span>`};
})();
