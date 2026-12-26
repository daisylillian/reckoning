/* ASK ME ABOUT IT: two armchairs and a standard lamp. The one on the left reads the question from a phone; the one on the right answers. Each thing
   heard is a bead on the red thread between them, and the lamp comes up a little more. ART.askme(heard, of). */
(()=>{
 if(typeof ART==="undefined"||!ART.kit)return;
 const {NS}=ART.kit,p=(c,d)=>`<path class="${c}" d="${d}"/>`;
 const chair=p("am-c","M4 92Q-4 40 22 34Q46 30 50 62L54 104H112Q124 104 124 118V150H4Z")+p("am-c2","M54 104V88Q54 78 66 78H112Q126 78 126 92V150H112V104Z")+p("am-k","M12 150H20V162H12ZM108 150H116V162H108Z");
 const body=p("am-p","M34 60Q50 50 66 60Q74 76 72 100H108Q120 100 121 112L125 156H138Q142 160 140 165H109L104 122H56Q38 122 36 104Z");
 const reader=`${chair}${body}<circle class="am-p" cx="55" cy="37" r="17"/>${p("am-p","M38 34Q38 14 58 15Q74 16 73 32Q62 24 50 30Q46 44 40 46Z")}${p("am-p","M58 70L88 88L104 74L98 68L87 78L66 62Z")}<rect class="am-ph" x="96" y="52" width="13" height="23" rx="2.500" transform="rotate(16 102 63)"/>`;
 const speaker=`${chair}${body}<circle class="am-p" cx="55" cy="37" r="17"/>${p("am-p","M36 40Q32 12 58 14Q72 15 74 28Q60 22 52 30Q50 52 42 62Q34 54 36 40Z")}${p("am-p","M60 68L86 84L108 62L114 68L88 97L56 82Z")}`;
 ART.askme=(n,of)=>{const f=of?n/of:0,x=i=>212+(i+.5)*(136/Math.max(1,of)),y=i=>{const t=(i+.5)/Math.max(1,of);return 62+26*4*t*(1-t)};
  return `<svg ${NS} class="am-art" viewBox="0 0 560 210" aria-hidden="true" focusable="false" style="--lit:${(.16+.62*f).toFixed(2)}"><g class="pe"><rect class="am-w" width="560" height="176"/><rect class="am-f" y="176" width="560" height="34"/>
  ${p("am-g","M250 34H310L420 176H140Z")}<g transform="translate(40 14)">${reader}</g><g transform="translate(520 14) scale(-1 1)">${speaker}</g>
  ${p("am-l","M278 34H282V166H278ZM262 166H298V174H262Z")}${p("am-s","M258 10H302L316 38H244Z")}
  ${p("am-t","M212 62Q280 114 348 62")}${Array.from({length:of},(_,i)=>`<circle class="am-b${i<n?" on":""}${i===n-1?" new":""}" cx="${x(i).toFixed(1)}" cy="${y(i).toFixed(1)}" r="${i<n?7:5}"/>`).join("")}</g></svg>`};
})();
