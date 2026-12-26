/* PLATES: the title page's cover and the four act plates, redrawn as lit rooms and a lit house (22 Dec 2026). They keep the
   stamp language of 45-stamps.js (one ink, the red thread, gaslight gold only where there is light, a hand-printed edge) and
   add depth the way a printer would, with tints of the same ink: qa is a pale tint, qb a middle one.
   Motion, in src/styles/99zzzzz-plates.css: the windows come on one by one, the gas lamp and the fire breathe, the
   smoke drifts and the telephone trembles. All of it stops under calm motion and reduced motion. */
(()=>{
 if(typeof ART==="undefined")return;
 const NS='xmlns="http://www.w3.org/2000/svg"';
 const f=n=>+n.toFixed(1);
 const P=(c,d,a)=>`<path class="${c}" d="${d}"${a||""}/>`;
 const R=(c,x,y,w,h,r,a)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:""}${a||""}/>`;
 const C=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
 const E=(c,x,y,rx,ry)=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
 const L=(c,d,w)=>`<path class="${c}" d="${d}" style="stroke-width:${w||2}"/>`;
 const G=(t,b,c)=>`<g${t?` transform="${t}"`:""}${c?` class="${c}"`:""}>${b}</g>`;
 const TH=(d,w,i)=>`<path class="qt an-th" pathLength="1" style="stroke-width:${w||2.4};--i:${i||0}" d="${d}"/>`;
 let nth=0;
 const plate=(w,h,cls,back,ink,over)=>{const id=++nth;return `<svg ${NS} class="st st-plate st-lit ${cls}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><defs><filter id="st-f-${id}" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".32" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="${w>500?2.8:1.5}" xChannelSelector="R" yChannelSelector="G"/></filter></defs><rect class="qp st-ground" width="${w}" height="${h}"/><g>${back}</g><g filter="url(#st-f-${id})">${ink}</g><g class="st-rule"><rect class="qs" x="7" y="7" width="${w-14}" height="${h-14}" style="stroke-width:1.6"/><rect class="qs" x="11" y="11" width="${w-22}" height="${h-22}" style="stroke-width:.6"/></g>${over||""}</svg>`};
 /* a window that comes on in its turn: panes barred in ink */
 const win=(x,y,w,h,i,bars)=>`<g class="lt" style="--i:${i}">${R("qg",x,y,w,h)}</g>`+(bars===0?"":R("qk",f(x+w/2-.6),y,1.2,h)+R("qk",x,f(y+h*.42),w,1.2));
 /* a bare winter tree: a trunk that forks, drawn from a seed so it is the same tree every time */
 const tree=(x,y,len,ang,w,seed)=>{let o="",s=seed;const rnd=()=>{s=(s*9301+49297)%233280;return s/233280};
  const br=(x,y,l,a,w,n)=>{const x2=x+l*Math.cos(a),y2=y+l*Math.sin(a),b=(rnd()-.5)*l*.25;o+=L("qs",`M${f(x)} ${f(y)}Q${f((x+x2)/2+b)} ${f((y+y2)/2)} ${f(x2)} ${f(y2)}`,f(w));
   if(n){const k=n>3?2:2+(rnd()>.6?1:0);for(let i=0;i<k;i++)br(x2,y2,l*(.62+rnd()*.18),a+(i-(k-1)/2)*(.62+rnd()*.3),w*.62,n-1)}};
  br(x,y,len,ang,w,5);return o};
 /* the Inspector: hat, a head and neck you can believe in, heavy sloping shoulders, a long overcoat to the calf, one hand hanging
    and one in his pocket, trousers and shoes. 100 units tall, feet at 0; with c he is a flat shadow, without the seams */
 const goole=(x,y,h,c)=>{const k=c||"qk";return G(`translate(${x} ${y}) scale(${f(h/100)})`,
  P(k,"M-8.6-18H-.8L-1.6-3H-7.2ZM1-18H8.6L7.6-3H2.2Z")+P(k,"M-10 0C-10.4-2.6-8.6-4.6-5.2-4.6S-1-2.6-1.2 0ZM1.4 0C1.2-2.6 2-4.6 5-4.6S10.4-2.6 10 0Z")
  /* the coat, shoulders to calf, open a little at the vent */
  +P(k,"M-5-80C-2-78.6 2-78.6 5-80L6.6-76.6C10-75.4 14.4-73.8 16-70.4C16.8-64 15-57 13.6-50C13.4-38 15-24 16.6-13C11.4-10.8 5.4-10.4 .8-10.8L.1-30L-.6-10.8C-5.4-10.4-11.4-10.8-16.6-13C-15-24-13.4-38-13.6-50C-15-57-16.8-64-16-70.4C-14.4-73.8-10-75.4-6.6-76.6Z")
  /* the left arm hangs, the right elbow is out and its hand is in the pocket */
  +P(k,"M-14-73.4C-18-71.6-19.4-67-19.8-61C-20.4-53-20.6-46-20-39.4L-14.8-39C-14-46-13-54-12.4-60ZM13.6-73.6C17.8-72 19.6-68 20.6-62.6L24-52.6C24.6-50.6 24.2-49.4 22.8-48L14.6-40.4L12.4-45L18-52L13.4-60Z")
  +P(k,"M-19.6-40L-15.2-39.4C-14.6-36.6-15-33.6-16.8-32.4C-18.8-32.6-20.2-36.2-19.6-40Z")
  +P(k,"M-4-85H4L4.6-78H-4.6Z")+P(k,"M-6.2-91C-6.6-85.6-5.4-80.4 0-79.6C5.4-80.4 6.6-85.6 6.2-91Z")+E(k,-6.2,-86,1.1,1.9)+E(k,6.2,-86,1.1,1.9)
  +P(k,"M-12.6-89.2C-9.4-90.8-7.8-91.2-7.2-92L-6.8-96.4C-6.4-99.4-3.6-100.2-1.6-99C.6-98.2 2.4-100 4.8-99.2C6.8-98.4 6.8-95.6 7.2-92C8-91.2 9.6-91 12.6-89.6C11-87 4.8-86.2 0-86.2S-11-86.8-12.6-89.2Z")
  +(c?"":L("qsp","M-7.2-91.8C-3.4-90.4 3.6-90.4 7.2-92",.8)+L("qsp","M-6-76.8C-2.8-74.4 2.8-74.4 6-76.8",.7)+L("qsp","M0-74.6L.1-32",.45)+L("qsp","M-6.4-49.6C-2-48.6 2-48.6 6.4-49.6",1)+L("qsp","M-13.6-70.6C-12.6-65-12.8-60-13.6-54L-14.2-40M13.4-70.8C12.4-66 12.6-62 13.6-59.6",.6)+L("qsp","M-19.8-42.4L-15-41.8",.6)))};
 ART.cover=ART.cover||{};

 /* ---------- the title page: the Birlings' house on its hill, dinner still going on in the bay window ---------- */
 const fac=P("qa","M14 262V236H30V200H36V236H44V212H50V236H62V226L74 236V226L86 236V262ZM214 262V240H226V206H232V240H240V218H246V240H256V232L268 240V232L286 240V262Z")
  +G("",P("qa2","M33 198C28 188 40 182 34 172S44 158 36 146C46 156 40 166 46 172S38 188 38 198Z"),"smk")+G("",P("qa2","M229 204C224 194 236 188 230 178S240 164 234 152C243 162 236 172 242 178S234 194 234 204Z"),"smk s2");
 const house=
  R("qk",96,112,11,56)+R("qk",94,109,15,4)+R("qk",97,104,3.4,6)+R("qk",102.6,104,3.4,6)+R("qk",196,120,11,42)+R("qk",194,117,15,4)+R("qk",197,111,3.4,7)+R("qk",202.6,111,3.4,7)
  +P("qk","M84 178L120 126H186L216 164H222V272H84Z")+P("qk","M80 180L118 122L156 180L152 184L118 132L84 184Z")+P("qk","M88 178L118 132L148 178V272H88Z")
  +L("qsp","M91 178L118 137L145 178",1)+L("qsp","M126 132H184M131 139H190M136 146H195M141 153H201M146 160H207M150 167H212",.55)+L("qsp","M156 178H222M88 226H148M156 226H222",.8)
  +P("qk","M116.6 126L117.4 107H118.6L119.4 126Z")+C("qk",118,105,1.9)+C("qk",118,113,1.4)
  /* upstairs */
  +win(104,190,11,22,3)+win(121,190,11,22,4)+`<g class="wd">${R("qd",170,188,13,24)}</g>`+R("qk",176,188,1.2,24)+win(194,188,13,24,5)
  +P("qp","M112 158A6 6 0 0 1 124 158V166H112Z",' opacity=".9"')+L("qs","M118 152V166M112 160H124",1)
  /* the dining-room bay: a table of heads against the light */
  +P("qk","M90 228H146L150 272H86Z")+`<g class="lt" style="--i:1">${P("qg","M93 234H103V262H92ZM106 234H130V262H106ZM133 234H143L144 262H133Z")}</g>`
  +R("qr",106,234,24,4)+P("qr","M106 238H110V250Q107 248 106 252ZM130 238H126V250Q129 248 130 252Z")
  +P("qk","M108 262V257H112C111 254 112 251 114 251S117 254 116 257H119C118 253 119.4 250.4 121 250.4S124 253 123 257H128V262Z")+P("qk","M95 262C95 258 96 256 97.4 256C96 252.6 100 251 100.6 254C101 256 100 257 102 262ZM135 262C135 257 136.4 255.6 137.6 255.6C136.6 252 141 251.6 140.6 255C142 257 142.4 259 142.4 262Z")
  /* the porch, the door open a hand's width */
  +P("qk","M160 236L181 226L202 236V240H160Z")+R("qk",163,240,3,32)+R("qk",196,240,3,32)
  +`<g class="lt" style="--i:0">${R("qg",171,242,20,30)}</g>`+P("qk","M171 247H184V272H171Z")+C("qg",181.6,261,.9)+P("qg","M173 247A8 5 0 0 1 189 247Z")+L("qs","M181 242V247M176 243L178 247M186 243L184 247",.7);
 const home=
  tree(44,282,40,-1.5,5,11)+tree(266,284,44,-1.68,5.4,47)
  +P("qk","M12 284Q70 262 150 268T288 280V408H12Z")
  +house
  /* the drive: light from the door, running down to the gate */
  +`<g class="st-path">${P("qg","M170 272H192L197 282Q196 294 212 308Q232 326 228 408H102Q106 340 146 312Q174 296 170 282Z")}</g>`
  +P("qk","M170 278H194V280H170ZM168 283H197V285.4H168Z")
  +L("qsp","M30 300Q60 288 92 290M212 296Q250 288 274 296M28 330Q60 318 96 322M236 330Q258 322 276 328",.7)
  /* the gate piers, the railings, the lamp */
  +[24,33,42,51,60,69].map(x=>R("qp",x,346,1.3,62)+P("qp",`M${x-1.4} 347L${x+.65} 339L${x+2.7} 347Z`)).join("")+R("qp",18,356,60,1.2)+R("qp",18,396,60,1.2)
  +[254,263,272].map(x=>R("qp",x,346,1.3,62)+P("qp",`M${x-1.4} 347L${x+.65} 339L${x+2.7} 347Z`)).join("")+R("qp",250,356,32,1.2)+R("qp",250,396,32,1.2)
  +[78,232].map(x=>R("qk",x,332,18,76)+`<rect class="qsp" x="${x}" y="332" width="18" height="76" style="stroke-width:1.1"/>`+R("qk",x-3,326,24,6)+`<rect class="qsp" x="${x-3}" y="326" width="24" height="6" style="stroke-width:1.1"/>`+`<circle class="qg" cx="${x+9}" cy="318" r="7"/>`+L("qsp",`M${x+3} 346H${x+15}M${x+3} 360H${x+15}M${x+3} 374H${x+15}M${x+3} 388H${x+15}`,.6)).join("")
  /* the visitor, and the shadow the light throws behind him */
  +P("qk","M157 393H179L190 408H146Z",' opacity=".5"')+goole(168,396,92);
 ART.cover.home=plate(300,420,"st-cover",
  C("qgl an-gl",150,196,126)+`<g class="mn">${P("qg","M247 58A22 22 0 1 0 256 96A19 19 0 1 1 247 58Z")}</g>`+L("qa1","M196 104H240M206 110H262M44 92H96M58 98H88",1.4)+fac,home,
  `<g data-egg="moon"><circle cx="244" cy="78" r="26" fill="transparent"/></g>`);

 /* ---------- Act One: the pink light over the table, and the door opening behind it ---------- */
 const lampAt=(x,y,s)=>G(`translate(${x} ${y}) scale(${s})`,L("qs","M0-60V-16",1.6)+P("qr","M-10-16H10L22 6H-22Z")+P("qk","M-22 5H22V8H-22Z")+[-20,-15,-10,-5,0,5,10,15,20].map(v=>R("qk",v-.6,8,1.2,4.4)).join("")+R("qk",-3,-18,6,3));
 ART.cover[1]=plate(200,280,"st-act",
  C("qgl an-gl",100,96,86)+P("qa","M12 12H188V196H12Z")+[24,40,160,176].map(x=>L("qa1",`M${x} 14V190`,.8)).join(""),
  /* the doorway */
  R("qk",62,54,76,136)+`<g class="lt" style="--i:1">${R("qg",70,62,60,128)}</g>`+goole(103,192,112)
  +`<g class="pt-ajar">${P("qk","M70 62L88 70V198L70 190Z")+C("qg",84,132,1.8)+L("qsp","M74 74L84 78V116L74 114ZM74 124L84 126V180L74 176Z",.8)}</g><g class="pt-shut">${R("qk",70,62,60,130)+C("qg",123,132,2.2)+L("qsp","M77 72H97V116H77ZM103 72H123V116H103ZM77 126H97V182H77ZM103 140H123V182H103Z",.9)}</g>`
  +P("qk","M56 50H144V56H56Z")
  /* pictures on the wall, the bell-pull */
  +R("qk",20,86,28,36)+R("qp",24,90,20,28)+P("qk","M34 94C39 94 40 100 38 104C44 106 44 112 44 118H24C24 112 25 107 30 105C28 100 29 94 34 94Z")+`<g class="pt-pull">${L("qs","M166 60V112",2)+C("qr",166,116,4)}</g>`
  /* floor and the light across it */
  +P("qk","M12 190H188V268H12Z")+`<g class="pt-beam"><g class="lt" style="--i:1">${P("qg","M88 191H130L150 224H76Z")}</g>${P("qk","M96 192H110L112 224H88Z",' opacity=".8"')}</g>`
  /* the table, still laid */
  +P("qp","M12 226Q100 214 188 226V268H12Z")+L("qa1","M30 226V266M64 222V266M100 220V266M136 222V266M170 226V266",1)+P("qk","M12 224Q100 212 188 224V229Q100 217 12 229Z")
  +G("translate(40 190) scale(.62)",C("qk",0,-28,3.6)+P("qk","M-4.5-25H4.5V-14C14-10 20-3 20 6C20 17 11 24 0 24S-20 17-20 6C-20-3-14-10-4.5-14Z")+P("qr","M-16.6 8C-15 16-8.6 20.6 0 20.6S15 16 16.6 8Z")+L("qsp","M-12-2Q-14 4-13 8",2))
  +[[70,204],[134,204],[162,208]].map(([x,y])=>G(`translate(${x} ${y}) scale(.46)`,P("qk","M-13-26H13Q13 0 0 3Q-13 0-13-26Z")+P("qr","M-11-16H11Q10-1 0 .6Q-10-1-11-16Z")+R("qk",-1.6,2,3.2,14)+E("qk",0,18,11,3))).join("")
  +lampAt(100,40,.9)+`<g class="pt-pink">${P("qr","M12 12H188V268H12Z")}</g><g class="pt-hard">${P("qp","M12 12H188V268H12Z")}</g>`);

 /* ---------- Act Two: the photograph, under the lamp, and those who have to look at it ---------- */
 ART.cover[2]=plate(200,280,"st-act",
  P("qk","M12 12H188V268H12Z",' opacity=".9"')+`<g class="lt" style="--i:0">${P("qg","M84 66H116L186 236H14Z",' opacity=".9"')}</g>`+E("qgl",100,214,84,22),
  lampAt(100,56,1)
  +P("qk","M12 230Q100 214 188 230V268H12Z")
  +`<g class="pt-photo">`+G("rotate(-5 100 158)",R("qk",62,98,76,112,3)+R("qp",67,103,66,102,2)+E("qk",100,146,24.6,31)+E("qp",100,146,22.4,28.8)+E("qa",100,146,22.4,28.8)
   +L("qa1","M92 128C97 121 107 122 110 129C113 137 110 145 106 148V154C113 157 118 161 119 167M92 128C89 136 90 144 95 149V154C87 157 82 161 81 167",1.3)
   +R("qk",80,186,40,2)+R("qk",88,192,24,1.4)+R("qr",67,103,66,5))+"</g>"
  +TH("M134 196Q150 204 142 216T112 232",2.2,1)
  +G("translate(100 236) scale(.5)",`<ellipse class="qs" cx="0" cy="4" rx="13" ry="7" style="stroke-width:4.4"/>`+P("qr","M0-20L8-11L0-1L-8-11Z"))
  /* two heads at the table's edge, seen from behind: hers with its hair pinned up */
  +P("qk","M12 268V236C18 226 30 222 36 219C28 211 28 190 44 190S60 211 52 219C60 222 72 227 78 268Z")+L("qsp","M22 238Q36 224 45 223Q58 226 68 240",1.1)
  +P("qk","M188 268V238C184 230 172 225 166 222H151C141 226 128 234 124 268Z")+L("qsp","M134 244Q146 229 159 227Q172 230 182 242",1.1)+`<g class="pt-her">${P("qk","M167 224C174 214 174 194 159 194S143 214 150 224ZM150 198C145 188 153 181 160 184C167 180 174 188 169 197Z")}</g>`);

 /* ---------- Act Three: fire in the grate, the chair he has left, the port gone over ---------- */
 const flame=(x,y,s,c,k)=>`<g class="fl ${k||""}">${G(`translate(${x} ${y}) scale(${s})`,P(c,"M0 0C-20 0-26-16-20-30C-17-24-14-22-11-22C-16-38-4-46-2-62C8-52 8-42 6-34C10-36 12-40 12-46C22-34 26-20 20-9C16-2 8 0 0 0Z"))}</g>`;
 ART.cover[3]=plate(200,280,"st-act",
  P("qa","M12 12H188V210H12Z")+C("qgl an-gl",100,166,92),
  /* chimney-piece, clock and candles */
  P("qk","M30 92H170V104H164V212H36V104H30Z")+R("qk",24,84,152,9)+P("qg","M60 212V136Q60 122 100 122T140 136V212Z")+P("qk","M64 212V138Q64 127 100 127T136 138V212Z")
  +L("qsp","M44 112V206M156 112V206M50 112V206M150 112V206M52 108H148",.8)
  +P("qk","M82 84V62Q82 46 100 46T118 62V84ZM76 84H124V80H76Z")+C("qp",100,64,11)+L("qs","M100 64V56M100 64L106 67",1.6)+C("qr",100,42,2.4)
  +[44,156].map(x=>R("qk",x-3,56,6,28)+R("qk",x-7,80,14,4)+`<g class="fl k2">${P("qg",`M${x} 40C${x+5} 47 ${x+5} 54 ${x} 55C${x-5} 54 ${x-5} 47 ${x} 40Z`)}</g>`).join("")
  +`<g class="pt-fire">${flame(100,206,1.06,"qr")+flame(98,206,.66,"qg","k2")+flame(120,207,.5,"qr","k3")+flame(79,207,.5,"qr","k2")}</g>`
  +P("qk","M66 206H134V211H66Z")+[70,80,90,100,110,120,130].map(x=>R("qk",x,198,2,12)).join("")
  +P("qk","M12 212H188V268H12Z")+`<g class="pt-hearth"><g class="lt" style="--i:0">${P("qg","M66 213H134L160 250H40Z",' opacity=".9"')}</g></g>`
  /* the empty chair, its back to us */
  +P("qk","M126 226H172L186 262H142Z",' opacity=".6"')
  +G("translate(148 0)",P("qk","M-22 146H22V153H18V192H24V201H17V250H11V210H-11V250H-17V201H-24V192H-18V153H-22Z")+P("qp","M-11 154H-5V190H-11ZM-2.4 154H2.4V190H-2.4ZM5 154H11V190H5Z",' opacity=".92"')+L("qsp","M-22 146H22M-24 201H-17V250M17 250V201H24M-11 210H11",1.1))
  /* the glass on its side */
  +G("translate(54 246) rotate(78) scale(.62)",P("qp","M-13-26H13Q13 0 0 3Q-13 0-13-26Z")+R("qp",-1.6,2,3.2,14)+E("qp",0,18,11,3))+P("qr","M66 252C76 246 92 250 100 256C96 264 72 264 64 260C58 258 60 254 66 252Z")+`<g class="pt-red">${P("qr","M12 12H188V268H12Z")}</g>`);

 /* ---------- the end: the telephone, and on the wall behind it the shape of a hat ---------- */
 ART.cover.end=plate(200,280,"st-act",
  P("qa","M12 12H188V216H12Z")+C("qgl an-gl",86,130,92)+`<clipPath id="pt-cl"><path d="M12 12H187V268H12Z"/></clipPath><g clip-path="url(#pt-cl)"><g class="pt-shadow">${goole(134,262,214,"qb")}</g></g>`,
  P("qk","M12 214Q100 204 188 214V268H12Z")+P("qg","M24 219Q90 211 156 218Q120 232 82 231T24 219Z",' opacity=".9"')
  +`<g class="ring">${G("translate(78 126) scale(1.7)",P("qk","M-10-34H10L5.4-25H-5.4Z")+R("qk",-3.6,-26,7.2,58)+P("qk","M-18 50C-16 38-8 32-3 31H3C8 32 16 38 18 50Z")+E("qk",0,50,18,4)+L("qs","M-2-14H-14",2.6)+`<g class="pt-ear">${P("qk","M-25-20H-11V-14H-15V6H-11V12H-25V6H-21V-14H-25Z")}</g>`+R("qr",-4,-6,8,3)+C("qp",0,42,3.4))}</g>`
  +TH("M44 148Q34 190 56 212T122 226Q160 232 150 252T96 262",2.4,1)
  +`<g class="rng">${L("qsr","M108 72Q118 80 118 94M118 62Q134 76 133 98M48 72Q38 80 38 94M38 62Q22 76 23 98",2.6)}</g><g class="pt-curtain">${P("qr","M10 -262H190V8Q178 16 167 8T145 8T122 8T100 8T78 8T55 8T33 8T10 8Z")+L("qs","M32 -262V6M55 -262V6M78 -262V6M100 -262V6M122 -262V6M145 -262V6M168 -262V6",1.4)+R("qg",10,-4,180,3)}</g>`);
 /* the tools of these plates, for the scenes in 46-scenes.js */
 ART.lit={P,R,C,E,L,G,TH,plate,win,tree,goole,lampAt,flame};
})();
