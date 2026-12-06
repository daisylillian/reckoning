/* PRINTS: every picture on the site, drawn here in code as a two-ink lithograph in the manner of the 1940s British
   picture books and Labour posters in Daisy's visual references, showing an evening in 1912. One house style:
   flat cut shapes, Edwardian silhouettes with no painted faces, a gaslight glow, halftone dots for shadow, and the red
   thread as the one accent that runs through the plates. Eva never appears: wherever she would be there is an outline,
   a photograph seen from the back, or an empty chair.
   Colours are classes, inked by src/styles/66-prints.css from the lighting's --lp-* tokens, so one drawing serves every
   lighting. Classes: xp paper, xk ink, xr red, xg gold (gaslight), xb blue (dusk), xo rose, xd dusk mid-tone,
   hk/hr/hg halftone in ink/red/gold, gl the lamp's glow, bm a beam of light, sk the sky; strokes: sk1 ink line,
   sp paper line, th the red thread (drawn in by .an-th), sg gold line. Motion hooks (src/styles/90-motion.css):
   an-glow breathes, an-th draws, an-win lights with --i, an-sway, an-smoke, an-rise.
   Contract, read by the engine through artOf() and pageArt() (src/core/02-data.js):
   ART.cover[k]    the programme cover (home) and a plate for each act (1, 2, 3, end)
   ART.era[k]      a plate for each era on Context (1912, 1945, priestley, form, after)
   ART.plate[key]  collage.<person> (the person in their scene), person.<person> (their things, a still life),
                   idea.<id>, ctx.<id>, trace, chain, steps
   ART.page[route] an emblem beside a page's title, and in the menu
   ART.stage       the drawing-room banner (put into .proscenium at load)
   ART.emblem[k]   the small round emblems (doors, menu) */
