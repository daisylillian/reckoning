/* DRESS REHEARSAL (games.rehearse): the twelve stages with one thing wrong on each. ART.rehearse[id](true) is the stage with the mistake,
   (false) the stage put right; the rest of the picture is the same in both. Same size and pieces as ART.beat (65-beats.js). */
(()=>{
 if(typeof ART==="undefined"||!ART.beatKit)return;
 const {C,E,R,L,P,G,S,at}=ART.kit,F=ART.figIn,{sc,beam,lamp,table,glass,door,leaf,frame,chair,card,ph,crowd}=ART.beatKit;
 const x=(w,a,b)=>`<g class="${w?"rh-bad":"rh-ok"}">${w?a:b}</g>`;
 const word=(t,X,Y,s,k)=>`<text class="${k||"qk"}" x="${X}" y="${Y}" font-size="${s}" text-anchor="middle" style="font-family:var(--f-type,monospace);font-weight:700">${t}</text>`;
 const calendar=(X,Y,t)=>R("qk",X-2,Y-2,54,52)+R("qp",X,Y,50,48)+R("qr",X,Y,50,13)+C("qk",X+13,Y,2)+C("qk",X+37,Y,2)+word(t,X+25,Y+36,18);
 const cat=(X,Y)=>G(`translate(${X} ${Y})`,E("qr",0,2,40,9)+E("qp",0,0,37,6)+P("qk","M-28 -2C-28 -18 -10 -24 6 -21C24 -18 30 -8 27 -2Z")+C("qk",-21,-11,9)+P("qk","M-29 -14L-28 -25L-20 -18ZM-20 -18L-13 -25L-12 -13Z")+L("qs","M26 -3C40 -6 40 -18 30 -20",4.4)+L("f-sp","M-26 -10H-22M-19 -10H-15",1.2));
 const sideTable=(X,Y,w)=>P("stn-wood",`M${X} ${Y}H${X+w}V${Y+46}H${X}Z`)+R("qk",X-4,Y-4,w+8,5);
 const cake=(X,Y)=>[[34,20],[24,18],[14,16]].map(([r,h],i)=>{const y=Y-[20,38,54][i];return R("qk",X-r-1.4,y-1.4,r*2+2.8,h+1.4)+R("qp",X-r,y,r*2,h-1)+L("qsr",`M${X-r+2} ${y+4}${[...Array(Math.floor((r-2)/4))].map(()=>"q4 6 8 0").join("")}`,1.6)}).join("")+P("qr",`M${X} ${Y-58}C${X-10} ${Y-67} ${X-5} ${Y-74} ${X} ${Y-68}C${X+5} ${Y-74} ${X+10} ${Y-67} ${X} ${Y-58}Z`);
 const teapot=(X,Y)=>G(`translate(${X} ${Y})`,E("qk",0,-13,17,13)+E("qr",0,-13,14,10)+R("qk",-8,-29,16,4,2)+C("qk",0,-31,2.6)+L("qs","M15 -16C24 -16 22 -26 30 -27",4.6)+L("qs","M-15 -20C-28 -24 -28 -4 -14 -6",3.6)+R("qk",-10,-2,20,2.4))+G(`translate(${X+35} ${Y})`,P("qp","M-8 -10H8Q7 -1 0 -1Q-7 -1 -8 -10Z")+L("qs","M-8 -10H8Q7 -1 0 -1Q-7 -1 -8 -10ZM8 -8Q14 -7 7 -3",1.6)+R("qk",-10,-1,20,1.8));
 const cuffs=(X,Y)=>G(`translate(${X} ${Y})`,L("qsp","M-13 0a10 10 0 1 0 .1 0ZM13 0a10 10 0 1 0 .1 0Z",7)+L("qs","M-13 0a10 10 0 1 0 .1 0ZM13 0a10 10 0 1 0 .1 0Z",3.6)+L("qs","M-4 9H4",3.4));
 const capOn=(X,Y,s)=>G(`translate(${X} ${Y}) scale(${s})`,P("qr","M-15 3C-17 -5 -10 -9 0 -10C11 -11 18 -7 17 -1C22 0 26 2 27 5Q18 6 13 4Z")+L("qs","M-15 3C-17 -5 -10 -9 0 -10C11 -11 18 -7 17 -1C22 0 26 2 27 5Q18 6 13 4ZM-14 0Q2 -3 17 -1",1.5));
 ART.rehearse={
  light:w=>sc(w?"hard":"pink",beam(150,46,150)+lamp(150,46)+frame(26,34,40,30,P("qr","M30 60L42 44L50 52L56 46L62 60Z")),
    F("birling",42,164,1.12)+F("eric",92,160,1.02)+F("sybil",258,162,1.08,1)+F("gerald",162,160,1.06)+F("sheila",206,160,1.04,1)+table(150,136,132)+[62,104,138,176,214,246].map(X=>glass(X,137)).join("")),
  year:w=>sc("pink",frame(174,18,100,62,at(224,47,.86,S.ship()))+x(w,calendar(106,20,"1945"),calendar(106,20,"1912")),F("birling",60,176,1.42)+F("eric",196,170,1.02,1)+F("gerald",250,172,1.08,1)),
  room:w=>sc("pink",beam(150,40,100)+lamp(150,40)+frame(222,30,46,34,P("qr","M226 60L238 44L248 54L256 46L264 60Z")),F("birling",48,176,1.26)+F("sybil",246,176,1.2,1)+x(w,cat(146,168),sideTable(108,132,76)+at(128,109,.5,S.tumbler())+glass(150,128)+glass(166,128))),
  enter:w=>sc("turn",door(196,1)+x(w,F("inspector",246,130,.5,1),F("inspector",226,130,.84,1))+leaf(258,24),F("edna",176,170,1.08,1)+F("gerald",24,166,1.04)+F("birling",74,176,1.24)+at(122,40,.86,S.bell())+L("qsr","M90 26Q82 40 90 56M154 26Q162 40 154 56",2.6)),
  works:w=>sc("hard",frame(24,20,104,72,at(76,57,1,S.factory())),F("birling",164,176,1.32)+x(w,capOn(168,57,1),"")+chair(222,146,.8)+F("inspector",266,176,1.28,1)),
  ring:w=>sc("hard",door(224),F("sheila",82,176,1.26)+x(w,sideTable(112,136,76)+cake(150,132),at(148,92,.86,S.ring()))+F("gerald",212,176,1.3,1)),
  notice:w=>sc("hard",frame(104,16,86,56,R("qk",114,25,66,3)+R("qk",114,33,66,3)+x(w,word("HELPED",147,57,17)+"",word("REFUSED",147,57,17,"qr"))),F("sybil",222,166,1.2,1)+P("stn-wood","M150 136H290V178H150Z")+R("qk",146,132,148,5)+at(170,118,.5,S.gavel())+F("inspector",46,176,1.32)+chair(108,146,.78)),
  father:w=>sc("hard",beam(108,38,74)+lamp(108,38),F("sybil",108,176,1.32)+F("sheila",56,176,1.14)+F("birling",18,170,1.1)+F("inspector",190,176,1.32,1)+x(w,F("eric",256,176,1.2,1),"")),
  drink:w=>sc("hard",beam(110,40,60)+lamp(110,40),F("eric",110,176,1.3)+P("stn-wood","M150 130H232V176H150Z")+R("qk",146,126,90,5)+x(w,teapot(163,126),at(168,113,.42,S.tumbler())+at(188,113,.42,S.tumbler()))+at(222,114,.42,S.coins())+F("inspector",272,174,1.14,1)+F("birling",34,172,1.1)),
  speech:w=>sc("speech",G("",crowd(150,130,1.22)),beam(150,-30,96)+F("inspector",150,180,1.52)+x(w,cuffs(192,96),"")+F("birling",26,180,.92)+F("sybil",62,180,.9)+F("eric",240,180,.92,1)+F("sheila",276,180,.9,1)),
  toast:w=>sc("pink",beam(186,46,120)+lamp(186,46),P("stn-wood","M46 118H108V176H46Z")+R("qk",42,114,70,5)+ph(78,98,.62)+F("birling",142,176,1.26)+glass(168,112)+F("gerald",192,176,1.28,1)+F("sybil",278,176,1.14,1)+x(w,F("sheila",240,178,1.12,1)+glass(219,104),F("sheila",20,176,1.12,1))),
  call:w=>sc("hard",F("sybil",30,152,.86)+F("sheila",74,152,.86)+F("eric",226,152,.88,1)+F("gerald",268,152,.9,1),P("stn-wood","M66 158H234V190H66Z")+R("qk",58,152,184,7)+x(w,at(150,117,1.15,S.bell())+L("qsr","M108 92Q97 112 108 134M192 92Q203 112 192 134",2.8),ph(150,112,1.4,1)))};
})();
