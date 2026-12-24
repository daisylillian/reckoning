/* STEP BY STEP, THE START PAGE: a line of inquiry (23 Dec 2026). The red thread is pinned up under a hanging lamp and five
   evidence tags hang along it, one for each step and with that step's own stamp. A step with all three ticks gets its tag
   sealed: the page adds the class k-<step id> to the figure (src/views/09-steps.js) and src/styles/78-steps.css shows the seal.
   The thread draws in and the tags swing once and settle; both are still under calm motion and reduced motion. */
(()=>{
 const K=typeof ART!=="undefined"&&ART.kit;if(!K)return;
 const {NS,P,C,R,L,TH,S,at}=K;
 const TAGS=[["story","chain",78,144,-3],["people","bust",200,134,2.4],["ideas","spool",322,124,-1.8],["quotes","lens",444,114,2.8],["essay","nib",566,104,-2.4]];
 const tag=([id,sym,x,y,a],i)=>`<g transform="translate(${x} ${y}) rotate(${a})"><g class="loi loi-${id}" style="--i:${i}">`
  +P("loi-c","M-47 36L-25 13H25L47 36V150H-47Z")+C("qs",0,29,5.4).replace("/>",` style="stroke-width:2.6"/>`)
  +L("qsr","M0 -1Q-7 14 -1.6 27M0 -1Q7 14 1.6 27",2.4)
  +at(0,77,.98,S[sym]())+L("qs","M-31 113H31",1.6)+`<text class="loi-n" x="0" y="139" text-anchor="middle">${i+1}</text>`
  +`<g class="loi-k">`+C("qr",35,140,17)+L("qsp","M27 141L33 147L44 133",4)+`</g></g></g>`;
 ART.sbhero=`<svg ${NS} class="st st-mo st-line" viewBox="0 0 644 312" aria-hidden="true" focusable="false"><g filter="url(#st-p)">`
  +P("qgl an-gl","M298 54H346L566 312H78Z")
  +R("qk",320.4,0,3.2,22)+P("qk","M314 20H330L334 30C352 33 364 42 368 56H276C280 42 292 33 310 30Z")+P("qg","M304 56H340Q338 68 322 68T304 56Z")
  +TH("M8 132Q44 158 78 144Q140 162 200 134Q262 152 322 124Q384 142 444 114Q506 132 566 104Q604 108 636 76",3.6,0)
  +TAGS.map(tag).join("")+C("qk",8,132,6)+C("qk",636,76,6)
  +`</g></svg>`;
})();
