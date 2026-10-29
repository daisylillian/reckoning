/* PICTURES: Daisy's own art for Reckoning (src/img, joined by the build into const PICS as data URIs), each checked by
   eye; those with drawing errors were left out, and the banner's 1930s dial telephone was replaced by a 1912 candlestick.
   c-*  the character collages        i-*  the concept plates (flat screen-print colour, transparent ground)
   t-*  theatre engravings, kept as single-colour masks so each lighting inks them in its own colour
   l-*  Labour and union emblems for 1945, in their own colours
   banner-*, poster-*  the drawing room and the programme cover, one for each lighting
   Each picture becomes a blob URL the first time it is used, so the page holds it once.
   Contract, read by the engine through artOf() and pageArt():
   ART.cover[k]    the programme cover (home) and a plate for each act (1, 2, 3, end)
   ART.era[k]      a plate for each era on Context
   ART.plate[key]  collage.<person>, person.<person>, idea.<id>, ctx.<id>
   ART.page[route] a small engraving beside a page's title
   and on :root, --pic-banner-<lighting> for the stage and --eng-<name> for engravings used by CSS. */
(()=>{
 const P=typeof PICS!=="undefined"?PICS:{};
 const URLS={};
 const pic=k=>{if(!P[k])return "";if(URLS[k])return URLS[k];let u=P[k];
  try{const c=u.indexOf(","),bin=atob(u.slice(c+1)),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
   u=URL.createObjectURL(new Blob([a],{type:u.slice(5,u.indexOf(";"))}))}catch(e){}
  return URLS[k]=u};
 ART.pic=pic;
 const img=(k,cls)=>pic(k)?`<img class="pic${cls?" "+cls:""}" src="${pic(k)}" alt="" decoding="async" draggable="false">`:"";
 /* an engraving: a mask, inked by CSS (.eng{background:currentColor}) */
 const eng=(k,cls)=>pic(k)?`<i class="eng${cls?" "+cls:""}" style="--m:url('${pic(k)}')"></i>`:"";

 ART.cover={home:`<span class="poster-set">${img("poster-pink","ps ps-pink")}${img("poster-black","ps ps-black")}${img("poster-hard","ps ps-hard")}</span>`,
  1:img("i-lamp-door"),2:img("i-gate"),3:img("i-torn-photo"),end:img("i-stage-chair")};
 ART.era={1912:img("i-titanic-coupe"),1945:img("l-family-sunrise"),priestley:eng("t-quill"),form:img("i-stage-chair"),after:eng("t-backstage")};

 const PL={
  "collage.birling":"c-birling","collage.sybil":"c-sybil","collage.sheila":"c-sheila","collage.gerald":"c-gerald","collage.eric":"c-eric","collage.inspector":"c-inspector","collage.eva":"c-eva","collage.edna":"c-edna",
  "person.birling":"i-scales","person.sheila":"i-sheila-mirror","person.gerald":"i-daisy","person.inspector":"i-one-body","person.eva":"i-chair-shadow","person.edna":"i-house-workers","person.sybil":"i-gate",
  "idea.R":"i-thread-hands","idea.C":"i-coin-lift","idea.W":"i-ring-cage","idea.Y":"i-mirror-crack","idea.H":"i-gilt-mirror",
  "ctx.c-class":"i-wall-roots","ctx.c-labour":"l-door-push","ctx.c-vote":"l-red-flag","ctx.c-welfare":"l-seated-worker","ctx.c-service":"i-house-workers",
  "ctx.c-written":"l-ballot","ctx.c-beveridge":"l-hands-roof","ctx.c-women-war":"l-woman-work","ctx.c-warning":"i-ladder",
  "ctx.c-journey":"l-railway","ctx.c-commonwealth":"l-sticks","ctx.c-bradford":"l-shuttle-rose","ctx.c-three-times":"i-path-loop","ctx.c-1946":"l-homes-trowel",
  trace:"i-loom",chain:"i-one-body",steps:"i-path-loop"};
 const PE={"ctx.c-morality":"t-chair-spot","ctx.c-thriller":"t-door-shadow","ctx.c-daldry":"t-keyhole","ctx.c-respect":"t-lady-1912","ctx.c-wellmade":"t-theatre","ctx.c-domestic":"t-decanter","ctx.c-wars":"t-people-1945","ctx.c-postscripts":"t-desk-lamp","ctx.c-ww1":"t-man-1912"};
 ART.plate={};for(const k in PL){const s=img(PL[k]);if(s)ART.plate[k]=s}
 for(const k in PE){const s=eng(PE[k],"eng-plate");if(s)ART.plate[k]=s}

 const PG={play:"t-auditorium",people:"t-lady-1912",ideas:"t-masks",context:"t-factory-street",quotes:"t-opera-glasses",glossary:"t-card-hand",
  games:"t-masks",write:"t-desk-lamp",soon:"t-handbell",planner:"t-notebook",exam:"t-seat",pastq:"t-theatre",decode:"t-spotlight",models:"t-desk-lamp",organiser:"t-notebook",
  book:"t-quill",classroom:"t-auditorium",teachers:"t-flat-carry",help:"t-spotlight",edna:"t-keyhole",steps:"t-chair-spot",trace:"t-phone",chain:"t-people-1945"};
 ART.page={};for(const k in PG){const s=eng(PG[k]);if(s)ART.page[k]=s}

 let css=":root{";
 ["pink","black","hard"].forEach(t=>{if(P["banner-"+t])css+=`--pic-banner-${t}:url("${pic("banner-"+t)}");`});
 ["handbell","phone","decanter","opera-glasses","spotlight"].forEach(k=>{if(P["t-"+k])css+=`--eng-${k}:url("${pic("t-"+k)}");`});
 css+="}";
 try{const st=document.createElement("style");st.id="rk-pics";st.textContent=css;document.head.appendChild(st)}catch(e){}
})();
