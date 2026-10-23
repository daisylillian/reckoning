/* SCENERY: drawings the look paints with CSS. Each becomes a custom property on :root (--art-<name>: url("data:…")),
   used as a mask-image, so its colour always comes from the lighting's tokens. All are flat black shapes.
   The stage drawings (set, view-*, port, phone, doorman) share one 1200 x 170 box, bottom-aligned and centred, so they
   line up when each is drawn at mask-size auto 100%. The things a phone must see sit between x 260 and 940. */
(()=>{
 const X='xmlns="http://www.w3.org/2000/svg"';
 const svg=(vb,body,extra)=>`<svg ${X} viewBox="${vb}"${extra||""}>${body}</svg>`;
 const S={};

 /* ---------- the stage: the Birlings' dining room in cut paper ---------- */
 const fireplace=
  `<path fill-rule="evenodd" d="M92 98h146v66H92zM120 164v-38c0-12 18-18 45-18s45 6 45 18v38z"/><path d="M78 91h174v7H78z"/>`+
  `<path fill-rule="evenodd" d="M151 91V76c0-9 6-14 14-14s14 5 14 14v15zM165 72.4a6.4 6.4 0 1 0 .01 0z"/><path d="M164.4 74h1.2v5h-1.2zM165 78.4l3-2 .6.8-3 2z"/>`+
  `<path d="M106 91h8v-2h-2.4V74h-3.2v15H106zM216 91h8v-2h-2.4V74h-3.2v15H216z"/><path d="M110 72c-2-2.4-1.6-4.6 0-6.6 1.6 2 2 4.2 0 6.6zM220 72c-2-2.4-1.6-4.6 0-6.6 1.6 2 2 4.2 0 6.6z"/>`;
 const windowFrame=
  `<path fill-rule="evenodd" d="M300 120V40q0-20 60-20t60 20v80zM306 114V42q0-16 54-16t54 16v72z"/><path d="M358 26h4v88h-4zM306 55h108v3H306zM306 85h108v3H306zM292 118h136v6H292z"/>`+
  `<path d="M276 16h168v5H276z"/><path d="M280 21c10 0 22 4 30 12-6 20-6 50 2 88h-16c-8-30-12-62-16-100zM440 21c-10 0-22 4-30 12 6 20 6 50-2 88h16c8-30 12-62 16-100z"/><path d="M296 74c6 2 12 2 18-1l1 3c-6 3-13 3-19 1zM424 74c-6 2-12 2-18-1l-1 3c6 3 13 3 19 1z"/>`;
 const lamp=
  `<path d="M455 166q15-9 30 0zM468.6 62h2.8v100h-2.8zM450 62l8-22h24l8 22zM466.6 36.4a3.4 3.4 0 1 0 6.8 0 3.4 3.4 0 1 0-6.8 0z"/>`+
  Array.from({length:10},(_,i)=>`<circle cx="${452+i*4}" cy="63" r="2"/>`).join("");
 const chair=x=>`<path d="M${x-14} 92q14-14 28 0v4h-28zM${x-13} 96h4v34h-4zM${x+9} 96h4v34h-4zM${x-2.4} 96h4.8v32h-4.8zM${x-15} 86.4a2 2 0 1 0 4 0 2 2 0 1 0-4 0zM${x+11} 86.4a2 2 0 1 0 4 0 2 2 0 1 0-4 0z"/>`;
 const coupe=x=>`<path d="M${x-6} 118q6 7 12 0zM${x-.6} 121h1.2v6h-1.2zM${x-4} 126.4h8v1.6h-8z"/>`;
 const table=chair(546)+chair(634)+
  `<path d="M512 128h156v5H512zM512 133h156l-2 19q-76 6-152 0zM520 152h5v14h-5zM655 152h5v14h-5z"/>`+
  `<path d="M582 128h16l-3-3h-10zM588.8 104h2.4v21h-2.4zM576 106h28v2h-28zM576.6 98h3v8h-3zM588.5 94h3v10h-3zM600.4 98h3v8h-3zM578.1 96c-1.4-1.6-1.2-3.2 0-4.6 1.2 1.4 1.4 3 0 4.6zM590 92c-1.4-1.6-1.2-3.2 0-4.6 1.2 1.4 1.4 3 0 4.6zM601.9 96c-1.4-1.6-1.2-3.2 0-4.6 1.2 1.4 1.4 3 0 4.6z"/>`+
  coupe(560)+coupe(620);
 /* the decanter is hollow: the port is a separate layer (S.port) that drains as the acts go by */
 const DECANTER_OUT="M736.4 68.4V80C736.4 84 722 88 722 100C722 108 728 112 740 112C752 112 758 108 758 100C758 88 743.6 84 743.6 80V68.4Z";
 const DECANTER_IN="M738.2 70V81.4C738.2 85 724.4 89 724.4 100C724.4 106.6 729.6 110 740 110C750.4 110 755.6 106.6 755.6 100C755.6 89 741.8 85 741.8 81.4V70Z";
 const portGlass=x=>`<path d="M${x-6} 98h12q-1 8-6 8t-6-8zM${x-.7} 106h1.4v5h-1.4zM${x-4.4} 111h8.8v1h-8.8z"/>`;
 const sideboard=
  `<path d="M688 112h196v5H688z"/><path fill-rule="evenodd" d="M694 117h184v33H694zM704 121h74v25h-74zM707 124h68v19h-68zM794 121h74v25h-74zM797 124h68v19h-68z"/>`+
  `<path d="M696 150h8q-2 8 2 16h-4q-6-8-6-16zM868 150h8q0 8-6 16h-4q4-8 2-16z"/>`+
  `<path fill-rule="evenodd" d="${DECANTER_OUT}${DECANTER_IN}"/><circle cx="740" cy="64.6" r="4.4"/><path d="M734.6 68h10.8v2h-10.8z"/>`+
  portGlass(774)+portGlass(792)+
  `<path fill-rule="evenodd" d="M800 33a15 19 0 1 0 .01 0zM800 36a12 16 0 1 0 .01 0z"/><path d="M800 42.4a5.6 5.6 0 1 0 .01 0zM790.6 64q9.4-12 18.8 0q-4 4-9.4 4.4-5.4-.4-9.4-4.4zM799.4 33L793 18h1.4l5.6 13 5.6-13h1.4l-6.4 15z"/>`;
 const door=
  `<path fill-rule="evenodd" d="M950 36h116v130H950zM960 46h96v120h-96z"/><path d="M944 30h128v6H944z"/><path d="M1030 46l26-6v126l-26-4z"/><circle cx="1035" cy="108" r="2.2"/>`;
 const clock=
  `<path fill-rule="evenodd" d="M1096 166V70q0-18 14-24 14 6 14 24v96zM1110 56.4a7.6 7.6 0 1 0 .01 0zM1104 92h12v40h-12z"/><path d="M1109.4 94h1.2v28h-1.2zM1110 120.4a3.6 3.6 0 1 0 .01 0zM1109.4 58h1.2v6h-1.2zM1110 63.4l4 2-.6 1-4-2z"/><path d="M1090 160h40v6h-40z"/>`;
 const room=`<path d="M0 164h1200v6H0zM0 102h290v2.2H0zM430 102h770v2.2H430z"/>`;
 S.set=svg("0 0 1200 170",room+fireplace+windowFrame+lamp+table+sideboard+door+clock);

 /* the doorway once the bell has rung: a hat, a coat, a man standing very still */
 S.doorman=svg("0 0 1200 170",`<path d="M992 166V120c0-8 3-14 8-17-3-3-4-7-3-11h-6c-1.6 0-1.6-2 0-2.4h7.2l1.4-9c.4-3 2.6-4.4 6.4-4.4s6 1.4 6.4 4.4l1.4 9h7.2c1.6.4 1.6 2.4 0 2.4h-6c1 4 0 8-3 11 5 3 8 9 8 17v46z"/>`);

 /* the telephone, its own layer so it can shiver when it rings */
 S.phone=svg("0 0 1200 170",`<path d="M840.4 110q9.6-7 19.2 0zM848.4 76h3.2v32h-3.2zM843.6 66h12.8l-2.8 8h-7.2zM851.6 82h7v2h-7zM856.4 78h3.2v13q0 1.6-1.6 1.6t-1.6-1.6z"/><ellipse cx="850" cy="110.4" rx="10.4" ry="2.4"/><path d="M858 92.6c0 8 6 10 -1 17.4" fill="none" stroke="#000" stroke-width="1"/>`);

 /* the port in the decanter */
 S.port=svg("0 0 1200 170",`<path d="${DECANTER_IN}"/>`);

 /* through the window: Birling and Co. at dusk (pink and hard), and in the black-out a moon, searchlights and a ship
    that ought not to be there, going down by the head */
 const clipW=`<defs><clipPath id="w"><path d="M306 114V42q0-16 54-16t54 16v72z"/></clipPath></defs>`;
 S.view_day=svg("0 0 1200 170",clipW+`<g clip-path="url(#w)"><path opacity=".35" d="M300 98q24-10 46-4t40-6q18-4 32 4v26H300z"/>`+
  `<path opacity=".6" d="M323 50h6v56h-6zM343 62h4.4v44H343zM389 42h6.4v64H389zM300 114v-12l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v7l10-7v19z"/>`+
  `<g opacity=".28"><circle cx="330" cy="44" r="4"/><circle cx="337" cy="39" r="5"/><circle cx="346" cy="35" r="5.6"/><circle cx="357" cy="33" r="5"/><circle cx="350" cy="56" r="3.4"/><circle cx="356" cy="52" r="4"/><circle cx="397" cy="36" r="4.4"/><circle cx="405" cy="31" r="5.4"/><circle cx="414" cy="28" r="5.4"/></g></g>`);
 S.view_night=svg("0 0 1200 170",clipW+`<g clip-path="url(#w)"><path opacity=".22" d="M316 114l8 0 70-88h-14zM404 114h-6l-60-88h10z"/>`+
  `<path fill-rule="evenodd" d="M398 34a10 10 0 1 0 .01 0zM402 32a9 9 0 1 0 .01 0z"/>`+
  `<g opacity=".8"><circle cx="318" cy="36" r=".9"/><circle cx="336" cy="46" r=".7"/><circle cx="352" cy="32" r=".8"/><circle cx="374" cy="44" r=".7"/><circle cx="410" cy="60" r=".8"/></g>`+
  `<path opacity=".45" d="M306 100h108v1.2H306zM312 106h30v.8h-30zM360 108h44v.8h-44z"/>`+
  `<g transform="rotate(9 352 96)"><path d="M318 94h68l-4 6h-58zM330 90h46v4h-46z"/><path d="M335 82h3.4v8H335zM343 82h3.4v8H343zM351 82h3.4v8H351zM359 82h3.4v8H359zM324 80h.8v14h-.8zM378 80h.8v14h-.8z"/></g></g>`);

 /* ---------- paper and print ---------- */
 S.torn=svg("0 0 240 14",`<path d="M0 14V6l6-2 5 3 7-4 6 2 4-3 8 4 5-2 6 3 7-4 5 2 6-1 5 3 8-4 4 2 7-2 5 4 6-3 7 2 4-2 6 3 8-3 5 1 6-2 5 4 7-3 6 2 5-3 7 4 4-2 8 2 5-3 6 3 5-1 7 3 6-4 5 2 7-1 6 3 5-2V14z"/>`,' preserveAspectRatio="none"');
 S.deckle=svg("0 0 14 240",`<path d="M0 0h8l-2 6 3 5-4 7 2 6-3 4 4 8-2 5 3 6-4 7 2 5-1 6 3 5-4 8 2 4-2 7 4 5-3 6 2 7-2 4 3 6-3 8 1 5-2 6 4 5-3 7 2 6-3 5 4 7-2 4 2 8-3 5 3 6-1 5 3 7-4 6 2 5-1 7 3 6-2 5-0 2H0z"/>`,' preserveAspectRatio="none"');
 /* the date stamp, inked a little unevenly */
 S.stamp=svg("0 0 140 140",`<defs><filter id="r"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -2.4 1.7"/><feComposite in="SourceGraphic" operator="in"/></filter><path id="a" d="M22 70a48 48 0 0 1 96 0"/><path id="b" d="M20 70a50 50 0 0 0 100 0"/></defs>`+
  `<g filter="url(#r)" font-family="Courier New,Courier,monospace" font-weight="700"><circle cx="70" cy="70" r="64" fill="none" stroke="#000" stroke-width="5"/><circle cx="70" cy="70" r="40" fill="none" stroke="#000" stroke-width="2"/>`+
  `<text font-size="15" letter-spacing="3"><textPath href="#a" startOffset="50%" text-anchor="middle">SEEN FROM</textPath></text><text font-size="15" letter-spacing="3"><textPath href="#b" startOffset="50%" text-anchor="middle" dominant-baseline="hanging">BRUMLEY</textPath></text>`+
  `<text x="70" y="80" font-size="27" text-anchor="middle">1945</text><path d="M12 66l3 4-3 4-3-4zM128 66l3 4-3 4-3-4z"/></g>`);
 /* a paper clip for the case file */
 S.clip=svg("0 0 24 64",`<path d="M8 50V12a5 5 0 0 1 10 0v40a7 7 0 0 1-14 0V18" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>`);
 /* the red thread: plain when it runs in the order things happened, knotted when Priestley tells it */
 S.thread=svg("0 0 24 96",`<path d="M12 0C17 16 7 32 12 48S7 80 12 96" fill="none" stroke="#000" stroke-width="2.6"/><path d="M12 0C17 16 7 32 12 48S7 80 12 96" fill="none" stroke="#000" stroke-width="1" stroke-dasharray="1.5 2.5" transform="translate(1.4 0)"/>`);
 S.tangle=svg("0 0 24 96",`<path d="M12 0C20 8 22 22 14 26S2 20 9 16 18 30 12 48 22 70 18 80 6 86 8 80 18 84 12 96" fill="none" stroke="#000" stroke-width="2.4"/>`);
 /* an Art Nouveau tile: tulip, whiplash stems, the corner of a border */
 const TULIP=`<path d="M24 44C24 34 18 30 14 26S12 16 17 17 22 23 20 26M24 44C24 34 30 30 34 26S36 16 31 17 26 23 28 26" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round"/><path d="M24 30C19 27 18 18 24 6 30 18 29 27 24 30Z"/>`;
 S.tile=svg("0 0 48 48",TULIP+`<path d="M0 47h48v1H0zM0 0h48v1H0z" opacity=".6"/>`);
 S.border=svg("0 0 48 12",`<path d="M0 6C8 0 16 0 24 6S40 12 48 6" fill="none" stroke="#000" stroke-width="1.4"/><path d="M24 6c-2-3-2-5 0-6 2 1 2 3 0 6zM24 6c-2 3-2 5 0 6 2-1 2-3 0-6z"/><circle cx="12" cy="3.4" r="1.2"/><circle cx="36" cy="8.6" r="1.2"/>`);
 S.corner=svg("0 0 64 64",`<path d="M2 62V20C2 10 10 2 20 2h42" fill="none" stroke="#000" stroke-width="1.6"/><path d="M8 62V24C8 14 14 8 24 8h38" fill="none" stroke="#000" stroke-width=".8"/>`+
  `<path d="M14 38C14 26 22 18 34 16" fill="none" stroke="#000" stroke-width="1.4" stroke-linecap="round"/><path d="M34 16c4-6 10-8 16-6-4 6-10 8-16 6zM14 38c-6 4-8 10-6 16 6-4 8-10 6-16zM20 26c-1-6 2-11 8-13 1 6-2 11-8 13z"/><circle cx="40" cy="22" r="1.6"/><circle cx="22" cy="40" r="1.6"/>`);
 /* a ticket's torn, perforated edge */
 S.perf=svg("0 0 8 12",`<circle cx="4" cy="6" r="2.2"/>`);

 /* ---------- doors on the title page ---------- */
 const door32=b=>svg("0 0 40 40",b);
 S.door_play=door32(`<path fill-rule="evenodd" d="M3 37V9q0-6 17-6t17 6v28zM8 37V12q0-4 12-4t12 4v25z"/><path d="M8 12q6 2 8 25H8zM32 12q-6 2-8 25h8zM6 37h28v2H6z"/>`);
 S.door_people=door32(`<path d="M8 38c0-6 3-10 7-11-2-2-3-4-3-7 0-4 3-8 8-8 1 0 1 1 0 1 0 2 1 3 1 4l-1 1 1 2-1 1c0 2 1 3 2 4 4 1 7 6 7 13z"/><path opacity=".55" d="M22 38c0-5 2-8 5-9-2-1-3-3-3-6 0-4 3-7 7-7s5 3 5 6c0 3-1 5-3 7 3 1 5 4 5 9z"/>`);
 S.door_ideas=door32(`<path d="M10 20l5-13h10l5 13zM18.6 20h2.8v12h-2.8zM13 36q7-6 14 0z"/>`+Array.from({length:6},(_,i)=>`<circle cx="${11+i*3.6}" cy="20.6" r="1.4"/>`).join("")+`<g opacity=".4"><path d="M6 24l-3 2M34 24l3 2M20 3V0"/></g>`);
 S.door_quotes=door32(`<path fill-rule="evenodd" d="M4 8h32v24H4zM7 11h26v18H7z"/><path d="M9 4h22v2H9zM11 16c0-2 1-4 4-4v2c-1 0-2 1-2 2h2v4h-4zM18 16c0-2 1-4 4-4v2c-1 0-2 1-2 2h2v4h-4zM24 22h7v2h-7zM24 25h5v2h-5z"/>`);
 S.door_context=door32(`<path fill-rule="evenodd" d="M3 6h30v30H3zM6 9h24v6H6zM6 18h11v15H6zM20 18h10v15H20z"/><path d="M33 12h4v20q0 4-4 4zM8 22h7v1H8zM8 25h7v1H8zM8 28h7v1H8zM22 22h6v1h-6zM22 25h6v1h-6zM8 11h16v2H8z"/>`);
 S.door_steps=door32(`<path d="M2 38V30h9v-7h9v-7h9V9h9v29z"/><path d="M6 26l26-22" fill="none" stroke="#000" stroke-width="1.6"/><path d="M8 26v-6M14 21v-6M20 16v-6M26 11V5" stroke="#000" stroke-width="1.2"/>`);
 S.door_exam=door32(`<path d="M8 28h18l2 10H6zM12 22h10l2 6H10zM14 20h6v2h-6z"/><path d="M22 22L35 3l2 1-12 20z"/><path d="M35 3l3-2 1 3-2 1z"/>`);
 S.door_games=door32(`<path fill-rule="evenodd" d="M6 7l18-4 6 28-18 4zM9.4 9.4l12.6-2.8 4.6 21-12.6 2.8z"/><path d="M16 15c0-2 2-3 4-3s3 2 2 4-3 2-3 4M19.6 22.6h.1" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/><path opacity=".5" d="M27 10l9 2-5 24-3-1 4-20-5-1z"/>`);

 /* the telephone and the bell as masks, for CSS */
 S.icon_phone=ART.phone.replace("<svg ","<svg "+X+" ");
 S.icon_bell=ART.bell.replace("<svg ","<svg "+X+" ");

 /* ---------- each character as a mask (head and prop, no mount), for quotation slips and the chain ---------- */
 const SIL_CSS="<style>.neg,.m-fr,.m-bg,.m-ln,.m-nail{display:none}.eva-cut{fill:none;stroke:#000;stroke-width:2.2;stroke-dasharray:4 3}.eva-q{fill:none;stroke:#000;stroke-width:2.2}.ring-in{fill:none;stroke:#000}</style>";
 const heads={};
 for(const k in ART.person){const m=ART.person[k].match(/<g class="cut"[\s\S]*<\/g>(?=<\/svg>)/);if(m)heads[k]=svg("14 22 92 112",SIL_CSS+m[0])}
 heads.sd=svg("0 0 40 40",`<path fill-rule="evenodd" d="M2 38V8q0-5 18-5t18 5v30zM7 38V11q0-3 13-3t13 3v27z"/><path d="M7 11q8 3 9 27H7zM33 11q-8 3-9 27h9zM16 33h8v2h-8z"/>`);

 /* to CSS: every drawing becomes --art-<name> on :root */
 const url=s=>`url("data:image/svg+xml,${s.replace(/"/g,"'").replace(/[\n%#<>{}]/g,c=>encodeURIComponent(c))}")`;
 let css=":root{";
 for(const k in S)css+=`--art-${k.replace(/_/g,"-")}:${url(S[k])};`;
 for(const k in heads)css+=`--sil-${k==="_"?"other":k}:${url(heads[k])};`;
 css+="}";
 try{const st=document.createElement("style");st.id="rk-art";st.textContent=css;document.head.appendChild(st)}catch(e){}
})();