(()=>{
 const NS='xmlns="http://www.w3.org/2000/svg"';
 /* a print: paper ground, a printer's keyline, then the drawing */
 const print=(w,h,body,o)=>{o=o||{};return `<svg ${NS} class="lp${o.cls?" "+o.cls:""}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"${o.ratio?` preserveAspectRatio="${o.ratio}"`:""}>${o.bare?"":`<rect class="${o.ground||"xp"}" width="${w}" height="${h}"/>`}<g class="lp-ink">${o.line?ink(body):body}</g>${o.bare||o.nokey?"":frame(w,h)}</svg>`};
 /* line and wash: the colour printed first, a little out of register, then the drawing in pen over it */
 const ink=b=>`<g class="wash" transform="translate(1.6 1.2)">${b}</g><g class="line">${b}</g>`;
 /* the printer's border: a double rule, and a quarter-fan in each corner as on a theatre programme */
 const frame=(w,h)=>{const f=(x,y,sx,sy)=>`<path class="xr fr-fan" transform="translate(${x} ${y}) scale(${sx} ${sy})" d="M0 0H9A9 9 0 0 1 0 9ZM0 11.4A11.4 11.4 0 0 0 11.4 0H12.8A12.8 12.8 0 0 1 0 12.8Z"/>`;
  return `<g class="fr"><rect class="keyl" x="3.5" y="3.5" width="${w-7}" height="${h-7}"/><rect class="keyl fr-in" x="6.5" y="6.5" width="${w-13}" height="${h-13}"/>${f(6.5,6.5,1,1)}${f(w-6.5,6.5,-1,1)}${f(6.5,h-6.5,1,-1)}${f(w-6.5,h-6.5,-1,-1)}</g>`};
 const P=(c,d)=>`<path class="${c}" d="${d}"/>`;
 const C=(c,x,y,r)=>`<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`;
 const E=(c,x,y,rx,ry)=>`<ellipse class="${c}" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`;
 const R=(c,x,y,w,h,r)=>`<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:""}/>`;
 const G=(t,b,c)=>`<g${t?` transform="${t}"`:""}${c?` class="${c}"`:""}>${b}</g>`;
 /* place something drawn at the origin: x, y, scale, flip */
 const at=(x,y,s,b,flip,c)=>G(`translate(${x} ${y}) scale(${flip?-s:s} ${s})`,b,c);
 const TH=(d,i)=>`<path class="th an-th" pathLength="1" style="--i:${i||0}" d="${d}"/>`;

 /* ---------- the global defs: halftones, the glow, the beam, the sky ---------- */
 const DEFS=`<svg ${NS} class="lp-defs" aria-hidden="true" focusable="false" width="0" height="0"><defs>
  <pattern id="lp-dk" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle class="xk" cx="1.7" cy="1.7" r=".78"/></pattern>
  <pattern id="lp-dr" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle class="xr" cx="1.7" cy="1.7" r=".9"/></pattern>
  <pattern id="lp-dg" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle class="xg" cx="1.7" cy="1.7" r="1"/></pattern>
  <pattern id="lp-dp" width="3.4" height="3.4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle class="xp" cx="1.7" cy="1.7" r=".7"/></pattern>
  <pattern id="lp-stripe" width="16" height="22" patternUnits="userSpaceOnUse"><rect class="xo" width="16" height="22"/><rect class="xr" width="1.4" height="22" opacity=".3"/><rect class="xr" x="2.6" width=".6" height="22" opacity=".3"/><path class="xr" opacity=".26" d="M10 3C12.6 6 13.4 8.6 10 11C6.6 8.6 7.4 6 10 3ZM10 11C11 13.6 12.8 14.6 14 14.2C13 16 11 16.4 10 15C9 16.4 7 16 6 14.2C7.2 14.6 9 13.6 10 11ZM10 15V19"/></pattern>
  <filter id="lp-rough" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".6" numOctaves="2" seed="11" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G"/></filter>
  <radialGradient id="lp-glow"><stop offset="0" class="s-g0"/><stop offset=".45" class="s-g1"/><stop offset="1" class="s-g2"/></radialGradient>
  <linearGradient id="lp-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s-b0"/><stop offset="1" class="s-b1"/></linearGradient>
  <linearGradient id="lp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s-k0"/><stop offset=".62" class="s-k1"/><stop offset="1" class="s-k2"/></linearGradient>
 </defs></svg>`;

 /* ================= THE COMPANY: full-length figures, feet at 0, about 100 tall, facing right ================= */
 /* drawn as cut-paper silhouettes in profile: the contour carries the character, and the detail is cut into the black
    with tapered gouges (K), as a lino or a woodcut would be, so the line swells and thins. lit() lays a gold copy a
    hair behind the figure, so the gaslight catches one edge. */
 const K=(x1,y1,cx,cy,x2,y2,w,c)=>{const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l*w,ny=dx/l*w,f=v=>Math.round(v*10)/10;
  return `<path class="${c||"kc"}" d="M${f(x1)} ${f(y1)}Q${f(cx+nx)} ${f(cy+ny)} ${f(x2)} ${f(y2)}Q${f(cx-nx)} ${f(cy-ny)} ${f(x1)} ${f(y1)}Z"/>`};
 const lit=(b,dx,dy)=>`<g class="rim" transform="translate(${dx==null?-1:dx} ${dy||0})">${b}</g>${b}`;
 /* a figure in a scene: a halftone shadow at the feet, and the gaslight rim */
 const fig=(x,y,s,b,flip,c)=>E("hk fig-sh",x+(flip?-3:3)*s,y,15*s,2.4*s)+at(x,y,s,lit(b,-.9),flip,c);
 /* a profile head (back of the skull at -6, nose at +8), chin at about -79 */
 const HEADS={
  man:"M-5.6 -92.8C-4 -96.2 2.6 -96.6 5 -93.6C5.8 -92.4 6.2 -90.6 6.2 -89.4L8 -87C8.2 -86.6 8 -86.2 7.4 -86.2L6.8 -86C7.4 -85.2 7.2 -84.4 6.4 -84.3L6.7 -83.4C6.5 -82.6 6 -82.1 5.2 -82C5.4 -80.8 4.8 -80 3.2 -79.6C.6 -79 -2.4 -79.6 -4.2 -81.2C-6.4 -83.2 -7.2 -87 -6.8 -89.8C-6.6 -91 -6.2 -92 -5.6 -92.8Z",
  heavy:"M-6 -92.6C-4.2 -96.4 2.8 -96.8 5.2 -93.6C6 -92.4 6.4 -90.8 6.4 -89.6L8.2 -87.2C8.4 -86.8 8.2 -86.4 7.6 -86.4L7 -86.2C7.6 -85.4 7.4 -84.6 6.6 -84.5L6.9 -83.6C6.8 -82.8 6.2 -82.4 5.4 -82.3C6 -81.4 6 -80.2 4.8 -79.4C2.4 -78 -1.4 -77.8 -4 -79.4C-6.8 -81.2 -7.8 -85.6 -7.4 -89C-7.2 -90.6 -6.8 -91.6 -6 -92.6Z",
  woman:"M-4.6 -88.6C-5.4 -91.6 -3.8 -94.4 -.4 -94.6C3 -94.8 5 -93 5.4 -90.6L5.8 -89L7.3 -86.7C7.5 -86.3 7.2 -85.9 6.6 -86L6.4 -85.2C6.8 -84.5 6.4 -83.9 5.8 -83.8L6 -83C5.6 -81.8 4.6 -81.2 3.4 -81.2C1.6 -81 -.6 -81.6 -2 -82.8C-3.6 -84.2 -4.4 -86.2 -4.6 -88.6Z"};
 const HAIR={
  man:"M-6.9 -89.4C-7.6 -94.2 -3.8 -97.6 .6 -97.4C4 -97.2 6.2 -95.2 6.3 -92.3C4.4 -93.4 1.2 -93.8 -1.4 -93.2C-.8 -92 -1 -90.9 -1.8 -90.2C-3.2 -91 -4.8 -90.7 -5.5 -89.2C-5.9 -88.3 -6.4 -88.6 -6.9 -89.4Z",
  fringe:"M-6.8 -89.6C-7.8 -94.6 -4.4 -98.6 .4 -98.6C4.4 -98.6 7 -96.4 7.2 -93.4C6.2 -93.8 5 -94 3.8 -93.6C4.6 -92.4 4.4 -91.2 3.8 -90.6C2.4 -92.4 -.2 -93 -2.4 -92.4C-3.6 -91.6 -4.6 -90.4 -5.2 -88.8C-5.8 -88.2 -6.4 -88.6 -6.8 -89.6Z",
  side:"M-7.2 -88.4C-7.6 -90 -7.2 -91.4 -6.6 -92C-5.6 -91.2 -4.6 -90.6 -3.4 -90.4C-3.6 -89 -4 -87.4 -4.8 -86.4C-5.8 -86.6 -6.8 -87.2 -7.2 -88.4Z",
  up:"M-5.6 -88C-7.4 -91.6 -6.6 -96.6 -2.6 -98.4C.6 -99.8 4.6 -99 6.4 -96.6C7.2 -95.2 6.8 -93.6 5.6 -92.6C4.2 -94 1.6 -94.4 -.6 -93.8C-2.8 -93.2 -4.4 -91 -4.8 -88.4ZM-6.8 -96C-8.8 -97.6 -8.6 -100.8 -6.4 -101.8C-4.4 -102.6 -2.2 -101.2 -2.4 -99.2Z",
  young:"M-5.4 -87.6C-7.6 -91 -7 -96.4 -2.8 -98C.8 -99.4 5 -98.6 6.6 -96C7.4 -94.6 7 -93.2 5.8 -92.4C4.4 -93.8 1.8 -94.2 -.4 -93.6C-2.6 -93 -4.2 -90.8 -4.6 -88.2ZM-5.6 -89.2C-8.6 -88.4 -9.6 -84.4 -7.6 -82.6C-6.6 -84.2 -5.6 -86 -5 -87.6Z",
  cap:"M-5.8 -89C-7 -92.4 -5 -95.4 -1.6 -95.8C1.8 -96.2 4.6 -94.8 5.4 -92.6C3 -93.4 .4 -93.4 -1.8 -92.6C-3.4 -91.8 -4.6 -90.4 -5 -88.6ZM-7.6 -88.4C-9 -86.4 -8.2 -83.6 -6 -83.2C-5.4 -84.8 -5.2 -86.6 -5.4 -88.2Z"};
 const ear=(x,y)=>K(x-.6,y-1.8,x+.9,y,x-.4,y+1.8,.5);

 /* a gentleman in evening dress, port in hand if arm:"glass". w: 1 slim (Gerald), 1.35 stout (Birling) */
 const gent=(o)=>{o=o||{};const st=(o.w||1)>1.1,b=st?16.4:12;
  const head=P("xk",st?HEADS.heavy:HEADS.man)+(o.bald?P("xk",HAIR.side):P("xk",HAIR.man))+(st?P("xk","M5.8 -83.4C4.6 -83.6 3.4 -83 2.6 -82.2C3.8 -82 5 -82.2 5.8 -82.8Z"):"")+ear(-1.6,-87);
  const hat=o.hat==="top"?P("xk","M-9.2 -94C-3 -96.2 5 -96.4 10.8 -94.2L10.6 -92.8C5 -94.6 -3 -94.6 -9 -92.6ZM-5.6 -95.4L-6.4 -108.2C-2.4 -109.2 3 -109.2 6.8 -108.2L6.4 -95.6Z")+K(-5.6,-97.6,0,-98.6,6.2,-97.8,.5)
   :o.hat==="bowler"?P("xk","M-9.4 -94C-3 -96.4 5 -96.4 10.6 -94L10.4 -92.6C5 -94.4 -3 -94.6 -9.2 -92.6ZM-5.8 -95C-6.2 -100.6 -3.4 -103.6 .6 -103.6C4.6 -103.6 7.2 -100.6 7 -95.2Z"):"";
  const coat=P("xk",`M-3.4 -80.4C-8.4 -79.6 -12.8 -78 -14.8 -75.6C-16.4 -73.6 -16.6 -69.6 -16.2 -64C-15.8 -54 -14.8 -42 -13.2 -28.4C-12 -27.6 -10.4 -27.8 -9.4 -28.6C-9.2 -33 -9 -37 -8.6 -40L${b-6} -40.6C${b-2.6} -43 ${b} -48 ${b+.4} -54C${b+.6} -61 ${b-1.6} -68 ${b-4.6} -72.6C${b-6.6} -76 7 -78.6 4.4 -79.8Z`);
  const legs=P("xk",`M-9 -41L${b-5.6} -41C${b-6.4} -30 9.6 -14 9.6 -2.6L14.2 -1.2C15.2 -.8 15 0 14 0L3.6 0C3.4 -1 3.6 -2 4 -2.6C3.6 -12 2.6 -22 1.6 -30L.4 -30C-1 -20 -2.4 -10 -3 -2.4L-1.2 -1.2C-.8 -.4 -1.2 0 -2 0L-10.6 0C-10.8 -1.2 -10.4 -2 -9.8 -2.4C-9.6 -14 -9.4 -28 -9 -41Z`);
  const shirt=P("xp",`M2.4 -80.2C4.8 -77.6 ${st?7.4:6.4} -72.4 ${st?8.4:7} -66L${st?6.4:5.4} -61.6C${st?5:4.2} -68 3 -74 .6 -79Z`)+P("xp","M2.2 -81L5 -80.4L5.4 -78.8L2.6 -79.2Z")+P("xk","M4.4 -79.4L7 -80.6L6.8 -78L4.6 -78.6Z")+C("xk",4.6,-73.2,.55)+C("xk",5.4,-69.4,.55);
  const cuts=K(-9.4,-72,-9.8,-56,-9.2,-40.6,.7)+K(3.2,-79.4,7.4,-72,b-4,-58,.6)+K(-5.4,-38,-6,-20,-6.6,-3.4,.5)+K(5,-38,6,-20,6.8,-3.4,.5)+K(-13.6,-66,-13.4,-50,-12.4,-34,.5)+
   (st?K(b-7.6,-42,b-3,-46,b-1.4,-52,.5)+`<path class="sg" d="M${b-1.6} -54Q${b-6} -47 ${b-9} -51" stroke-width="1"/>`:"");
  const arm=o.arm==="glass"?P("xk","M6 -76C10.6 -74.6 14 -70 15.6 -64C16 -62.4 17 -62 18 -63.4C19.4 -65.4 20.4 -68 21 -70.4L23.4 -69.6C23 -66 21.4 -61 19 -58.6C16.6 -56.4 13.2 -57.4 11.6 -61C10.2 -64 8.6 -68 6.4 -70.6Z")+
    K(19.8,-61.4,21.2,-63.6,22.4,-66.6,.6)+K(8,-72,11.6,-68,13.6,-62.6,.5)+P("xr","M19.4 -78.4L25.4 -78.4C25.2 -74.8 24 -73.2 22.4 -73.2C20.8 -73.2 19.6 -74.8 19.4 -78.4Z")+P("sk1","M19.4 -78.4L25.4 -78.4C25.2 -74.8 24 -73.2 22.4 -73.2C20.8 -73.2 19.6 -74.8 19.4 -78.4ZM22.4 -73.2V-69.8M20.6 -69.6H24.2")+K(20.4,-77.4,20.6,-75.6,21.6,-74.2,.4)
   :P("xk","M5.6 -76C9.4 -74.6 11.6 -70.6 12.2 -65C12.6 -60 12.6 -52 12 -46.6C11.8 -45 10.6 -44.4 9.6 -45C9 -50 8.8 -56 8.2 -61C7.6 -66 6.8 -70 5 -72.4Z")+K(7.6,-70,9.8,-62,10.4,-50,.5);
  return head+hat+coat+legs+shirt+cuts+arm};

 /* the Inspector: a heavy ulster to below the knee, a homburg, collar up; he can hold up a photograph (seen from the back) */
 const inspector=(o)=>{o=o||{};
  const head=P("xk",HEADS.man)+ear(-1.6,-87)+(o.hat===false?P("xk",HAIR.man):P("xk","M-12.4 -90.8C-8 -92.8 6 -93.8 13.6 -91.2C14.6 -90.8 14.4 -89.8 13.2 -90C6 -91.2 -6 -90.6 -11.8 -89.4C-12.8 -89.2 -13.2 -90.2 -12.4 -90.8ZM-7 -91.8C-7.6 -95.2 -7.4 -99.6 -6 -101.4C-3.6 -100.4 -1.4 -102.8 1 -102.6C3.4 -102.4 5.6 -101.2 6.6 -100.2C7.4 -97.8 7.4 -94.2 7 -92Z")+K(-6.8,-94.2,0,-95.2,6.8,-94.4,.55));
  const coat=P("xk","M-3.6 -80.4C-7 -80.6 -9.8 -82.4 -10.6 -80.4C-13.2 -79.4 -15.4 -77.6 -16.2 -75C-17 -72.4 -17 -68 -17.2 -63C-17.6 -52 -18.4 -38 -19.6 -24.8C-11 -22.8 0 -22.4 10.6 -23.6C11 -28 11.4 -36 11.8 -44C12.2 -54 12.6 -62 12.6 -67C12.6 -72 11.6 -75.4 9.4 -77.4C8 -78.6 6.6 -79.4 5.4 -80.6C4.2 -79.4 1 -79 -3.6 -80.4Z");
  const legs=P("xk","M-9.2 -24L-3 -24C-3.2 -16 -3.6 -8 -3.6 -2.4L-1.4 -1.2C-1 -.4 -1.4 0 -2.4 0L-10.6 0C-10.8 -1.2 -10.2 -2 -9.6 -2.4C-9.4 -9 -9.2 -17 -9.2 -24ZM2 -24L8 -24C7.8 -17 7.6 -8 7.8 -2.6L12.8 -1.4C13.8 -1 13.8 0 12.6 0L2.4 0C2.2 -1 2.4 -2 2.8 -2.6C2.6 -9 2.2 -17 2 -24Z");
  const cuts=K(5.2,-79,7.6,-52,8.4,-24.6,.7)+K(-10.4,-80,-6,-76,-3,-78.6,.5)+K(5.6,-80,7.8,-77,9.6,-74,.5)+K(-6,-52,0,-51,6.6,-52.4,.6)+K(-12.6,-68,-14.6,-46,-15.6,-27,.7)+K(-6.4,-62,-7.4,-44,-7.6,-28,.55)+K(-8.4,-44,-5.6,-44.6,-2.6,-44.2,.5)+K(-5.4,-22,-6,-12,-6.4,-3,.4)+K(4.8,-22,5,-12,5.4,-3,.4);
  const arm=o.photo?P("xk","M8.4 -76.4C12.6 -76.2 15.4 -72 16.4 -66C16.8 -63.6 17.4 -62 18.6 -62.6C20.6 -63.8 22.6 -66.6 24.4 -68.6L26.2 -67.2C24.6 -64 21.4 -59.4 18.4 -57.6C15.2 -55.8 12.4 -57.8 11.4 -62C10.6 -65.6 9.6 -69.6 8 -72.4Z")+P("xk","M24 -69.6C24.8 -71.6 26.8 -72.4 28 -71C28.8 -70 28.2 -68 27 -67.2L25.2 -66.8Z")+K(10.6,-71,13.6,-66,14.6,-60.4,.5)+
    G("rotate(-7 30 -76)",R("xp",23.6,-86.6,13.4,17.6,.6)+R("sk1",23.6,-86.6,13.4,17.6,.6)+R("hk",24.8,-85.4,11,15.2)+P("sk1","M26 -73.4h6.6M26 -75.6h4.4")+E("sr",33,-82.4,1.8,1.8),"cprop")
   :P("xk","M8.6 -76C11.6 -74.6 12.8 -70 12.8 -64C12.8 -58 12.4 -52 11.6 -48.4L8.8 -48.6C9 -54 9.2 -60 8.8 -64.6C8.4 -68.4 7.6 -71 6.6 -72.6Z")+K(9.4,-70,10.6,-62,10.2,-50,.5);
  return head+coat+legs+cuts+arm};

 /* a lady of 1912: hair up, an S-bend bodice, a skirt to the floor with a train behind; gown: evening, with a gold necklace;
    hat:"big" for outdoors; arm: "ring" (held up to the light) or "fan" */
 const lady=(o)=>{o=o||{};const t=o.train||1;
  const head=P("xk",HEADS.woman)+P("xk",o.young?HAIR.young:HAIR.up)+ear(-1,-86.4);
  const hat=o.hat==="big"?P("xk","M-17.6 -95.4C-6 -101.6 8 -101.8 18.4 -96.8C19.4 -96 18.8 -94.8 17.4 -95C6 -97.6 -6 -97.2 -16 -93.8C-17.8 -93.4 -18.8 -94.6 -17.6 -95.4ZM-8.6 -97.6C-8 -104 -3 -106.8 1.6 -106.6C6.6 -106.2 9.4 -102.6 8.8 -97.6Z")+P("xr","M4 -104C9 -112 18 -114 22 -108C18 -110 12 -108 8.4 -101Z")+K(-8,-99.6,0,-100.6,8.6,-99.6,.6):"";
  const body=P("xk",`M-1.8 -82L2.8 -81.6L2.7 -79.2C6.6 -78 9.4 -75.4 10.2 -71.6C10.8 -68.4 9.4 -65 6.4 -62.6C5.6 -61.4 5.6 -59.6 5.8 -57.6C7.4 -40 9.6 -22 11.8 -7C12.4 -4 13.6 -1.6 14.8 0L${-18-11*t} 0C${-16-8*t} -1 ${-14-4*t} -2 -18 -3.4C-15.6 -12 -13.6 -26 -12.8 -40C-12.2 -50 -10.2 -57.6 -7 -62.8C-8.6 -66 -9.6 -70 -9.2 -73.6C-8.8 -76.6 -6.6 -78.4 -2.2 -79.2Z`);
  const trim=(o.gown?P("sg","M-1.6 -78.6Q1.8 -75.6 5.2 -78.4")+C("xg",1.8,-76,1):K(-1.6,-81.6,.6,-80.4,2.6,-81.4,.5))+K(-6.6,-62.6,0,-60.4,6,-62,.6)+
   K(0,-58,2.4,-30,5.6,-5,.7)+K(-6,-56,-7.4,-30,-9.6,-5,.6)+K(-10.6,-46,-13.6,-24,-17.6,-5,.5)+K(3.6,-74.4,6.4,-71,6.6,-66.4,.45);
  const arm=o.arm==="ring"?P("xk","M-4.2 -77.4C-.6 -78.6 3.2 -76.8 3.8 -73C4.2 -70.6 4.8 -69 6.4 -69.4C9.6 -70.4 13.4 -73.6 16 -76.4L17.6 -75C15 -71 10.6 -66 6.8 -64.8C3.4 -63.8 .4 -65.8 -1 -69C-2.4 -72 -3.6 -74.6 -4.2 -77.4Z")+P("xk","M15.6 -77.4C16.2 -79.4 18.2 -80.4 19.4 -79.2C20.2 -78.2 19.8 -76.4 18.6 -75.6L17 -75Z")+`<circle class="sg cprop" cx="21.2" cy="-81.4" r="2.4"/>`+C("xg",21.2,-84,.9)
   :o.arm==="fan"?P("xk","M-4.2 -77.4C-.4 -78.6 3.4 -76.8 3.8 -72.8C4 -70.2 3.4 -68 2.8 -66.6C4.4 -64.6 6.4 -63 8.4 -62L9.6 -63.6C10.6 -63.2 11 -62 10.4 -61C9.8 -60 8.4 -59.6 7 -60.2C3.8 -61.4 1 -63.6 -1 -66.6C-2.4 -69 -3.6 -71.8 -4.2 -74.6Z")+P("xr cprop","M9.6 -62.4L14.6 -76.4Q20 -74 22.4 -67.4Z")+P("sp","M9.6 -62.4L16.6 -75.4M9.6 -62.4L19.4 -72.6M9.6 -62.4L21.6 -69.4")
   :P("xk","M-4.2 -77.4C-.4 -78.6 3.4 -76.8 3.8 -72.8C4 -70.2 3.4 -68 2.8 -66.6C4.4 -64.6 6.4 -63 8.4 -62L9.6 -63.6C10.6 -63.2 11 -62 10.4 -61C9.8 -60 8.4 -59.6 7 -60.2C3.8 -61.4 1 -63.6 -1 -66.6C-2.4 -69 -3.6 -71.8 -4.2 -74.6Z");
  return head+hat+body+trim+arm+K(-2.6,-76,.4,-72,1.6,-68,.45)};

 /* Eric: young, hands in his pockets, shoulders up, head down, a little unsteady */
 const youth=()=>G("rotate(3)",G("rotate(12 0 -80)",P("xk",HEADS.man)+P("xk",HAIR.fringe)+ear(-1.6,-87))+
  P("xk","M-3 -78.6C-7.6 -78.8 -11.6 -77.4 -13.6 -74.4C-15 -72.2 -15 -68 -14.4 -64C-13.8 -58 -12.8 -50 -11.8 -44C-10.8 -42.6 -8.8 -42.2 -7.6 -42.6L9.4 -42.6C10.6 -46 11.2 -52 11.2 -58C11.2 -64 10.6 -70 9 -73.6C7.4 -76.8 4.6 -78.4 1.2 -79Z")+
  P("xk","M-12.8 -72C-15.8 -68 -17.2 -60 -16.8 -54C-16.6 -50.6 -14.2 -48.4 -11.2 -48.4L-9.6 -50.4C-12 -51 -13.2 -53 -13 -56C-12.6 -60 -11.6 -65 -10.4 -68ZM9.4 -72C12.2 -68 13.4 -60 12.8 -54C12.6 -50.6 10.4 -48.4 7.6 -48.6L6.4 -50.6C8.6 -51.2 9.4 -53.2 9.2 -56C9 -60 8.2 -65 7.2 -68Z")+
  P("xk","M-8.6 -43L9.2 -43C9.4 -34 10.6 -24 13.6 -14C14.6 -10 15.4 -6 15.4 -2.6L19 -1.2C19.8 -.6 19.6 .2 18.6 .2L9.8 .2C9.6 -1 9.8 -2 10.2 -2.6C9.6 -8 7 -16 4.2 -24L1.8 -30.6L.8 -30.6C-.6 -20 -2.6 -10 -3.4 -2.4L-1.6 -1.2C-1.2 -.4 -1.6 .2 -2.4 .2L-10.8 .2C-11 -1 -10.6 -2 -10 -2.4C-9.8 -14 -9.4 -28 -8.6 -43Z")+
  P("xp","M-2.2 -78L0 -66.8L2.6 -78.2L1.4 -79L0 -77.6L-1.2 -78.8Z")+K(-1,-77,4.4,-70,8.6,-58,.55)+K(-10.4,-66,-10,-56,-8.6,-47,.5)+K(6,-66,6.4,-58,5.6,-51,.45)+K(-5.4,-40,-6,-20,-6.8,-3.6,.5)+K(4.6,-38,8,-22,12.4,-6,.5)+K(-8,-44.4,0,-43.8,8.6,-44.6,.5));

 /* Edna: cap and frill, a dark dress, a white apron, a tray of glasses held out */
 const maid=(o)=>{o=o||{};return P("xk",HEADS.woman)+P("xk",HAIR.cap)+P("xp","M-6.2 -93.4C-4.6 -97.6 2.6 -98.8 5.8 -95C6.4 -94.4 6 -93.6 5.4 -93.8C4.6 -94.6 3.4 -95 2.2 -94.6C1.4 -95.6 0 -95.8 -1 -95C-2 -95.6 -3.4 -95.2 -4 -94.2C-5 -94.6 -5.8 -94 -6.2 -93.4Z")+P("sk1","M-6.2 -93.4C-4.6 -97.6 2.6 -98.8 5.8 -95")+ear(-1,-86.4)+
  P("xk","M-1.8 -81.8L2.8 -81.4L2.7 -79C6.8 -78.2 9.4 -76.2 9.8 -72.8C10.2 -68 9.6 -62 8.6 -58C10 -40 11.4 -20 12.6 -2L13 0L-13.4 0L-13 -2C-11.6 -20 -10 -40 -8.6 -58C-9.6 -62 -10.4 -68 -10 -73C-9.6 -76.4 -6.8 -78.2 -2.2 -79Z")+
  P("xp","M-.6 -74.6L5.8 -74.6L6.2 -61C8.2 -42 9.4 -22 10.2 -5L-2.2 -5C-2.2 -22 -1.6 -42 -.8 -61ZM-.6 -74.6L-2.6 -79.6M5.8 -74.6L7 -79.4")+P("sk1","M-.6 -61.4L6.2 -61.4M1.6 -50Q2.6 -30 2.8 -6M4.6 -50Q6.4 -30 7.6 -6")+K(-8.6,-56,-10,-30,-11.4,-4,.5)+
  K(-2.2,-80.4,.4,-79.2,2.6,-80.2,.6)+
  (o.tray===false?P("xk","M-4 -77.2C-.2 -78.2 3 -76.4 3.6 -72.6C3.8 -70 3.2 -67.6 2.4 -66C3.8 -63.6 5.4 -61.6 7.2 -60.2L8.4 -61.6C9.4 -61.2 9.8 -60 9.2 -59C8.6 -58.2 7.4 -57.8 6.2 -58.4C3.4 -59.8 .8 -62.4 -.8 -65.4C-2.2 -68 -3.4 -71 -4 -74Z")
   :P("xk","M-3.4 -77.4C.6 -78.4 3.6 -76 4.4 -71.8C4.8 -69.6 5.6 -68 7.6 -67.6L17.6 -66.4L17.6 -64.4L7 -63.8C3.4 -63.6 1 -66 -.4 -69.2C-1.6 -72 -2.8 -74.6 -3.4 -77.4Z")+
    P("xk","M12 -64.6L31 -64.6L31.6 -63L11.4 -63Z")+P("xg","M15.6 -64.6L15 -70.8L18.6 -70.8L18 -64.6ZM16.6 -70.8V-73.6M21.6 -64.6L21.2 -69.6L24.4 -69.6L24 -64.6Z")+P("xr","M26.4 -64.6L25.8 -71.4Q27.6 -73 29.4 -71.4L28.8 -64.6Z")+P("sk1","M15.6 -64.6L15 -70.8L18.6 -70.8L18 -64.6ZM21.6 -64.6L21.2 -69.6L24.4 -69.6L24 -64.6Z"))};

 /* Eva: never drawn; a dashed outline where she would stand */
 const absent=()=>P("ghost",HEADS.woman+HAIR.young.split("Z")[0]+"Z"+"M-1.8 -82L2.8 -81.6L2.7 -79.2C6.6 -78 9.4 -75.4 10.2 -71.6C10.8 -68.4 9.4 -65 6.4 -62.6C5.6 -61.4 5.6 -59.6 5.8 -57.6C7.4 -40 9.6 -22 11.8 -7C12.4 -4 13.6 -1.6 14.8 0L-14 0C-12.4 -1 -11.2 -2 -11.6 -3.4C-11 -12 -10.6 -26 -10.4 -40C-10 -50 -8.6 -57.6 -6.4 -62.8C-8.2 -66 -9.4 -70 -9 -73.6C-8.6 -76.6 -6.6 -78.4 -2.2 -79.2Z");
 /* a crowd of 1945: caps, headscarves, a trilby, shoulders, in a row, heads turned this way and that */
 const crowd=(n,cls)=>{let s="";for(let i=0;i<n;i++){const x=i*15-(n-1)*7.5,h=i%3===1?-4:i%2?2:0,k=i%4,f=i%2?-1:1,c=cls||"xk";
   const hd=`M${x-4.6*f} ${-29+h}C${x-5.6*f} ${-33+h} ${x-3*f} ${-36.6+h} ${x+.4*f} ${-36.4+h}C${x+3.6*f} ${-36.2+h} ${x+5*f} ${-34+h} ${x+5*f} ${-31.6+h}L${x+6.4*f} ${-29.8+h}L${x+5*f} ${-29.2+h}C${x+5*f} ${-27+h} ${x+3*f} ${-25.6+h} ${x} ${-25.8+h}Z`;
   s+=P(c,`M${x-8.4} 0L${x-8.6} ${-16+h}C${x-8.6} ${-22+h} ${x-6} ${-24.6+h} ${x-1.6} ${-25.2+h}L${x+2} ${-25.2+h}C${x+6.4} ${-24.6+h} ${x+8.6} ${-22+h} ${x+8.6} ${-16+h}L${x+8.4} 0Z`)+P(c,hd)+
    (k===0?P(c,`M${x-5.4} ${-33+h}C${x-4} ${-38.4+h} ${x+4} ${-38.6+h} ${x+5.4} ${-33.4+h}L${x+9*f} ${-32.6+h}L${x-5.4} ${-31.8+h}Z`)
    :k===1?P(c,`M${x-6.2} ${-31+h}C${x-6} ${-39+h} ${x+6} ${-39.4+h} ${x+6.2} ${-31+h}C${x+4} ${-28+h} ${x+5.6} ${-24.6+h} ${x+6.6} ${-23+h}L${x-6.6} ${-23+h}C${x-5.6} ${-25+h} ${x-4.6} ${-28+h} ${x-6.2} ${-31+h}Z`)
    :k===2?P(c,`M${x-8.4} ${-32.4+h}C${x-3} ${-34+h} ${x+3} ${-34+h} ${x+8.4} ${-32.4+h}L${x+8.2} ${-31.4+h}C${x+3} ${-32.8+h} ${x-3} ${-32.8+h} ${x-8.2} ${-31.4+h}ZM${x-4.8} ${-33.4+h}C${x-5} ${-37.6+h} ${x-2.6} ${-39+h} ${x} ${-39+h}C${x+2.6} ${-39+h} ${x+5} ${-37.6+h} ${x+4.8} ${-33.4+h}Z`):"")+
    K(x-1,-22+h,x-1.6,-12+h,x-2.4,-1,.45)}return s};

 /* ================= THE PROPS: each at its own origin, about 40 high unless said ================= */
 const PR={};
 PR.lamppost=()=>C("gl an-glow",0,-92,34)+P("xk","M-6 0L6 0L4 -5L1.6 -6L1.6 -60L3 -62L1.6 -64L1.6 -78L-1.6 -78L-1.6 -64L-3 -62L-1.6 -60L-1.6 -6L-4 -5Z")+P("xk","M-9 -80L9 -80L9 -78.4L-9 -78.4ZM-7 -82L7 -82L5.4 -98L-5.4 -98ZM-7.6 -98L7.6 -98L0 -105ZM-1 -105L1 -105L1 -109L-1 -109Z")+P("xg","M-5 -84L5 -84L3.8 -96L-3.8 -96Z")+P("xk","M-.5 -84L.5 -84L.4 -96L-.4 -96Z");
 PR.tablelamp=()=>C("gl an-glow",0,-30,26)+P("xk","M-7 0Q0 -4 7 0ZM-.8 -3L.8 -3L.8 -24L-.8 -24Z")+P("xr","M-9 -24L9 -24L5.4 -38L-5.4 -38Z")+P("xk","M-9 -24L9 -24L8.6 -22.6L-8.6 -22.6Z")+Array.from({length:7},(_,i)=>C("xk",-8+i*2.67,-21.6,.9)).join("");
 PR.phone=()=>P("xk","M-10 0Q-9 -4 0 -4.6Q9 -4 10 0ZM-1.6 -4L1.6 -4L1.4 -32L-1.4 -32ZM-5.6 -40L5.6 -40L3.2 -32.4L-3.2 -32.4Z")+E("xk",0,-40.4,5.6,1.6)+P("xk","M1.4 -27L8 -27L8 -25.6L1.4 -25.6Z")+R("xk",6.6,-34,3.6,15,1.6)+P("sk1","M8.4 -19Q11 -10 4 -5");
 PR.bell=()=>P("xg","M-11 0Q-11 -3.6 -8.6 -5.4Q-8 -18.6 0 -20.4Q8 -18.6 8.6 -5.4Q11 -3.6 11 0Z")+P("hk","M2 -18Q7 -14 7.4 -5.4L9 -3Q10 -1.4 10 0L4 0Q5.6 -10 2 -18Z")+P("xk","M-1.6 -20L1.6 -20L1.8 -27L-1.8 -27ZM-3.4 -27L3.4 -27Q3.4 -33 0 -33.6Q-3.4 -33 -3.4 -27Z")+C("xk",0,1.6,1.8);
 PR.decanter=()=>P("xk","M-2.8 -34L-2.8 -25.6Q-14 -20 -14 -10Q-14 0 0 0Q14 0 14 -10Q14 -20 2.8 -25.6L2.8 -34Z")+P("xr","M-12.4 -11Q-12 -1.8 0 -1.6Q12 -1.8 12.4 -11Q6 -13 0 -11Q-6 -9 -12.4 -11Z")+P("sp","M-8 -18Q-10 -14 -9.6 -9")+C("xk",0,-37.4,3.6)+R("xk",-4,-35,8,1.6);
 PR.glass=(full)=>P("xk","M-5 -20L5 -20Q5 -11 .8 -10L.8 -2L4 -.6L4 0L-4 0L-4 -.6L-.8 -2L-.8 -10Q-5 -11 -5 -20Z")+(full!==false?P("xr","M-4.4 -17L4.4 -17Q4 -11.6 0 -11.4Q-4 -11.6 -4.4 -17Z"):"");
 PR.coupe=()=>P("xk","M-9 -18L9 -18Q8 -12 .8 -11.4L.8 -2L4 -.6L4 0L-4 0L-4 -.6L-.8 -2L-.8 -11.4Q-8 -12 -9 -18Z")+P("xg","M-8 -17L8 -17Q7 -13.4 0 -13Q-7 -13.4 -8 -17Z")+C("xp",-2,-15,.6)+C("xp",3,-15.6,.5);
 PR.ring=()=>`<circle class="sg ring-band" cx="0" cy="-10" r="8.4"/>`+P("xp","M0 -24L4.4 -20L0 -16.4L-4.4 -20Z")+P("sk1","M0 -24L4.4 -20L0 -16.4L-4.4 -20ZM-4.4 -20L4.4 -20M0 -24L-1.4 -20L0 -16.4L1.4 -20Z");
 /* the photograph, always seen from the back: the audience never sees her face */
 PR.photo=(rot)=>G(`rotate(${rot||-6})`,R("xk",-15.6,-41,31.6,41.6,1)+R("xp",-16,-42,32,42,1)+R("sk1",-16,-42,32,42,1)+E("sk1",0,-28,9,5.6)+P("sk1","M-5.4 -28h10.8M-10 -14Q-4 -16 1 -13Q5 -11 10 -14M-10 -8h14"));
 PR.torn=()=>G("rotate(-8) translate(-3 0)",P("xp","M-16 -42L4 -42L1 -34L5 -27L0 -20L4 -11L1 0L-16 0Z")+P("sk1","M-16 -42L4 -42L1 -34L5 -27L0 -20L4 -11L1 0L-16 0Z")+P("sk1","M-12 -30h10M-12 -10h9"))+G("rotate(10) translate(8 2)",P("xp","M6 -42L18 -42L18 0L3 0L6 -11L2 -20L7 -27L3 -34Z")+P("sk1","M6 -42L18 -42L18 0L3 0L6 -11L2 -20L7 -27L3 -34Z")+P("sk1","M7 -30h8M6 -10h9"));
 PR.door=(open)=>R("xk",-18,-70,36,70)+R(open?"xg":"xd",-14,-66,28,66)+(open?P("xk","M-14 -66L-4 -62L-4 0L-14 0Z")+P("bm","M-14 0L14 0L40 14L-30 14Z"):P("sk1","M-10 -60h20v24h-20zM-10 -30h20v26h-20z")+C("xg",9,-34,1.4));
 PR.gate=()=>{let s="";for(let i=0;i<9;i++){const x=-24+i*6,top=-46-Math.round(10*Math.sin(Math.PI*i/8));s+=R("xk",x-.9,top,1.8,-top)+P("xk",`M${x-2} ${top}L${x} ${top-5}L${x+2} ${top}Z`)}
  return s+R("xk",-27,-10,54,2.4)+R("xk",-27,-34,54,2)+R("xk",-29,-58,4,58)+R("xk",25,-58,4,58)+C("xk",-27,-60,3)+C("xk",27,-60,3)+`<path class="sk1" d="M-14 -22a4 4 0 1 1 8 0a4 4 0 1 1 -8 0M6 -22a4 4 0 1 1 8 0a4 4 0 1 1 -8 0"/>`};
 PR.house=(lit)=>{lit=lit||[1,1,1,1,1];const win=(x,y,i)=>R(lit[i]?"xg an-win":"xd",x,y,10,15)+P("sk1",`M${x+5} ${y}v15M${x} ${y+6}h10`).replace('class="xg an-win"',`class="xg an-win" style="--i:${i}"`);
  return P("xk","M-46 0L-46 -62L-40 -62L-40 -74L-33 -74L-33 -62L33 -62L33 -76L40 -76L40 -62L46 -62L46 0Z")+P("xk","M-50 -60L0 -88L50 -60Z")+R("xk",-36,-84,6,14)+R("xk",28,-86,6,16)+
   win(-36,-52,0)+win(-12,-52,1)+win(14,-52,2)+win(-36,-26,3)+win(26,-26,4)+R("xd",-6,-26,12,26)+C("xg",3,-12,.9)+P("sp","M-46 -32H46")};
 PR.chimneys=()=>R("xk",-20,-60,7,60)+R("xk",-2,-74,8,74)+R("xk",16,-52,6,52)+P("xk","M-30 0L-30 -30L-14 -40L-14 -30L2 -40L2 -30L18 -40L18 -30L34 -40L34 0Z")+
   P("hk an-smoke","M2 -78Q-6 -86 2 -92Q12 -98 6 -106Q16 -100 14 -92Q20 -84 10 -80Z")+P("hk an-smoke","M-16 -64Q-24 -70 -18 -78Q-12 -82 -16 -90Q-6 -84 -8 -76Q-4 -68 -12 -66Z");
 PR.ship=()=>P("xk","M-46 -8L46 -8L38 4L-40 4Z")+R("xp",-38,-18,74,10)+R("xk",-34,-16,70,1.2)+P("sk1","M-34 -12H36")+
  [-20,-4,12,28].map((x,i)=>R(i===3?"xk":"xr",x-3,-34,6,16)+R("xk",x-3,-34,6,3)).join("")+P("sk1","M-44 -9L-30 -40L30 -40L44 -9");
 PR.iceberg=()=>P("xp","M-14 0L-6 -18L-2 -12L4 -26L14 0Z")+P("hk","M4 -26L14 0L4 0Z");
 PR.sun=()=>{let s="";for(let i=0;i<13;i++){const a=Math.PI*(i/12);s+=P("xg",`M0 0L${-Math.cos(a-.05)*90} ${-Math.sin(a-.05)*90}L${-Math.cos(a+.05)*90} ${-Math.sin(a+.05)*90}Z`)}return s+C("xg",0,0,20)};
 PR.terrace=(n)=>{let s="";n=n||4;for(let i=0;i<n;i++){const x=i*22-(n*22)/2;s+=P("xk",`M${x} 0V-24L${x+11} -34L${x+22} -24V0Z`)+R("xk",x+15,-36,3,8)+R("xg an-win",x+3,-20,6,7).replace('an-win"',`an-win" style="--i:${i}"`)+R("xd",x+13,-14,5,14)}return s};
 PR.ballot=()=>R("xk",-16,-28,32,28)+R("xp",-14,-26,28,24)+R("xk",-8,-27,16,2)+G("rotate(-12)",R("xp",-6,-44,14,18)+R("sk1",-6,-44,14,18)+P("sr","M-2 -36l3 4l5 -8"));
 PR.trowel=()=>G("rotate(-30)",P("xk","M-2 -40L2 -40L2 -18L-2 -18Z")+P("xg","M-3 -48L3 -48L4 -40L-4 -40Z")+P("xk","M0 -18L12 -4L0 6L-12 -4Z"));
 PR.wireless=()=>R("xk",-22,-38,44,38,6)+P("xg","M-16 -32L4 -32Q6 -32 6 -30L6 -8Q6 -6 4 -6L-16 -6Q-18 -6 -18 -8L-18 -30Q-18 -32 -16 -32Z")+P("hk","M-16 -30H4V-8H-16Z")+C("xp",13,-26,3.4)+C("xp",13,-13,3.4)+P("sk1","M13 -26l1.6 -2.4");
 PR.chair=()=>P("xk","M-12 -40Q-12 -54 0 -54Q12 -54 12 -40L12 -22L-12 -22Z")+P("xd","M-8 -40Q-8 -50 0 -50Q8 -50 8 -40L8 -26L-8 -26Z")+R("xk",-14,-24,28,4)+P("xk","M-13 -20L-11 -20L-12 0L-14 0ZM11 -20L13 -20L14 0L12 0Z");
 PR.mirror=(crack)=>E("xg",0,-26,15,22)+E("xb",0,-26,11.4,18)+P("sp","M-6 -38Q-9 -30 -7 -20")+(crack?P("sk1","M3 -42L-1 -30L5 -24L-2 -14L1 -8"):"")+P("xg","M-6 -4L6 -4L4 2L-4 2Z");
 PR.scales=()=>R("xk",-1,-46,2,44)+P("xk","M-12 0L12 0L8 -4L-8 -4Z")+G("rotate(-8 0 -42)",R("xk",-26,-43,52,2)+P("sk1","M-22 -42L-28 -26M-22 -42L-16 -26M22 -42L16 -26M22 -42L28 -26")+P("xg","M-30 -26L-14 -26Q-16 -20 -22 -20Q-28 -20 -30 -26Z")+P("xg","M14 -26L30 -26Q28 -20 22 -20Q16 -20 14 -26Z")+C("xr",-22,-29,3.2));
 PR.ladder=()=>R("xk",-12,-60,2.6,60)+R("xk",9.4,-60,2.6,60)+[0,1,2,3,4,5].map(i=>R("xk",-12,-6-i*10,24,2)).join("");
 PR.coins=()=>[0,1,2,3,4].map(i=>E("xg",0,-3-i*4,10,3)+P("sk1",`M-10 ${-3-i*4}v2.4q10 4 20 0v-2.4`)).join("")+E("xg",16,-3,10,3)+E("xg",16,-7,10,3);
 PR.cage=()=>{let s="";for(let i=0;i<7;i++){const x=-15+i*5;s+=P("sk1",`M${x} 0L${x} -30Q${x*.6} -46 0 -48`)}return s+P("sk1","M-18 0H18M-18 -10H18")+C("xg",0,-50,2.6)};
 PR.notebook=()=>R("xk",-16,-40,32,40,1.4)+R("xp",-14,-38,28,36)+[0,1,2,3,4].map(i=>P("sk1",`M-10 ${-32+i*6}H${i===4?2:10}`)).join("")+R("xr",-14,-40,4,40)+G("rotate(30)",R("xk",4,-44,3,32)+P("xg","M4 -12L7 -12L5.5 -7Z"));
 PR.quill=()=>P("xp","M-14 -48Q8 -40 10 -6L8 -4Q-2 -30 -14 -48Z")+P("sk1","M-14 -48Q8 -40 10 -6M-12 -44Q2 -30 8 -8")+P("xk","M8 -6L12 0L7 -3Z")+P("xk","M-20 0L20 0L18 -8L-18 -8Z")+R("xk",-6,-14,12,6,2);
 PR.keyhole=()=>C("xk",0,-26,10)+P("xk","M-6 -20L6 -20L9 0L-9 0Z");
 PR.clock=()=>C("xk",0,-22,22)+C("xp",0,-22,18.4)+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return C("xk",Math.sin(a)*15,-22-Math.cos(a)*15,1)}).join("")+P("hands sk1","M0 -22L0 -34M0 -22L8 -20");
 PR.masks=()=>G("rotate(-12)",P("xp","M-24 -36Q-12 -42 0 -36Q2 -16 -12 -10Q-26 -16 -24 -36Z")+P("sk1","M-24 -36Q-12 -42 0 -36Q2 -16 -12 -10Q-26 -16 -24 -36Z")+P("xk","M-18 -28q2 -3 5 0ZM-10 -28q2 -3 5 0ZM-17 -18Q-12 -14 -7 -18Z"))+G("rotate(14)",P("xk","M2 -34Q14 -40 26 -34Q28 -14 14 -8Q0 -14 2 -34Z")+P("xp","M7 -26q2 3 5 0ZM15 -26q2 3 5 0ZM9 -15Q14 -19 19 -15Z"));
 PR.opera=()=>C("xk",-9,-12,9)+C("xk",9,-12,9)+C("xb",-9,-12,5.6)+C("xb",9,-12,5.6)+R("xk",-3,-20,6,8)+G("rotate(20)",R("xg",2,-48,2.4,30));
 PR.spot=()=>P("bm an-glow","M-6 -40L6 -40L44 40L-44 40Z")+G("rotate(0)",R("xk",-9,-56,18,16,3)+R("xk",-12,-44,24,4));
 PR.flag=()=>R("xk",-16,-60,2.4,60)+P("xr an-sway","M-14 -58Q0 -64 14 -58Q24 -54 32 -58L32 -36Q24 -32 14 -36Q0 -42 -14 -36Z");
 PR.sticks=()=>[-6,-3,0,3,6].map((x,i)=>G(`rotate(${x*1.4})`,R("xk",x-1.2,-50,2.4,50))).join("")+R("xr",-10,-30,20,5)+R("xr",-10,-18,20,5);
 PR.shuttle=()=>P("xk","M-30 -8Q0 -22 30 -8Q0 6 -30 -8Z")+R("xg",-12,-11,24,6,3)+P("sk1","M-30 -8H-44")+G("translate(10 -26)",C("xr",0,0,7)+C("xp",0,0,2.4)+[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5;return C("xr",Math.cos(a)*7,Math.sin(a)*7,4)}).join("")+C("xg",0,0,2.4));
 PR.train=()=>P("xk","M-40 0L-40 -20L-24 -20L-24 -30L-14 -30L-14 -20L20 -20Q30 -20 30 -10L30 0Z")+R("xk",-36,-34,6,14)+C("xp",-28,0,5)+C("xp",-10,0,5)+C("xp",8,0,5)+C("xk",-28,0,2)+C("xk",-10,0,2)+C("xk",8,0,2)+R("xg",-22,-28,6,6)+P("hk an-smoke","M-36 -38Q-44 -46 -36 -52Q-28 -58 -34 -64Q-22 -58 -26 -50Q-22 -42 -30 -40Z");
 PR.helmet=()=>P("xk","M-20 -6Q-18 -24 0 -26Q18 -24 20 -6Q24 -6 26 -4L-26 -4Q-24 -6 -20 -6Z")+P("sk1","M-12 -6Q0 -10 12 -6")+P("xr","M18 -22q4 -6 9 -2q2 6 -4 8q-5 -1 -5 -6Z")+C("xk",23,-20,1.4);
 PR.microphone=()=>R("xk",-1,-24,2,24)+P("xk","M-10 0L10 0L8 -3L-8 -3Z")+R("xk",-8,-44,16,22,8)+P("sp","M-8 -38H8M-8 -33H8M-8 -28H8");
 PR.typewriter=()=>P("xk","M-26 0L26 0L22 -16L-22 -16Z")+R("xk",-24,-24,48,8,3)+R("xp",-14,-46,28,24)+P("sk1","M-10 -40h18M-10 -36h14M-10 -32h20")+[0,1,2,3,4,5,6].map(i=>C("xp",-15+i*5,-8,1.6)).join("");
 PR.purse=()=>P("xk","M-16 0Q-18 -14 -10 -20L10 -20Q18 -14 16 0Z")+P("sk1","M-8 -20Q-8 -30 0 -30Q8 -30 8 -20")+C("xg",-4,-21,2)+C("xg",4,-21,2);
 PR.bowl=()=>P("xk","M-20 -14L20 -14Q18 0 0 0Q-18 0 -20 -14Z")+E("xg",0,-14,20,3)+P("hk an-smoke","M-4 -20Q-8 -26 -4 -30Q0 -34 -2 -40Q6 -34 3 -28Q6 -22 0 -20Z");
 PR.rosette=()=>[...Array(10)].map((_,i)=>{const a=i*Math.PI/5;return C(i%2?"xr":"xg",Math.cos(a)*9,-30+Math.sin(a)*9,5.4)}).join("")+C("xp",0,-30,6)+P("xr","M-6 -24L-10 0L-4 -4L0 2L-1 -22Z")+P("xg","M6 -24L10 0L4 -4L0 2L1 -22Z");
 PR.pram=()=>P("xk","M-20 -14Q-20 -32 0 -32L0 -14Z")+P("xd","M0 -32Q16 -30 20 -14L0 -14Z")+R("xk",-22,-16,44,4)+C("sk1",-12,-4,5)+C("sk1",12,-4,5)+P("sk1","M20 -14L28 -28");
 PR.tray=()=>P("xk","M-20 0L20 0L18 -3L-18 -3Z")+PR.glass(false).replace(/class="xk"/,'class="xk"')+G("translate(-10 -2)",PR.glass())+G("translate(10 -2)",PR.coupe());
 PR.curtain=()=>P("xr","M-50 -90L-10 -90Q-16 -60 -14 -30Q-20 -10 -40 0L-50 0Z")+P("xr","M50 -90L10 -90Q16 -60 14 -30Q20 -10 40 0L50 0Z")+P("hk","M-50 -90L-36 -90Q-40 -50 -42 0L-50 0ZM50 -90L36 -90Q40 -50 42 0L50 0Z")+R("xk",-52,-96,104,8)+R("xg",-52,-89,104,2);
 PR.proscenium=()=>P("xk","M-60 0L-60 -100L60 -100L60 0L50 0L50 -84Q0 -98 -50 -84L-50 0Z")+P("sg","M-46 -82Q0 -95 46 -82")+C("xg",0,-94,3);
 PR.stilts=()=>G("rotate(-6)",P("xk","M-24 -30L-24 -60L0 -76L24 -60L24 -30Z")+R("xg an-win",-16,-54,8,10)+R("xg an-win",8,-54,8,10).replace("an-win\"","an-win\" style=\"--i:1\"")+R("xd",-4,-44,8,14)+R("xk",-22,-30,2.4,30)+R("xk",-7,-30,2.4,30)+R("xk",8,-30,2.4,30)+R("xk",20,-30,2.4,30));
 PR.dome=()=>P("xk","M-50 0L-50 -16L-34 -16L-34 -30L-24 -30L-24 -40Q-24 -64 0 -66Q24 -64 24 -40L24 -30L34 -30L34 -16L50 -16L50 0Z")+R("xk",-2,-80,4,16)+C("xk",0,-82,3)+P("sp","M-24 -40H24M-16 -40V-30M-8 -40V-30M0 -40V-30M8 -40V-30M16 -40V-30");
 PR.loop=()=>`<path class="sr" d="M-24 -20a24 16 0 1 1 48 0a24 16 0 1 1 -48 0" style="stroke-width:2.4"/>`+P("xr","M20 -32L30 -28L22 -22Z")+C("xk",-24,-20,4)+C("xg",0,-36,4)+C("xk",24,-20,4);
 PR.wall=()=>{let s="";for(let r=0;r<5;r++)for(let i=0;i<4;i++){const x=-32+i*16+(r%2?8:0);if(x>24)continue;s+=R("xr",x,-60+r*8,15,7)}return s+P("sk1","M-30 -20Q-24 -8 -30 4M-10 -20Q-14 -6 -6 6M10 -20Q14 -4 6 6M30 -20Q22 -8 28 4")};
 PR.roof=()=>P("xr","M-36 -40L0 -66L36 -40L30 -40L0 -60L-30 -40Z")+crowd(4,"xk").replace(/<path/g,'<path transform="scale(.8)"');
 PR.spanner=()=>G("rotate(40)",P("xk","M-3 -40L3 -40L3 -8L-3 -8Z")+P("xk","M-9 -50Q-10 -40 0 -38Q10 -40 9 -50L4 -50L4 -44L-4 -44L-4 -50Z")+C("xk",0,-6,5)+C("xp",0,-6,2));
 PR.cross=()=>R("xp",-18,-38,36,36,2)+R("xr",-5,-34,10,28)+R("xr",-14,-25,28,10);
 PR.candle=()=>R("xk",-12,-20,24,2.4)+R("xk",-1,-20,2,20)+P("xk","M-8 0L8 0L5 -3L-5 -3Z")+[-10,0,10].map(x=>R("xp",x-1.4,-30,2.8,10)+P("xg an-glow",`M${x} -36Q${x+2.4} -32 ${x} -30Q${x-2.4} -32 ${x} -36Z`)).join("");
 PR.letter=()=>R("xp",-18,-26,36,24)+R("sk1",-18,-26,36,24)+P("sk1","M-18 -26L0 -12L18 -26")+C("xr",0,-12,4);
 PR.stairs=()=>P("xk","M-30 0L-30 -10L-18 -10L-18 -20L-6 -20L-6 -30L6 -30L6 -40L18 -40L18 -50L30 -50L30 0Z");
 PR.cigar=()=>G("rotate(-14)",R("xk",-20,-6,36,5,2.4)+R("xr",8,-6,4,5)+C("xg",17,-3.4,2))+P("hk an-smoke","M18 -12Q12 -20 18 -26Q24 -32 18 -38Q28 -32 24 -24Q28 -16 22 -12Z");
 PR.lens=()=>`<circle class="sk1" cx="-4" cy="-26" r="13" style="stroke-width:4"/>`+C("xb",-4,-26,11)+P("sp","M-11 -30Q-10 -36 -4 -37")+G("rotate(-45 -4 -26)",R("xk",-6.4,-12,4.8,6)+R("xr",-7,-6,6,18,2.6));
 PR.calendar=()=>R("xk",-18,-38,36,38,2)+R("xp",-16,-30,32,28)+R("xr",-18,-38,36,9,2)+R("xk",-11,-42,3,8,1.4)+R("xk",8,-42,3,8,1.4)+[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>C(r===2&&c===3?"xr":"xk",-12+c*6,-24+r*6,1.3)).join("")).join("");
 PR.poppy=()=>R("xk",-.8,-30,1.6,30)+P("xk","M0 -12Q8 -18 12 -12Q6 -10 0 -12Z")+[0,1,2,3].map(i=>{const a=i*Math.PI/2+.4;return C("xr",Math.cos(a)*7,-36+Math.sin(a)*7,8)}).join("")+C("xk",0,-36,3.6);
 PR.flames=()=>P("xr an-flick","M-30 0Q-34 -20 -20 -34Q-22 -20 -12 -16Q-14 -40 4 -56Q0 -36 12 -28Q14 -40 22 -44Q18 -28 30 -16Q34 -6 30 0Z")+P("xg","M-18 0Q-20 -12 -10 -20Q-8 -10 0 -8Q-2 -24 8 -34Q8 -20 16 -14Q22 -6 18 0Z");
 PR.board=()=>R("xk",-26,-46,52,34,2)+R("xd",-23,-43,46,28)+P("sp","M-18 -36h20M-18 -30h28M-18 -24h14")+P("xk","M-20 -12L-24 0H-21L-17 -12ZM20 -12L24 0H21L17 -12Z");
 PR.form=()=>R("xp",-16,-44,32,44)+R("sk1",-16,-44,32,44)+R("xr",-16,-44,32,7)+[0,1,2,3].map(i=>R("sk1",-12,-32+i*8,6,5)+P("sk1",`M-2 ${-29+i*8}h12`)).join("")+P("sr","M-11.4 -30l2 2l3 -4");
 PR.ticket=()=>G("rotate(-10)",P("xr","M-22 -30H22V-22A3 3 0 0 0 22 -16V-8H-22V-16A3 3 0 0 0 -22 -22Z")+P("sp","M10 -30V-8")+P("sp","M-16 -23h18M-16 -16h12"));
 PR.nib=()=>G("rotate(-35)",P("xk","M-6 -44L6 -44L6 -18Q6 -8 0 0Q-6 -8 -6 -18Z")+P("sp","M0 -30V-4")+C("xp",0,-26,1.6));
 PR.hatstand=()=>R("xk",-1,-60,2,60)+P("xk","M-12 0L12 0L0 -6Z")+P("xk","M-10 -66Q0 -69 10 -66L10 -64.6Q0 -67 -10 -64.6ZM-6.4 -66.4L-6.8 -73.6Q-3 -76.4 0 -74.4Q3 -76.4 6.8 -73.6L6.4 -66.4Z");

 /* ================= THE COMPOSITIONS ================= */
 const sky=(w,h,y)=>R("sk",0,0,w,y||h)+[...Array(14)].map((_,i)=>C("xp star",(i*67+23)%w,(i*41+11)%(Math.round((y||h)*.6)),i%4?0.7:1.1)).join("");
 const moon=(x,y,r)=>P("xp moon",`M${x} ${y-r}A${r} ${r} 0 1 0 ${x} ${y+r}A${r*.74} ${r} 0 1 1 ${x} ${y-r}Z`);
 const floor=(w,h,y)=>{let b="";for(let i=-6;i<=6;i++)b+=`M${w/2+i*w/14} ${y}L${w/2+i*w/5} ${h}`;return R("xd",0,y,w,h-y)+R("hk",0,y,w,h-y)+`<path class="sp fl-b" d="${b}"/>`+R("xk",0,y-2,w,3)};
 const wallpaper=(w,h)=>R("xo",0,0,w,h)+`<rect class="wp" width="${w}" height="${h}"/>`;

 /* ---------- the cover: the Birlings' house at dusk, a lamp in the street and a man at the gate. Each lit window
    goes dark as you finish an act (data-acts on the cover figure, from progress), and the windows can be tapped. ---------- */
 const cover=()=>print(300,440,
  sky(300,440,330)+`<g data-egg="moon" class="egg-t">${moon(250,170,12)}<circle cx="250" cy="170" r="20" fill="transparent"/></g>`+
  P("xd","M0 300Q40 286 80 292Q130 280 170 290Q230 276 300 288L300 340L0 340Z")+
  P("hk","M0 318Q40 306 90 312Q150 300 210 310Q260 300 300 306L300 340L0 340Z")+
  at(172,330,1.7,PR.house([1,1,1,1,1]),false,"cv-house")+
  R("xd",0,330,300,110)+R("hk",0,330,300,110)+P("xg cv-path","M166 330L178 330L196 440L148 440Z")+P("bm","M150 330L194 330L250 440L96 440Z")+
  R("xk",0,330,300,6)+at(46,424,1.02,PR.lamppost())+
  at(172,342,.55,PR.gate())+
  fig(172,436,.9,inspector({hat:true}),false,"cv-man")+
  `<g class="cv-title"><text x="150" y="44" text-anchor="middle" class="t-sub">J. B. Priestley</text><text x="150" y="86" text-anchor="middle" class="t-wm">An Inspector</text><text x="150" y="128" text-anchor="middle" class="t-wm">Calls</text></g>`,
  {cls:"cov-home",nokey:true});

 /* ---------- act plates ---------- */
 const act1=()=>print(240,300,wallpaper(240,300)+floor(240,300,226)+at(64,240,1.15,PR.door(true))+fig(64,226,.78,inspector({hat:true}))+
   fig(176,232,.9,gent({w:1.35,bald:true,arm:"glass"}),true)+at(196,150,1,PR.tablelamp())+TH("M64 160Q120 120 176 150",0),{cls:"act act-1"});
 const act2=()=>print(240,300,R("xk",0,0,240,300)+P("bm an-glow","M120 0L40 300L200 300Z")+at(120,262,1.1,PR.chair())+at(120,206,1.2,PR.ring())+
   fig(70,270,.82,lady({young:true,gown:true}))+fig(176,270,.86,gent({}),true)+R("xd",0,262,240,38)+TH("M70 190Q120 150 176 190",0),{cls:"act act-2",ground:"xk"});
 const act3=()=>print(240,300,wallpaper(240,300)+floor(240,300,230)+at(120,190,2.2,PR.torn())+fig(58,250,.7,gent({w:1.35,bald:true}))+fig(186,250,.7,lady({gown:true}),true)+
   fig(120,252,.62,youth()),{cls:"act act-3"});
 const actEnd=()=>print(240,300,R("xk",0,0,240,300)+C("gl an-glow",120,170,90)+at(120,228,2.6,PR.phone())+R("xd",0,228,240,72)+R("hk",0,228,240,72)+
   [0,1,2].map(i=>`<path class="sg ring-w an-ring" style="--i:${i}" d="M${150+i*10} ${110-i*6}q10 10 0 20"/>`).join(""),{cls:"act act-end",ground:"xk"});

 /* ---------- eras ---------- */
 const era1912=()=>print(300,200,sky(300,200,150)+moon(250,40,12)+R("xb",0,150,300,50)+R("hk",0,150,300,50)+at(140,154,1.6,PR.ship())+at(250,156,1.4,PR.iceberg())+
  P("sp","M20 170q20 -6 40 0t40 0t40 0t40 0t40 0t40 0"),{cls:"era"});
 const era1945=()=>print(300,200,R("xr",0,0,300,200)+at(150,140,1.2,PR.sun())+R("xk",0,140,300,60)+at(80,140,1,PR.terrace(4))+at(232,196,1.05,crowd(5)),{cls:"era"});
 const eraPriestley=()=>print(300,200,wallpaper(300,200)+R("xd",0,150,300,50)+R("xk",30,146,240,6)+at(110,146,1.5,PR.wireless())+at(200,146,1.2,PR.microphone())+at(240,146,1,PR.tablelamp())+
  [0,1,2].map(i=>`<path class="sr ring-w an-ring" style="--i:${i}" d="M${142+i*9} ${86-i*5}q8 9 0 18"/>`).join(""),{cls:"era"});
 const eraForm=()=>print(300,200,R("xk",0,0,300,200)+at(150,196,1.7,PR.proscenium())+at(150,190,1.1,PR.curtain())+at(150,186,1.2,PR.chair())+P("bm an-glow","M150 30L110 186L190 186Z"),{cls:"era",ground:"xk"});
 const eraAfter=()=>print(300,200,R("xb",0,0,300,200)+R("hk",0,120,300,80)+at(150,176,1.4,PR.stilts())+P("xk","M0 176H300V200H0Z")+at(60,176,.6,crowd(3))+at(244,176,.6,crowd(3)),{cls:"era"});

 /* ---------- each person in their scene (collage.*) ---------- */
 const scene=(fig,bg,extra)=>print(240,300,bg+extra+fig,{cls:"pscene"});
 /* the Birlings' dining room: damask above a picture rail, panelled wainscot below, a gas sconce, boards and a rug */
 const room=()=>wallpaper(240,300)+C("gl an-glow",30,96,80)+R("xk",0,34,240,2.4)+R("xd",0,170,240,80)+R("hk",0,170,240,80)+R("xk",0,166,240,5)+R("sp",0,171.4,240,.1)+
  [10,86,162].map(x=>`<rect class="sp" x="${x}" y="180" width="68" height="56" rx="1"/><rect class="keyl" x="${x+5}" y="185" width="58" height="46"/>`).join("")+
  P("xk","M22 106H38L36 102H24ZM28 106V122Q30 126 32 122V106")+P("xg an-glow","M30 92Q34 98 30 102Q26 98 30 92Z")+P("xp","M26 102Q30 90 34 102Z")+
  floor(240,300,250)+E("hr",120,272,92,13)+`<ellipse class="sp" cx="120" cy="272" rx="84" ry="10"/>`;
 const COL={
  birling:()=>scene(fig(120,262,1.9,gent({w:1.35,bald:true,arm:"glass"})),room(),at(40,250,1,PR.decanter())+at(196,250,.9,PR.chimneys().replace(/class="xk"/g,'class="xd"'))+at(200,140,.8,PR.cigar())),
  sybil:()=>scene(fig(110,262,1.9,lady({arm:"fan"})),room(),at(200,250,1,PR.purse())+at(190,130,1,PR.mirror())+TH("M20 60Q90 40 120 90",0)),
  sheila:()=>scene(fig(120,262,1.9,lady({young:true,gown:true,arm:"ring"})),room(),at(200,140,1.1,PR.mirror(true))+at(40,250,1.1,PR.coupe())),
  gerald:()=>scene(fig(110,262,1.9,gent({})),R("xd",0,0,240,300)+R("hk",0,0,240,300)+P("bm an-glow","M110 0L20 262L200 262Z")+R("xk",0,250,240,50),at(196,240,1.1,PR.ring())+at(196,120,.9,PR.coupe())),
  eric:()=>scene(fig(120,262,1.95,youth()),room(),at(196,252,1.2,PR.glass())+at(40,252,1.2,PR.door(false))),
  inspector:()=>scene(fig(118,262,1.9,inspector({hat:false,photo:true})),R("xb",0,0,240,300)+R("hk",0,0,240,300)+P("bm an-glow","M120 0L30 262L210 262Z")+R("xk",0,250,240,50),at(206,252,.9,PR.notebook())),
  eva:()=>scene(at(120,262,1.9,absent()),R("xp",0,0,240,300)+R("hk",0,250,240,50),at(54,246,1,PR.photo(-10))+at(190,248,1.1,PR.chair())+TH("M30 40Q120 120 210 40",0)),
  edna:()=>scene(fig(120,262,1.9,maid({})),room(),at(196,250,1.2,PR.door(false)))
 };
 /* ---------- their things, a still life (person.*) ---------- */
 const still=(items,ground)=>print(240,300,(ground||wallpaper(240,300))+R("xd",0,226,240,74)+R("hk",0,226,240,74)+R("xk",0,222,240,5)+items,{cls:"still"});
 const STILL={
  birling:()=>still(at(64,224,2.6,PR.decanter())+at(140,224,2.4,PR.glass())+at(188,224,2.2,PR.cigar())+at(150,110,1.6,PR.scales())+TH("M20 150Q120 90 220 150",0)),
  sybil:()=>still(at(70,224,2.6,PR.purse())+at(170,206,2.4,PR.mirror())+at(84,120,1.8,PR.letter())),
  sheila:()=>still(at(84,214,3.2,PR.mirror(true))+at(176,224,2.6,PR.ring())+at(184,150,1.6,PR.coupe())),
  gerald:()=>still(at(66,224,2.6,PR.ring())+at(150,224,2.4,PR.coupe())+at(150,110,1.6,PR.letter())+at(60,140,1.4,PR.keyhole())),
  eric:()=>still(at(60,224,2.6,PR.glass())+at(130,224,2,PR.coins())+at(196,224,1.8,PR.door(false))),
  inspector:()=>still(at(70,224,2.4,PR.notebook())+at(170,224,2.6,PR.photo(8))+at(120,104,1.6,PR.clock())),
  eva:()=>still(at(120,224,3.2,PR.chair())+at(120,100,1.8,PR.photo(-4)),R("xp",0,0,240,300)+R("hk",0,0,240,300)),
  edna:()=>still(at(120,224,3,PR.tray())+at(176,110,1.6,PR.bell())+at(60,140,1.4,PR.letter()))
 };

 /* ---------- ideas ---------- */
 const idea=(b,g)=>print(240,240,(g||"")+b,{cls:"idea",ratio:"xMidYMid slice"});
 const IDEAS={
  R:()=>idea(R("xd",0,200,240,40)+fig(34,206,1.05,gent({w:1.35,bald:true}))+fig(74,206,1.05,lady({}))+fig(114,206,1.05,lady({young:true}))+fig(154,206,1.05,gent({}))+fig(190,206,1.05,youth())+at(222,206,1.05,absent())+
   TH("M12 150Q34 168 54 146T94 146T134 146T174 146T204 146T236 150",0),R("xo",0,0,240,240)+R("hk",0,0,240,240)),
  C:()=>idea(at(120,224,2.7,PR.ladder())+fig(120,64,.6,gent({w:1.35,bald:true,hat:"top"}))+at(120,236,1.1,crowd(5)),R("xb",0,0,240,240)+R("hk",0,170,240,70)),
  W:()=>idea(at(120,214,2.6,PR.cage())+fig(120,198,1,lady({young:true})),R("xo",0,0,240,240)),
  Y:()=>idea(fig(70,214,1.2,gent({w:1.35,bald:true}))+fig(170,214,1.2,youth())+P("xr","M120 60L126 214L114 214Z"),R("xp",0,0,240,240)+R("hk",120,0,120,240)),
  H:()=>idea(at(120,222,3.2,PR.mirror(true))+fig(120,190,.9,gent({hat:"top"})),R("xd",0,0,240,240))
 };

 /* ---------- context: small square tiles, one thing on a coloured field ---------- */
 const tile=(field,b)=>print(120,120,R(field,0,0,120,120)+b,{cls:"tile"});
 const CTX={
  "c-titanic":()=>tile("xb",at(60,84,.8,PR.ship())+at(102,86,.7,PR.iceberg())),
  "c-class":()=>tile("xo",at(60,104,1.2,PR.ladder())),
  "c-labour":()=>tile("xb",at(60,104,1,PR.chimneys())),
  "c-vote":()=>tile("xo",at(60,100,1.6,PR.rosette())),
  "c-welfare":()=>tile("xb",at(60,96,1.8,PR.bowl())),
  "c-charity":()=>tile("xo",at(60,96,2,PR.purse())),
  "c-respect":()=>tile("xb",fig(60,108,.9,lady({hat:"big"}))),
  "c-unmarried":()=>tile("xo",at(60,96,1.8,PR.pram())),
  "c-service":()=>tile("xo",fig(60,108,.9,maid({}))),
  "c-written":()=>tile("xg",at(60,96,1.4,PR.typewriter())),
  "c-wars":()=>tile("xb",at(60,96,1.8,PR.helmet())),
  "c-beveridge":()=>tile("xg",at(60,106,1.1,PR.roof())),
  "c-women-war":()=>tile("xr",at(60,92,1.1,PR.spanner())),
  "c-warning":()=>tile("xk",at(60,104,1.5,PR.flames())),
  "c-ww1":()=>tile("xb",at(60,102,1.9,PR.poppy())),
  "c-journey":()=>tile("xg",at(64,92,1.1,PR.train())),
  "c-postscripts":()=>tile("xr",at(60,98,1.5,PR.wireless())),
  "c-commonwealth":()=>tile("xg",at(60,104,1.5,PR.sticks())),
  "c-bradford":()=>tile("xb",at(60,82,1.1,PR.shuttle())),
  "c-morality":()=>tile("xk",at(60,104,1,PR.spot())+at(60,104,1.2,PR.chair())),
  "c-wellmade":()=>tile("xo",at(60,108,.8,PR.proscenium())),
  "c-thriller":()=>tile("xk",at(60,104,1.2,PR.door(true))),
  "c-time":()=>tile("xo",at(60,96,1.6,PR.clock())),
  "c-domestic":()=>tile("xb",at(60,100,1.8,PR.decanter())),
  "c-three-times":()=>tile("xp",at(60,82,1.4,PR.loop())),
  "c-daldry":()=>tile("xb",at(60,104,1.1,PR.stilts())),
  "c-1946":()=>tile("xr",at(60,104,1,PR.dome()))
 };

 /* ---------- emblems: small round marks for page titles, the menu and the doors (bare, no paper) ---------- */
 const emb=(b,f)=>`<svg ${NS} class="lp emb" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${C(f||"xo",32,32,30)}<g class="lp-ink"><circle class="keyc" cx="32" cy="32" r="27"/>${b}</g></svg>`;
 const EMB={
  play:()=>emb(at(32,54,.36,PR.proscenium())+at(32,52,.26,PR.curtain())),
  people:()=>emb(fig(22,56,.38,gent({}))+fig(42,56,.38,lady({young:true}))),
  ideas:()=>emb(at(32,52,.5,PR.masks())),
  context:()=>emb(at(32,52,.36,PR.chimneys()),"xb"),
  quotes:()=>emb(at(32,48,.6,PR.quill())),
  glossary:()=>emb(at(32,50,.66,PR.nib()),"xg"),
  games:()=>emb(at(32,52,.86,PR.ticket()),"xb"),
  write:()=>emb(at(32,48,.62,PR.quill())),
  soon:()=>emb(at(32,52,.86,PR.bell()),"xr"),
  planner:()=>emb(at(32,52,.86,PR.calendar()),"xg"),
  exam:()=>emb(at(32,46,.6,PR.typewriter()),"xg"),
  pastq:()=>emb(at(32,48,.64,PR.letter())),
  decode:()=>emb(at(32,50,.9,PR.keyhole()),"xg"),
  models:()=>emb(at(32,50,.62,PR.typewriter())),
  organiser:()=>emb(at(32,54,.84,PR.form()),"xb"),
  book:()=>emb(at(32,48,.62,PR.notebook()),"xr"),
  classroom:()=>emb(at(32,50,.5,PR.chair()),"xg"),
  teachers:()=>emb(at(32,54,.78,PR.board()),"xg"),
  help:()=>emb(at(32,52,.9,PR.lens())),
  edna:()=>emb(fig(32,60,.46,maid({tray:false}))),
  steps:()=>emb(at(32,50,.62,PR.stairs()),"xg"),
  trace:()=>emb(TH("M12 40Q22 18 32 34T52 26",0)+C("xr",12,40,3)+C("xr",32,34,3)+C("xr",52,26,3)),
  chain:()=>emb(at(32,52,.36,crowd(3))+TH("M12 30Q32 18 52 30",0)),
  learn:()=>emb(at(32,54,.36,PR.proscenium())+at(32,52,.26,PR.curtain())),
  practise:()=>emb(at(32,52,.86,PR.ticket()),"xb"),
  examroom:()=>emb(at(32,46,.6,PR.typewriter()),"xg"),
  notebook:()=>emb(at(32,48,.62,PR.notebook())),
  search:()=>emb(at(32,52,.9,PR.lens())),
  settings:()=>emb(at(32,54,1,PR.tablelamp())),
  home:()=>emb(at(32,56,.3,PR.house())),
  review:()=>emb(at(32,50,.66,PR.clock()),"xb")
 };

 /* ---------- the stage: the Birlings' dining room in cut paper, 1200 x 170 ---------- */
 const stage=()=>`<svg ${NS} class="lp stage-svg" viewBox="0 0 1200 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><g class="lp-ink">`+
  `<rect class="st-wall" width="1200" height="170"/><rect class="wp" width="1200" height="130"/><rect class="st-wain" y="118" width="1200" height="52"/><path class="sp" d="M0 118H1200" opacity=".4"/>`+
  /* the window: the town at dusk, or the moon and the ship in the black-out */
  G("",`<rect class="sk st-sky" x="300" y="26" width="120" height="92"/>`+moon(392,44,7)+`<g class="st-town">${P("xd","M300 118V96L310 92V84H318V92L330 88V78H338V88L352 92V100L364 94V82H372V94L386 98V90H394V98L420 94V118Z")}${R("xg an-win",344,104,3,4)}${R("xg an-win",380,106,3,4).replace("an-win\"","an-win\" style=\"--i:1\"")}</g>`+
   `<g class="st-ship" data-egg="ship">${at(352,112,.42,PR.ship())}</g>`+P("st-frame","M296 122V40Q296 18 360 18T424 40V122ZM302 116V42Q302 24 360 24T418 42V116Z")+R("st-frame",358,24,4,92)+R("st-frame",302,62,116,3)+R("st-frame",290,118,140,6)+
   P("xr st-drape","M276 14H312Q300 60 312 122H290Q280 70 276 14Z")+P("xr st-drape","M444 14H408Q420 60 408 122H430Q440 70 444 14Z")+R("xk",270,10,180,6)+
   `<g class="st-cord" data-egg="cord"><path class="sg" d="M436 16V72"/><circle class="xg" cx="436" cy="76" r="4"/></g>`,"st-window")+
  /* the fireplace and the clock */
  G("",R("xk",92,98,146,66)+P("xd","M120 164V126Q120 108 165 108T210 126V164Z")+`<g data-egg="fire">${C("gl an-glow",165,150,26)+P("xg an-glow","M150 164Q156 146 165 150Q172 140 180 164Z")}</g>`+R("xk",78,91,174,7)+
   `<g data-egg="clock">${at(165,90,.62,PR.clock()).replace('class="hands sk1"','class="hands sk1 st-hands"')}</g>`+at(112,90,.6,PR.candle())+at(218,90,.6,PR.candle()),"st-fire")+
  /* the lamp: tap it (the Inspector's light) */
  `<g class="st-lamp" data-egg="lamp">${C("gl an-glow",470,72,48)}${at(470,166,2.6,P("xk","M-7 0Q0 -4 7 0ZM-.8 -3L.8 -3L.8 -36L-.8 -36Z")+P("xr","M-9 -36L9 -36L5.4 -48L-5.4 -48Z")+P("xk","M-9 -36L9 -36L8.6 -34.6L-8.6 -34.6Z"))}</g>`+
  /* the table, laid */
  G("",at(546,132,1,PR.chair().replace(/class="xd"/g,'class="xk"')).replace("translate(546 132)","translate(546 140)")+at(634,140,1,PR.chair().replace(/class="xd"/g,'class="xk"'))+
   P("xk","M506 128H674V133H506ZM510 133H670L668 150Q590 156 512 150Z")+R("xp",560,128,60,6)+R("xk",520,150,5,16)+R("xk",655,150,5,16)+at(590,128,.9,PR.candle())+at(552,128,.7,PR.coupe())+at(628,128,.7,PR.coupe()),"st-table")+
  /* the sideboard: the decanter drains act by act; the telephone */
  G("",R("xk",688,112,196,5)+R("xk",694,117,184,33)+R("st-panel",704,121,74,25)+R("st-panel",794,121,74,25)+R("xk",696,150,8,16)+R("xk",868,150,8,16)+
   `<g class="st-dec">${at(742,112,1.1,P("xk","M-2.8 -34L-2.8 -25.6Q-14 -20 -14 -10Q-14 0 0 0Q14 0 14 -10Q14 -20 2.8 -25.6L2.8 -34Z")+C("xk",0,-37.4,3.6))}<rect class="xr st-port" x="728" y="86" width="28" height="25" clip-path="inset(0 round 0 0 14px 14px)"/></g>`+
   `<g data-egg="glass">${at(776,112,1,PR.glass())+at(794,112,1,PR.glass(false))}<rect x="766" y="84" width="40" height="30" fill="transparent"/></g>`+`<g class="st-phone">${at(850,112,1,PR.phone())}</g>`+
   `<g data-egg="portrait">${E("xg",800,52,15,19)}${E("xd",800,52,12,16)}${P("xk","M800 40a5.6 5.6 0 1 0 .01 0zM790.6 66q9.4-12 18.8 0z")}</g>`,"st-side")+
  /* the door: once the bell has rung, someone is standing in it */
  G("",R("xk",944,30,128,6)+R("xk",950,36,116,130)+R("st-doorlight",960,46,96,120)+`<path class="xk st-leaf" d="M960 46L1030 40V166L960 166Z"/>`+C("xg",1022,108,2.2)+
   `<g class="st-man">${fig(1000,166,1.12,inspector({hat:true}))}</g>`+`<g class="st-edna" data-egg="edna-door">${fig(1050,166,.9,maid({tray:false}))}</g>`,"st-door")+
  /* the grandfather clock */
  G("",P("xk","M1096 166V70Q1096 52 1110 46Q1124 52 1124 70V166Z")+C("xp",1110,64,7.6)+P("sk1 st-hands","M1110 64V59M1110 64L1114 66")+R("xd",1104,92,12,40)+`<g data-egg="pendulum" class="st-pend-g"><path class="sg st-pend" d="M1110 94V122"/>${C("xg",1110,124,3.4)}<rect x="1102" y="90" width="16" height="40" fill="transparent"/></g>`+R("xk",1090,160,40,6),"st-clock")+
  R("xk",0,164,1200,6)+`</g></svg>`;

 /* ================= THE CONTRACT ================= */
 ART.prints={cover,COL,STILL,IDEAS,CTX,EMB,PR,gent,lady,inspector,youth,maid,crowd,absent,print};
 ART.cover={home:cover(),1:act1(),2:act2(),3:act3(),end:actEnd()};
 ART.era={1912:era1912(),1945:era1945(),priestley:eraPriestley(),form:eraForm(),after:eraAfter()};
 ART.plate={};
 for(const k in COL)ART.plate["collage."+k]=COL[k]();
 for(const k in STILL)ART.plate["person."+k]=STILL[k]();
 for(const k in IDEAS)ART.plate["idea."+k]=IDEAS[k]();
 for(const k in CTX)ART.plate["ctx."+k]=CTX[k]();
 ART.plate.trace=idea(TH("M20 200Q60 40 120 120T220 40",0)+[20,70,120,170,220].map((x,i)=>C("xr",x,[200,96,120,110,40][i],5)).join(""),R("xo",0,0,240,240));
 ART.plate.chain=IDEAS.R();
 ART.plate.steps=idea(at(120,210,2.4,PR.stairs())+fig(176,94,.9,lady({young:true})),R("xg",0,0,240,240));
 ART.emblem={};for(const k in EMB)ART.emblem[k]=EMB[k]();
 const PG={play:"play",people:"people",ideas:"ideas",context:"context",quotes:"quotes",glossary:"glossary",games:"games",write:"write",soon:"soon",planner:"planner",
  exam:"exam",pastq:"pastq",decode:"decode",models:"models",organiser:"organiser",book:"book",classroom:"classroom",help:"help",edna:"edna",steps:"steps",trace:"trace",chain:"chain",review:"review"};
 ART.page={};for(const k in PG)ART.page[k]=ART.emblem[PG[k]];
 /* each game's ticket carries its own emblem */
 const GM={review:()=>EMB.review(),who:()=>emb(at(32,52,.5,PR.masks()),"xr"),gap:()=>emb(at(32,50,.66,PR.nib()),"xg"),tf:()=>emb(at(32,52,.6,PR.scales()),"xb"),
  pink:()=>emb(at(32,54,1,PR.tablelamp()),"xg"),ransom:()=>emb(at(32,48,.64,PR.letter()),"xg"),board:()=>emb(at(32,54,.78,PR.board()),"xg"),
  order:()=>EMB.trace(),ledger:()=>emb(at(32,48,1.2,PR.coins()),"xg"),interrogate:()=>emb(fig(32,58,.36,inspector({}))+C("gl",32,26,16),"xb"),
  seat:()=>emb(at(32,54,.8,PR.chair())),prints:()=>emb(at(32,52,.9,PR.lens()),"xb"),blackout:()=>emb(at(32,50,.85,PR.torn())),
  poster:()=>emb(at(32,52,.6,PR.flag()),"xg"),cards:()=>emb(at(32,52,.86,PR.ticket()),"xb"),direct:()=>emb(at(32,54,.36,PR.proscenium())+at(32,52,.26,PR.curtain()),"xg"),
  grade:()=>emb(at(32,54,1.1,PR.rosette())),quiz:()=>emb(at(32,52,.86,PR.bell()),"xr")};
 ART.game={};for(const k in GM)ART.game[k]=GM[k]();
 /* the three doors on the title page: a print band across the top of each */
 const band=(b,g)=>print(300,120,(g||"")+b,{cls:"band",ratio:"xMidYMid slice"});
 ART.door={
  learn:band(at(150,124,1.25,PR.proscenium())+at(150,116,.8,PR.house())+at(150,118,.86,PR.curtain())+fig(46,118,.62,gent({w:1.35,bald:true}))+fig(258,118,.62,lady({young:true}),true),R("sk",0,0,300,120)+R("xk",0,110,300,10)),
  practise:band(at(70,104,1.6,PR.ticket())+at(150,106,1.5,PR.bell())+at(232,106,1.3,PR.clock())+TH("M30 70Q100 30 150 60T270 50",0),R("xb",0,0,300,120)+R("hk",0,84,300,36)),
  exam:band(R("xk",30,92,240,6)+at(130,92,1.3,PR.typewriter())+at(226,92,1.4,PR.tablelamp())+at(62,92,1.2,PR.notebook()),wallpaper(300,120))};
 /* the port glass for Where you are: the port rises with your progress (--lv, 0 to 1) */
 ART.glass=`<svg ${NS} class="lp pl-glass" viewBox="0 0 60 90" aria-hidden="true" focusable="false"><defs><clipPath id="lp-bowl"><path d="M10 6H50Q50 46 30 50Q10 46 10 6Z"/></clipPath></defs>`+
  `<g clip-path="url(#lp-bowl)"><rect class="xp" x="0" y="0" width="60" height="60" opacity=".35"/><rect class="xr pl-wine" x="0" y="6" width="60" height="46"/></g>`+
  `<path class="sk1" d="M10 6H50Q50 46 30 50Q10 46 10 6Z" style="stroke-width:2"/><path class="xk" d="M28.6 50H31.4V78L44 84V86H16V84L28.6 78Z"/><path class="sp" d="M15 12Q15 34 22 42" style="stroke-width:1.6"/></svg>`;
 /* the colophon's vignette: the house, a lamp, a long shadow */
 ART.colophon=print(240,96,R("sk",0,0,240,96)+moon(196,26,7)+R("xd",0,78,240,18)+at(120,80,.72,PR.house())+at(40,92,.58,PR.lamppost())+fig(150,92,.36,inspector({hat:true})),{cls:"colo",ratio:"xMidYMid slice"});
 /* a printer's headpiece for the catalogue: a double rule, the red thread knotted between two gas brackets, the lamp at the heart */
 ART.headpiece=`<svg ${NS} class="lp headpiece" viewBox="0 0 600 64" aria-hidden="true" focusable="false"><g class="lp-ink">`+P("xk","M40 6H560V7.4H40ZM40 56.6H560V58H40Z")+P("xk","M40 10H560V10.6H40ZM40 53.4H560V54H40Z")+
  `<path class="th an-th" pathLength="1" d="M70 32C110 12 150 52 190 32S250 12 270 32M330 32C350 52 410 12 450 32S510 52 530 32"/>`+[110,190,250,350,410,490].map((x,i)=>C("xr",x,32+(i%2?-9:9)*0,2.6)).join("")+
  at(56,44,.62,PR.lamppost?P("xk","M-2 0H2V-26H-2ZM-6 -26H6L4 -30H-4Z")+P("xg an-glow","M0 -40Q4 -34 0 -30Q-4 -34 0 -40Z"):"")+at(544,44,.62,P("xk","M-2 0H2V-26H-2ZM-6 -26H6L4 -30H-4Z")+P("xg an-glow","M0 -40Q4 -34 0 -30Q-4 -34 0 -40Z"))+
  C("gl an-glow",300,32,30)+E("xk",300,32,22,18)+E("xp",300,32,18.6,14.6)+at(300,44,.5,PR.tablelamp())+`</g></svg>`;
 /* the Inspector's hat, left on the peg */
 ART.hat=`<svg ${NS} class="lp" viewBox="-30 -30 60 40" aria-hidden="true" focusable="false"><g class="lp-ink">`+R("xd",-30,-28,60,4)+P("xk","M-2 -24H2V-14H-2Z")+P("xk","M-22 -2C-14 -6 14 -6 22 -2C23 -1.4 22.4 0 21 -.2C12 -3 -12 -3 -21 -.2C-22.4 0 -23 -1.4 -22 -2ZM-13 -3.6C-14 -9 -13.4 -15 -11 -18C-6 -16.4 -2 -20 2 -19.6C6 -19.2 10 -17.6 11.4 -16C13 -12 13 -7 12.6 -3.6Z")+K(-12.6,-7,0,-8.6,12.4,-7.4,.8)+`</g></svg>`;
 /* a 1945 election poster, as pasted on a hoarding: Labour's sun rising over new homes */
 ART.poster=print(200,280,R("xr",0,0,200,280)+at(100,170,1.5,PR.sun())+R("xk",0,170,200,110)+at(60,170,1.2,PR.terrace(3))+fig(150,262,.9,gent({hat:"bowler"}))+
  `<text x="100" y="40" text-anchor="middle" class="t-wm" style="font-size:30px">Let us face</text><text x="100" y="72" text-anchor="middle" class="t-wm" style="font-size:30px">the future</text><text x="100" y="204" text-anchor="middle" class="t-sub">Vote, 5 July 1945</text>`,{cls:"poster45"});
 ART.lamp=`<svg ${NS} class="lp" viewBox="-14 -44 28 46" aria-hidden="true" focusable="false">${PR.tablelamp()}</svg>`;
 ART.ednaCard=`<svg ${NS} class="lp" viewBox="0 0 64 80" aria-hidden="true" focusable="false"><rect class="xo" width="64" height="80" rx="3"/>${fig(26,76,.66,maid({}))}</svg>`;
 /* the 1945 poster maker's motifs: Labour and union emblems, redrawn in the house style (inked by the poster's palette) */
 const mot=(b)=>`<svg ${NS} class="lp motif" viewBox="0 0 200 160" aria-hidden="true" focusable="false">${b}</svg>`;
 ART.motif={
  sun:{name:"Rising sun",svg:mot(at(100,140,1.2,PR.sun())+R("xk",0,140,200,20)+at(100,140,.9,PR.terrace(5)))},
  door:{name:"Open door",svg:mot(at(100,150,1.9,PR.door(true))+at(100,138,1.05,crowd(3)))},
  roof:{name:"A roof for all",svg:mot(at(100,150,2.1,PR.roof()))},
  sticks:{name:"Bundle of sticks",svg:mot(at(100,150,2.6,PR.sticks()))},
  shuttle:{name:"Shuttle and rose",svg:mot(at(104,120,2,PR.shuttle()))},
  homes:{name:"Homes and trowel",svg:mot(at(84,150,1.5,PR.terrace(3))+at(160,150,1.6,PR.trowel()))},
  flag:{name:"Red flag",svg:mot(at(84,154,2.2,PR.flag())+at(100,154,1,crowd(5)))},
  ballot:{name:"Ballot box",svg:mot(at(100,150,3,PR.ballot()))},
  crowd:{name:"The people",svg:mot(at(100,156,1.7,crowd(6))+TH("M10 90Q100 50 190 90",0))}
 };
 ART.stage=stage();
 /* put the defs and the stage into the page (the look's own furniture) */
 try{const d=document.createElement("div");d.innerHTML=DEFS;document.body.appendChild(d.firstChild);
  const pr=document.querySelector(".proscenium");if(pr&&!pr.querySelector(".stage-svg"))pr.insertAdjacentHTML("afterbegin",ART.stage);
  const cb=document.querySelector(".col-band");if(cb&&!cb.firstChild)cb.innerHTML=ART.colophon;
  /* the curtain cord: pull it and Edna looks round the door (a secret, if the content has one for "cord") */
  document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest('[data-egg="cord"]');if(t){const r=document.documentElement;if(r.hasAttribute("data-cord"))r.removeAttribute("data-cord");else r.setAttribute("data-cord","")}
   const pd=e.target.closest&&e.target.closest('[data-egg="pendulum"]');if(pd)document.documentElement.toggleAttribute("data-pend")})}catch(e){}
})();
