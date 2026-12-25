/* LEARN YOUR LINES: a dressing-room mirror with a bulb for each core line, on a table with a script, a brush and a jar of roses.
   The face in the glass is the speaker's cameo, laid over it by the page. A small gas lamp stands in for a stage direction. */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS}=ART.kit,p=(c,d,x)=>`<path class="${c}" d="${d}"${x||""}/>`;
 /* bulbs run up the left side, along the top and down the right */
 const spots=n=>{const side=Math.round(n*5/16),top=n-side*2,out=[];for(let i=0;i<side;i++)out.push([36,236-i*(176/Math.max(1,side-1))]);for(let i=0;i<top;i++)out.push([36+(i+1)*(248/(top+1)),32]);for(let i=0;i<side;i++)out.push([284,60+i*(176/Math.max(1,side-1))]);return out};
 const bulb=([x,y],s,i)=>`<g class="lb ${s||"o"}" style="--i:${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})">${s?`<circle class="lb-g" r="${s==="b"?21:15}"/>`:""}<circle class="lb-s" r="11.5"/><circle class="lb-b" r="9.5"/>${s?"":p("lb-f","M-3 2.5L-1 -2L1 2L3 -2.500")}</g>`;
 ART.learn={
  mirror:st=>`<svg ${NS} class="ln-art" viewBox="0 0 320 300" aria-hidden="true" focusable="false"><rect class="lm-w" width="320" height="300"/><rect class="lm-f" x="12" y="8" width="296" height="250" rx="7"/><rect class="lm-i" x="60" y="56" width="200" height="202"/><rect class="lm-g" x="66" y="62" width="188" height="196"/>${p("lm-sh","M66 150L150 62H176L66 184Z")}
   ${p("lm-t","M0 256H320V300H0Z")}${p("lm-tl","M0 263H320")}
   ${spots(st.length).map((x,i)=>bulb(x,st[i],i)).join("")}
   <g transform="translate(70 268) rotate(-5)">${p("lm-p","M-38 -13H36L40 11H-42Z")}${p("lm-l","M-28 -7H-4M-30 -1H-5M-31 5H-9M6 -7H28M6 -1H31M7 5H24")}${p("lm-r","M1 -13V11")}</g>
   <g transform="translate(262 266)">${p("lm-j","M-13 -20H13L10 14H-10Z")}${p("lm-l2","M-6 -20L-13 -44M1 -20V-52M7 -20L15 -42")}${[[-14,-49,8],[1,-58,9.5],[16,-47,7.5]].map(([x,y,r])=>`<circle class="lm-ro" cx="${x}" cy="${y}" r="${r}"/>${p("lm-rl",`M${x-r*.5} ${y}A${r*.5} ${r*.5} 0 1 1 ${x} ${y+r*.5}`)}`).join("")}</g>
   <g transform="translate(172 276) rotate(8)">${p("lm-j","M-40 -3H14V3H-40Z")}${p("lm-br","M14 -6H22V6H14Z")}${p("lm-ro","M22 -6Q34 -7 42 0Q34 7 22 6Z")}</g></svg>`,
  lamp:`<svg ${NS} viewBox="0 0 80 100" aria-hidden="true" focusable="false">${p("lm-gl","M40 14A26 26 0 1 1 39.900 14Z")}${p("lm-fl","M40 22Q52 38 40 52Q28 38 40 22Z")}${p("lm-st","M32 54H48V60H43V84H56V90H24V84H37V60H32Z")}</svg>`
 };
})();
