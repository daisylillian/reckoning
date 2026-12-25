/* SCENES: one lit picture for each of the eight people and the five themes (Christmas round, 25 Dec 2026). They follow the
   recipe of the lit plates in 46-plates.js (one ink and its tints, the red thread, gold only where there is light, a
   hand-printed edge) with the figures of 30-prints.js standing in them. Each shows the place where that person's part in
   Eva's story happens, or the theme as something you could stage. Eva herself is never drawn: a dashed outline, the back of
   a photograph, or an empty chair. Read by artOf("scene", id): a person's id, or a theme's letter. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,C,E,L,G,TH,plate,win,tree,goole,lampAt}=ART.lit,A=ART.prints,W=420,H=250,FL=204;
 /* the printed figures wear xk, xp and so on; here they take the stamp inks */
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"').replace(/class="sr"/g,'class="f-sr"');
 const fig=(b,x,y,s,flip)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,ink(b));
 const lit=(i,b)=>`<g class="lt" style="--i:${i}">${b}</g>`;
 const wall=(h,cls)=>P(cls||"qa",`M12 12H408V${h}H12Z`);
 const floor=(y,x)=>P("qk",`M12 ${y}H408V238H12Z`)+(x||"");
 const scene=(back,body,over)=>plate(W,H,"st-scene",back,body,over);
 const chair=(x,y,s,paper)=>G(`translate(${x} ${y}) scale(${s})`,P("qk","M-22-104H22V-97H18V-58H24V-49H17V0H11V-40H-11V0H-17V-49H-24V-58H-18V-97H-22Z")+P(paper||"qp","M-11-96H-5V-60H-11ZM-2.4-96H2.4V-60H-2.4ZM5-96H11V-60H5Z"));
 const bottle=(x,y,h,c)=>P(c||"qk",`M${x-3} ${y}V${y-h*.6}Q${x-3} ${y-h*.7} ${x-1.2} ${y-h*.76}V${y-h}H${x+1.2}V${y-h*.76}Q${x+3} ${y-h*.7} ${x+3} ${y-h*.6}V${y}Z`);
 const ghost=(x,y,s,flip)=>`<g class="st-ghost">${G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,A.absent())}</g>`;
 const gas=(x,y)=>L("qs",`M${x} ${y+22}V${y+8}`,2.4)+`<g class="fl k2">${P("qg",`M${x} ${y-12}C${x+6} ${y-3} ${x+6} ${y+5} ${x} ${y+7}C${x-6} ${y+5} ${x-6} ${y-3} ${x} ${y-12}Z`)}</g>`;
 const S=ART.scene={};

 /* ---------- the people ---------- */
 /* Arthur Birling: his office, his chimneys, and the strikers at the gate */
 S.birling=scene(wall(FL)+lit(0,R("qg",34,30,218,122)),
  P("qk","M34 128V104H58V82H64V104H84V72H91V104H122L122 90L142 104V90L162 104V90L182 104V78H189V104H214V86H220V104H252V128Z")
  +G("",P("qb","M60 80C54 76 72 72 64 58S80 44 72 34C92 44 80 58 84 64S70 78 65 90Z"),"smk")+G("",P("qb","M86 70C82 60 100 62 94 48S110 40 106 34C122 44 112 52 114 58S100 64 92 70ZM185 76C180 70 198 68 192 54S208 44 202 34C220 44 208 56 212 62S196 66 190 76Z"),"smk s2")
  +[...Array(8)].map((_,i)=>R("qg",42+i*26,112,9,7)).join("")
  +R("qk",28,24,230,7)+R("qk",28,150,230,8)+R("qk",28,24,7,132)+R("qk",251,24,7,132)+R("qk",105,24,3.4,130)+R("qk",178,24,3.4,130)+R("qk",30,70,226,2.6)
  +floor(FL)
  +fig(A.crowd(6),88,151,.46)+fig(A.crowd(6),196,151,.46,1)+L('qs','M142 150V126',1.6)+P('qr','M124 122H160V134H124Z')+R('qk',28,150,230,8)
  +P("qk","M12 176H226V184H214V238H200V184H36V238H22V184H12Z")
  +R("qr",44,166,50,5)+R("qp",46,162,46,4)+R("qk",44,171,50,5)
  +[0,1,2,3,4].map(i=>E("qg",124,173-i*4,10,2.6)).join("")+[0,1,2].map(i=>E("qg",150,173-i*4,10,2.6)).join("")
  +G("translate(190 176) scale(.7)",R("qk",-14,-4,28,5)+R("qk",-1.6,-34,3.2,32)+P("qr","M-10-58H10L20-32H-20Z"))
  +fig(A.gent({w:1.22,bald:1,arm:"glass"}),318,228,1.62,1)
  +R("qk",356,44,34,44)+R("qp",361,49,24,34)+P("qk","M373 53C378 53 379 59 377 62C382 64 383 70 383 76H363C363 70 364 65 369 63C367 59 368 53 373 53Z"));
 /* Sybil Birling: the Brumley Women's Charity Organization, sitting; and the chair in front of them */
 S.sybil=scene(P("qk","M12 12H408V238H12Z",' opacity=".88"')+lit(0,P("qg","M194 40H226L330 214H90Z",' opacity=".9"')),
  lampAt(210,34,1.06)
  +fig(A.lady({hat:"big"}),118,214,1.12)+fig(A.lady({train:1}),302,214,1.08,1)+fig(A.lady({hat:"big",young:1}),212,212,1.36)
  +P("qp","M62 150H358V158H62Z")+P("qk","M66 158H354V206H66Z")+L("qsp","M96 160V204M134 160V204M172 160V204M210 160V204M248 160V204M286 160V204M324 160V204",.8)
  +R("qp",102,141,34,9)+R("qp",106,137,30,4)+R("qp",236,143,26,7)+C("qr",250,142,4.6)+R("qp",288,140,30,10)
  +P("qk","M12 206H408V238H12Z")
  +chair(210,236,.8).replace(/qp/g,"qX").replace(/qk/g,"qp").replace(/qX/g,"qk"),"");
 /* Sheila Birling: Milwards, the hat, the looking-glass, and the girl who held the dress up */
 S.sheila=scene(wall(FL)+[60,96,132,300,336,372].map(x=>L("qa1",`M${x} 14V${FL}`,.8)).join("")+C("qgl an-gl",214,110,92),
  gas(40,52)+gas(384,52)
  +R("qk",20,112,72,5)+R("qk",20,166,72,5)+R("qk",26,112,4,94)+R("qk",84,112,4,94)
  +[[38,111],[70,111]].map(([x,y])=>R("qk",x-1.2,y-16,2.4,16)+P("qk",`M${x-15} ${y-15}Q${x} ${y-20} ${x+15} ${y-15}Q${x+7} ${y-17} ${x+7} ${y-24}Q${x} ${y-30} ${x-7} ${y-24}Q${x-7} ${y-17} ${x-15} ${y-15}Z`)).join("")+P("qr","M66 88Q82 80 86 90Q76 86 66 92Z")
  +R("qk",34,144,22,22)+R("qr",34,152,22,3)+R("qk",62,150,18,16)+R("qp",62,156,18,2)
  +floor(FL)
  +G("translate(262 0)",E("qk",0,112,45,74)+lit(0,E("qg",0,112,38,67))+P("qk","M-52 100H-46V200H-40V206H-60V200H-52ZM46 100H52V200H60V206H40V200H46Z")+P("qp","M-24 74Q-8 58 10 56L-26 100ZM-28 116L22 66L26 72L-28 128Z",' opacity=".6"'))
  +fig(A.lady({hat:"big",young:1}),172,228,1.58)
  +ghost(352,226,1.42,1));
 /* Gerald Croft: the bar at the Palace, late, and the stool beside his */
 S.gerald=scene(P("qk","M12 12H408V238H12Z",' opacity=".88"')+lit(0,P("qg","M60 150V84Q60 34 118 34T176 84V150ZM188 150V74Q188 24 246 24T304 74V150ZM316 150V84Q316 40 362 34T408 62V150Z")),
  [[60,116],[188,116],[316,92]].map(([x,w])=>R("qk",x,86,w,4)+R("qk",x,120,w,4)).join("")
  +[70,84,98,112,126,140,154,168].map((x,i)=>bottle(x,86,[26,34,22,30,36,24,32,26][i],i===3||i===6?"qr":"qk")).join("")+[74,90,106,122,138,154,166].map((x,i)=>bottle(x,120,[22,26,20,28,22,25,20][i],i===1?"qr":"qk")).join("")
  +[198,212,226,240,254,268,282,294].map((x,i)=>bottle(x,86,[32,24,36,28,22,34,26,30][i],i===4?"qr":"qk")).join("")+[328,342,356,370,384,398].map((x,i)=>bottle(x,86,[24,34,26,32,22,30][i],i===2?"qr":"qk")).join("")+[200,216,232,248,264,280,296].map((x,i)=>bottle(x,120,[20,27,22,25,28,21,24][i],i===5?"qr":"qk")).join("")
  +R("qp",12,150,396,5)+P("qk","M12 155H408V238H12Z")+L("qsp","M36 166H176V222H36ZM196 166H384V222H196ZM36 228H384",.9)
  +fig(A.gent({hat:"top"}),150,240,1.66)
  +G("translate(214 137) scale(.5)",P("qk","M-13-26H13Q13 0 0 3Q-13 0-13-26Z")+P("qr","M-11-16H11Q10-1 0 .6Q-10-1-11-16Z")+R("qk",-1.6,2,3.2,18)+E("qk",0,21,11,3))
  +G("translate(262 137) scale(.5)",P("qk","M-13-26H13Q13 0 0 3Q-13 0-13-26Z")+R("qk",-1.6,2,3.2,18)+E("qk",0,21,11,3))
  +`<g class="st-ghost pale">${G("translate(292 240) scale(-1.46 1.46)",A.absent())}</g>`);
 /* Eric Birling: his father's office after dark, and the safe */
 S.eric=scene(P("qk","M12 12H408V238H12Z",' opacity=".9"')+P("qp","M44 34H128V136H44Z",' opacity=".34"')+P("qg","M98 50A17 17 0 1 0 108 80A15 15 0 1 1 98 50Z"),
  R("qk",40,30,92,5)+R("qk",40,134,92,6)+R("qk",40,30,5,108)+R("qk",127,30,5,108)+R("qk",84,30,3,108)+R("qk",42,80,88,3)
  +P("qk","M12 12H34Q30 90 14 146H12Z")+P("qk","M160 12H136Q142 88 158 150H160Z")
  +floor(FL)
  +lit(1,P("qg","M292 92L176 62V232L292 188Z",' opacity=".92"'))
  +P("qk","M288 74H392V206H288Z")+lit(1,R("qg",298,84,84,112))+R("qk",298,120,84,4)+R("qk",298,158,84,4)
  +[304,316,328,340].map(x=>R("qk",x,98,8,22)).join("")+R("qr",356,102,18,18)+[0,1,2,3].map(i=>E("qk",314,156-i*4,9,2.4)).join("")+[0,1].map(i=>E("qk",338,156-i*4,9,2.4)).join("")+R("qk",304,176,30,20)+R("qk",342,182,32,14)
  +P("qk","M288 74L250 60V218L288 206Z")+C("qg",262,140,4)+L("qsp","M258 72V208M256 126V154M249 140H263",1.1)
  +P("qk","M296 206H308V214H296ZM372 206H384V214H372Z")
  +fig(A.youth(),200,234,1.62));
 /* Inspector Goole: the harder light comes in with him */
 S.inspector=scene(P("qk","M12 12H408V238H12Z",' opacity=".88"'),
  R("qk",40,22,112,184)+lit(0,R("qg",50,32,92,174))+lit(0,P("qg","M50 206H142L404 238H12L30 228Z"))
  +P("qk","M12 206H50L28 238H12ZM142 206H408V236Z")
  +goole(97,208,158)+P("qk","M84 208H112L206 238H116Z",' opacity=".9"')
  +P("qk","M34 16H158V24H34Z")
  +lit(1,P("qg","M282 50H318L396 204H226Z",' opacity=".62"'))+lampAt(300,46,.86)
  +fig(A.gent({w:1.18,bald:1}),238,222,1.16,1)+fig(A.lady(),282,220,1.12,1)+fig(A.lady({young:1}),322,222,1.1,1)+fig(A.gent(),352,220,1.14,1)+fig(A.youth(),386,224,1.12,1)
  +P("qp","M214 196Q310 186 408 194V200Q310 192 214 202Z")+P("qk","M214 202Q310 192 408 200V238H226Z"));
 /* Eva Smith: a lodging room, nobody in it */
 S.eva=scene(wall(FL)+C("qgl an-gl",306,120,74)+P("qk","M46 30H150V132H46Z")+P("qp","M118 46A14 14 0 1 0 126 72A12 12 0 1 1 118 46Z"),
  P("qb","M46 132V108H64V96H70V108H88L100 98L112 108H126V92H132V108H150V132Z")+R("qk",40,24,116,6)+R("qk",40,130,116,7)+R("qk",40,24,6,110)+R("qk",150,24,6,110)+L("qsp","M98 30V130M46 78H150",2.2)
  +R("qp",68,114,5,5)+R("qp",114,114,5,5)
  +floor(FL)
  +P("qk","M20 150H25V228H20ZM26 158H30V176H26ZM36 158H40V176H36ZM46 158H50V176H46ZM56 158H60V176H56ZM20 154H66V158H20ZM64 154H68V180H64Z")+P("qp","M26 178Q40 170 62 176H190V196H26Z")+P("qk","M26 194H194V204H26ZM190 170H195V230H190Z")+L("qa1","M80 178V194M110 178V194M140 178V194M168 178V194",1)
  +G("",chair(238,230,1.02,"qp"),"")+P("qr","M214 134C222 130 254 130 262 134L268 178C262 182 258 170 256 164V186H220V164C218 170 214 182 208 178Z",' opacity=".95"')+L("qsp","M238 134V184M226 136L230 150M250 136L246 150",.9)
  +R("qk",288,160,92,6)+R("qk",294,166,5,64)+R("qk",369,166,5,64)
  +R("qk",304,150,26,10)+R("qp",306,152,22,6)+R("qr",304,150,5,10)
  +G("rotate(-7 350 140)",R("qk",336,122,28,38,1)+R("qp",338,124,24,34)+L("qa1","M342 132H358M342 137H354",1.3))
  +R("qk",310,146,16,4)+R("qp",315,130,6,16)+`<g class="fl k2">${P("qg","M318 112C323 119 323 126 318 129C313 126 313 119 318 112Z")}</g>`);
 /* Edna: the passage below, the row of bells, the stairs up to the light */
 S.edna=scene(wall(FL),
  R("qk",26,34,196,9)+["","","r","","",""].map((r,i)=>{const x=44+i*32;return `<g class="${r?"ring":""}">${L("qs",`M${x} 43Q${x+9} 48 ${x+3} 56`,2.2)+P(r?"qr":"qk",`M${x-7} 72Q${x-5} 58 ${x+2} 56Q${x+9} 58 ${x+11} 72Z`)+C(r?"qr":"qk",x+2,75,2.4)}</g>`+R("qp",x-7,36,16,5)}).join("")
  +R("qk",40,132,4,74)+R("qk",124,132,4,74)+R("qk",32,126,104,7)+R("qk",44,112,22,14)+P("qk","M80 126V108Q80 102 88 102T96 108V126Z")+P("qr","M104 126H122L119 114H107Z")
  +floor(FL)
  +P("qk","M232 204H252V184H272V164H292V144H312V124H332V104H352V84H408V238H232Z")+lit(0,P("qg","M350 24H400V84H350Z"))+R("qk",344,18,60,6)+R("qk",344,18,6,66)+P("qk","M350 24L364 30V84H350Z")
  +lit(1,P("qg","M352 84H400L408 92V96H352Z"))+[0,1,2,3,4].map(i=>lit(2+i*.5,R("qg",332-i*20,104+i*20,20,3))).join("")
  +L("qs","M240 160L352 48",3)+[0,1,2,3,4].map(i=>L("qs",`M${248+i*20} ${152-i*20}V${200-i*20}`,1.4)).join("")
  +fig(A.maid(),186,230,1.62));

 /* ---------- the themes ---------- */
 /* Responsibility: one thread through every hand, and the chair it ends at */
 S.R=scene(wall(FL)+C("qgl an-gl",210,112,104),
  floor(FL)+lit(0,P("qg","M60 206H352L392 236H28Z",' opacity=".9"'))
  +fig(A.gent({w:1.2,bald:1}),60,224,1.36)+fig(A.lady({young:1}),122,224,1.32)+fig(A.gent(),186,224,1.36)+fig(A.youth(),246,226,1.34)+fig(A.lady(),304,224,1.32)
  +chair(370,226,.96)
  +TH("M22 172C44 188 60 176 84 164S128 168 146 158S188 170 210 162S250 176 270 164S314 158 326 160S350 176 358 150S366 126 370 122",2.8,0)+C("qr",370,120,4));
 /* Class and capitalism: one house in three floors, and the light runs out on the way down */
 S.C=scene(P("qk","M12 12H408V238H12Z",' opacity=".9"')+lit(0,R("qg",40,26,340,76)),
  R("qk",12,12,28,226)+R("qk",380,12,28,226)+R("qk",12,100,396,8)+R("qk",12,166,396,8)
  +lampAt(210,24,.6)+fig(A.gent({arm:"glass"}),166,104,.62)+fig(A.lady({young:1}),210,104,.6,1)+fig(A.youth(),252,104,.6,1)+P("qp","M130 80H290V84H130Z")+P("qk","M134 84H286V88H282V100H278V88H142V100H138V88H134Z")
  +fig(A.gent({w:1.2,bald:1,arm:"glass"}),96,101,.66)+fig(A.lady({arm:"fan"}),322,101,.64,1)
  +R("qk",124,100,176,4)
  +P("qp","M40 108H380V166H40Z",' opacity=".34"')+fig(A.maid(),120,167,.54)+P("qk","M200 130H272V166H200Z")+R("qr",212,146,20,14)+C("qp",250,152,5)+R("qk",256,112,7,20)+[300,318,336].map(x=>P("qk",`M${x-7} 166V152Q${x} 146 ${x+7} 152V166Z`)).join("")
  +P("qp","M40 174H380V238H40Z",' opacity=".3"')+[52,86,120,154,188,222,256,290,324].map((x,i)=>P("qk",`M${x} 226V196L${x+16} 184L${x+32} 196V226Z`)+R("qk",x+23,180,5,14)+(i===4||i===7?R("qg",x+7,202,6,7):R("qp",x+7,202,6,7,0,' opacity=".25"'))).join("")
  +P("qk","M12 224H408V238H12Z"));
 /* Women and gender: three windows of the same shop, and what each girl is said to be worth */
 S.W=scene(wall(FL,"qb"),
  P("qk","M12 60H408V238H12Z")
  +[...Array(12)].map((_,i)=>P(i%2?"qp":"qr",`M${12+i*33} 24H${45+i*33}L${45+i*33} 58Q${28.5+i*33} 72 ${12+i*33} 58Z`)).join("")+R("qk",12,18,396,7)
  +[[30,0],[156,1],[282,2]].map(([x,i])=>lit(i,P("qg",`M${x} 212V104Q${x} 80 ${x+54} 80T${x+108} 104V212Z`))+R("qk",x,206,108,8)).join("")
  +fig(A.lady({arm:"fan",train:1}),78,207,1.2)+fig(A.maid(),200,207,1.16)+ghost(338,207,1.14)
  +[[116,2],[244,1],[372,0]].map(([x,n])=>L("qs",`M${x-4} 84L${x} 106`,1.4)+G(`rotate(8 ${x} 118)`,P("qp",`M${x-9} 108L${x} 102L${x+9} 108V132H${x-9}Z`)+C("qk",x,109,1.8)+[...Array(3)].map((_,k)=>R(k<=n?"qr":"qa",x-5.4,114+k*5.4,10.8,3)).join(""))).join("")
  +R("qp",30,222,108,2.4)+R("qp",156,222,108,2.4)+R("qp",282,222,108,2.4));
 /* Young and old: two on the stairs, going up; two who have turned back to the fire */
 S.Y=scene(wall(FL)+C("qgl an-gl",70,150,76),
  P("qk","M12 92H104V100H98V206H12Z")+P("qg","M12 206V128Q40 112 74 128V206Z")+P("qk","M12 206V134Q40 120 68 134V206Z")
  +G("translate(38 204)",`<g class="fl">${P("qr","M0 0C-20 0-26-16-20-30C-17-24-14-22-11-22C-16-38-4-46-2-62C8-52 8-42 6-34C10-36 12-40 12-46C22-34 26-20 20-9C16-2 8 0 0 0Z")}</g>`+`<g class="fl k2">${G("scale(.6)",P("qg","M0 0C-20 0-26-16-20-30C-17-24-14-22-11-22C-16-38-4-46-2-62C8-52 8-42 6-34C10-36 12-40 12-46C22-34 26-20 20-9C16-2 8 0 0 0Z"))}</g>`)
  +R("qk",30,66,38,26)+C("qp",49,79,9)+L("qs","M49 79V73M49 79L53 81",1.4)
  +floor(FL)
  +fig(A.gent({w:1.2,bald:1}),136,228,1.4,1)+fig(A.lady(),184,228,1.34,1)
  +P("qk","M226 206H252V184H278V162H304V140H330V118H408V238H226Z")+lit(0,P("qg","M348 26H398V118H348Z"))+R("qk",342,20,62,7)+R("qk",342,20,6,98)+R("qk",398,20,6,98)
  +lit(1,P("qg","M330 118H408V121H330Z"))+[1,2,3,4].map(i=>lit(1+i*.4,R("qg",330-i*26,118+i*22,26,2.6))).join("")
  +fig(A.youth(),268,184,1.16)+fig(A.lady({young:1}),322,140,1.1)
  +L("qs","M228 164L340 68",3.2));
 /* Respectability and hypocrisy: the front of the house, and what is holding it up */
 S.H=scene(P("qk","M12 12H408V238H12Z",' opacity=".9"')+lit(1,P("qp","M354 12H392L408 60V238H330Z",' opacity=".5"'))+lit(0,P("qg","M12 206H224L250 238H12Z",' opacity=".9"')),
  P("qk","M12 206H408V238H12Z",' opacity=".35"')
  +P("qp","M34 206V84L128 34L222 84V206Z")+P("qr","M24 88L128 30L232 88L226 96L128 42L30 96Z")
  +[52,162].map(x=>lit(1,R("qg",x,104,42,34))+R("qk",x-3,100,48,4)+R("qk",x-3,138,48,5)+R("qk",x+20,104,2.4,34)+P("qr",`M${x} 104H${x+12}Q${x+9} 122 ${x} 128ZM${x+42} 104H${x+30}Q${x+33} 122 ${x+42} 128Z`)).join("")
  +R("qk",108,146,40,60)+R("qr",112,150,32,56)+C("qg",138,180,2.6)+P("qg","M112 150A16 10 0 0 1 144 150Z")+R("qk",100,200,56,6)+L("qa1","M46 160H92M46 172H92M46 184H92M164 160H210M164 172H210M164 184H210",1.2)
  +C("qk",128,66,9)+C("qp",128,66,6)
  /* the back of the flat: timber, struts, a sandbag */
  +P("qk","M222 84H230V206H222Z")+L("qsp","M230 92L330 206M230 140L292 206M230 92V206M230 148H262M230 180H280",2.6)
  +P("qp","M318 206Q312 190 326 188T350 190Q360 200 354 206Z",' opacity=".7"')+P("qp","M286 206Q282 194 294 192T314 194Q320 202 316 206Z",' opacity=".55"')
  +L("qsp","M300 14V74",1.6)+P("qp","M292 74H308L313 98Q300 108 287 98Z",' opacity=".85"')
  +R("qk",58,34,12,40)+R("qk",55,30,18,5)+R("qk",186,34,12,40)+R("qk",183,30,18,5)
  +E("qp",376,234,34,4)+fig(A.gent({w:1.18,bald:1}),380,232,1.3,1)+L("qsr","M362 168Q330 130 232 96",2.4));
})();
