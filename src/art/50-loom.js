/* THE EVIDENCE BOARD: ART.loom (the slot keeps its old name). After Daisy's references of red thread and linked figures, and her
   brief of an investigation: a cork board in the Inspector's office. A photograph of each person is pinned to the cork, with a
   typed first name; Eva Smith's is in the middle and holds only an outline, because she never appears. Red string runs from each of
   the five who had a part to Eva's pin, with a numbered tag in the order it happened (Birling, Sheila, Gerald, Eric, Sybil). The
   Inspector's photograph is joined to hers by a looser, dotted thread; Edna's is pinned to the edge with no string at all.
   A magnifying glass and a fingerprint lie on the board. Every photograph is <g class="lm-p" data-who="<id>">, every string
   <path class="lm-t" data-who="<id>">, every label <text class="lm-n" data-who="<id>">, so the engine can light one person up
   (figure.loom-art[data-hl="<id>"]). 640 x 440; colours from tokens, styled in src/styles/50-cast.css. */
(()=>{
 const R=n=>Math.round(n*10)/10;
 /* id, centre x, centre y, tilt, scale, label, order it happened */
 const BOARD=[["inspector",320,82,-2,1,"Inspector",0],["birling",96,90,-4,1,"Arthur",1],["sheila",544,90,3,1,"Sheila",2],
  ["gerald",96,352,3,1,"Gerald",3],["eric",544,352,-3,1,"Eric",4],["sybil",412,356,2,1,"Sybil",5],
  ["edna",226,362,-6,.8,"Edna",0],["eva",320,226,0,1,"Eva",0]];
 /* where a pin goes: the middle of the photograph's top edge, turned and scaled with the photograph */
 const pinAt=(x,y,t,sc,dy)=>{const a=t*Math.PI/180,ly=dy*sc;return [R(x-ly*Math.sin(a)),R(y+ly*Math.cos(a))]};
 /* each numbered tag sits on the string, clear of the photographs */
 const TAGAT={birling:.42,sheila:.42,gerald:.42,eric:.42,sybil:.24};
 /* a head and shoulders, bottom edge on y0, in the person's colour; hats and hair by person */
 const bust=(x,y0,who)=>{const hy=y0-42,r=15;
  let s=`<path d="M${x-38} ${y0}Q${x-37} ${y0-24} ${x-14} ${y0-26}H${x+14}Q${x+37} ${y0-24} ${x+38} ${y0}Z"/><path d="M${x-6} ${hy+10}h12v10h-12z"/><circle cx="${x}" cy="${hy}" r="${r}"/>`;
  if(who==="inspector")s+=`<ellipse cx="${x}" cy="${hy-11}" rx="25" ry="4.2"/><path d="M${x-14} ${hy-11}v-12q14 -8 28 0v12z"/>`;
  else if(who==="sybil")s+=`<ellipse cx="${x}" cy="${hy-12}" rx="27" ry="5"/><path d="M${x-15} ${hy-12}q0 -14 15 -14t15 14z"/><path d="M${x+8} ${hy-24}c14 -18 34 -10 32 6c-8 -10 -18 -12 -32 -6z"/>`;
  else if(who==="sheila"||who==="eva")s+=`<circle cx="${x}" cy="${hy-17}" r="8"/><path d="M${x-17} ${hy+3}q-3 -21 17 -21q20 0 17 21q-6 -12 -17 -12q-11 0 -17 12z"/>`;
  else if(who==="edna")s+=`<path d="M${x-16} ${hy-8}q16 -16 32 0l-3 4q-13 -9 -26 0z"/>${[-12,-6,0,6,12].map(k=>`<circle cx="${x+k}" cy="${hy-14+Math.abs(k)/3}" r="3.2"/>`).join("")}`;
  else if(who==="birling")s+=`<path d="M${x-15} ${hy-2}q1 -14 15 -14q14 0 15 14q-5 -8 -15 -8q-10 0 -15 8z"/><path d="M${x+12} ${y0-30}l16 -3l1 3l-16 3z"/>`;
  else s+=`<path d="M${x-16} ${hy}q0 -17 16 -17q16 0 16 17q-7 -12 -20 -10q-6 1 -12 10z"/>`;
  return s};
 /* the person's own cameo silhouette (src/art/10-cast.js), cropped to head and shoulders to fill the photograph */
 const cameo=(id,x,y,w,h)=>{const c=ART.person&&ART.person[id];if(!c)return "";const a=c.indexOf('<g class="cut"'),b=c.lastIndexOf("</svg>");if(a<0||b<a)return "";
  return `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="16 44 88 82" preserveAspectRatio="xMidYMax slice" overflow="hidden">${c.slice(a,b)}</svg>`};
 /* deterministic cork speckle */
 let seed=7;const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
 const cork=Array.from({length:240},()=>`<circle cx="${R(18+rnd()*604)}" cy="${R(18+rnd()*404)}" r="${R(.8+rnd()*1.8)}"/>`).join("");
 const pin={},photos=[],labels=[];
 BOARD.forEach(([id,x,y,t,sc,lab])=>{
  const w=104,h=124,top=y-h/2,in0=top+6,inH=86;pin[id]=pinAt(x,y,t,sc,-h/2+5);
  const sil=cameo(id,x-w/2+6,in0,w-12,inH)||bust(x,in0+inH,id);
  photos.push(`<g class="lm-p${id==="eva"?" lm-eva":""}" data-who="${id}" transform="rotate(${t} ${x} ${y}) translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})">`+
   `<rect class="lm-card" x="${x-w/2}" y="${top}" width="${w}" height="${h}"/><rect class="lm-in" x="${x-w/2+6}" y="${in0}" width="${w-12}" height="${inH}"/>`+
   `<g class="lm-sil">${sil}</g>`+(id==="eva"?`<text class="lm-q" x="${x+30}" y="${in0+30}" text-anchor="middle">?</text>`:"")+
   `<text class="lm-n" data-who="${id}" x="${x}" y="${top+h-12}" text-anchor="middle">${lab}</text></g>`);
 });
 /* red string, sagging a little, from each pin to Eva's; a numbered tag near the person's end */
 const strings=[],tags=[];
 BOARD.filter(b=>b[6]).forEach(([id,,,,,,n])=>{const [x1,y1]=pin[id],[x2,y2]=pin.eva,mx=(x1+x2)/2,my=(y1+y2)/2+22;
  strings.push(`<path class="lm-t" data-who="${id}" d="M${x1} ${y1}Q${R(mx)} ${R(my)} ${x2} ${R(y2)}"/>`);
  const f=TAGAT[id]||.4,tx=R((1-f)*(1-f)*x1+2*f*(1-f)*mx+f*f*x2),ty=R((1-f)*(1-f)*y1+2*f*(1-f)*my+f*f*y2);
  tags.push(`<g class="lm-tag" data-who="${id}"><circle cx="${tx}" cy="${ty}" r="12"/><text x="${tx}" y="${R(ty+5)}" text-anchor="middle">${n}</text></g>`)});
 /* the Inspector's looser thread loops out past his photograph, never across it */
 strings.push(`<path class="lm-t lm-loose" data-who="inspector" d="M${pin.inspector[0]} ${pin.inspector[1]}C${pin.inspector[0]+150} ${pin.inspector[1]-30} ${pin.eva[0]+110} ${R(pin.eva[1]-40)} ${pin.eva[0]} ${R(pin.eva[1])}"/>`);
 const pins=Object.entries(pin).map(([id,[x,y]])=>`<g class="lm-pin" data-who="${id}"><circle cx="${x}" cy="${R(y)}" r="5.5"/></g>`).join("");
 /* things on the board: a magnifying glass, a fingerprint, an exhibit tag tied to Eva's pin */
 const glass=`<g class="lm-glass" transform="rotate(24 58 222)"><circle cx="58" cy="222" r="17"/><circle class="lm-lens" cx="58" cy="222" r="12"/><path d="M75 222h30" stroke-width="9" stroke-linecap="round"/></g>`;
 const print=`<g class="lm-print" transform="translate(590 222) rotate(14)">${[0,1,2,3,4,5].map(i=>`<ellipse cx="0" cy="${R(i*.6)}" rx="${R(5+i*3.4)}" ry="${R(7+i*4.2)}"/>`).join("")}</g>`;
 const tag=`<g class="lm-ex" transform="rotate(8 ${pin.eva[0]+58} ${R(pin.eva[1]+6)})"><path d="M${pin.eva[0]} ${R(pin.eva[1])}L${pin.eva[0]+38} ${R(pin.eva[1]+2)}" class="lm-cord"/><path class="lm-exbg" d="M${pin.eva[0]+38} ${R(pin.eva[1]-8)}h64v22h-64l-8 -11z"/><text x="${pin.eva[0]+72}" y="${R(pin.eva[1]+7)}" text-anchor="middle">Exhibit A</text></g>`;
 ART.loom=`<svg viewBox="0 0 640 440" class="loom-svg" role="img" aria-label="An evidence board: a photograph of each person pinned to cork, with red string from Arthur Birling, Sheila, Gerald, Eric and Sybil Birling to Eva Smith’s photograph in the middle, numbered in the order it happened" focusable="false">`+
  `<rect class="lm-cork" x="6" y="6" width="628" height="428" rx="3"/><g class="lm-speck">${cork}</g><rect class="lm-frame" x="6" y="6" width="628" height="428" rx="3"/>`+
  print+glass+photos.join("")+`<g class="lm-strings">${strings.join("")}</g>`+tags.join("")+tag+pins+`</svg>`;
})();
