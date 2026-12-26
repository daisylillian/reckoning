/* THE WIRELESS that reads a page aloud (src/features/wireless.js): a walnut set of about 1940, the kind on which Priestley's Sunday talks were
   heard. The needle's place on the dial is how far through the page it has got (--n, 0 to 1), and the dial is lit while it is speaking. */
(()=>{
 if(typeof ART==="undefined")return;
 const bars=[38,48,58,68,78].map(x=>`<path class="wl-fret" d="M${x} ${x===58?20:x===48||x===68?23:33}V70"/>`).join("");
 const ticks=[...Array(9)].map((_,i)=>`<path class="wl-tick" d="M${31+i*6.75} 83V${i%2?86:88}"/>`).join("");
 ART.wireless=`<svg viewBox="0 0 116 122" class="wl-set" aria-hidden="true" focusable="false">
  <path class="wl-wood" d="M10 116V52C10 22 30 5 58 5S106 22 106 52V116Z"/><path class="wl-edge" d="M15 111V53C15 26 33 10 58 10S101 26 101 53V111Z"/>
  <path class="wl-cloth" d="M26 73V52C26 30 40 17 58 17S90 30 90 52V73Z"/>${bars}<path class="wl-fret" d="M26 50H90"/>
  <rect class="wl-dial" x="26" y="79" width="64" height="13" rx="2"/>${ticks}<path class="wl-needle" d="M31 80V91"/>
  <circle class="wl-knob" cx="36" cy="102" r="5.4"/><circle class="wl-knob" cx="80" cy="102" r="5.4"/><path class="wl-mark" d="M36 98.4V101M80 98.4V101"/>
  <path class="wl-foot" d="M6 114H110V120H6Z"/></svg>`;
 ART.wave=`<svg viewBox="0 0 24 24" class="wl-ic" aria-hidden="true" focusable="false"><path d="M4 20V11C4 6 7.500 3 12 3S20 6 20 11V20Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 15H16M8 17.500H16" stroke="currentColor" stroke-width="1.600"/><path d="M9 11V8M12 11.500V6.500M15 11V8" stroke="currentColor" stroke-width="1.600" stroke-linecap="round"/></svg>`;
})();
