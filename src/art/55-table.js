/* THE LAID TABLE for the Seating plan (Christmas round, 25 Dec 2026), seen from above: a cloth with a scalloped edge, five covers, a
   candelabrum, the port and a bowl of flowers. ART.laid(true) is the tall table for a phone. Chairs and people are HTML on top
   (.seat in src/styles/zz-40-model.css), placed at the same spots. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit)return;
 const {P,R,C,E,L,G}=ART.lit;
 const cover=(x,y,a)=>G(`translate(${x} ${y}) rotate(${a})`,C("tb-plate",0,0,25)+`<circle class="tb-ring" cx="0" cy="0" r="17"/>`
  +P("tb-ag","M-37-20H-35V-6Q-35-2-37 0V22H-40V0Q-42-2-42-6V-20H-40V-7H-39V-20H-38V-7H-37ZM36-20Q41-14 40 2H38V22H35V-20Z")+C("tb-glass",34,-34,8)+C("qr",34,-34,5.4));
 const candle=(x,y)=>G(`translate(${x} ${y})`,`<g class="qgl">${C("qg",0,0,62)}</g>`+[0,72,144,216,288].map(a=>G(`rotate(${a})`,R("tb-ag",-2,-24,4,24)+C("tb-ag",0,-26,7)+C("tb-wax",0,-26,4.6)+C("qg",0,-26,2.4))).join("")+C("tb-ag",0,0,9));
 const port=(x,y)=>G(`translate(${x} ${y})`,C("tb-ag",0,0,19)+C("qr",0,0,14)+C("tb-ag",0,0,5));
 const bowl=(x,y)=>G(`translate(${x} ${y})`,C("tb-ag",0,0,22)+[0,60,120,180,240,300].map((a,i)=>G(`rotate(${a})`,C(i%2?"qr":"tb-wax",0,-11,7))).join("")+C("qr",0,0,6));
 const scallop=(x,y,w,h,r)=>{let d=`M${x} ${y}`;const nx=Math.round(w/r),ny=Math.round(h/r),dx=w/nx,dy=h/ny;
  for(let i=0;i<nx;i++)d+=`q${dx/2} ${-r*.42} ${dx} 0`;for(let i=0;i<ny;i++)d+=`q${r*.42} ${dy/2} 0 ${dy}`;for(let i=0;i<nx;i++)d+=`q${-dx/2} ${r*.42} ${-dx} 0`;for(let i=0;i<ny;i++)d+=`q${-r*.42} ${-dy/2} 0 ${-dy}`;return d+"Z"};
 ART.laid=tall=>{const [w,h]=tall?[300,520]:[760,300];
  return `<svg class="st tb ${tall?"tall":"wide"}" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${P("tb-wood",`M14 6H${w-14}Q${w-6} 6 ${w-6} 14V${h-14}Q${w-6} ${h-6} ${w-14} ${h-6}H14Q6 ${h-6} 6 ${h-14}V14Q6 6 14 6Z`)}${P("tb-cloth",scallop(18,18,w-36,h-36,22))}<rect class="tb-lace" x="32" y="32" width="${w-64}" height="${h-64}"/>`
   +(tall?candle(150,262)+port(150,168)+bowl(150,354)+cover(150,72,0)+cover(150,448,180)+cover(66,196,-90)+cover(66,330,-90)+cover(234,196,90)
    :candle(380,150)+port(258,150)+bowl(500,150)+cover(74,150,-90)+cover(686,150,90)+cover(250,66,0)+cover(510,66,0)+cover(250,234,180))+"</svg>"};
})();
