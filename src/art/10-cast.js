/* THE CAST: cut-paper Edwardian silhouettes on oval mounts (ART.person). Hand-drawn profile paths, one prop each.
   Drawn facing left in a 120 x 150 box; Sybil, Gerald and the Inspector are turned to face right, so the family
   faces the Inspector across the table. Classes, styled in src/styles/50-cast.css:
   .m-fr gilt frame, .m-bg cream mount, .m-ln inner line, .cut the black paper, .neg a cut-away (shows the mount),
   .acc the one touch of colour (port, a ring, a whisky), and a class on each prop for its hover life. */
(()=>{
 const R=n=>Math.round(n*10)/10;
 /* the mount: {{name}} is filled in by the engine */
 const M=(id,label,body,flip)=>`<svg viewBox="0 0 120 150" class="sil sil-${id}" role="img" aria-label="${label}"><ellipse class="m-fr" cx="60" cy="75" rx="57" ry="72"/><ellipse class="m-bg" cx="60" cy="75" rx="53.5" ry="68.5"/><ellipse class="m-ln" cx="60" cy="75" rx="50.5" ry="65.5"/><path class="m-nail" d="M57 2.6h6l-3 4.4z"/><g class="cut" transform="${flip?"matrix(-1.06 0 0 1.06 123.6 -7.9)":"matrix(1.06 0 0 1.06 -3.6 -7.9)"}">${body}</g></svg>`;
 /* the bust ends in the classic curved cut */
 const BASE=" Q60 136 30 126Z";
 /* an ostrich plume: a curling spine, the outer edge scalloped into soft barbs, computed so it looks cut, not drawn */
 const plume=(x0,y0,cx,cy,x1,y1,w,k,cls)=>{const N=48,o=[],n=[];
  for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1,dx=2*u*(cx-x0)+2*t*(x1-cx),dy=2*u*(cy-y0)+2*t*(y1-cy),l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,
   taper=Math.pow(Math.sin(Math.PI*Math.min(1,t*1.15+.04)),.7),out=w*taper*(.72+.28*Math.abs(Math.sin(t*Math.PI*k))),inn=w*taper*.45;
   o.push(R(x+nx*out)+" "+R(y+ny*out));n.unshift(R(x-nx*inn)+" "+R(y-ny*inn))}
  return `<path class="${cls||"plume"}" d="M${o.join("L")}L${n.join("L")}Z"/>`};

 /* Arthur Birling: heavy, portentous, walrus moustache, white tie, the port glass raised to the toast */
 const birling=
  `<path d="M30 126C30 116 33 106 40 100C44 97 47 95.5 48.5 93.5L51 90.6C52 89 52.4 87 51.6 85.2C49.2 84.6 46.2 83.6 44.6 81.6C42.6 80.6 41.6 78.6 42 76.6C41.4 75.4 41.8 74.3 42.8 74.1L42.4 73.3C40.4 73.4 38.4 72 39.2 70.2C39.8 69 41.2 68.6 42.2 68.6C41.6 68 40.6 67.6 39.6 67.3C37.4 66.8 36.2 65.4 37 63.8C38.2 61.4 40 58.4 41.2 55.4C41.7 54 41.6 52.9 41 51.8C40.6 48 41.2 44 42.8 40.6C45 35 51 31.4 58.6 30.8C67.6 30.2 75.4 33.4 79.2 39.4C82.4 44.4 83 51.6 81.6 57.6C80.6 61.6 78.8 64.6 78.8 68.6C79 73.6 79.6 78.6 81.4 82.4C86.6 87.6 94 91 98 96C101.6 100.6 99 114 90 126${BASE}"/>`+
  `<path class="neg" d="M49.4 95.2C52 93.8 55 94.4 57 96.4L52.6 118C47.4 113 45.6 104 49.4 95.2Z"/><path class="neg" d="M50.4 89.4L53.6 87.6L54.4 91.6Z"/><path d="M48.6 91.2L52.6 93.4L56.4 91L56.2 95.6L52.6 94.2L48.8 96Z"/>`+
  `<path d="M41 108C37 104.4 33 101.4 30 99C27.6 98.6 25 98 24.6 96.4C24 95.6 24.4 94.8 25 94.6C24.4 93.8 24.8 92.8 25.6 92.6C25.6 91.8 26.6 91.2 27.6 91.6L30.2 92C31.6 91.4 32.8 92 32.4 93C35 94.6 38 97 41.6 100.4Z"/>`+
  `<g class="p-glass"><rect x="27.3" y="84.4" width="1.5" height="9.2"/><path d="M22.6 76.8H33.4C33.4 81 31.4 84.8 28 85C24.6 84.8 22.6 81 22.6 76.8Z"/><path class="acc" d="M23.7 79H32.3C31.9 81.8 30.4 83.6 28 83.8C25.6 83.6 24.1 81.8 23.7 79Z"/><path class="neg" d="M24.4 77.6h1.2v1h-1.2z"/></g>`;

 /* Sybil Birling: upswept hair under a broad hat, ostrich plumes, high lace collar, a straight cold profile */
 const sybil=
  `<path d="M30 126C28 116 30 106 38 101C42 98.5 46 97 48 94C49 90 49.6 86 49.4 83C48 82.4 46 81.6 44.8 80.4C43.4 79.2 43 77.4 43.6 76.2C43 75.4 43.2 74.4 44 74.2L43.6 73.6C42.8 73.4 42.6 72.4 43.2 71.8C43 71.2 42.2 70.8 41.6 70.6C40 70.2 39.6 69 40.2 68C41.2 66 42.6 63.6 43.4 61C43.6 60 43.4 59 43 58.4C42.6 56 43 53.4 44 51C41 49 40 46.6 41.6 44.2L27.6 41.6C25.8 41.2 26 39 28.2 38.6L40.2 37.4C42 30.6 50 26.4 60 26.2C68 26.2 74 29 76.2 34.2L95 37.4C97.4 38 97.6 40.4 95.6 41C88 43 82 44.4 78.4 45.4C80.6 49.6 82 54.4 80.6 59C79.4 63 76.4 65.8 74 68C72.4 72 72.4 77 73.6 81C78 86 88 90 94 96C98.6 101 98 114 90 126${BASE}"/>`+
  `<path class="gold" d="M44.8 88.4C46.6 89 48.4 89 49.8 88.6L49.9 90.2C48.4 90.6 46.6 90.6 44.9 90Z"/>`+
  `<path class="neg" d="M41 39.6C52 38.6 66 38.4 78 39.6L77.6 41.4C66 40.4 52 40.6 41.2 41.4Z"/>`+
  plume(57,33,61,17,84,20,5.4,16,"plume")+plume(66,33,90,22,97,38,4.4,14,"plume plume-2");

 /* Sheila Birling: a Gibson-girl pompadour and bun, bare shoulders, her hand raised to look at the ring */
 const sheila=
  `<path d="M30 126C29 117 31 108 37 103C41 100 45 98.6 47.4 96C48.6 92 49 87 48.4 83.4C47 82.6 45.2 81.8 44.2 80.6C42.8 79.4 42.4 77.6 43 76.6C42.2 76 42.2 74.8 43.2 74.4L42.8 73.8C42 73.6 41.8 72.6 42.6 72C42.6 71.4 42 71.2 41.4 71C40.2 70.8 39.4 70 39.8 69C40.4 67.6 41.8 65.6 42.6 63C42.9 62 42.8 61 42.4 60.4C42 57.6 42.4 55 43.2 52.8C40 51 38.6 47 40.4 43C42.6 37 50 32.6 58 32.4C66 32 72 34.4 76 38C78 34 84 33.6 86 37.6C88 41.6 86 46 82 47C83.6 51 82.6 56.4 79.4 59.6C76.8 62 75.2 64.4 74.6 67.6C74 72 74.4 77.6 76 82C80 86.6 88 90 94 95.4C98.4 100 98 114 90 126${BASE}"/>`+
  `<path class="neg" d="M47 39.4C52 36.4 58 35.6 63 36.6C57.6 36.8 52.4 38.2 48.4 40.8Z"/>`+
  `<path d="M40.6 110.4C36.6 106.6 31 104 27 103.4C24.6 103 22.4 102.4 21.2 101.2C20.4 100.4 20.6 99.4 21.6 99.4C24.6 99.8 28 99.6 30.6 99.2C31.2 97.6 32.4 96.6 33.4 97C34 97.6 33.6 99 33.4 99.8C36.6 100 39.4 100.4 41.8 101.8Z"/>`+
  `<g class="p-ring"><circle class="gold ring-in" cx="26" cy="96.4" r="2.5" fill="none" stroke-width="1.2"/><path class="gold" d="M24.6 93.6l1.4-2.1 1.4 2.1-1.4 1.3z"/><path class="glint" d="M20.6 88.6l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></g>`;

 /* Gerald Croft: the easy man-about-town, slick side parting, a neat moustache, the ring case held open */
 const gerald=
  `<path d="M30 126C30 115 34 105 41 100.4C44.6 98 47 96.4 48.4 94C50.4 91.6 51.2 89 50.8 86.6C49 85.6 46.6 84.4 45.2 82.6C43.8 81.6 43 80.2 43.2 78.2C43.2 77.4 43 76.6 43.8 76.2C43.2 75.4 43.4 74.6 44.2 74.4L43.8 73.8C42.6 73.6 42.4 72.6 43 72C42.6 71.4 41.8 71.2 41.2 71C39.6 70.6 38.8 69.4 39.4 68.2C40.4 66 41.8 63 42.6 60C42.9 59 42.8 58 42.2 57.2C41.8 54 42.2 50.4 43.4 47.6C43.4 44 44.6 40.4 47.4 38C52 34 59 33 66 33.8C73 34.6 78.6 38.4 80.6 44C82.6 49.6 82.4 56 80.6 61C79.4 64.4 78.6 67.6 78.8 71C79 75.6 79.6 79.6 81 83C85.6 88 93 91 98 96C102 101 99 114 90 126${BASE}"/>`+
  `<path class="neg" d="M48.6 38.6C54 36.4 60 35.8 66 36.4C60 37 53.8 38.4 49.6 40.6Z"/><path class="neg" d="M50.2 95C52.8 93.8 55.6 94.4 57.4 96.4L53.4 117C48.6 112 47 103 50.2 95Z"/><path class="neg" d="M50 88.8L53 87L53.8 91Z"/><path d="M48.8 90.6L52.6 92.6L56.2 90.4L56 94.8L52.6 93.4L49 95Z"/>`+
  `<path d="M40.6 110.4C36.6 106.4 30.6 103.6 26.4 103.2C24.2 103 22.4 102.2 22.6 100.6L34 99.2C37.4 99 39.8 100 41.6 101.8Z"/>`+
  `<g class="p-case"><path d="M21.2 94.2H33.8V99.8C33.8 100.6 33.2 101 32.4 101H22.6C21.8 101 21.2 100.6 21.2 99.8Z"/><path class="lid" d="M33.8 94.2L31 94.2L34 85.4C34.3 84.6 35 84.4 35.6 84.8L37.2 85.6Z"/><circle class="gold ring-in" cx="27.4" cy="91.6" r="2.6" fill="none" stroke-width="1.2"/><path class="gold" d="M26 88.6l1.4-2 1.4 2-1.4 1.2z"/><path class="glint" d="M22 85l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"/></g>`;

 /* Eric Birling: floppy fringe, a weak chin, the slouch, the tie a little loose, a tumbler on its way up */
 const eric=
  `<path d="M30 126C31 116 35 108 41 104C44 102 46.4 100 47.4 97.4C48.8 94 49.4 90.6 48.8 88C47 87.4 45 86.6 44 85.2C42.8 84.2 42.6 82.6 43.2 81.6C42.4 81 42.4 80 43.2 79.6L42.8 79C42 78.8 41.8 77.8 42.4 77.2C42.2 76.6 41.4 76.4 40.8 76.2C39 75.8 38 74.6 38.6 73.4C39.6 71 40.8 68.4 41.4 65.6C41.7 64.6 41.6 63.6 41 63C40.4 60.6 40.6 58 41.4 56C39 55.4 37 54.6 36.6 52.6C38.4 52.4 39.4 51.6 39.6 50.4C39.6 46 42.6 41 48 38.6C54 36 62 35.6 69 37.2C76 39 80.4 44 81.4 50C82.2 54.6 81.8 59 80 63.2C78.6 66.6 77.6 70 77.8 74C78 78.6 78.6 82.4 80.4 86C85 90.6 92 93.6 96 98C99.6 102.4 98 115 90 126${BASE}"/>`+
  `<path d="M74.6 40.8C77.4 39.4 80.6 40 82.4 42.4C80 41.8 78 42.4 77 44Z"/><path d="M42 47.6C40.4 45.6 40.6 43 42.2 41.2C42.2 43.4 43.2 45 44.8 46Z"/>`+
  `<path class="neg" d="M49.6 98.4C52 97.4 54.6 97.8 56.6 99.4L53 118C49 113.4 47.4 105 49.6 98.4Z"/><path class="neg" d="M48.6 91.6L51.6 90L52.2 94Z"/><path d="M48.4 94.6L52.2 97.6L55.2 93.6L55.8 98.8L52.4 98.2L49.2 99.4Z" transform="rotate(14 52 96.6)"/>`+
  `<path d="M40.6 112.4C36.4 108.4 31.4 104 29.6 100.2C28.8 98.6 28.8 96.6 30 95.6L36.4 95.6C38.6 97.4 40.6 100 42.2 102.6Z"/>`+
  `<g class="p-tumbler"><path d="M27.8 85.6H37L36.2 97.6H28.6Z"/><path class="whisky" d="M28.6 91.4H36.2L35.8 96.8H29Z"/><path class="neg" d="M29.2 86.8h1v9h-1z"/></g>`;

 /* the Inspector: massive, purposeful, a homburg's curled brim, the coat collar up, holding the photograph to you */
 const inspector=
  `<path d="M26 126C24 112 28 100 38 95C42 93 45 91 46.4 88.4C47.4 86.4 48 85 47.6 83.4C45.6 82.6 44 81.6 43.2 80C42.4 78.6 42.2 77 42.8 75.8C42.2 75 42.4 74 43.2 73.8L42.8 73.2C42 73 41.8 72 42.4 71.4C42 70.8 41 70.6 40.4 70.4C38.4 70 37.2 68.8 37.8 67.4C38.8 64.8 40.6 62 41.6 59.2C42 58.2 41.8 57.2 41.2 56.6C41 54.6 41.4 53 42 51.6L34.6 51C32.8 50.8 32.6 49 34.4 48.6C38 48.2 41.4 48 44 47.8L45.6 38C46 34 48 31.6 52 31C56 30.6 58.4 32.6 60.6 32.6C62.8 32.6 66 30.6 70 31C74 31.4 76 34 76.4 38L77.6 47.6C80.6 47.8 84 48 86.6 48.6C88.6 49 88.6 51 86.6 51.2C84 51.2 82 51.4 80.4 52C81 56 80.6 60 79.4 63.6C78.6 66.6 78.8 70 79.6 73L82.4 72C84 76 84.2 80 83.6 84C90 88 97 92 100 98C103 104 100 116 92 126Q59 136 26 126Z"/>`+
  `<path class="neg" d="M45.2 45.4C55 44.6 67 44.6 77.2 45.4L77.3 46.4C67 45.8 55 45.8 45.1 46.4Z"/><path class="neg" d="M48.6 90L52 86.4L50.4 96.8Z"/>`+
  `<g class="p-photo"><g class="ph-card"><rect class="sepia" x="13" y="58.6" width="18.4" height="24" rx=".8" transform="rotate(-7 22 70.6)"/><g class="ph-front"><ellipse class="neg" cx="22" cy="69.6" rx="5.6" ry="7.4" transform="rotate(-7 22 70.6)"/></g><g class="ph-back"><path class="neg" d="M16.4 64.2l9.6-1.2.1.8-9.6 1.2zM16.8 67.6l7.4-.9.1.8-7.4.9zM17.2 71l9-1.1.1.8-9 1.1z"/></g></g></g>`+
  `<path d="M41 104C37.6 100.4 34.4 94.6 32.4 89.8C31.2 87.6 30.6 85.2 31.4 83.4C32.4 81.8 34.6 82 35.8 83.6C37.4 86 39 90.6 40.4 93.6C41.2 96.4 42.2 98.6 43.4 100.6ZM31.6 84.6C30.2 83.6 29.2 81.6 29.8 80.2C30.4 79.2 31.8 79.4 32.2 80.6L33.4 83.2Z"/>`;

 /* Edna: the frilled cap and its streamer, her hair in a bun, a white collar and apron strap, the tray */
 const edna=
  `<path d="M30 126C29 116 32 107 38 102.4C42 99.6 45.4 97.6 47 95C48.4 92 48.8 88.4 48.2 85.4C46.8 84.6 45 83.6 44 82.4C42.8 81.4 42.4 79.6 43 78.6C42.4 78 42.4 77 43.2 76.6L42.8 76C42 75.8 41.8 74.8 42.4 74.2C42.2 73.6 41.4 73.4 40.8 73.2C39.4 73 38.8 72 39.4 71C40.4 69.4 41.6 67.4 42.2 65C42.5 64 42.4 63 41.8 62.4C41.4 60 41.8 57.4 42.6 55.4C41.6 54 41.4 52 42.6 50.4C40.2 50.2 39.4 47.6 41.2 46.4C39.6 44.6 40.8 42 43 42.2C42.6 39.8 44.8 38.2 46.8 39.2C47.4 36.8 50.2 36.2 51.6 37.8C52.8 35.8 55.8 35.8 56.8 37.8C58.2 36.4 60.6 37 61 39C64 38.4 70 40 74 43.6C79 42.8 84 45.4 84 50C84 54.6 80 57 77 56.6C78 59.6 77 63 75.6 65.4C74.6 68 74.4 71.4 75 74.6C75.6 78.4 76.4 81.4 78 84C83 88.6 90 91.6 94 96C98 101 98 114 90 126${BASE}"/>`+
  `<path d="M76.4 46C80.4 54 82.4 62 85 70.4L87.2 69.6C84.6 61 82.6 53 78.8 45Z"/>`+
  `<path class="neg" d="M44.6 88.6C46.4 89.4 48.2 89.4 49.6 88.8L49.6 91.6C48.4 93.8 46.4 94.4 44.4 93.6C45.4 92 45.4 90.2 44.6 88.6Z"/><path class="neg" d="M42.6 108.4C47.6 106.8 53 106.6 57.6 107.4L58 130.8C51.6 130.4 45 129.4 39.4 128C39.6 120.4 40.8 113.6 42.6 108.4Z"/><path class="neg" d="M55.6 107.6L58.8 108L73 91.6L70 91Z"/><path class="neg" d="M47 43.4C51 41.2 56.4 40.4 61 41.2L60.8 42.6C56.4 42 51.4 42.8 47.6 44.8Z"/>`+
  `<path d="M38.4 106.4C34.6 103 31 99.4 28.6 96L36.8 95.4C38.8 97.6 40.8 100 42.4 102.6Z"/>`+
  `<g class="p-tray"><path d="M9.4 92.6H42.4L42 95.6H9.8Z"/><path d="M9.4 92.6L8 89.8L9.6 89.6L11 92.6ZM42.4 92.6L43.8 89.8L42.2 89.6L40.8 92.6Z"/><path d="M15.6 92.6V89.6h.9v3ZM13.6 85.6h4.9c0 2.4-1 4-2.45 4s-2.45-1.6-2.45-4ZM14.2 92.6h3.7v-.6h-3.7ZM27.4 92.6V89.6h.9v3ZM25.4 85.6h4.9c0 2.4-1 4-2.45 4s-2.45-1.6-2.45-4ZM26 92.6h3.7v-.6H26Z"/></g>`;

 /* Eva Smith: no silhouette. Someone has cut her out: only the dotted line where she was */
 const eva=
  `<path class="eva-cut" d="M30 126C29 117 31 108 37 103C41 100 45 98.6 47.4 96C48.6 92 49 87 48.4 83.4C47 82.6 45.2 81.8 44.2 80.6C42.8 79.4 42.4 77.6 43 76.6C42.2 76 42.2 74.8 43.2 74.4L42.8 73.8C42 73.6 41.8 72.6 42.6 72C42.6 71.4 42 71.2 41.4 71C40.2 70.8 39.4 70 39.8 69C40.4 67.6 41.8 65.6 42.6 63C42.9 62 42.8 61 42.4 60.4C42 57.6 42.4 55 43.2 52.8C41.4 50.4 41.2 46.4 43 43.4C45.6 39 51 36.4 58 36.2C66 36 72.6 38.6 76.4 43.4C79.6 47.6 80.6 53 79.4 57.6C78.4 61.4 75.6 64 74.6 67.6C74 72 74.4 77.6 76 82C80 86.6 88 90 94 95.4C98.4 100 98 114 90 126Q60 136 30 126Z"/>`+
  `<path class="eva-q" d="M58.4 64.6c0-3.4 2.6-5.4 5.4-5.4s5 1.8 5 4.6c0 3.6-4.4 4-4.4 7.6v1.2M64.4 77.4v.4" fill="none" stroke-width="1.6" stroke-linecap="round"/>`;

 /* anyone else: a plain Edwardian head */
 const anyone=
  `<path d="M30 126C30 116 33 106 40 100.4C44 97.6 47 96 48.4 93.6C50 91 50.6 88.4 50.2 86.2C48.4 85.4 46.2 84.4 45 82.6C43.6 81.6 43 80 43.4 78.4C42.8 77.6 43 76.6 43.8 76.4L43.4 75.8C42.4 75.6 42.2 74.6 42.8 74C42.4 73.4 41.6 73.2 41 73C39.4 72.6 38.6 71.4 39.2 70.2C40.2 68 41.6 65 42.4 62C42.7 61 42.6 60 42 59.2C41.6 56 42 52.4 43.2 49.6C44 42 50.6 36 59 35.4C68 34.8 77 39.6 80.2 47.6C82.4 53 82.2 58.6 80.4 63C79.2 66.4 78.6 69.6 78.8 73C79 77.6 79.6 81.6 81 85C85.6 89.6 93 92.4 97 97C101 101.6 99 114 90 126${BASE}"/>`;

 Object.assign(ART.person,{
  birling:M("birling","Cut-paper silhouette of {{name}}, raising a glass of port",birling),
  sybil:M("sybil","Cut-paper silhouette of {{name}} in a feathered hat",sybil,true),
  sheila:M("sheila","Cut-paper silhouette of {{name}}, looking at her engagement ring",sheila),
  gerald:M("gerald","Cut-paper silhouette of {{name}}, holding the open ring case",gerald,true),
  eric:M("eric","Cut-paper silhouette of {{name}}, with a glass in his hand",eric),
  inspector:M("inspector","Cut-paper silhouette of {{name}} in a hat, holding up the photograph",inspector,true),
  edna:M("edna","Cut-paper silhouette of {{name}} in a maid’s cap, carrying a tray",edna),
  eva:M("eva","An empty mount: the outline where {{name}} should be, cut out",eva),
  _:M("other","Cut-paper silhouette of {{name}}",anyone)
 });
})();
