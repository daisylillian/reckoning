/* THE ACT IN PICTURES: one small stage for each thing that happens (ACTS[n].onstage), for the act pages. The figures are those of
   64-stand.js, the things are the stamps of 45-stamps.js, and the light follows the play: rose, then hard and white, rose again when the
   family thinks it is safe. ART.beat["2.3"] is Act 2, third beat. 300 by 190, floor line at 128, feet at about 174. Eva is never drawn:
   where the talk is of her there is an empty chair in the light. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.figIn)return;
 const {NS,P,C,E,R,L,G,S,at}=ART.kit,F=ART.figIn;
 const stripes=[...Array(12)].map((_,i)=>L("qa1",`M${14+i*25} 0V104`,.8)).join(""),pans=[0,1,2,3,4].map(i=>`<rect class="stn-pan" x="${8+i*59}" y="109" width="48" height="13"/>`).join("");
 const sc=(light,back,front,o)=>`<svg ${NS} class="st bts ${light}" viewBox="0 0 300 190" aria-hidden="true" focusable="false"><g class="pe">${R("stn-wall",0,0,300,128)}${stripes}${R("stn-dado",0,104,300,24)}${R("qk",0,103,300,1.6)}${pans}${R("stn-floor",0,128,300,62)}${R("qk",0,127,300,2)}${back}${front}</g></svg>`;
 const lamp=(x,y)=>L("qs",`M${x} 0V${y-22}`,1.6)+P("qr",`M${x} ${y-24}L${x+30} ${y}H${x-30}Z`)+[...Array(8)].map((_,i)=>R("qk",x-29+i*8,y,1.2,4)).join("");
 const beam=(x,y,w)=>P("stn-glow",`M${x-26} ${y}H${x+26}L${x+w} 190H${x-w}Z`);
 /* the dinner table, seen from the front, with the cloth */
 const table=(x,y,w)=>P("qp",`M${x-w} ${y}H${x+w}L${x+w+7} ${y+40}H${x-w-7}Z`)+[...Array(9)].map((_,i)=>L("qa1",`M${x-w+w*(i+.5)/4.5} ${y+5}L${x-w-6+(w+6)*(i+.5)/4.5} ${y+38}`,1)).join("")+R("qk",x-w-1,y-1,w*2+2,2.2);
 const glass=(x,y)=>P("qr",`M${x-4} ${y-13}H${x+4}Q${x+3.4} ${y-6} ${x} ${y-6}Q${x-3.4} ${y-6} ${x-4} ${y-13}Z`)+R("qk",x-.7,y-6,1.4,5)+R("qk",x-3.6,y-1.4,7.2,1.4);
 const door=(x,lit)=>R("qk",x-5,28,72,102)+(lit?R("stn-lit",x,33,62,95)+P("stn-glow",`M${x} 128H${x+62}L${x+82} 190H${x-26}Z`):P("stn-wood",`M${x} 33H${x+62}V128H${x}Z`)+R("stn-line",x+8,42,46,32)+R("stn-line",x+8,82,46,38)+C("qg",x+9,79,2.4));
 const leaf=(x,w)=>P("stn-wood",`M${x} 33L${x+w} 26V138L${x} 128Z`)+C("qg",x+w-w*.2,82,2);
 const frame=(x,y,w,h,b)=>R("qk",x-4,y-4,w+8,h+8)+R("qp",x,y,w,h)+b;
 const chair=(x,y,s)=>at(x,y,s,S.chair());
 const card=(x,y,s,r)=>at(x,y,s,S.photo(),r||0);
 const ph=(x,y,s,ring)=>at(x,y,s,S.phone())+(ring?L("qsr",`M${x-34*s} ${y-22*s}Q${x-44*s} ${y-4*s} ${x-34*s} ${y+12*s}M${x+34*s} ${y-22*s}Q${x+44*s} ${y-4*s} ${x+34*s} ${y+12*s}`,2.6):"");
 const crowd=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,ART.prints.crowd(17).replace(/class="[^"]*"/g,'class="bts-far"'));
 const sil=(id,x,y,s,f)=>F(id,x,y,s,f);
 ART.beatKit={sc,beam,lamp,table,glass,door,leaf,frame,chair,card,ph,crowd};   /* for 68-rehearse.js */
 ART.beat={
  /* Act 1 */
  "1.1":sc("pink",beam(150,46,150)+lamp(150,46)+frame(26,34,40,30,P("qr","M30 60L42 44L50 52L56 46L62 60Z")),
    F("birling",42,164,1.12)+F("eric",92,160,1.02)+F("sybil",258,162,1.08,1)+F("gerald",162,160,1.06)+F("sheila",206,160,1.04,1)+table(150,136,132)+[62,104,138,176,214,246].map(x=>glass(x,137)).join("")),
  "1.2":sc("pink",frame(150,20,116,72,at(208,54,1.02,S.ship())),F("birling",76,176,1.42)+F("eric",196,170,1.02,1)+F("gerald",250,172,1.08,1)),
  "1.3":sc("turn",door(196,1)+leaf(258,24)+sil("inspector",226,130,.84,1),F("edna",176,170,1.08,1)+F("gerald",24,166,1.04)+F("birling",74,176,1.24)+at(122,40,.86,S.bell())+L("qsr","M90 26Q82 40 90 56M154 26Q162 40 154 56",2.6)),
  "1.4":sc("hard",beam(196,40,86)+lamp(196,40),F("inspector",122,176,1.32)+card(166,96,.62,6)+F("birling",226,176,1.24,1)+F("gerald",40,168,1.06)+F("eric",274,166,.96,1)),
  "1.5":sc("hard",door(222,1)+frame(152,16,54,42,at(179,38,.6,S.factory())),F("birling",44,176,1.18)+F("inspector",124,176,1.28)+card(166,98,.56,8)+F("sheila",226,172,1.14)),
  "1.6":sc("hard",door(210,1)+leaf(272,18)+sil("inspector",242,130,.86,1),F("gerald",68,176,1.3)+F("sheila",136,176,1.2,1)),
  /* Act 2 */
  "2.1":sc("hard",beam(208,40,64)+lamp(208,40)+chair(208,136,1.05),F("gerald",128,176,1.3)+F("sheila",76,174,1.14)+F("inspector",32,166,1.04)+F("sybil",270,166,1.02,1)),
  "2.2":sc("hard",door(224),F("sheila",92,176,1.26)+at(148,92,.86,S.ring())+F("gerald",208,176,1.3,1)),
  "2.3":sc("hard",frame(116,20,62,44,R("qk",124,28,46,3)+R("qk",124,36,46,3)+L("qsr","M126 44L170 58M170 44L126 58",3.4)),F("sybil",222,166,1.2,1)+P("stn-wood","M150 136H290V178H150Z")+R("qk",146,132,148,5)+at(170,118,.5,S.gavel())+F("inspector",46,176,1.32)+chair(108,146,.78)),
  "2.4":sc("hard",beam(118,38,74)+lamp(118,38),F("sybil",118,176,1.32)+at(176,120,.62,S.gavel())+F("sheila",62,176,1.14)+F("birling",20,170,1.1)+F("inspector",232,176,1.32,1)),
  "2.5":sc("hard",door(118,1)+leaf(118,-22)+sil("eric",150,134,.96),F("inspector",40,176,1.26)+F("sheila",92,180,1.06)+F("sybil",226,178,1.18,1)+F("birling",272,178,1.18,1)),
  /* Act 3 */
  "3.1":sc("hard",beam(124,40,60)+lamp(124,40),F("eric",124,176,1.3)+P("stn-wood","M166 130H222V176H166Z")+R("qk",162,126,64,5)+at(180,113,.42,S.tumbler())+at(205,114,.42,S.coins())+F("inspector",264,174,1.18,1)+F("birling",40,172,1.1)),
  "3.2":sc("hard",beam(150,34,120)+lamp(150,34),F("birling",74,176,1.34)+F("sheila",150,166,1.02)+F("eric",226,176,1.28,1)+F("sybil",276,164,1,1)),
  "3.3":sc("speech",G("",crowd(150,130,1.22)),beam(150,-30,96)+F("inspector",150,180,1.52)+F("birling",26,180,.92)+F("sybil",62,180,.9)+F("eric",240,180,.92,1)+F("sheila",276,180,.9,1)),
  "3.4":sc("pink",beam(150,46,150)+lamp(150,46),P("stn-wood","M14 118H86V176H14Z")+R("qk",10,114,80,5)+ph(50,98,.62)+F("birling",112,176,1.26,1)+F("gerald",182,176,1.28,1)+F("sybil",246,176,1.18,1)),
  "3.5":sc("pink",beam(230,46,110)+lamp(230,46),F("sheila",44,176,1.2)+F("eric",88,178,1.2)+at(146,100,.6,S.ring())+F("gerald",196,176,1.26,1)+F("birling",240,176,1.16,1)+F("sybil",274,172,1.08,1)),
  "3.6":sc("hard",F("sybil",30,152,.86)+F("sheila",74,152,.86)+F("eric",226,152,.88,1)+F("gerald",268,152,.9,1),P("stn-wood","M66 158H234V190H66Z")+R("qk",58,152,184,7)+ph(150,112,1.4,1)),
  /* two more for Step by step, where Birling's part and Sheila's are told one at a time */
  "s.sacked":sc("hard",frame(24,20,104,72,at(76,57,1,S.factory())),F("birling",164,176,1.32)+chair(222,146,.8)+F("inspector",266,176,1.28,1)),
  "s.milwards":sc("hard",door(222,1),F("inspector",60,176,1.32)+card(106,96,.62,8)+at(160,60,.8,S.hat())+F("sheila",228,172,1.2)),
  /* The end */
  "end.1":sc("hard",beam(150,40,96)+lamp(150,40),P("stn-wood","M84 142H216V190H84Z")+R("qk",76,136,148,7)+ph(150,98,1.35,1)+F("birling",34,180,1.2)),
  "end.2":sc("dark",door(119,1)+leaf(181,26),F("birling",30,182,1.02)+F("sybil",66,182,.98)+F("sheila",232,182,.98,1)+F("eric",264,182,1.02,1)),
  "end.3":sc("hard","",[[54,"bell"],[150,"hourglass"],[246,"gavel"]].map(([x,k])=>C("qp",x,84,38)+`<circle class="qs" cx="${x}" cy="84" r="38" stroke-width="2"/>`+at(x,84,.86,S[k]())).join("")+L("qsr","M0 150C40 140 50 128 54 122M54 122C70 150 134 150 150 122M150 122C168 150 230 150 246 122M246 122C254 138 280 148 300 148",2.6))};
})();
