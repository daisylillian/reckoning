/* BRUMLEY AT NIGHT (Christmas round, 25 Dec 2026): the town under the Birlings' hill, on the title page. Every window is one
   line of the quotation bank; it comes on when a pupil has looked closer at that line, so the town fills with light as the
   play is learned. ART.town(lit, phone): lit is an array of true and false in bank order. Two layouts of the same buildings,
   one long street for a laptop and three streets climbing the hill for a phone. Inks as the lit plates (46-plates.js).
   Two drawings, one on the other: the buildings are printed with the rough edge (#st-p) and never move; the windows, the smoke and the
   people stand on top, because a filter would be worked out again for every frame that moves. The windows are cut by hand instead (cut()). */
(()=>{
 if(typeof ART==="undefined"||!ART.lit)return;
 const {P,R,C,L,G}=ART.lit;
 /* each building is drawn standing on y=0, and asks for its windows through w(x,y,width,height) */
 const mill=w=>P("tk","M0 0V-58H6V-122H16V-58H34V-104H43V-58H60L60-74L84-58V-74L108-58V-74L132-58V-74L156-58H180V0Z")
  +R("tk",4,-125,14,5)+R("tk",32,-107,13,5)
  +[...Array(8)].map((_,i)=>w(8+i*21.5,-49,11,14)+w(8+i*21.5,-26,11,14)).join("");
 const SMOKE=G("",P("tm","M11-128C5-142 21-146 15-160S27-174 21-184C37-172 29-160 33-152S21-138 15-128Z"),"smk");
 const row=n=>w=>[...Array(n)].map((_,i)=>{const x=i*40;return P("tk",`M${x} 0V-46L${x+20}-62L${x+40}-46V0Z`)+R("tk",x+29,-70,7,20)+w(x+8,-42,9,12)+w(x+23,-20,9,12)+R("td",x+8,-19,8,19)}).join("");
 const hall=w=>P("tk","M0 0V-66H30V-104L45-126L60-104V-66H90V0Z")+C("tp",45,-92,8.5)+L("tl","M45-92V-98M45-92L49-90",1.6)+R("tk",43.6,-140,2.8,18)+w(10,-54,10,16)+w(70,-54,10,16)+w(10,-28,10,16)+w(70,-28,10,16)+P("td","M36 0V-26Q45-36 54-26V0Z");
 const palace=w=>P("tk","M0 0V-62H20Q22-98 57-98T94-62H115V0Z")+R("tk",55,-112,4,16)+C("tr",57,-114,4)+R("tr",10,-22,95,7)+[...Array(6)].map((_,i)=>w(9+i*17,-52,11,18,1)).join("")+[22,48,74].map(x=>R("td",x,-13,17,13)).join("");
 const ward=w=>P("tk","M0 0V-64H98V0Z")+P("tk","M-3-64H101L94-74H4Z")+P("tr","M46-90H52V-84H58V-78H52V-72H46V-78H40V-84H46Z")+[...Array(4)].map((_,i)=>w(8+i*23.5,-55,11,15)+w(8+i*23.5,-28,11,15)).join("");
 const house=w=>P("tk","M0 0V-50L26-88L52-50V-60H86L100-50V0Z")+R("tk",60,-84,9,28)+R("tk",80,-80,8,24)+P("tk","M-4-48L26-93L56-48L51-45L26-82L1-45Z")+w(12,-42,10,14)+w(30,-42,10,14)+w(62,-46,10,14)+w(80,-46,10,14)+w(10,-20,14,14)+w(66,-22,11,15)+P("tr","M42 0V-20H55V0Z");
 const lamp=(x,y)=>R("tk",x-1,y-34,2,34)+R("tk",x-4,y-36,8,2.4)+C("tg",x,y-40,3.4);
 ART.town=(lit,phone)=>{let k=0;
  let sd=7,top="",wins="";const j=()=>{sd=(sd*9301+49297)%233280;return +((sd/233280-.5)*1.15).toFixed(2)},n1=v=>+v.toFixed(2);
  /* a window with an edge like the walls: points every four units or so, each a hair out of line */
  const cut=(x,y,a,b,arch)=>{const pt=[],go=(x1,y1,x2,y2)=>{const n=Math.max(2,Math.round(Math.hypot(x2-x1,y2-y1)/3.4));for(let i=0;i<n;i++)pt.push(n1(x1+(x2-x1)*i/n+j())+" "+n1(y1+(y2-y1)*i/n+j()))};
   const r=arch?a/2:0;go(x,y+b,x,y+r);if(arch)for(let q=0;q<6;q++)pt.push(n1(x+r-r*Math.cos(q*Math.PI/6)+j()*.6)+" "+n1(y+r-r*Math.sin(q*Math.PI/6)+j()*.6));else go(x,y,x+a,y);go(x+a,y+r,x+a,y+b);go(x+a,y+b,x,y+b);return "M"+pt.join("L")+"Z"};
  const w=(x,y,a,b,arch)=>{const i=k++;const on=lit[i];if(i>=lit.length)return "";const d=P(on?"tg":"tu",cut(x,y,a,b,arch));
   wins+=`<g class="${on?"tw on":"tw"}" style="--i:${i%16}">${d}${on?R("tk",x+a/2-.6,y,1.2,b)+R("tk",x,y+b*.42,a,1.2):""}</g>`;return ""};
  const at=(x,y,s,f)=>{const T=`translate(${x} ${y})${s!==1?` scale(${s})`:""}`;wins="";const b=f(w);top+=G(T,wins+(f===mill?SMOKE:""));return G(T,b)};
  const [W,H]=phone?[400,322]:[1200,232];
  let b="";
  if(phone){
   b=`<g class="tn-sky">${C("tp",168,34,15)}${C("ts",175,30,14)}</g>`+[[60,60],[250,22],[388,60],[130,84]].map(([x,y])=>C("tp",x,y,1)).join("")
   +P("th","M0 124Q120 106 220 96T400 74V216H0Z")+at(294,84,.84,house)+at(14,130,.84,mill)+at(200,124,.8,hall)
   +P("tm2","M0 214Q200 190 400 196V330H0Z")+at(8,226,.88,palace)+at(122,222,.86,row(5))+at(306,220,.88,ward)
   +P("tk","M0 304Q200 296 400 304V330H0Z")+at(60,306,1.12,row(6))+lamp(34,304)+lamp(362,304);
  }else{
   b=`<g class="tn-sky">${C("tp",250,40,18)}${C("ts",258,35,17)}</g>`+[[60,30],[420,24],[560,50],[660,22],[840,34],[930,18],[330,58],[1010,46]].map(([x,y])=>C("tp",x,y,1)).join("")
   +P("th","M0 150Q160 120 330 142T700 128T930 140Q1060 128 1200 96V232H0Z")
   +P("tk","M960 214Q1040 158 1100 154T1200 158V232H960Z")
   +at(20,214,1,mill)+at(216,214,1,row(6))+at(472,214,1,hall)+at(578,214,1,palace)+at(708,214,1,row(5))+at(916,214,1,ward)+at(1078,157,1,house)
   +P("tk","M0 212H1200V232H0Z")+P("tg","M1124 158H1134L1112 232H1066Q1098 196 1124 158Z",' opacity=".35"')+[208,464,700,1030].map(x=>lamp(x,213)).join("");
  }
  /* every window lit: the sun comes up behind the hill and the people of Brumley come out into the street */
  const all=lit.length&&lit.every(Boolean),crowd=ART.prints&&ART.prints.crowd,sun=all?`<g class="tn-sun">${phone?C("tg",206,112,30):C("tg",800,150,46)}</g>`:"";
  if(all&&crowd)top+=(phone?[[110,9],[290,7]]:[[120,9],[388,11],[640,8],[900,9]]).map(([x,n],i)=>`<g class="tn-out" style="--i:${i}">${G(`translate(${x} ${phone?320:231}) scale(${phone?.8:.86})`,crowd(n,"tc"))}</g>`).join("");
  const svg=(c,g)=>`<svg xmlns="http://www.w3.org/2000/svg" class="town${c}${all?" dawn":""}" viewBox="0 0 ${W} ${H}" aria-hidden="true" focusable="false">${g}</svg>`;
  return svg("",`<rect class="ts" width="${W}" height="${H}"/><g filter="url(#st-p)">${sun}${b}</g>`)+svg(" tn-top",top)};
})();
