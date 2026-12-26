/* WHO HEARS IT: the small stage in the middle of Look closer. ART.hears({who,on,hard,sd}) puts the speaker under the lamp and the
   listeners along the wall. The wall is pink until the Inspector is in the house and plainer after. Figures are those of 30-prints.js. */
(()=>{
 if(typeof ART==="undefined"||!ART.lit||!ART.prints)return;
 const {P,R,E,L,G,goole}=ART.lit,A=ART.prints;
 const ink=s=>s.replace(/class="xk/g,'class="qk').replace(/class="xp/g,'class="qp').replace(/class="xr/g,'class="qr').replace(/class="xg/g,'class="qg').replace(/class="sp"/g,'class="f-sp"').replace(/class="sk1"/g,'class="f-sk"').replace(/class="sg/g,'class="f-sg').replace(/class="hk"/g,'class="qa"').replace(/class="sr"/g,'class="f-sr"');
 const B={birling:()=>A.gent({w:1.22,bald:1}),sybil:()=>A.lady({train:1}),sheila:()=>A.lady({young:1}),gerald:()=>A.gent({}),eric:()=>A.youth(),edna:()=>A.maid({})};
 const WIDE={birling:44,sybil:46,sheila:46,gerald:38,eric:42,edna:54,inspector:60};
 /* left: facing left */
 const one=(id,x,y,s,left)=>id==="inspector"?G(left?"":`translate(${2*x} 0) scale(-1 1)`,goole(x,y,s*108)):B[id]?G(`translate(${x} ${y}) scale(${left?-s:s} ${s})`,ink(B[id]())):"";
 ART.hears=o=>{const on=(o.on||[]).filter(x=>x==="inspector"||B[x]),n=on.length,gap=n>3?9:n>2?16:26,all=on.reduce((a,x)=>a+WIDE[x],0)+gap*(n-1);let x=(o.who?274:200)-all/2;const at=on.map(k=>{const c=x+WIDE[k]/2;x+=WIDE[k]+gap;return c});
  return `<svg xmlns="http://www.w3.org/2000/svg" class="st st-plate hr-pic${o.hard?" hard":""}" viewBox="0 0 400 178" aria-hidden="true" focusable="false">${R("hr-wall",0,0,400,150)}${P("hr-panel","M14 14H386V104H14ZM19 19V99H381V19Z",' fill-rule="evenodd"')}${R("hr-floor",0,150,400,28)}
  ${o.who?P("hr-cone","M72 0H100L150 162H22Z")+E("hr-pool",86,163,66,9):""}
  <g class="hr-on">${on.map((id,i)=>`<g class="hr-f" style="--i:${i}">${one(id,at[i],162,n>5?1.02:1.12,o.who?1:i>=n/2)}</g>`).join("")}</g>${o.who?`<g class="hr-sp">${one(o.who,86,166,1.42)}</g>`:""}</svg>`};
})();
