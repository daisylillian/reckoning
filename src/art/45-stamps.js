/* STAMPS: the house art since the refinement of 29 Oct 2026. Every picture is a few strong symbols, inked like an
   evidence stamp: one ink, the red thread as the one accent, and gaslight gold only where there is light. The edge is
   hand-printed (a displacement filter, #st-e for emblems and #st-p for plates), with no speckle and no gradient.
   Symbols (S) are drawn in a 64 by 64 box and reused at any size, so the emblems, the plates and the poster motifs
   are one family. This file replaces the traced screen-prints and overrides the drawn plates of 30-prints.js
   (ART.cover, era, plate, emblem, page, game, door, motif, headpiece, colophon, ednaCard, poster); the drawing-room
   banner (ART.stage) and the cast cameos (10-cast.js) stay where they are.
   Ink classes (coloured from the lighting's --lp-* tokens in src/styles/67-stamps.css):
   qk ink, qr red, qg gold, qp paper (a knock-out), qgl a soft gold glow; strokes qs ink, qsr red, qsp paper,
   qt the red thread (drawn in once by .an-th). Motion: .an-sw sways, .an-gl breathes; both stop under calm motion. */
(()=>{
 if(typeof ART==="undefined")return;
 const NS='xmlns="http://www.w3.org/2000/svg"';
 const P=(c,d)=>`<path class="${c}" d="${d}"/>`;
 const C=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
 const E=(c,x,y,rx,ry,t)=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"${t?` transform="${t}"`:""}/>`;
 const R=(c,x,y,w,h,r)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:""}/>`;
 const L=(c,d,w)=>`<path class="${c}" d="${d}" style="stroke-width:${w||3}"/>`;
 const G=(t,b,c)=>`<g${t?` transform="${t}"`:""}${c?` class="${c}"`:""}>${b}</g>`;
 const TH=(d,w,i)=>`<path class="qt an-th" pathLength="1" style="stroke-width:${w||3};--i:${i||0}" d="${d}"/>`;
 /* place a 64-box symbol with its centre at x, y, at scale s, turned r degrees */
 const at=(x,y,s,b,r)=>G(`translate(${x} ${y})${r?` rotate(${r})`:""} scale(${s}) translate(-32 -32)`,b);
 const star=(cx,cy,n,ro,ri,rot)=>{let d="";for(let i=0;i<n*2;i++){const a=(rot||0)+Math.PI*i/n,r=i%2?ri:ro;d+=(i?"L":"M")+(cx+r*Math.sin(a)).toFixed(1)+" "+(cy-r*Math.cos(a)).toFixed(1)}return d+"Z"};

 /* ================= THE SYMBOLS: 64 by 64, centred on 32, 32 ================= */
 const S={
  /* the doorbell: a servants' hand bell */
  bell:()=>R("qk",29,6,6,10,1.5)+C("qk",32,6,3.4)+P("qk","M13 47C13 30 20 18 32 18S51 30 51 47Z")+R("qk",9,46,46,5,2)+C("qr",32,56,4.4)+L("qsp","M21 42C21 33 24 27 29 24",2.4),
  /* the front door, ajar, light on the step */
  door:()=>P("qk","M12 6H52V58H12ZM17 11V58H47V11Z")+R("qg",17,11,30,47)+P("qk","M17 11L35 15V58H17Z")+C("qp",31,37,1.8)+P("qg","M35 58H47L58 63H30Z"),
  /* the Inspector's photograph: a cabinet card, its oval left blank */
  photo:()=>G("rotate(-7 32 32)",R("qk",14,6,36,50,2)+E("qp",32,27,10.5,13.5)+R("qp",21,47,22,2.6)+R("qr",14,6,36,5,2)),
  /* Sheila's ring */
  ring:()=>C("qs",32,41,13.5).replace("/>",` style="stroke-width:5.4"/>`)+P("qr","M32 9L41 18L32 29L23 18Z")+L("qsp","M23 18H41M32 9L28 18L32 29L36 18Z",1.2),
  /* a reading glass */
  lens:()=>C("qs",26,26,15).replace("/>",` style="stroke-width:6"/>`)+P("qk","M36.5 40.5L40.5 36.5L56 52Q57 56 52 56Z")+L("qs","M17 22A10 10 0 0 1 24 15",2.4),
  /* a port glass */
  glass:()=>P("qk","M19 8H45Q45 34 32 37Q19 34 19 8Z")+P("qr","M21 17H43Q41.5 32 32 34Q22.5 32 21 17Z")+R("qk",30.4,36,3.2,14)+E("qk",32,52,11,3)+L("qsp","M24 12Q24 24 27 30",1.8),
  /* the decanter */
  decanter:()=>C("qk",32,6,3.6)+P("qk","M27.5 9H36.5V20C46 24 52 31 52 40C52 51 43 58 32 58S12 51 12 40C12 31 18 24 27.5 20Z")+P("qr","M15.4 42C16.6 50 23.4 54.6 32 54.6S47.4 50 48.6 42Z")+L("qsp","M20 32Q18 38 19 42",2),
  /* the telephone: a 1912 candlestick, receiver on its hook */
  phone:()=>P("qk","M23 7H41L37 15H27Z")+R("qk",30,15,4,32)+P("qk","M18 56Q20 48 30 46H34Q44 48 46 56Z")+E("qk",32,56,14,3.2)+L("qs","M30 22H21",2.4)+P("qk","M12 19H23V24H19.5V38H23V43H12V38H15.5V24H12Z")+L("qsr","M17.5 43Q16 54 24 55",2),
  /* the Inspector's notebook */
  notebook:()=>R("qk",14,7,36,50,2.5)+R("qp",20,17,22,2.6)+R("qp",20,24,22,2.6)+R("qp",20,31,22,2.6)+R("qp",20,38,14,2.6)+R("qr",42,7,3.4,50),
  /* a theatre ticket, admit one */
  ticket:()=>G("rotate(-10 32 32)",P("qk","M6 18H58V27A5 5 0 0 0 58 37V46H6V37A5 5 0 0 0 6 27Z")+[20,24.5,29,33.5,38,42.5].map(y=>R("qp",18,y,1.6,2.4)).join("")+R("qp",24,25,26,3.4)+R("qp",24,32,18,3.4)+C("qr",12,32,3.2)),
  /* the Evening Post, the packed case, the wage tin, the gramophone */
  news:()=>P("qk","M7 13L51 7V53L7 59Z")+P("qp","M11 18L47 13V19L11 24Z")+P("qr","M11 28L27 26V42L11 44Z")+L("qsp","M31 26L47 24M31 31L47 29M31 36L47 34M31 41L47 39M11 49L47 44M11 53L47 48",1.8)+P("qk","M53 11H58V54L53 53Z"),
  suitcase:()=>`<path class="qs" d="M23 21V14Q23 11 26 11H38Q41 11 41 14V21" stroke-width="4"/>`+R("qk",5,20,54,35,4)+R("qr",15,20,5,35)+R("qr",44,20,5,35)+R("qp",26,31,12,9,1)+R("qg",16,33,3,5)+R("qg",45,33,3,5),
  tin:()=>R("qk",12,28,40,29,3)+R("qk",9,22,46,9,2)+R("qp",24,25,16,2.4,1)+R("qp",18,37,28,13,1)+L("qs","M23 42H41M23 46H35",1.6)+G("rotate(14 34 11)",E("qg",34,11,9.4,9.4))+L("qs","M34 6V16M30 8H38",1.4),
  gramophone:()=>P("qr","M31 33Q26 22 12 21Q3 12 9 5Q28 2 40 14Q43 24 36 34Z")+P("qk","M12 21Q3 12 9 5Q15 10 12 21Z")+R("qk",30,31,6,11)+E("qk",36,43,22,4)+R("qk",13,46,46,12,2)+R("qp",18,50,36,2)+L("qs","M59 52H64V46",2.4),
  /* the scales */
  scales:()=>C("qk",32,9,3.6)+R("qk",30.4,11,3.2,40)+P("qk","M20 57H44L41 51H23Z")+G("rotate(-8 32 16)",R("qk",8,14.4,48,3.2,1.6)+L("qs","M11 17L5 37M11 17L17 37M53 17L47 37M53 17L59 37",1.4)+P("qr","M3 37H19A8 8 0 0 1 3 37Z")+P("qk","M45 37H61A8 8 0 0 1 45 37Z")),
  /* tragedy and comedy */
  masks:()=>G("rotate(-10 22 26)",P("qk","M9 10H35V24C35 35 29 42 22 42S9 35 9 24Z")+E("qp",16.5,22,3.4,2.4)+E("qp",27.5,22,3.4,2.4)+P("qp","M15 31Q22 38 29 31Q22 34 15 31Z"))+G("rotate(10 42 38)",P("qr","M29 22H55V36C55 47 49 54 42 54S29 47 29 36Z")+E("qp",36.5,34,3.4,2.2)+E("qp",47.5,34,3.4,2.2)+P("qp","M35 47Q42 40 49 47Q42 44 35 47Z")),
  /* the empty chair */
  chair:()=>P("qk","M17 5H47V10H44V33H40V10H24V33H20V10H17Z")+R("qk",29,11,6,22)+R("qk",13,32,38,6,1.5)+R("qk",15,38,4.4,22)+R("qk",44.6,38,4.4,22)+R("qk",19,48,26,2.6),
  /* the table lamp with its fringed shade */
  lamp:()=>C("qgl an-gl",32,24,26)+P("qr","M19 9H45L55 32H9Z")+P("qk","M9 32H55V35.5H9Z")+[12,18,24,30,36,42,48].map(x=>R("qk",x,35,2.4,4)).join("")+R("qk",30.4,38,3.2,13)+P("qk","M19 58C19 53 25 50 32 50S45 53 45 58Z"),
  /* the house on the hill */
  house:()=>P("qk","M15 15H21V24L15 29ZM43 13H49V29L43 24Z")+P("qk","M7 31L32 11L57 31V58H7Z")+[[13,35],[28.5,35],[44,35],[13,46],[44,46]].map(([x,y])=>R("qg",x,y,7,7)).join("")+R("qg",28.5,46,7,12),
  /* three links of a chain, the middle one red */
  chain:()=>[[4,26,-24,"qs"],[21,20,-24,"qsr"],[38,14,-24,"qs"]].map(([x,y,r,c])=>`<rect class="${c}" x="${x}" y="${y+6}" width="24" height="13" rx="6.5" transform="rotate(${r} ${x+12} ${y+12.5})" style="stroke-width:4.4"/>`).join(""),
  /* a reel of thread and its needle */
  spool:()=>P("qk","M10 10H34V15H31V49H34V54H10V49H13V15H10Z")+R("qr",13,15,18,34)+L("qsp","M13 21H31M13 27H31M13 33H31M13 39H31M13 45H31",1.1)+TH("M31 30C44 26 50 36 44 44S50 58 58 52",2.6)+P("qk","M48 4L50.6 5 44 28 42.6 27.4Z")+E("qp",48.6,7.2,.6,1.6,"rotate(20 48.6 7.2)"),
  /* a pen nib */
  nib:()=>P("qk","M26 6H38V10L44 32L32 58L20 32L26 10Z")+C("qp",32,32,3.2)+R("qp",31.2,35,1.6,22)+R("qr",24,10,16,4),
  /* a sealed envelope */
  envelope:()=>R("qk",7,15,50,36,2)+L("qsp","M9 17L32 36L55 17",2.6)+C("qr",32,36,6)+L("qsp","M29 36H35",1.6),
  /* a wall calendar */
  calendar:()=>R("qk",9,10,46,46,2)+R("qr",9,10,46,10,2)+C("qp",20,10,2.2)+C("qp",44,10,2.2)+[16,28,40].map(x=>[26,36,46].map(y=>R("qp",x,y,8,6)).join("")).join("")+`<rect class="qsr" x="26" y="34" width="12" height="10" rx="5" style="stroke-width:2.4"/>`,
  /* a case file, with its tab and stamp */
  file:()=>P("qk","M7 13H25L29 18H57V55H7Z")+R("qp",14,25,24,8)+L("qsr","M48 36m-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0",2.4)+P("qr","M45 36L47.6 39L52 33",).replace('class="qr"','class="qsr" style="stroke-width:2.2"'),
  /* the stairs, a flag at the top */
  stairs:()=>P("qk","M6 58V48H18V38H30V28H42V18H58V58Z")+L("qs","M51 18V4",2)+P("qr","M51 4L60 7.5L51 11Z"),
  /* a fingerprint */
  print:()=>[["M22 50C16 42 16 26 26 20S46 18 48 30",3],["M27 54C21 46 22 32 30 27S41 29 42 36C43 44 40 50 36 54",3],["M33 56C28 50 27 42 30 36S36 34 37 40C38 46 34 52 30 56",3],["M44 52C47 46 50 38 50 30",3],["M14 40C13 30 18 18 30 14S50 16 54 28",3]].map(([d,w])=>`<path class="qs" d="${d}" style="stroke-width:${w};stroke-linecap:round"/>`).join("")+C("qr",48,42,2.6),
  /* coins in stacks, the top one red */
  coins:()=>[[10,46,3],[30,46,5],[48,46,2]].map(([x,y,n])=>Array.from({length:n},(_,i)=>E(i===n-1&&x===30?"qr":"qk",x+4,y-i*6,9,3.4)+R(i===n-1&&x===30?"qr":"qk",x-5,y-i*6,18,3.6)).reverse().join("")).join(""),
  /* the Labour sun, rising */
  sun:()=>{let r="";for(let i=0;i<9;i++){const a=Math.PI*(i/8)-Math.PI/2,c=Math.cos(a),s=Math.sin(a),a2=.09;r+=P("qk",`M${(32+18*Math.sin(a-a2)).toFixed(1)} ${(46-18*Math.cos(a-a2)).toFixed(1)}L${(32+30*s).toFixed(1)} ${(46-30*c).toFixed(1)}L${(32+18*Math.sin(a+a2)).toFixed(1)} ${(46-18*Math.cos(a+a2)).toFixed(1)}Z`)}
   return r+P("qg","M17 46A15 15 0 0 1 47 46Z")+R("qk",2,46,60,4)+R("qk",8,53,48,3)},
  /* a top hat */
  hat:()=>P("qk","M19 8H45L43 41H21Z")+R("qr",20.6,32,22.8,6)+P("qk","M6 44C12 39 52 39 58 44C56 49 8 49 6 44Z"),
  /* the Inspector's hat */
  trilby:()=>P("qk","M18 40C16 30 18 18 24 15C28 19 36 19 40 15C46 18 48 30 46 40Z")+R("qr",17.6,33,28.8,5)+P("qk","M4 44C10 38 54 38 60 44C58 47 52 46 46 44C38 42 26 42 18 44C12 46 6 47 4 44Z"),
  /* a cameo brooch: a woman in profile */
  cameo:()=>E("qg",32,32,20,25)+E("qk",32,32,16,21)+C("qp",25.4,19.6,4.2)+P("qp","M30.6 14C36.2 14 39.4 18 39.4 22.6L41.8 27.2L39.8 28.1L40.4 31.2L38.4 32.2C38.4 35.2 36.2 36.8 33.2 36.6V39.6C37.6 40.6 40.6 43 41.8 46.4A16 21 0 0 1 22.2 46.4C23.4 43 26.4 40.6 29.6 39.6V35.2C26.6 33.4 25 30.2 25 26.4C25 19 27.6 14 30.6 14Z"),
  /* an hourglass */
  hourglass:()=>R("qk",13,6,38,5,1.5)+R("qk",13,53,38,5,1.5)+L("qs","M18 11H46C46 24 34 28 34 32S46 40 46 53H18C18 40 30 36 30 32S18 24 18 11Z",2.6)+P("qr","M22 16H42C40 22 34 25.5 32 28C30 25.5 24 22 22 16Z")+P("qr","M21 50C23 43 29 41 32 41S41 43 43 50Z")+R("qr",31.2,28,1.6,13),
  /* a mask on a stick: keeping up appearances */
  mask:()=>P("qk","M7 24C13 17 26 17 32 23C38 17 51 17 57 24C57 35 49 42 41 40C37 39 33.5 35 32 32C30.5 35 27 39 23 40C15 42 7 35 7 24Z")+E("qp",20,28,5.4,3.2)+E("qp",44,28,5.4,3.2)+P("qr","M49 38L52.4 37L59 61L55.6 62Z"),
  /* the clock */
  clock:()=>R("qk",28,4,8,6,1)+C("qk",32,34,24)+C("qp",32,34,19.5)+[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return C("qk",(32+16*Math.sin(a)).toFixed(1),(34-16*Math.cos(a)).toFixed(1),i%3?1:1.8)}).join("")+L("qs","M32 34V22",3)+L("qsr","M32 34L42 40",2.4)+C("qk",32,34,2.6),
  /* the stage: proscenium arch and red curtains */
  stage:()=>P("qk","M5 59V15Q32 1 59 15V59H51V21Q32 12 13 21V59Z")+P("qr","M13 21Q21 18 29 17V58Q22 44 13 49Z")+P("qr","M51 21Q43 18 35 17V58Q42 44 51 49Z")+R("qk",5,56,54,4),
  /* a key */
  key:()=>C("qsr",18,32,9.5).replace("/>",` style="stroke-width:5"/>`)+R("qk",27,29.6,31,4.8,1)+R("qk",47,34,4.6,9)+R("qk",53,34,4.4,6.4),
  /* a rosette */
  rosette:()=>P("qk","M24 34L16 60L24 55L29 62L33 38Z")+P("qk","M40 34L48 60L40 55L35 62L31 38Z")+P("qr",star(32,25,14,19,15))+C("qp",32,25,10.5)+C("qk",32,25,7),
  /* an open book with a ribbon */
  book:()=>P("qk","M5 17Q19 11 31 17V55Q19 49 5 55Z")+P("qk","M59 17Q45 11 33 17V55Q45 49 59 55Z")+L("qsp","M10 25Q18 21 26 24M10 32Q18 28 26 31M10 39Q18 35 26 38M38 24Q46 21 54 25M38 31Q46 28 54 32M38 38Q46 35 54 39",1.6)+P("qr","M43 13H48V33L45.5 30.5L43 33Z"),
  /* a stack of books */
  books:()=>R("qk",8,46,48,10,1.5)+R("qr",12,35,42,10,1.5)+G("rotate(-6 32 30)",R("qk",11,23,40,10,1.5))+L("qsp","M14 51H50",1.4)+L("qsp","M18 40H48",1.4),
  /* the blackboard on its easel */
  board:()=>P("qk","M14 50L9 62M50 50L55 62").replace('class="qk"','class="qs" style="stroke-width:3.4"')+R("qk",6,8,52,42,2)+L("qsp","M13 18H35M13 26H43M13 34H29",2.2)+L("qsr","M38 32L42 37L50 26",2.4),
  /* Edna's tray with two glasses */
  tray:()=>[22,40].map(x=>P("qk",`M${x-6} 14H${x+6}Q${x+6} 28 ${x} 30Q${x-6} 28 ${x-6} 14Z`)+P("qr",`M${x-5} 19H${x+5}Q${x+4.4} 27 ${x} 28Q${x-4.4} 27 ${x-5} 19Z`)+R("qk",x-1.2,30,2.4,10)+E("qk",x,41,6,1.8)).join("")+P("qk","M4 44H60V47H4Z")+P("qk","M9 47H55L51 52H13Z"),
  /* a page of cut-out letters */
  ransom:()=>R("qk",12,6,40,52,1.5)+[[17,12,9,10,"qp"],[28,14,7,9,"qr"],[37,11,10,11,"qp"],[16,27,8,10,"qr"],[26,26,10,11,"qp"],[38,28,8,9,"qp"],[18,42,10,10,"qp"],[30,43,8,9,"qp"],[40,41,7,11,"qr"]].map(([x,y,w,h,c],i)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" transform="rotate(${[-6,5,-3,4,-5,7,3,-4,6][i]} ${x+w/2} ${y+h/2})"/>`).join(""),
  /* a page blacked out to a few words */
  blackout:()=>R("qs",12,6,40,52,1.5).replace("/>",` style="stroke-width:2.4"/>`)+[[16,12,32],[16,20,24],[16,28,32],[16,44,28],[16,52,18]].map(([x,y,w])=>R("qk",x,y,w,5)).join("")+R("qr",16,36,12,5)+R("qk",30,36,18,5),
  /* the case board: cards, pins and the red thread */
  caseboard:()=>R("qk",4,8,56,46,2)+[[10,14,14,12],[38,12,14,12],[24,34,14,12]].map(([x,y,w,h])=>R("qp",x,y,w,h)).join("")+TH("M17 15L45 13L31 35L17 15",2)+C("qr",17,15,2.6)+C("qr",45,13,2.6)+C("qr",31,35,2.6)+R("qk",28,54,8,8),
  /* settings: three sliders */
  sliders:()=>[16,32,48].map((y,i)=>R("qk",8,y-1.6,48,3.2,1.6)+C(i===1?"qr":"qk",[22,42,30][i],y,6)).join(""),
  /* review: a card that comes back round */
  review:()=>G("rotate(-8 32 32)",R("qk",16,14,32,40,2)+R("qp",22,24,20,2.6)+R("qp",22,31,20,2.6)+R("qp",22,38,12,2.6))+L("qsr","M52 22A24 24 0 0 0 14 12",3)+P("qr","M10 6L18 6L14 15Z"),
  /* an exam paper, a tick in red */
  paper:()=>R("qk",14,5,36,54,2)+[14,21,28,35].map(y=>R("qp",20,y,24,2.4)).join("")+R("qp",20,42,14,2.4)+L("qsr","M30 50L36 56L52 36",4.4),
  /* the gavel: the committee's say */
  gavel:()=>G("rotate(-35 32 30)",R("qk",14,14,26,14,2)+R("qr",12,16,4,10,1)+R("qr",38,16,4,10,1)+R("qk",25.6,28,3.6,30,1))+R("qk",34,52,24,6,1.5),
  /* a whisky tumbler */
  tumbler:()=>P("qk","M15 14H49L45 56H19Z")+P("qr","M17.5 34H46.5L44.6 53H19.4Z")+L("qsp","M21 20L23 50",1.8)+R("qp",26,36,8,7,1).replace('class="qp"','class="qp" opacity=".55"'),
  /* a champagne coupe: the Palace bar */
  coupe:()=>P("qk","M10 16H54Q50 30 32 31Q14 30 10 16Z")+P("qg","M13 19H51Q47 28 32 28.5Q17 28 13 19Z")+R("qk",30.6,30,2.8,20)+E("qk",32,52,12,3),
  /* the Titanic: four funnels on a long hull */
  ship:()=>P("qk","M3 38H61L55 50H10Z")+R("qk",12,32,40,6)+[[17,"qk"],[26,"qk"],[35,"qk"],[44,"qr"]].map(([x,c])=>P(c,`M${x} 32L${x+1} 18H${x+6}L${x+7} 32Z`)).join("")+[14,20,26,32,38,44,50].map(x=>C("qp",x,43,1.2)).join("")+L("qs","M2 56Q10 52 18 56T34 56T50 56T64 56",2),
  /* a factory: saw roof and chimney */
  factory:()=>P("qk","M6 58V32L18 24V32L30 24V32L42 24V58Z")+R("qk",44,10,9,48)+R("qr",44,14,9,4)+[12,24,36].map(x=>R("qg",x-1,40,6,7)).join("")+C("qk",49,6,3)+C("qk",54,2,2),
  /* the ballot box */
  ballot:()=>R("qk",8,26,48,32,2)+R("qp",22,26,20,3)+G("rotate(8 32 18)",R("qp",22,8,20,22,1).replace('class="qp"','class="qp"')+R("qs",22,8,20,22,1).replace("/>",` style="stroke-width:2"/>`)+L("qsr","M26 16L30 21L38 12",2.6))+R("qr",8,44,48,4),
  /* a roof over people */
  roof:()=>P("qk","M2 30L32 6L62 30L56 34L32 15L8 34Z")+P("qr","M42 10H49V19L42 14Z")+[[16,1],[26,1.1],[38,1.1],[48,1]].map(([x,s])=>C("qk",x,40-(s-1)*20,4.4*s)+P("qk",`M${x-6*s} 58Q${x-6*s} 46 ${x} 46Q${x+6*s} 46 ${x+6*s} 58Z`)).join(""),
  /* a poppy */
  poppy:()=>L("qs","M32 34Q30 46 34 60",2.6)+P("qk","M33 50Q42 44 48 48Q42 52 33 50Z")+[0,1,2,3].map(i=>E("qr",32+[0,9,0,-9][i],22+[-9,0,9,0][i],10,8,`rotate(${i*90+12} ${32+[0,9,0,-9][i]} ${22+[-9,0,9,0][i]})`)).join("")+C("qk",32,22,5.4)+C("qp",30.6,20.6,1.1),
  /* a document with a red seal */
  charter:()=>P("qk","M12 8H44L52 16V58H12Z")+P("qp","M44 8V16H52")+[18,25,32,39].map(y=>R("qp",18,y,26,2.4)).join("")+C("qr",40,50,7)+P("qr","M36 54L33 62L38 59L40 63L42 56Z"),
  /* a spanner */
  spanner:()=>G("rotate(-40 32 32)",P("qk","M27 14V8C20 9 15 15 15 22S20 34 27 35V58H37V35C44 34 49 29 49 22S44 9 37 8V14L32 18Z"))+C("qr",48,48,3),
  /* a flame */
  flame:()=>P("qr","M32 4C38 16 50 22 50 38C50 50 42 58 32 58S14 50 14 38C14 28 20 24 22 16C26 22 26 28 28 30C30 22 28 12 32 4Z")+P("qg","M32 28C36 34 41 38 41 45C41 51 37 55 32 55S23 51 23 45C23 39 27 37 28 33C30 36 30 38 31 39C33 35 31 31 32 28Z"),
  /* a soldier's helmet */
  helmet:()=>P("qk","M6 38Q8 18 32 16Q56 18 58 38Q60 42 54 42H10Q4 42 6 38Z")+R("qr",14,34,36,3)+L("qs","M14 42Q12 52 22 56M50 42Q52 52 42 56",2),
  /* a signpost */
  signpost:()=>R("qk",29.6,8,4.8,52)+P("qk","M34 12H54L60 18L54 24H34Z")+P("qr","M30 28H10L4 34L10 40H30Z")+R("qk",22,58,20,3),
  /* a wireless microphone */
  mic:()=>R("qk",22,6,20,28,10)+[12,17,22,27].map(y=>R("qp",25,y,14,1.8)).join("")+L("qs","M16 26V30A16 16 0 0 0 48 30V26",3)+R("qk",30.4,46,3.2,8)+R("qr",20,54,24,4,1),
  /* the house on stilts, tipping */
  stilts:()=>G("rotate(-9 32 30)",P("qk","M12 22L32 8L52 22V40H12Z")+R("qg",18,25,7,6)+R("qg",39,25,7,6)+R("qk",15,40,3,20)+R("qk",30.5,40,3,20)+R("qk",46,40,3,20))+L("qsr","M2 60H62",2.6),
  /* a hooded robe, a hilt at the belt: an old soldier, quietly */
  hood:()=>P("qk","M32 4C21 4 15 13 15 24C15 29 17 33 19 35C14 40 10 50 8 62H56C54 50 50 40 45 35C47 33 49 29 49 24C49 13 43 4 32 4Z")+P("qp","M32 13C27 13 24.5 18 24.5 24C24.5 28.5 27.5 32 32 32.5C36.5 32 39.5 28.5 39.5 24C39.5 18 37 13 32 13Z")+P("qk","M24.5 24C24.5 18 27 13 32 13C37 13 39.5 18 39.5 24C36 22 28 22 24.5 24Z")+L("qsp","M32 36V43M32 54V62",1.2)+L("qsp","M19 47.5L32 54L45 47.5",1.4)+P("qr","M14.8 42.6H49.2L49.8 45.2H14.2Z")+R("qg",40.5,45.6,2.6,8,.8)+R("qk",40.5,48.4,2.6,.9)+R("qk",40.5,51,2.6,.9),
  /* a floppy hat, a mop of curls and a very long striped scarf */
  scarf:()=>P("qk","M10 62C12 51 20 46 32 46C44 46 52 51 54 62Z")+R("qk",28,34,8,10)+[[22,26,5],[21,32,4.6],[24,37,4],[42,26,5],[43,32,4.6],[40,37,4]].map(([x,y,r])=>C("qk",x,y,r)).join("")+E("qk",32,28,9,11)+P("qk","M21 20C20 13 23 9 27 8C29 10.5 35 10.5 37 8C41 9 44 13 43 20Z")+R("qr",21,15.5,22,3.5)+P("qk","M6 22C12 17 52 17 58 22C55 25 48 23 42 22C36 21 28 21 22 22C16 23 9 25 6 22Z")+P("qr","M21 40Q32 46 43 40L44 45Q32 51 20 45Z")+P("qr","M24 46L20.6 58H25.6L29 46Z")+P("qr","M39 45L46.4 57L50.4 55L43 44Z")+P("qg","M23.1 49L28.1 49L27.6 50.8L22.6 50.8ZM21.9 53.5L26.9 53.5L26.4 55.3L21.4 55.3ZM40.9 48L44.9 48L46.0 49.8L42.0 49.8ZM43.6 52.5L47.6 52.5L48.7 54.3L44.7 54.3Z")+[[24,41],[30,43.4],[36,43.4],[41,41.6]].map(([x,y])=>R("qg",x-1,y-1.4,2,5.4)).join("")+L("qsr","M21.4 58.5V62M23 58.5V62M24.6 58.5V62",.9)+L("qsr","M47 57.8L48.6 61M48.6 57L50.2 60.2",.9),
  /* rain: a cloud and its drops */
  rain:()=>P("qk","M14 34C8 34 6 28 9 24C11 20 16 19 19 21C20 14 26 10 33 11C40 12 44 17 44 22C50 20 57 24 56 30C55 34 51 35 48 35H14Z")+[[16,42],[26,46],[36,42],[46,46],[21,54],[41,54]].map(([x,y],i)=>P(i===2?"qr":"qk",`M${x} ${y}L${x+2.4} ${y+6}A2.6 2.6 0 0 1 ${x-2.4} ${y+6}Z`)).join(""),
  /* music: two quavers joined */
  music:()=>P("qk","M22 14L50 8V44C50 49 45 52 40 51S33 46 36 42S46 39 46 40V18L26 22V50C26 55 21 58 16 57S9 52 12 48S22 45 22 46Z")+R("qr",22,14,28,5),
  /* people: a cameo bust in evening dress */
  bust:()=>E("qs",32,32,22,27).replace("/>",` style="stroke-width:2.4"/>`)+P("qk","M30.4 13C36 13 39.4 17 39.4 22L41.8 26.2L39.8 27L40.4 30L38.4 31C38.4 34 36 35.4 33 35.2V38.4C38.6 39.4 43.6 42.4 46.2 47.2A19.6 24.6 0 0 1 17.8 47.2C20.4 42.4 25.4 39.4 29 38.4V33.4C26.6 31.6 25 28.6 25 24.6C25 17.6 27 13 30.4 13Z")+P("qp","M32 39.6L35.4 49.4L32 55L28.6 49.4Z")+P("qr","M30.2 40.2H33.8L32 43.4Z")
 };
 /* the shape of the Inspector: hat, upturned collar, long coat; and Eva's outline, which is never filled */
 const figure=(x,y,h,c)=>G(`translate(${x} ${y}) scale(${h/100})`,P(c||"qk","M-7 -100H7V-91H13V-87.6H-13V-91H-7ZM-6.4 -87.6H6.4V-80L15 -75C17.4 -74 18.6 -71 18.6 -67L19.6 -8C19.6 -5.4 18 -4 15.6 -4H4.4V0H-4.4V-4H-15.6C-18 -4 -19.6 -5.4 -19.6 -8L-18.6 -67C-18.6 -71 -17.4 -74 -15 -75L-6.4 -80Z"));

 /* ================= EMBLEMS: one symbol, one ink and the red, on no ground ================= */
 const emb=(b,cls)=>`<svg ${NS} class="st st-emb${cls?" "+cls:""}" viewBox="-2 -2 68 68" aria-hidden="true" focusable="false"><g filter="url(#st-e)">${b}</g></svg>`;
 const EM={play:"stage",people:"bust",ideas:"spool",context:"ship",quotes:"lens",glossary:"books",games:"ticket",write:"nib",soon:"clock",planner:"calendar",
  exam:"paper",pastq:"envelope",decode:"key",models:"rosette",organiser:"file",book:"notebook",classroom:"board",teachers:"board",help:"book",edna:"tray",
  steps:"stairs",trace:"caseboard",chain:"chain",learn:"stage",practise:"ticket",examroom:"paper",notebook:"notebook",search:"lens",settings:"sliders",home:"door",review:"review",arcs:"chain"};
 ART.emblem={};for(const k in EM)ART.emblem[k]=emb(S[EM[k]](),"em-"+k);
 ART.page={};for(const k in EM)if(!/^(learn|practise|examroom|notebook|search|settings|home|teachers)$/.test(k))ART.page[k]=ART.emblem[k];
 ART.page.person=ART.emblem.people;ART.page.idea=ART.emblem.ideas;ART.page.act=ART.emblem.play;ART.page.pastq=ART.emblem.pastq;
 const GM={review:"review",who:"masks",gap:"nib",tf:"scales",pink:"lamp",ransom:"ransom",board:"caseboard",order:"chain",ledger:"coins",interrogate:"trilby",
  seat:"chair",prints:"print",blackout:"blackout",poster:"sun",cards:"envelope",direct:"stage",grade:"rosette",quiz:"bell",prompt:"book",pick:"file",link:"spool",scales:"scales",post:"news",pack:"suitcase",week:"tin",heard:"gramophone",before:"hourglass",word:"ticket",terms:"book"};
 ART.game={};for(const k in GM)ART.game[k]=emb(S[GM[k]](),"em-"+GM[k]);
 ART.symbol={};for(const k in S)ART.symbol[k]=emb(S[k]());
 /* Step by step: a stamp for each of the five steps, one for each of the ten moments (the start page's picture is 48-stepline.js) */
 const SBS={story:"chain",people:"bust",ideas:"spool",quotes:"lens",essay:"nib"};
 ART.sbs={};for(const k in SBS)ART.sbs[k]=emb(S[SBS[k]](),"em-"+SBS[k]);
 const SBM={dinner:"glass",bell:"bell",sacked:"factory",milwards:"cameo",gerald:"coupe",sybil:"gavel",eric:"tumbler",speech:"trilby",hoax:"masks",phone:"phone"};
 ART.sbm={};for(const k in SBM)ART.sbm[k]=emb(S[SBM[k]](),"em-"+SBM[k]);

 /* ================= PLATES: paper, a printer's double rule, the symbols ================= */
 const rule=(w,h)=>`<rect class="qs st-rule" x="5" y="5" width="${w-10}" height="${h-10}" style="stroke-width:1.6"/><rect class="qs st-rule" x="9" y="9" width="${w-18}" height="${h-18}" style="stroke-width:.6"/>`;
 const plate=(w,h,body,o)=>{o=o||{};return `<svg ${NS} class="st st-plate${o.cls?" "+o.cls:""}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"${o.ratio?` preserveAspectRatio="${o.ratio}"`:""}><rect class="${o.ground||"qp"} st-ground" width="${w}" height="${h}"/>${o.norule?"":rule(w,h)}<g filter="url(#st-p)">${body}</g></svg>`};
 const glow=(x,y,r)=>C("qgl an-gl",x,y,r);
 const disc=(x,y,r,c)=>C(c||"qg",x,y,r);
 /* a square plate: one big symbol, a disc of light behind, the thread across */
 const sq=(sym,o)=>{o=o||{};return plate(200,200,(o.disc===false?"":disc(o.dx||100,o.dy||92,o.dr||58,o.dc))+(o.under||"")+at(o.x||100,o.y||100,o.s||2.2,S[sym](),o.r)+(o.over||""),{cls:o.cls})};

 /* the five ideas */
 const IDEA={R:sq("spool",{over:TH("M38 160C70 150 70 120 100 130S150 170 168 140",2.6,1),dc:"qgl",dr:70}),
  C:sq("hat",{y:86,s:2,under:at(100,150,1.6,S.stairs()),dc:"qgl",dr:64}),
  W:sq("cameo",{s:2.3,dc:"qgl",dr:72}),
  Y:sq("hourglass",{s:2.2,dc:"qgl",dr:70}),
  H:sq("mask",{s:2.4,dc:"qgl",dr:66})};
 /* each person in a symbol or two */
 const PERS={birling:sq("hat",{x:84,y:92,s:1.9,over:at(146,128,1.2,S.glass()),dc:"qgl",dr:70}),
  sybil:sq("gavel",{s:2.1,dc:"qgl",dr:66}),
  sheila:sq("ring",{s:2.3,dc:"qgl",dr:66,over:TH("M26 172Q60 150 100 160T176 150",2.4,1)}),
  gerald:sq("coupe",{y:96,s:2.2,dc:"qgl",dr:66}),
  eric:sq("tumbler",{x:84,s:1.9,over:at(150,140,.9,S.coins()),dc:"qgl",dr:66}),
  inspector:sq("photo",{x:88,s:2,over:at(146,138,1.1,S.lens(),-10),dc:"qgl",dr:70}),
  eva:plate(200,200,disc(100,92,58,"qgl")+at(100,98,2.2,S.chair())+`<path class="qs st-ghost" d="M100 34c9 0 14 7 14 15s-4 14-8 16c10 2 20 8 22 22H72c2-14 12-20 22-22-4-2-8-8-8-16s5-15 14-15z" style="stroke-width:1.8;stroke-dasharray:4 4"/>`),
  edna:sq("tray",{s:2.3,dc:"qgl",dr:66})};
 /* the context tiles: one symbol, centred for the round crop */
 const CX={titanic:"ship",class:"hat",labour:"factory",vote:"ballot",welfare:"roof",charity:"coins",respect:"mask",unmarried:"ring",service:"tray",written:"nib",
  wars:"poppy",beveridge:"charter","women-war":"spanner",warning:"flame",ww1:"helmet",journey:"signpost",postscripts:"mic",commonwealth:"sun",bradford:"factory",
  morality:"scales",wellmade:"stage",thriller:"lens",time:"clock",domestic:"lamp","three-times":"hourglass",daldry:"stilts",1946:"ticket"};
 const ctx=k=>plate(200,200,C("qgl",100,100,76)+at(100,100,2.1,S[CX[k]]()),{norule:true,cls:"st-ctx"});

 /* the tools, for the picture files that come after this one (47-moments.js) */
 ART.kit={NS,P,C,E,R,L,G,TH,S,at,star,figure};
 ART.plate=ART.plate||{};
 for(const k in IDEA)ART.plate["idea."+k]=IDEA[k];
 for(const k in PERS)ART.plate["collage."+k]=PERS[k];
 for(const k in CX)ART.plate["ctx.c-"+k]=ctx(k);
 ART.plate.chain=sq("chain",{s:2.4,dc:"qgl",dr:66});
 ART.plate.trace=sq("caseboard",{s:2.3,dc:"qgl",dr:66});
 ART.plate.steps=sq("stairs",{s:2.2,dc:"qgl",dr:66});

 /* the acts: programme leaves, 200 by 280 */
 const leaf=(b)=>plate(200,280,b,{cls:"st-act"});
 ART.cover=ART.cover||{};
 ART.cover[1]=leaf(glow(100,112,78)+at(100,100,2.3,S.door())+at(100,214,1.15,S.bell())+TH("M100 232Q60 252 40 236",2.4,1));
 ART.cover[2]=leaf(glow(100,124,80)+at(96,120,2.4,S.photo())+at(140,196,1.3,S.lens(),-12));
 ART.cover[3]=leaf(glow(100,128,82)+at(100,128,2.6,S.flame()));
 ART.cover.end=leaf(glow(100,126,82)+at(100,124,2.6,S.phone())+TH("M48 230Q100 200 152 230",2.4,1));
 /* the eras on Context, 300 by 190 */
 const era=b=>plate(300,190,b,{cls:"st-era"});
 ART.era={1912:era(disc(222,62,26,"qg")+at(140,112,2.6,S.ship())),
  1945:era(at(150,100,2.6,S.sun())+at(46,128,.9,S.house())+at(254,128,.9,S.house())),
  priestley:era(glow(110,96,62)+at(110,98,2.1,S.mic())+at(212,108,1.5,S.nib(),18)),
  form:era(glow(150,96,70)+at(150,96,2.4,S.stage())),
  after:era(glow(150,98,70)+at(150,96,2.3,S.stilts()))};

 /* the title page's cover: the house on the hill, the light at the door, a visitor on the path */
 ART.cover.home=plate(300,420,
  glow(150,190,120)+C("qg",236,78,22)+C("qp",246,72,19)+
  P("qk","M14 286Q80 262 150 266T286 282V406H14Z")+
  at(150,196,2.9,S.house())+
  P("qg st-path","M141 280H159L214 406H86Z")+
  figure(150,398,76)+
  `<g data-egg="moon"><circle cx="236" cy="78" r="26" fill="transparent"/></g>`,{cls:"st-cover"});

 /* the 1945 poster motifs: inked by the poster's palette (the poster sets --lp-* on its own element) */
 const mot=(name,b)=>({name,svg:`<svg ${NS} class="st st-motif" viewBox="0 0 200 160" aria-hidden="true" focusable="false"><g filter="url(#st-p)">${b}</g></svg>`});
 ART.motif={
  sun:mot("Rising sun",at(100,92,2.6,S.sun())),
  door:mot("Open door",at(100,84,2.3,S.door())),
  roof:mot("A roof for all",at(100,84,2.4,S.roof())),
  homes:mot("Homes for all",at(58,96,1.5,S.house())+at(142,96,1.5,S.house())),
  flag:mot("Red flag",R("qk",58,20,5,130)+P("qr","M63 22C90 14 110 34 150 24V74C110 84 90 64 63 72Z")),
  ballot:mot("The vote",at(100,84,2.3,S.ballot())),
  worker:mot("Women at work",at(100,84,2.3,S.spanner())),
  crowd:mot("The people",[[44,1],[72,1.15],[100,1.25],[128,1.15],[156,1]].map(([x,s])=>C("qk",x,96-24*s,11*s)+P("qk",`M${x-16*s} 150Q${x-16*s} ${116-20*(s-1)} ${x} ${112-24*(s-1)}Q${x+16*s} ${116-20*(s-1)} ${x+16*s} 150Z`)).join("")),
  cross:mot("Health for all",P("qr","M84 20H116V64H160V96H116V140H84V96H40V64H84Z")),
  ticket:mot("A night at the theatre",at(100,84,2.4,S.ticket()))
 };

 /* the catalogue's headpiece: a double rule and the red thread, the bell at its heart */
 ART.headpiece=`<svg ${NS} class="st headpiece" viewBox="0 0 600 64" aria-hidden="true" focusable="false"><g filter="url(#st-e)">`+R("qk",40,8,520,1.6)+R("qk",40,12,520,.7)+R("qk",40,52,520,.7)+R("qk",40,55,520,1.6)+
  TH("M60 32C110 14 150 50 200 32S250 18 266 32M334 32C350 46 400 14 450 32S500 50 540 32",2,0)+C("qr",60,32,2.6)+C("qr",540,32,2.6)+at(300,31,.62,S.bell())+`</g></svg>`;
 /* the colophon: the house, small */
 ART.colophon=plate(240,96,P("qk","M10 90Q80 70 120 72T230 86V96H10Z")+at(120,52,1.3,S.house())+C("qg",196,26,8),{cls:"colo",ratio:"xMidYMid slice",norule:true});
 /* the three doors (title page) */
 const band=b=>plate(300,120,b,{cls:"band",ratio:"xMidYMid slice"});
 ART.door={learn:band(glow(150,60,52)+at(150,60,1.4,S.stage())),practise:band(at(96,60,1.2,S.ticket())+at(204,60,1.2,S.bell())+TH("M40 96Q150 70 260 96",2,1)),exam:band(at(110,60,1.25,S.paper())+at(196,60,1.25,S.clock()))};
 ART.ednaCard=emb(S.tray());
 /* the 1945 era plate already carries the sun: no separate poster */
 delete ART.poster;

 /* the filters: one stamped edge for small things, one for plates; injected once */
 try{if(!document.getElementById("st-defs")){const d=document.createElement("div");
  d.innerHTML=`<svg ${NS} id="st-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<filter id="st-e" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.9" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="st-p" x="-3%" y="-3%" width="106%" height="106%"><feTurbulence type="fractalNoise" baseFrequency=".42" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter>
</defs></svg>`;document.body.appendChild(d.firstChild)}}catch(e){}
})();
