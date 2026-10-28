/* COLLAGE AND POSTERS: ART.era = {1912, 1945, priestley, form, after} and ART.poster. Scrapbook panels after Daisy's
   references: torn newspaper, sepia cut-outs, tape, cut-out typed words (photo-collage and found poems), and for 1945
   a Labour-poster sheet (cream stock, heavy grotesque, red and blue, people arm in arm). 320 x 200 each; the poster is
   300 x 420. Fills are classes (src/styles/65-art.css), so they relight. The one cut-out word that comes from the play,
   “unsinkable”, and the poster's line are exact fragments of the quotation bank. */
(()=>{
 const P=(cls,d,ex)=>`<path class="k-${cls}" d="${d}"${ex||""}/>`;
 /* a torn sheet: a rectangle whose edges wobble, seeded so it is the same every time */
 const torn=(x,y,w,h,seed,cls,rot)=>{let s=seed;const rnd=()=>(s=(s*9301+49297)%233280)/233280;const pts=[];
  for(let i=0;i<=12;i++)pts.push([x+w*i/12,y+(rnd()*3.6-1.8)]);for(let i=1;i<=8;i++)pts.push([x+w+(rnd()*3.6-1.8),y+h*i/8]);
  for(let i=11;i>=0;i--)pts.push([x+w*i/12,y+h+(rnd()*4.4-2.2)]);for(let i=7;i>=1;i--)pts.push([x+(rnd()*3.6-1.8),y+h*i/8]);
  const d="M"+pts.map(p=>p[0].toFixed(1)+" "+p[1].toFixed(1)).join("L")+"Z";
  return `<g${rot?` transform="rotate(${rot} ${x+w/2} ${y+h/2})"`:""}><path class="k-ink" d="${d}" opacity=".18" transform="translate(2.5 3)"/><path class="k-${cls}" d="${d}"/></g>`};
 const tape=(x,y,r)=>`<rect class="k-gold" x="${x-16}" y="${y-5}" width="32" height="10" opacity=".55" transform="rotate(${r} ${x} ${y})"/>`;
 /* a cut-out word, typed on a strip */
 const word=(x,y,t,r,bg,fg)=>{const w=t.length*7.2+12;return `<g transform="rotate(${r||0} ${x} ${y})"><rect class="k-ink" x="${x-w/2+1.6}" y="${y-9+2}" width="${w}" height="18" opacity=".2"/><rect class="k-${bg||"cream"}" x="${x-w/2}" y="${y-9}" width="${w}" height="18"/><text x="${x}" y="${y+4.4}" text-anchor="middle" class="cl-word k-${fg||"ink"}">${t}</text></g>`};
 const lines=(x,y,w,n,gap,cls,op)=>Array.from({length:n},(_,i)=>`<rect class="k-${cls}" x="${x}" y="${y+i*gap}" width="${(w*(i%5===4?.6:1)).toFixed(1)}" height="1.6" opacity="${op||.6}"/>`).join("");
 const svg=(id,label,body,vb)=>`<svg viewBox="${vb||"0 0 320 200"}" class="${id==="poster"?"poster-svg":"era-svg era-"+id}" role="img" aria-label="${label}" focusable="false">${body}</svg>`;
 /* people arm in arm, front on, for the 1945 sheet and the poster */
 const linked=(x0,y,n,gap,h,cols)=>{let o="";const r=h*.11;
  for(let i=0;i<n;i++){const x=x0+i*gap,c=cols[i%cols.length],hy=y-h+r;
   o+=`<g class="k-${c}"><circle cx="${x}" cy="${hy.toFixed(1)}" r="${r.toFixed(1)}"/><path d="M${(x-h*.16).toFixed(1)} ${y}V${(y-h*.62).toFixed(1)}q0-${(h*.12).toFixed(1)} ${(h*.12).toFixed(1)}-${(h*.12).toFixed(1)}h${(h*.08).toFixed(1)}q${(h*.12).toFixed(1)} 0 ${(h*.12).toFixed(1)} ${(h*.12).toFixed(1)}V${y}z"/></g>`;
   if(i<n-1)o+=`<path class="k-${c}" d="M${(x+h*.12).toFixed(1)} ${(y-h*.58).toFixed(1)}L${(x+gap/2).toFixed(1)} ${(y-h*.4).toFixed(1)}L${(x+gap-h*.12).toFixed(1)} ${(y-h*.58).toFixed(1)}" fill="none" stroke-width="${(h*.09).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/>`}
  return o};

 const e1912=P("sepia","M0 0h320v200H0z")+
  torn(14,14,196,170,7,"paper",-3)+
  `<g transform="rotate(-3 112 99)"><text x="112" y="44" text-anchor="middle" class="cl-head k-ink">The Brumley Evening</text><rect class="k-ink" x="26" y="50" width="172" height="2"/><rect class="k-ink" x="26" y="54" width="172" height=".8"/>`+
  `<rect class="k-ink" x="28" y="62" width="120" height="7"/><rect class="k-ink" x="28" y="73" width="86" height="7"/>`+lines(28,88,52,12,6,"sepia2")+lines(86,88,52,12,6,"sepia2")+lines(144,64,52,16,6,"sepia2")+`</g>`+
  /* the liner, cut out of a sepia print and pasted over the paper */
  torn(150,96,160,92,3,"teal",2)+
  `<g transform="rotate(2 230 142)"><path class="k-cream" d="M160 162q20-6 40 0t40 0 40 0 24 0v24H160z" opacity=".35"/>`+
  `<path class="k-ink" d="M166 160h138l-10 16H176z"/><path class="k-cream" d="M170 162h130v2H170z" opacity=".7"/><path class="k-ink" d="M184 160v-10h104v10z"/>`+
  [196,220,244,268].map(x=>`<path class="k-gold" d="M${x} 150v-26h12v26z"/><path class="k-ink" d="M${x} 124h12v6h-12z"/>`).join("")+
  `<path class="k-cream" d="M186 154h100v1.6H186z" opacity=".6"/></g>`+
  /* a top hat, cut from a catalogue */
  `<g transform="rotate(10 268 52)"><path class="k-ink" d="M244 70q24-8 48 0q-24 6-48 0z"/><path class="k-ink" d="M252 70l2-40h28l2 40z"/><path class="k-red" d="M253 62h30v5h-30z"/></g>`+tape(266,24,8)+
  word(84,176,"unsinkable",-4,"cream","ink")+word(250,92,"April 1912",5,"red","cream");

 const e1945=P("paper","M0 0h320v200H0z")+
  `<g class="k-red" opacity=".85">${Array.from({length:13},(_,i)=>{const a=(-90+(i-6)*14)*Math.PI/180;return `<path d="M232 150L${(232+260*Math.cos(a-.08)).toFixed(1)} ${(150+260*Math.sin(a-.08)).toFixed(1)}L${(232+260*Math.cos(a+.08)).toFixed(1)} ${(150+260*Math.sin(a+.08)).toFixed(1)}z"/>`}).join("")}</g>`+
  `<circle class="k-red" cx="232" cy="150" r="40"/>`+
  `<text x="20" y="92" class="cl-poster k-blue">1945</text>`+
  `<rect class="k-blue" x="20" y="104" width="128" height="6"/>`+
  linked(150,196,7,26,58,["ink","blue","ink","red","ink","blue","ink"])+
  P("blue","M0 0h320v8H0zM0 192h320v8H0z")+word(84,140,"after the war",-3,"cream","ink");

 const ePriestley=P("sage","M0 0h320v200H0z")+torn(16,18,150,166,11,"paper",-2)+
  lines(30,40,118,18,7,"sepia2",.5)+
  /* the wireless set: a walnut case, a fretwork sunburst over the speaker */
  `<g transform="rotate(3 236 110)"><path class="k-ink" d="M184 182v-96q0-40 52-40t52 40v96z" opacity=".2" transform="translate(3 4)"/><path class="k-sepia2" d="M184 182v-96q0-40 52-40t52 40v96z"/>`+
  `<path class="k-gold" d="M196 136v-46q0-30 40-30t40 30v46z"/>`+
  `<g class="k-sepia2">${Array.from({length:9},(_,i)=>{const a=(-160+i*17.5)*Math.PI/180;return `<path d="M236 136L${(236+44*Math.cos(a-.05)).toFixed(1)} ${(136+44*Math.sin(a-.05)).toFixed(1)}L${(236+44*Math.cos(a+.05)).toFixed(1)} ${(136+44*Math.sin(a+.05)).toFixed(1)}z"/>`}).join("")}</g>`+
  `<path class="k-sepia2" d="M196 136h80v6h-80z"/><circle class="k-cream" cx="214" cy="160" r="7"/><circle class="k-cream" cx="258" cy="160" r="7"/><rect class="k-cream" x="226" y="156" width="20" height="8"/></g>`+
  `<g class="k-red" fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M300 46q10 14 0 28M292 52q6 8 0 16" fill="none"/></g>`+
  /* his pipe, and its smoke */
  `<path class="k-ink" d="M58 156q0 16 14 16t14-16v-8H58zM86 154q20-2 34-12l2 4q-14 12-36 14z"/><path class="k-cream" d="M70 144q-6-10 2-18t2-18" fill="none" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`+
  word(94,30,"Postscripts",-3,"ink","cream")+word(248,22,"1940",6,"red","cream");

 const eForm=P("plum","M0 0h320v200H0z")+torn(20,14,280,174,5,"paper",1)+
  /* a toy theatre: three acts, one room, one evening */
  `<g transform="rotate(1 160 100)"><path class="k-red" d="M48 40h224v20H48z"/><path class="k-gold" d="M48 60h224v4H48z"/>`+
  [0,1,2].map(i=>{const x=60+i*70;return `<path class="k-ink" d="M${x} 72h60v86h-60z"/><path class="k-wall" d="M${x+5} 77h50v76h-50z"/><path class="k-floor" d="M${x+5} 136h50v17h-50z"/><text x="${x+30}" y="114" text-anchor="middle" class="cl-act k-ink">${["I","II","III"][i]}</text>`}).join("")+
  `<path class="k-red" d="M48 64q14 30 4 100h-8V64zM272 64q-14 30-4 100h8V64z"/><path class="k-ink" d="M40 164h240v8H40z"/></g>`+
  /* and a clock for time */
  `<circle class="k-ink" cx="160" cy="26" r="13"/><circle class="k-cream" cx="160" cy="26" r="10"/><path class="k-ink" d="M160 26v-7M160 26l5 3" fill="none" stroke-width="2" stroke-linecap="round"/>`+
  word(244,186,"a play in three acts",-2,"cream","ink");

 const eAfter=P("blue","M0 0h320v200H0z")+
  `<g class="k-cream" opacity=".25">${Array.from({length:30},(_,i)=>`<path d="M${(i*37)%320} ${(i*61)%190}l-4 12h1l4-12z"/>`).join("")}</g>`+
  /* the house on stilts, as in the 1992 staging, above a wet street */
  `<path class="k-ink" d="M110 128v58h4v-58zM206 128v58h4v-58zM150 128v58h4v-58zM170 128v58h4v-58z"/>`+
  `<path class="k-brick2" d="M98 72l62-40 62 40z"/><path class="k-brick" d="M106 72h108v58H106z"/><path class="k-win" d="M118 86h22v20h-22zM180 86h22v20h-22z"/><path class="k-ink" d="M150 96h20v34h-20z"/>`+
  `<path class="k-floor" d="M0 186h320v14H0z"/>`+linked(36,186,3,22,40,["ink"])+linked(250,186,3,22,40,["ink"])+
  word(266,34,"1992",4,"red","cream")+torn(16,14,90,40,9,"paper",-4)+`<text x="61" y="38" text-anchor="middle" class="cl-word k-ink" transform="rotate(-4 61 34)">then, and now</text>`;

 const poster=P("paper","M0 0h300v420H0z")+P("red","M0 0h300v18H0z")+
  `<text x="24" y="76" class="cl-big k-blue">We are</text><text x="24" y="132" class="cl-big k-blue">members</text><text x="24" y="188" class="cl-big k-red">of one body</text>`+
  `<g class="k-red" opacity=".9">${Array.from({length:15},(_,i)=>{const a=(-90+(i-7)*12)*Math.PI/180;return `<path d="M150 330L${(150+116*Math.cos(a-.07)).toFixed(1)} ${(330+116*Math.sin(a-.07)).toFixed(1)}L${(150+116*Math.cos(a+.07)).toFixed(1)} ${(330+116*Math.sin(a+.07)).toFixed(1)}z"/>`}).join("")}</g>`+
  `<circle class="k-red" cx="150" cy="330" r="56"/>`+
  linked(22,392,9,32,96,["ink","blue","ink","red","ink","blue","ink","red","ink"])+
  P("blue","M0 392h300v28H0z")+`<text x="150" y="412" text-anchor="middle" class="cl-foot k-cream">1945</text>`;

 ART.era={1912:svg("1912","1912 in collage: a torn evening paper, a liner, a top hat and the word unsinkable",e1912),
  1945:svg("1945","1945 as a poster: red rays, and people arm in arm",e1945),
  priestley:svg("priestley","Priestley: a wireless set, his pipe, the Postscripts of 1940",ePriestley),
  form:svg("form","The form: a toy theatre with three acts, one room and a clock",eForm),
  after:svg("after","Afterwards: the house on stilts from the 1992 staging, in the rain",eAfter)};
 ART.poster=svg("poster","A 1945-style poster: We are members of one body, with people arm in arm under a red sun",poster,"0 0 300 420");
})();
