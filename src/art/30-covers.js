/* THE COVERS: ART.cover = {home, 1, 2, 3, end}. A magazine cover for the play and for each act, in the spirit of
   Daisy's references: New Yorker covers of streets and evening windows, and mid-century illustrated interiors (flat
   red, blue and yellow, dramatic perspective, a single figure in a doorway). Flat shapes only, 300 x 400.
   Every fill is a class (.k-sky, .k-win, …) that src/styles/65-art.css colours from the --cv-* tokens, so each cover
   relights with the lighting: dusk in Pink and intimate, poster red and blue in Brighter and harder, night in Black-out.
   Text on the covers is the masthead and a dateline only (no quotations). The engine wraps each in figure.cover-art. */
(()=>{
 const W=(cls,d,extra)=>`<path class="k-${cls}" d="${d}"${extra||""}/>`;
 const head=(left,right,band)=>`<g class="cv-mast">${band?`<rect class="k-${band}" x="0" y="0" width="300" height="80" opacity=".88"/>`:""}`+
  `<text x="150" y="50" text-anchor="middle" class="cv-title k-cream">Reckoning</text>`+
  `<path class="k-cream" d="M22 60h256v1.2H22z" opacity=".7"/>`+
  `<text x="22" y="72" class="cv-date k-cream">${left}</text><text x="278" y="72" text-anchor="end" class="cv-date k-cream">${right}</text></g>`;
 const cover=(id,label,body,left,right,band)=>`<svg viewBox="0 0 300 400" class="cov cov-${id}" role="img" aria-label="${label}" focusable="false" preserveAspectRatio="xMidYMid slice">${body}${head(left,right,band)}<rect class="cv-edge" x=".75" y=".75" width="298.5" height="398.5"/></svg>`;
 const stars=pts=>pts.map(([x,y,r])=>`<circle class="k-cream cv-star" cx="${x}" cy="${y}" r="${r||1.1}"/>`).join("");
 /* the Inspector, side on, walking right: homburg, long coat, collar up. Feet at (x, y); h is his height */
 const inspector=(x,y,h,cls,flip)=>{const s=h/90;return `<g class="k-${cls||"ink"} cv-insp" transform="translate(${x} ${y}) scale(${flip?-s:s} ${s})">`+
  `<circle cx="1" cy="-79" r="6"/><path d="M-10 -84.6q10 -3.6 21 0q-10 2.2-21 0z"/><path d="M-6 -85v-6.6q6-3.4 12 0v6.6z"/>`+
  `<path d="M-7.5 -73.5q8 -4 16 -0.6l3 2 2.4 44q.2 4-2 5.6l-7 1.4-1.6 21.6h3.6l.6 3.6h-9l1-25.4-5 25.4h-7.6l2.4-3.4 5-23.2-6.6-1.6q-3-1-3.2-4.4z"/>`+
  `<path d="M-8 -74l3-6 4 2 1.6 5z"/></g>`};

 /* ---------- the play: an evening in spring, 1912. The Birlings' house, every window lit, a man at the gate ---------- */
 const home=
  W("sky","M0 0h300v400H0z")+W("sky2","M0 150q40-10 80-2t80 0 80-4 60 4v252H0z")+W("dusk","M0 226q50-8 100 0t100-2 100 2v174H0z")+
  stars([[30,96],[62,84,1.4],[96,110],[128,92],[176,102,1.4],[206,86],[34,132],[150,124],[226,120]])+
  `<path class="k-cream" d="M262 92a14 14 0 1 0 6 26 12 12 0 1 1-6-26z"/>`+
  /* Birling and Co.: the works on the horizon, smoke going up */
  `<g class="k-plum">${W("plum","M0 286v-40l14 8v-8l14 8v-8l14 8v-8l14 8v32z")}<path d="M16 246h7v-62h-7zM40 246h6v-48h-6zM70 250h8v-74h-8z"/></g>`+
  `<g class="k-sky2" opacity=".75"><path d="M19 182c-6-8 2-14-2-22s4-14 0-20c8 4 6 10 10 16s-2 12 2 18z"/><path d="M74 174c-4-10 6-14 2-24s6-12 4-20c8 6 4 12 8 18s-4 14-2 20z"/></g>`+
  /* the house */
  W("brick2","M118 204l46-42 46 42zM196 196l38-34 38 34z")+W("brick","M128 202h160v134H128z")+W("brick2","M150 150h12v40h-12zM250 154h12v30h-12z")+W("brick2","M122 196h172v8H122zM128 252h160v4H128z")+
  `<path class="k-glow" d="M138 262h68l18 74H124z" opacity=".25"/>`+
  W("win","M140 262h62v54h-62z")+W("brick2","M140 278h62v2h-62zM159.5 262h2v54h-2zM180.5 262h2v54h-2z")+
  /* the toast in the bay window */
  `<g class="k-ink"><circle cx="152" cy="294" r="4.6"/><path d="M144 316c0-10 3-15 8-16s8 6 8 16z"/><circle cx="171" cy="291" r="5"/><path d="M162 316c0-12 4-17 9-18 4 0 7 3 8 8l8-14 2 1-8 17c0 2 0 4 1 6z"/><path d="M186.6 270.6h5l-1.6 4h-1.8z"/><circle cx="192" cy="295" r="4.4"/><path d="M185 316c0-9 3-14 7-15s7 5 7 15z"/></g>`+
  W("win2","M150 214h28v30h-28z")+W("brick2","M163 214h2v30h-2zM150 228h28v2h-28z")+
  W("sky","M240 214h28v30h-28z")+W("plum","M240 214h10v30h-10zM258 214h10v30h-10z")+
  W("win","M262 262h20v40h-20z")+
  /* the front door and its fanlight */
  W("ink","M222 274h30v62h-30z")+W("win","M222 274a15 13 0 0 1 30 0z")+W("brick2","M236.4 262h1.2v12h-1.2z")+W("gold","M246 306h3v3h-3z")+
  W("cream","M214 336h46v4h-46zM210 340h54v4h-54z")+
  /* the wall and railings */
  W("brick2","M0 344h300v10H0z")+
  `<g class="k-ink">${Array.from({length:24},(_,i)=>{const x=6+i*12.4;return x>206&&x<266?"":`<path d="M${x} 344v-26l1.4-4 1.4 4v26z"/>`}).join("")}<path d="M0 322h206v2.4H0zM266 322h34v2.4h-34z"/></g>`+
  W("floor","M0 354h300v46H0z")+
  `<g class="k-win" opacity=".3"><path d="M146 356h6l-2 40h-3zM176 356h5l-1 34h-3zM230 356h6l-1 40h-4zM44 356h8l-2 44h-5z"/></g>`+
  /* the street lamp */
  `<circle class="k-glow" cx="48" cy="214" r="46" opacity=".22"/><circle class="k-glow" cx="48" cy="214" r="16" opacity=".55"/>`+
  W("ink","M46 228h4v128h-4zM40 356h16v4H40zM38 204h20l-3 22H41zM44 198h8v6h-8z")+W("win","M41.6 207h12.8l-2.2 16h-8.4z")+
  /* the Inspector, at the gate, and his shadow */
  `<path class="k-ink" d="M118 374l-70 14 4 4 72-14z" opacity=".35"/>`+inspector(124,376,84);

 /* ---------- Act One: the toast, and a shadow from the open door ---------- */
 const one=
  W("wall","M0 0h300v400H0z")+`<g class="k-wall2">${Array.from({length:10},(_,i)=>`<path d="M${i*32+8} 0h14v312h-14z"/>`).join("")}</g>`+
  W("floor","M0 118h300v6H0z")+W("floor","M0 300h300v12H0z")+W("floor","M0 312h300v88H0z")+W("plum","M24 352q126-26 252 0-126 30-252 0z")+
  /* the open door on the right: light, and his shadow across the floor */
  W("ink","M246 130h58v182h-58z")+W("win","M254 138h50v174h-50z")+W("ink","M246 130l-22 8v186l22-12z")+
  `<path class="k-win" d="M254 312h50l-4 88H150z" opacity=".55"/>`+
  `<g class="cv-shadow" opacity=".6" transform="translate(282 316) rotate(52) scale(2.1 -1.55)">${inspector(0,0,60)}</g>`+
  /* the lamp over the table */
  `<path class="k-ink" d="M139.4 0h1.2v96h-1.2z"/><ellipse class="k-glow" cx="140" cy="170" rx="120" ry="80" opacity=".28"/>`+
  W("red","M118 116h44l14 30h-72z")+`<g class="k-gold">${Array.from({length:12},(_,i)=>`<circle cx="${106+i*6.2}" cy="148" r="2"/>`).join("")}</g>`+W("ink","M132 104h16v12h-16z")+
  /* the family behind the table: Sybil, Sheila, Birling standing with the toast, Gerald raising his glass, Eric */
  `<g class="k-ink">`+
  `<circle cx="52" cy="214" r="10"/><path d="M48 200c4-8 14-8 16 0z"/><path d="M30 264c0-22 8-34 22-36 14 2 22 14 22 36z"/>`+
  `<circle cx="92" cy="220" r="9.4"/><circle cx="92" cy="208" r="5"/><path d="M72 264c0-20 7-30 20-32 13 2 20 12 20 32z"/>`+
  `<circle cx="140" cy="186" r="12"/><path d="M110 264c0-36 12-56 30-58 16 2 24 14 27 30l14-30 4 2-12 34c2 6 3 14 3 22z"/><path d="M176.6 186h10l-3 8h-4z" class="k-gold"/><path d="M180.6 194h2v6h-2z"/>`+
  `<circle cx="198" cy="196" r="10.6"/><path d="M174 264c0-28 8-46 24-48 9 1 16 7 19 18l8-22 4 1-8 30c1 6 1 14 1 21z"/><path d="M219 198h9l-2.6 7h-3.8z" class="k-gold"/>`+
  `<circle cx="238" cy="226" r="9.4"/><path d="M218 264c0-18 8-28 20-29 10 1 16 7 18 16l-6 13z"/></g>`+
  /* the table */
  W("cream","M36 262h208v6H36z")+W("cream","M40 268h200v40q-10 6-20 0t-20 0-20 0-20 0-20 0-20 0-20 0-20 0-20 0-20 0z")+
  `<g class="k-gold"><path d="M137 262h6v-16h-6zM126 246h28v-2h-28zM127 236h2v8h-2zM139 230h2v14h-2zM151 236h2v8h-2z"/><path d="M78 262q4-8 8 0zM200 262q4-8 8 0zM104 262h4v-6h-4z"/></g>`;

 /* ---------- Act Two: the hall, the stairs, a figure behind the glass ---------- */
 const tiles=(()=>{let t="";for(let r=0;r<6;r++){const y0=318+r*r*1.6+r*11,y1=318+(r+1)*(r+1)*1.6+(r+1)*11;for(let c=-8;c<16;c++){if((r+c)%2)continue;const k0=(c*24-150)*(1+r*.18)+150,k1=((c+1)*24-150)*(1+r*.18)+150,j0=(c*24-150)*(1+(r+1)*.18)+150,j1=((c+1)*24-150)*(1+(r+1)*.18)+150;t+=`M${k0.toFixed(1)} ${y0.toFixed(1)}L${k1.toFixed(1)} ${y0.toFixed(1)}L${j1.toFixed(1)} ${y1.toFixed(1)}L${j0.toFixed(1)} ${y1.toFixed(1)}Z`}}return t})();
 const two=
  W("blue","M0 0h300v400H0z")+W("sky","M0 0h300v40H0z")+W("cream","M0 318h300v82H0z")+W("ink",tiles)+
  /* the front door at the end of the hall, its fanlight in stained glass */
  W("ink","M98 128h104v190H98z")+W("teal","M108 172h84v146h-84z")+
  W("win","M108 172a42 40 0 0 1 84 0z")+`<path class="k-ink" d="M150 132v40M150 172c-6-14-16-22-30-24M150 172c6-14 16-22 30-24M128 150q22 6 44 0" fill="none" stroke-width="2"/>`+
  W("win","M118 186h28v58h-28zM154 186h28v58h-28z")+`<path class="k-ink cv-ghost" d="M168 244c0-16 2-26 6-30-3-3-4-7-3-10h-4l1-2h6c1-5 3-7 7-7s6 2 7 7h6l1 2h-4c1 3 0 7-3 10 4 4 6 14 6 30z" opacity=".55"/>`+
  W("ink","M118 252h28v58h-28zM154 252h28v58h-28z")+W("gold","M178 270h3v6h-3z")+
  /* the stairs climbing to the left, red carpet, and the banister */
  W("red",(()=>{let d="M0 318H96";for(let i=0;i<8;i++){const x=96-i*13,y=318-(i+1)*21;d+=`V${y}H${x-13}`}return d+"V318Z"})())+
  `<g class="k-cream">${Array.from({length:8},(_,i)=>`<path d="M${96-i*13-13} ${318-(i+1)*21}h13v2.6h-13z"/>`).join("")}</g>`+
  `<path class="k-ink" d="M104 236L0 90" fill="none" stroke-width="6" stroke-linecap="round"/>`+
  `<g class="k-ink">${Array.from({length:8},(_,i)=>{const x=94-i*13+4,yt=236-(10+i*13)*1.404+14,yb=318-(i+1)*21;return `<path d="M${x} ${yt.toFixed(1)}h2.4V${yb}h-2.4z"/>`}).join("")}<path d="M98 236h10v82H98z"/><circle cx="103" cy="234" r="6.4"/></g>`+
  /* a wall lamp with its glow */
  `<circle class="k-glow" cx="236" cy="120" r="44" opacity=".25"/>`+W("gold","M230 104h12l4 18h-20zM234 122h4v12h-4z")+
  /* the hall stand on the right: the Inspector's hat on a peg */
  W("ink","M262 170h6v148h-6zM250 318h30v4h-30zM252 186h26v4h-26z")+
  `<path class="k-ink" d="M272 184q8-2 10 4M258 184q-8-2-10 4" fill="none" stroke-width="2.4"/>`+
  `<g class="k-ink cv-hat"><path d="M266 199q14-5 28 0q-14 3-28 0z"/><path d="M272 199v-9q8-5 16 0v9z"/></g>`+
  W("gold","M272 196h16v2.4h-16z");

 /* ---------- Act Three: night; a door open behind him, a red glow on the horizon, rain ---------- */
 const three=
  W("sky","M0 0h300v400H0z")+
  `<path class="k-cream" d="M40 400L170 0h14L58 400z" opacity=".07"/><path class="k-cream" d="M300 160L120 0h-16l196 186z" opacity=".07"/>`+
  W("red","M0 268q60-16 120-6t110-6 70 4v40H0z","  opacity=\".8\"")+W("dusk","M0 284q70-8 150 0t150-2v20H0z","  opacity=\".8\"")+
  stars([[40,90],[90,70],[150,100,1.4],[220,76],[260,120]])+
  /* the roofs of Brumley */
  W("plum","M150 300v-40h16v-10h6v10h26v-24l18-16 18 16v24h20v-12h6v12h40v40z")+W("win2","M226 252h6v8h-6z")+
  /* the Birlings' house on the left: the front door open, light down the steps */
  W("brick2","M0 116h118v240H0z")+W("brick","M0 116h118v8H0z")+
  W("win2","M18 150h30v40H18zM70 150h30v40H70z")+W("brick2","M32 150h2v40h-2zM84 150h2v40h-2z")+
  W("win","M58 270h40v86H58z")+W("ink","M98 270l14 6v88l-14-8z")+`<path class="k-ink" d="M66 356c0-14 2-22 6-25-2-3-3-6-2-9h-4l1-1.6h5c1-4 3-6 6-6s5 2 6 6h5l1 1.6h-4c1 3 0 6-2 9 4 3 6 11 6 25z" opacity=".75"/>`+
  `<path class="k-win" d="M58 356h40l60 44H40z" opacity=".5"/>`+W("cream","M50 356h56v4H50zM44 360h68v4H44z")+
  /* the street and the lamp at the corner */
  W("floor","M0 364h300v36H0z")+
  `<circle class="k-glow" cx="236" cy="230" r="40" opacity=".22"/><circle class="k-glow" cx="236" cy="230" r="14" opacity=".55"/>`+
  W("ink","M234 244h4v120h-4zM228 222h16l-2.6 20h-10.8zM232 216h8v6h-8z")+W("win","M230.6 224.6h10.8l-2 15h-6.8z")+
  `<g class="k-win" opacity=".35"><path d="M232 366h8l-2 32h-5zM70 366h14l-3 34h-9z"/></g>`+
  /* he walks away, a long shadow back towards the house */
  `<path class="k-ink" d="M206 380l-110 10v3l112-9z" opacity=".4"/>`+inspector(212,382,62)+
  /* rain */
  `<g class="k-cream cv-rain" opacity=".28">${Array.from({length:42},(_,i)=>{const x=(i*53)%300,y=(i*97)%380;return `<path d="M${x} ${y}l-5 14h1.2l5-14z"/>`}).join("")}</g>`;

 /* ---------- the end: late, the same night. The telephone on the sideboard, the empty decanter, a red cord ---------- */
 const end=
  W("plum","M0 0h300v400H0z")+`<g class="k-sky" opacity=".5">${Array.from({length:10},(_,i)=>`<path d="M${i*32+8} 0h14v290h-14z"/>`).join("")}</g>`+
  `<path class="k-glow" d="M120 0h60l90 300H30z" opacity=".22"/>`+
  /* the clock: ten to twelve */
  W("ink","M236 94a30 30 0 1 0 .01 0z")+W("cream","M236 98a26 26 0 1 0 .01 0z")+`<path class="k-ink" d="M236 124v-18M236 124l-12-6" fill="none" stroke-width="3" stroke-linecap="round"/><circle class="k-ink" cx="236" cy="124" r="2.4"/>`+
  `<g class="k-ink">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<circle cx="${(236+21*Math.sin(a)).toFixed(1)}" cy="${(124-21*Math.cos(a)).toFixed(1)}" r="1.4"/>`}).join("")}</g>`+
  /* the sideboard */
  W("floor","M0 290h300v10H0z")+W("ink","M0 300h300v100H0z")+W("plum","M24 316h112v66H24zM164 316h112v66H164z","  opacity=\".5\"")+
  /* the empty decanter and a glass on its side */
  `<path class="k-cream cv-glass" d="M42 290c-12-4-16-12-16-22 0-14 12-20 12-30v-14h8v14c0 10 12 16 12 30 0 10-4 18-16 22z" fill-opacity=".2" stroke-width="2"/><circle class="k-cream" cx="42" cy="218" r="5" opacity=".5"/>`+
  `<path class="k-cream" d="M78 284l18-6 2 5-18 7zM98 280l12-3v6l-12 2z" opacity=".55"/>`+
  /* the telephone, ringing */
  `<g class="cv-phone">`+W("ink","M136 286q14-10 28 0zM146 286c0-6 4-8 4-14v-74h2v74c0 6 4 8 4 14z")+W("ink","M144 196h16l-4 12h-8zM140 190h24v6h-24z")+
  W("ink","M150 214h22v4h-22zM168 202h8v40c0 4-2 6-4 6s-4-2-4-6z")+
  `<g class="k-gold cv-ring" fill="none" stroke-width="3" stroke-linecap="round"><path d="M118 176q-10 16 0 34M106 168q-16 24 0 50M188 176q10 16 0 34M200 168q16 24 0 50"/></g></g>`+
  /* the cord: a red thread across everything */
  `<path class="k-red cv-cord" d="M172 248c0 30-40 20-60 40s20 40 60 30 60 10 40 40-60 0-80 20-40 10-80 4" fill="none" stroke-width="3.2" stroke-linecap="round"/>`;

 ART.cover={
  home:cover("home","An evening in spring, 1912: the Birlings’ house, every window lit, and a man at the gate",home,"An evening in spring, 1912","Seen from 1945"),
  1:cover("1","Act One: the toast at the table, and a long shadow from the open door",one,"Act One","The toast","plum"),
  2:cover("2","Act Two: the hall and the stairs, a hat on the stand and a figure behind the glass",two,"Act Two","The hall"),
  3:cover("3","Act Three: night, the front door open, a man walking away in the rain",three,"Act Three","He goes"),
  end:cover("end","The end: late, the telephone on the sideboard, its red cord across the room",end,"The end","Late, the same night","ink")
 };
})();
