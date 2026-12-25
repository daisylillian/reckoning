/* EXAM PRACTICE: the pictures for the five tools of src/features/writelab.js. Stamps for their cards on the Write page (keys as in
   49-write.js) and three working drawings: a clock whose red minute is used up, the theatre curtain that goes up for an opening and
   comes down for an ending, and three pens. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit||!ART.write)return;
 const {NS,P,C,E,R,L,TH,S,at}=ART.kit;
 const tool=(b,g)=>`<svg ${NS} class="st st-wr" viewBox="0 0 192 192" aria-hidden="true" focusable="false"><g filter="url(#st-p)"><g transform="scale(2)">${g?C("qgl",g[0],g[1],g[2]):""}${b}</g></g></svg>`;
 const rot=(x,y,r,b)=>`<g transform="translate(${x} ${y}) rotate(${r})">${b}</g>`;
 Object.assign(ART.write,{
  /* two questions, and a ring round one of them */
  choose:tool(P("qk","M18 8H70L78 16V88H18Z")+P("qp","M69 9V17H77Z")+R("qp",36,26,32,3.4)+R("qp",36,33,24,3.4)+R("qp",36,60,32,3.4)+R("qp",36,67,20,3.4)+C("qp",27,30,4.4)+C("qp",27,64,4.4)+`<path class="qsr" d="M24 52C40 46 74 48 76 62S54 80 34 78S14 58 30 51" style="stroke-width:3.6"/>`),
  /* a paragraph in strips, one thread down the side */
  slips:tool([[8,12,-4,62],[20,32,3,66],[6,52,-2,68],[22,72,4,56]].map(([x,y,r,w])=>rot(x,y,r,R("qk",0,0,w,14,1)+R("qp",14,5.4,w-22,3.2)+C("qr",6.5,7,3))).join("")+TH("M14 18C30 26 30 34 26 40S8 52 12 60S30 70 28 80",2.4,0)),
  /* the house curtain, half way */
  ends:tool(P("qk","M6 10H90V20H6Z")+R("qk",6,82,84,6)+P("qgl","M12 20H84V82H12Z")+P("qr","M12 20H46C46 44 34 62 12 70Z")+P("qr","M84 20H50C50 44 62 62 84 70Z")+L("qsp","M21 21C21 42 18 56 14 64M31 21C31 38 27 50 21 60M75 21C75 42 78 56 82 64M65 21C65 38 69 50 75 60",1.6)+at(48,66,.42,S.lamp())),
  /* a red pen, a caret and one word put right */
  proof:tool(R("qk",10,14,62,72,1.5)+R("qp",19,27,42,3.4)+R("qp",19,41,14,3.4)+R("qp",45,41,16,3.4)+R("qp",19,55,42,3.4)+R("qp",19,69,28,3.4)+L("qsr","M34 47L39 40L44 47",3)+L("qsr","M20 56.6H58",3)+rot(70,38,38,P("qr","M-5 -34H5V14L0 26L-5 14Z")+P("qp","M-5 12H5L0 20Z")+R("qk",-5,-34,10,8))),
  /* marked by lamplight: ticks in the margin */
  mark:tool(at(26,34,.86,S.lamp())+rot(58,54,5,R("qk",-26,-34,54,70,1.5)+[-24,-15,-6,3,12,21].map((y,i)=>R("qp",-18,y,[30,26,32,24,30,16][i],3)).join("")+L("qsr","M16 -20L20 -15L28 -28M14 6L18 11L26 -2",3.4)+R("qr",-18,-7,24,5).replace('class="qr"','class="qr" opacity=".75"')),[26,28,24])
 });
 const wedge=n=>{if(n<=0)return "";if(n>=60)n=59.99;const a=n*Math.PI/30;return `M50 50V16A34 34 0 ${n>30?1:0} 1 ${(50+34*Math.sin(a)).toFixed(2)} ${(50-34*Math.cos(a)).toFixed(2)}Z`};
 /* the school clock on the wall of the exam hall */
 const clock=left=>`<svg ${NS} class="st lab-ck" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${C("qk",50,50,46)}${C("qp",50,50,41)}<path class="ck-gone qr" d="${wedge(60-left)}"/>${Array.from({length:60},(_,i)=>`<path class="qs" d="M50 ${i%5?12.4:11.6}V${i%5?14.4:17}" style="stroke-width:${i%5?.8:2.2}" transform="rotate(${i*6} 50 50)"/>`).join("")}${L("qs","M50 50L38 33",4)}${L("qs","M50 50L64 30",3)}<g class="ck-hand" style="transform:rotate(${(60-left)*6}deg)">${L("qsr","M50 58V15",1.8)}</g>${C("qk",50,50,3.6)}</svg>`;
 /* the curtain: two swags of red in the gilt frame. Behind it, for an opening, the front door and the shape of the Inspector; for an ending,
    the table and the telephone. */
 const swag=(s)=>{const X=x=>s>0?x:400-x;let d=`M${X(0)} 8H${X(204)}V116Q${X(196)} 122 ${X(188)} 116T${X(170)} 116T${X(152)} 116T${X(134)} 116T${X(116)} 116T${X(98)} 116T${X(80)} 116T${X(62)} 116T${X(44)} 116T${X(26)} 116T${X(8)} 116L${X(0)} 116Z`;
  return `<g class="cur ${s>0?"cur-l":"cur-r"}">${P("qr",d)}${[17,53,89,125,161,197].map(x=>`<path class="cur-d" d="M${X(x)} 8V117"/>`).join("")}${[35,71,107,143,179].map(x=>`<path class="cur-h" d="M${X(x)} 8V115"/>`).join("")}<path class="cur-g" d="M${X(0)} 110H${X(204)}"/></g>`};
 const curtain=(op,win)=>`<svg ${NS} class="st lab-cur ${op?"up":"down"}${win?" won":""}" viewBox="0 0 400 128" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect class="cur-wall" width="400" height="128"/><rect class="cur-floor" y="104" width="400" height="24"/>
  ${op?`<path class="cur-glow" d="M172 22H228L262 112H138Z"/>${R("qk",168,18,64,88)}<rect class="cur-lit" x="173" y="23" width="54" height="83"/>${ART.kit.figure?ART.kit.figure(200,106,74):""}${R("qk",90,70,46,5)}${R("qk",96,75,4,31)}${R("qk",126,75,4,31)}${at(113,56,.46,S.lamp())}${at(290,79,.86,S.chair())}`
   :`<path class="cur-glow" d="M186 30H214L268 112H132Z"/>${R("qk",150,74,100,6)}${R("qk",158,80,5,26)}${R("qk",237,80,5,26)}${at(200,52,.72,S.phone())}${at(118,79,.86,S.chair())}${at(284,79,.86,S.chair())}`}
  ${swag(1)}${swag(-1)}<path class="qk" d="M0 0H400V12H0Z"/><path class="cur-g" d="M0 12H400"/><rect class="qk" y="120" width="400" height="8"/></svg>`;
 const pen=a=>`<svg ${NS} class="lab-pen" viewBox="0 0 60 24" aria-hidden="true" focusable="false"><path class="pn-b" d="M2 5H36V19H2Q0 12 2 5Z"/><path class="pn-c" d="M36 6L46 9V15L36 18Z"/><path class="pn-n" d="M46 9.5L53 11V16L46 14.8Z"/><path class="pn-l" d="M8 8H28"/></svg>`;
 /* forty-five minutes on a clock face: plan, write, check, with what has gone in red */
 const arc=(a,b,r)=>{const f=m=>[(60+r*Math.sin(m*Math.PI/30)).toFixed(2),(60-r*Math.cos(m*Math.PI/30)).toFixed(2)],p=f(a),q=f(b);return `M60 60L${p} A${r} ${r} 0 ${b-a>30?1:0} 1 ${q}Z`};
 const dial=u=>{const mid=(m,r)=>[60+r*Math.sin(m*Math.PI/30),60-r*Math.cos(m*Math.PI/30)],lab=(m,r,t)=>{const [x,y]=mid(m,r);return `<text x="${x.toFixed(1)}" y="${(y+2.6).toFixed(1)}">${t}</text>`};
  return `<svg ${NS} class="lab-dial" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><circle class="dl-rim" cx="60" cy="60" r="57"/><circle class="dl-face" cx="60" cy="60" r="52"/><path class="dl-plan" d="${arc(0,5,50)}"/><path class="dl-write" d="${arc(5,40,50)}"/><path class="dl-check" d="${arc(40,45,50)}"/>${u>0?`<path class="dl-gone" d="${arc(0,Math.min(u,44.99),33)}"/>`:""}${Array.from({length:12},(_,i)=>`<path class="dl-t" d="M60 9V14" transform="rotate(${i*30} 60 60)"/>`).join("")}${lab(2.5,41,"Plan")}${lab(22.5,42,"Write")}${lab(42.5,41,"Check")}<path class="dl-hand" d="M60 66V16" transform="rotate(${(u*6).toFixed(1)} 60 60)"/><circle class="dl-rim" cx="60" cy="60" r="3.6"/></svg>`};
 ART.lab={clock,wedge,curtain,pen,dial};
})();
