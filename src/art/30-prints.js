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
   Gives ART.stage, the drawing-room banner (put into .proscenium at load), and ART.prints, the figures used by the scenes,
   the model stage and the games. The plates, covers and emblems are in 45-stamps.js and 46-plates.js. */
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
 PR.phone=()=>P("xk","M-10 0Q-9 -4 0 -4.6Q9 -4 10 0ZM-1.6 -4L1.6 -4L1.4 -32L-1.4 -32ZM-5.6 -40L5.6 -40L3.2 -32.4L-3.2 -32.4Z")+E("xk",0,-40.4,5.6,1.6)+P("xk","M1.4 -27L8 -27L8 -25.6L1.4 -25.6Z")+R("xk",6.6,-34,3.6,15,1.6)+P("sk1","M8.4 -19Q11 -10 4 -5");
 PR.glass=(full)=>P("xk","M-5 -20L5 -20Q5 -11 .8 -10L.8 -2L4 -.6L4 0L-4 0L-4 -.6L-.8 -2L-.8 -10Q-5 -11 -5 -20Z")+(full!==false?P("xr","M-4.4 -17L4.4 -17Q4 -11.6 0 -11.4Q-4 -11.6 -4.4 -17Z"):"");
 PR.coupe=()=>P("xk","M-9 -18L9 -18Q8 -12 .8 -11.4L.8 -2L4 -.6L4 0L-4 0L-4 -.6L-.8 -2L-.8 -11.4Q-8 -12 -9 -18Z")+P("xg","M-8 -17L8 -17Q7 -13.4 0 -13Q-7 -13.4 -8 -17Z")+C("xp",-2,-15,.6)+C("xp",3,-15.6,.5);
 PR.ship=()=>P("xk","M-46 -8L46 -8L38 4L-40 4Z")+R("xp",-38,-18,74,10)+R("xk",-34,-16,70,1.2)+P("sk1","M-34 -12H36")+
  [-20,-4,12,28].map((x,i)=>R(i===3?"xk":"xr",x-3,-34,6,16)+R("xk",x-3,-34,6,3)).join("")+P("sk1","M-44 -9L-30 -40L30 -40L44 -9");
 PR.chair=()=>P("xk","M-12 -40Q-12 -54 0 -54Q12 -54 12 -40L12 -22L-12 -22Z")+P("xd","M-8 -40Q-8 -50 0 -50Q8 -50 8 -40L8 -26L-8 -26Z")+R("xk",-14,-24,28,4)+P("xk","M-13 -20L-11 -20L-12 0L-14 0ZM11 -20L13 -20L14 0L12 0Z");
 PR.clock=()=>C("xk",0,-22,22)+C("xp",0,-22,18.4)+[...Array(12)].map((_,i)=>{const a=i*Math.PI/6;return C("xk",Math.sin(a)*15,-22-Math.cos(a)*15,1)}).join("")+P("hands sk1","M0 -22L0 -34M0 -22L8 -20");
 PR.candle=()=>R("xk",-12,-20,24,2.4)+R("xk",-1,-20,2,20)+P("xk","M-8 0L8 0L5 -3L-5 -3Z")+[-10,0,10].map(x=>R("xp",x-1.4,-30,2.8,10)+P("xg an-glow",`M${x} -36Q${x+2.4} -32 ${x} -30Q${x-2.4} -32 ${x} -36Z`)).join("");

 /* one thing on the dinner table for the page in front of you (src/features/room.js): each sits on y 0, about 40 wide */
 const TB={
  ring:P("xk","M-15 0V-9H15V0Z")+P("xr","M-13 -9Q0 -15 13 -9Z")+P("xk","M-15 -10L-12 -27H12L15 -10L12 -11L10 -25H-10L-12 -11Z")+P("xr","M-10 -25H10L12 -11H-12Z")+`<circle class="sg" cx="0" cy="-13.5" r="5.5" stroke-width="2"/>`+P("xp tb-lit","M0 -23.5L3.4 -20L0 -16.5L-3.4 -20Z"),
  cigar:P("xg","M-17 0Q-15 -7 -11 -7H11Q15 -7 17 0Z")+P("xk","M-6 -11.5L17 -17L18 -13.2L-5 -7.6Z")+P("xr tb-lit","M17 -17L20.6 -17.6L21.4 -14L18 -13.2Z")+`<path class="sp tb-smoke" d="M21 -19C15 -25 27 -29 21 -36S26 -45 21 -52" fill="none" stroke-width="1.8"/>`,
  minutes:P("xk","M-20 0V-5Q-20 -9 -16 -9H20V0Z")+R("xp",-17,-7,36,5)+P("xr","M-20 -9L-14 -14H20L20 -9Z")+R("xg",-4,-13,12,2.4)+P("xr","M8 0V6L11 3.6L14 6V0Z"),
  whisky:P("xk","M-9 0L-10.5 -21H10.5L9 0Z")+P("xp","M-8.8 -19H8.8L8.2 -13H-8.2Z")+P("xg tb-lit","M-8.2 -12H8.2L7.4 -2H-7.4Z")+P("xk","M15 0L14 -10L22 -11.5L21 -1Z"),
  keys:`<path class="sk1" style="stroke-width:3.4" d="M-19 -13a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/><path class="sg" style="stroke-width:1.8" d="M-19 -13a6 6 0 1 0 12 0a6 6 0 1 0 -12 0"/>`+
   G("rotate(-9 -8 -11)",P("xk","M-8 -13.6H21V-2.4H16.4V-6H13V-3.4H8.6V-8.6H-8Z")+P("xg","M-7 -12.4H19.8V-3.6H17.6V-7.2H11.8V-4.6H9.8V-9.8H-7Z"))+G("rotate(34 -12 -7)",P("xk","M-12 -9H13V1H8.6V-2.6H5.6V-.4H1.4V-4.4H-12Z")+P("xg","M-11 -7.8H11.8V-.2H9.8V-3.8H4.4V-1.6H2.6V-5.6H-11Z")),
  diary:P("xk","M-20 -1Q-10 -8 0 -2Q10 -8 20 -1V2Q10 -4 0 1.5Q-10 -4 -20 2Z")+P("xp","M-18 -3Q-10 -11 0 -5V-1Q-10 -7 -18 -.6ZM18 -3Q10 -11 0 -5V-1Q10 -7 18 -.6Z")+P("sk1","M-14 -5.4Q-9 -8.4 -4 -6M14 -5.4Q9 -8.4 4 -6",'')+P("xr tb-lit","M2 -4L6 5L8 2.6L11 4L6 -5.6Z"),
  paper:P("xp","M-22 0L-14 -9H16L10 0Z")+P("sk1","M-13 -6.5H10M-15 -4H4")+P("xr tb-lit","M4 -3L21 -27L24.4 -25L8 -1L3 1Z")+P("xk","M4 -3L8 -1L3 1Z"),
  cards:G("rotate(-22 0 0)",R("xp",-7,-24,14,22,1.5)+R("sk1",-7,-24,14,22,1.5)+P("xr","M0 -18L3.6 -13L0 -8L-3.6 -13Z"))+G("rotate(2 0 0)",R("xp",-7,-25,14,22,1.5)+R("sk1",-7,-25,14,22,1.5)+P("xk","M0 -19Q5 -14 4 -11.5Q2 -9 .7 -11L1.6 -7H-1.6L-.7 -11Q-2 -9 -4 -11.5Q-5 -14 0 -19Z"))+G("rotate(26 0 0)",R("xr",-7,-24,14,22,1.5)+R("sk1",-7,-24,14,22,1.5)+R("sp",-4.6,-21.6,9.2,17.2)),
  news:P("xp","M-22 0L-15 -12H20L15 0Z")+P("xk","M-13 -10.5H16L15.2 -8H-14.4Z")+P("sk1","M-15 -6H0M-16 -3.6H-1M3 -6H13.5M2.4 -3.6H12.6")+P("xk","M-22 0H15L15.6 2.4H-22Z"),
  glass:`<circle class="sk1" cx="-6" cy="-13" r="10" stroke-width="3" style="stroke-width:3"/>`+C("xp tb-lit",-6,-13,8)+P("xk","M1 -7L20 -1.6L19 1.6L-1 -3.6Z"),
  bell:P("xg","M-13 0Q-13 -16 0 -16T13 0Z")+R("xk",-15,-1,30,3)+C("xk",0,-18,2.6)+P("xp tb-lit","M-9 -4Q-8 -11 -3 -13Q-6 -8 -6 -4Z")
 };
 const moon=(x,y,r)=>P("xp moon",`M${x} ${y-r}A${r} ${r} 0 1 0 ${x} ${y+r}A${r*.74} ${r} 0 1 1 ${x} ${y-r}Z`);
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
   P("xk","M506 128H674V133H506ZM510 133H670L668 150Q590 156 512 150Z")+R("xp",560,128,60,6)+R("xk",520,150,5,16)+R("xk",655,150,5,16)+at(590,128,.9,PR.candle())+G("",at(552,128,.7,PR.coupe()),"st-cp")+at(628,128,.7,PR.coupe()),"st-table")+
  /* the thing for this page, in front of the table's edge light: only the one named in html[data-room] shows */
  `<g class="st-room" data-act="roomSay"><circle class="gl st-pool" cx="536" cy="108" r="58"/>${Object.entries(TB).map(([k,d])=>`<g class="st-tb tb-${k}">${at(536,128,1.35,d)}</g>`).join("")}<rect x="504" y="78" width="64" height="52" fill="transparent"/></g>`+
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
 /* the figures and the paper, for the picture files that come after this one */
 ART.prints={gent,lady,inspector,youth,maid,crowd,absent,print};
 ART.stage=stage();
 /* put the defs and the stage into the page (the look's own furniture) */
 try{const d=document.createElement("div");d.innerHTML=DEFS;document.body.appendChild(d.firstChild);
  const pr=document.querySelector(".proscenium");if(pr&&!pr.querySelector(".stage-svg"))pr.insertAdjacentHTML("afterbegin",ART.stage);
  /* the curtain cord: pull it and Edna looks round the door (a secret, if the content has one for "cord") */
  document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest('[data-egg="cord"]');if(t){const r=document.documentElement;if(r.hasAttribute("data-cord"))r.removeAttribute("data-cord");else r.setAttribute("data-cord","")}
   const pd=e.target.closest&&e.target.closest('[data-egg="pendulum"]');if(pd)document.documentElement.toggleAttribute("data-pend")})}catch(e){}
})();
