/* SCREEN-PRINTS IN USE: puts the flat vector prints (SPR, src/art/40-screenprints.js) where the drawn prints were.
   A print keeps its own shape, sits on a paper ground inside the programme frame, and is crisp (no rough edge).
   Each colour is a layer (.ly, numbered --n), so a plate can be printed one colour at a time as it arrives
   (src/styles/66-plates.css), and a layer can be picked out for a small movement. Emblems are the engravings cut
   to one ink, set in the coloured roundel. */
(()=>{
 if(typeof SPR==="undefined"||typeof ART==="undefined"||!ART.prints)return;
 const NS='xmlns="http://www.w3.org/2000/svg"';
 const layers=(k)=>SPR[k].l.map(([c,d],i)=>`<path class="${c} ly" style="--n:${i}" d="${d}"/>`).join("");
 /* a plate: the print centred on its ground with a margin, framed */
 const plate=(k,o)=>{o=o||{};const [w,h]=SPR[k].v,m=Math.round(Math.max(w,h)*(o.m==null?.08:o.m));
  /* sq: a square tile, the print centred in it */
  const W=o.sq?Math.max(w,h)+2*m:w+2*m,H=o.sq?W:h+2*m,dx=Math.round((W-w)/2),dy=Math.round((H-h)/2);
  return ART.prints.print(W,H,`<g transform="translate(${dx} ${dy})">${layers(k)}</g>`,{solid:true,cls:"crisp spr "+(o.cls||""),ground:o.ground||"xp",nokey:o.nokey})};
 const has=k=>SPR[k]&&SPR[k].l.length;
 const put=(obj,sub,k,o)=>{if(has(k))obj[sub]=plate(k,o)};
 /* the plates */
 ["idea.R","idea.C","idea.W","idea.Y","idea.H","chain","trace","steps"].forEach(k=>put(ART.plate,k,k,{cls:"idea-spr"}));
 ["birling","sybil","sheila","gerald","eric","inspector","eva","edna"].forEach(p=>put(ART.plate,"collage."+p,"collage."+p,{cls:"pscene"}));
 /* the context tiles: any traced one replaces the drawn tile */
 Object.keys(SPR).filter(k=>k.startsWith("ctx.")).forEach(k=>put(ART.plate,k,k,{cls:"ctx-spr",m:.06,sq:true}));
 /* the acts on their coloured stock, the eras on theirs */
 const ACTG={1:"xo",2:"xg",3:"xo",end:"xb"};
 ["1","2","3","end"].forEach(a=>put(ART.cover,a,"cover."+a,{cls:"act act-"+a,ground:ACTG[a],m:.1}));
 const ERAG={1912:"xo",1945:"xp",priestley:"xg",form:"xo",after:"xp"};
 Object.keys(ERAG).forEach(e=>put(ART.era,e,"era."+e,{cls:"era",ground:ERAG[e],m:.06}));
 /* the poster maker's motifs */
 const MOTN={sun:"Sunrise over the line",door:"A door to school",roof:"A roof for everyone",sticks:"Strength in numbers",shuttle:"Lancashire cotton",homes:"Homes for all",flag:"The red flag",ballot:"The vote",crowd:"The people",worker:"Women at work",push:"Push the door open",cross:"Health for all"};
 if(ART.motif)Object.keys(MOTN).forEach(k=>{if(has("motif."+k)){const [w,h]=SPR["motif."+k].v;ART.motif[k]={name:MOTN[k],svg:`<svg ${NS} class="lp crisp spr" viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false"><g class="lp-ink">${layers("motif."+k)}</g></svg>`}}});
 /* emblems: the engraving, one ink, in its roundel */
 const ROUND={play:"xo",people:"xo",ideas:"xo",context:"xb",quotes:"xo",games:"xb",soon:"xr",exam:"xg",book:"xr",decode:"xg",help:"xo",edna:"xo",classroom:"xg",home:"xo",review:"xb",write:"xo"};
 const old={};for(const k in ART.emblem)old[ART.emblem[k]]=k;
 const icon=(k,f)=>{const [w,h]=SPR["emb."+k].v,s=Math.min(42/Math.max(w,h),36/Math.min(w,h)),x=32-w*s/2,y=32-h*s/2;
  return `<svg ${NS} class="lp emb crisp" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><circle class="${f}" cx="32" cy="32" r="30"/><circle class="keyc" cx="32" cy="32" r="27"/><g class="lp-ink" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})">${layers("emb."+k)}</g></svg>`};
 const NEW={};Object.keys(ROUND).forEach(k=>{if(has("emb."+k))NEW[k]=icon(k,ROUND[k])});
 const swap=o=>{for(const k in o){const was=old[o[k]];if(was&&NEW[was])o[k]=NEW[was]}};
 [ART.page,ART.game].forEach(o=>o&&swap(o));
 Object.assign(ART.emblem,NEW);
 if(ART.emblem.learn&&NEW.play)ART.emblem.learn=NEW.play;
 if(NEW.games){ART.emblem.practise=NEW.games}
 if(NEW.exam)ART.emblem.examroom=NEW.exam;
 if(NEW.book)ART.emblem.notebook=NEW.book;
 if(NEW.help)ART.emblem.search=NEW.help;
})();
