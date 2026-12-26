/* ================= THROUGH THE YEAR =================
   A small charm hangs from the foot of the masthead on certain days, with one thing to tap. Advent (1 to 24 December):
   a red thread of gaslight bulbs, one more lit each day; the newest opens that day's door, a line from the bank in play
   order (Who said it?), so the evening is told by Christmas Eve. Then every bulb stays lit until Twelfth Night, and a
   Christmas cracker opens Christmas (New Year on 31 Dec and 1 Jan). Other days (YEAR_DAYS, src/content/year.js) hang
   their own charm. Nothing appears on arrival. Found days and doors are kept in notes.yr (nb/nbSet), already saved. */
const YR_ORDER=["priestley","firstnight","halloween","remembrance","advent","christmas","newyear","valentine","titanic","mayday","exams","nhs"];
function yrToday(){const t=new Date(),m=t.getMonth()+1,d=t.getDate(),n=m*100+d;
 if(m===12&&d<=24)return {k:"advent",door:d};
 if(n===1231||n===101)return {k:"newyear"};
 if(n>=1225||n<=106)return {k:"christmas"};
 if(n>=1024&&n<=1031)return {k:"halloween"};
 if(n>=1105&&n<=1111)return {k:"remembrance"};
 if(n>=207&&n<=214)return {k:"valentine"};
 if(n>=410&&n<=415)return {k:"titanic"};
 if(n>=430&&n<=505)return {k:"mayday"};
 if(n>=510&&n<=524)return {k:"exams"};
 if(n>=701&&n<=707)return {k:"nhs"};
 if(n>=910&&n<=916)return {k:"priestley"};
 if(n>=928&&n<=1005)return {k:"firstnight"};
 return null}
const YD=typeof YEAR_DAYS!=="undefined"&&isObj(YEAR_DAYS)?YEAR_DAYS:{};
function yrGot(){const a=nb("yr");return new Set(Array.isArray(a)?a.filter(x=>typeof x==="string"):[])}
function yrKeep(id){const f=yrGot();if(f.has(id))return false;f.add(id);nbSet("yr",[...f]);save();return true}
const yrDoors=f=>[...f].filter(x=>/^a\d+$/.test(x)).length;
const yrDays=f=>YR_ORDER.filter(k=>k==="advent"?yrDoors(f)>0:f.has(k)).length;
/* the 24 doors: evenly through the bank, which runs in play order */
const yrDoorQ=n=>QB.length?QB[Math.round((n-1)*(QB.length-1)/23)]:null;

/* ---------- the charms: one ink, the red thread and gaslight gold ---------- */
const YR_ART={
 ghost:'<svg viewBox="0 0 30 36"><path class="yr-ink" d="M15 2C8 2 4 7 4 14V33L8 30L11.5 33L15 30L18.5 33L22 30L26 33V14C26 7 22 2 15 2Z"/><circle class="yr-hole" cx="11" cy="14" r="2"/><circle class="yr-hole" cx="19" cy="14" r="2"/></svg>',
 poppy:'<svg viewBox="0 0 34 34"><g class="yr-red"><circle cx="11" cy="12" r="8"/><circle cx="23" cy="12" r="8"/><circle cx="11" cy="23" r="8"/><circle cx="23" cy="23" r="8"/></g><circle class="yr-ink" cx="17" cy="17.5" r="4"/></svg>',
 cracker:'<svg viewBox="0 0 44 20"><path class="yr-red" d="M12 4H32V16H12Z"/><path class="yr-ink" d="M12 4L4 1V19L12 16ZM32 4L40 1V19L32 16Z"/><path class="yr-gold" d="M19 4H25V16H19Z"/></svg>',
 clock:'<svg viewBox="0 0 34 34"><circle class="yr-ink" cx="17" cy="17" r="15"/><circle class="yr-face" cx="17" cy="17" r="12"/><path class="yr-hand" d="M17 17V7M17 17V8.5"/><circle class="yr-ink" cx="17" cy="17" r="1.6"/></svg>',
 ring:'<svg viewBox="0 0 30 36"><path class="yr-gold" d="M10 10L15 3L20 10L15 14Z"/><circle class="yr-band" cx="15" cy="23" r="10"/></svg>',
 placard:'<svg viewBox="0 0 34 40"><path class="yr-gold" d="M15.4 20H18.6V40H15.4Z"/><path class="yr-ink" d="M2 2L32 4V24L2 22Z"/><path class="yr-hole" d="M6 7L28 8.4V11L6 9.6ZM6 13L28 14.4V17L6 15.6Z"/></svg>',
 pen:'<svg viewBox="0 0 22 40"><path class="yr-red" d="M7 0H15V16H7Z"/><path class="yr-gold" d="M7 16H15V19H7Z"/><path class="yr-ink" d="M6.5 19H15.5C17 26 14 32 11 39C8 32 5 26 6.5 19Z"/><circle class="yr-hole" cx="11" cy="26" r="1.8"/><path class="yr-hole" d="M10.5 27H11.5V37H10.5Z"/></svg>',
 bottle:'<svg viewBox="0 0 24 38"><path class="yr-gold" d="M8 0H16V5H8Z"/><path class="yr-ink" d="M9 5H15V11C20 13 22 16 22 20V36H2V20C2 16 4 13 9 11Z"/><path class="yr-hole" d="M5 21H19V32H5Z"/><path class="yr-red" d="M10.6 22.4H13.4V25.2H16.2V28H13.4V30.8H10.6V28H7.8V25.2H10.6Z"/></svg>',
 pipe:'<svg viewBox="0 0 44 30"><path class="yr-ink" d="M2 4H9L11 6C20 6 24 10 26 16V6H42V20C42 26 38 29 33 29C25 29 22 24 20 17C18 11 14 9.4 9 9.4L2 8Z"/><path class="yr-gold" d="M24.6 4H43.4V7.4H24.6Z"/></svg>',
 mask:'<svg viewBox="0 0 34 36"><path class="yr-gold" d="M2 3C12 7 22 7 32 3C33 18 29 30 17 35C5 30 1 18 2 3Z"/><path class="yr-ink" d="M7 13C10 10 13 11 14.4 14C12 15.6 9 15.6 7 13ZM27 13C24 10 21 11 19.6 14C22 15.6 25 15.6 27 13ZM10 26C12 21 22 21 24 26C20 24 14 24 10 26Z"/></svg>',
 liner:'<svg viewBox="0 0 48 24"><path class="yr-ink" d="M2 14H46L41 22H8Z"/><path class="yr-ink" d="M10 9H38V14H10Z"/><path class="yr-gold" d="M13 2H17V9H13ZM20 2H24V9H20ZM27 2H31V9H27ZM34 2H38V9H34Z"/></svg>'};
const YR_BAUBLE='<svg viewBox="0 0 16 24"><path d="M8 0V5" stroke="#8a6420" stroke-width="1"/><path d="M5.5 4H10.5V7.5H5.5Z" fill="#b88a2e"/><circle cx="8" cy="15" r="7.5" fill="var(--bb,#c8233a)"/><path d="M1.5 13.5C4 11.5 12 11.5 14.5 13.5" fill="none" stroke="#f7e3a0" stroke-width="1.2" opacity=".9"/><path d="M1.6 17C4 19 12 19 14.4 17" fill="none" stroke="#f7e3a0" stroke-width="1" opacity=".7"/><ellipse cx="5.2" cy="12" rx="1.8" ry="2.6" fill="#fff" opacity=".55"/></svg>';
const YR_CHAIN='<svg viewBox="0 0 16 48"><ellipse cx="8" cy="6" rx="5.5" ry="5.2" fill="none" stroke="#c8233a" stroke-width="3"/><rect x="6.3" y="9.5" width="3.4" height="11" rx="1.7" fill="#e2b75a" stroke="#7a1428" stroke-width=".5"/><ellipse cx="8" cy="24" rx="5.5" ry="5.2" fill="none" stroke="#2f6b6a" stroke-width="3"/><rect x="6.3" y="27.5" width="3.4" height="11" rx="1.7" fill="#c8233a" stroke="#7a1428" stroke-width=".5"/><ellipse cx="8" cy="42" rx="5.5" ry="5.2" fill="none" stroke="#e2b75a" stroke-width="3"/></svg>';
const YR_MIST='<svg viewBox="0 0 32 30"><path d="M16 0V9" stroke="var(--string)" stroke-width="1.2"/><path class="yr-leaf" d="M16 9C11 9 5 12 3 18C8 18 13 15 16 9ZM16 9C21 9 27 12 29 18C24 18 19 15 16 9ZM16 9C14 14 13 20 15 27C18 21 18 14 16 9Z"/><circle class="yr-berry" cx="13" cy="12" r="2.2"/><circle class="yr-berry" cx="19" cy="12" r="2.2"/><circle class="yr-berry" cx="16" cy="14.5" r="2.2"/></svg>';
/* each bulb's place in the twinkle: scattered so neighbours never glow in step */
const YR_J=[3,19,7,17,11,20,9,2,21,14,1,12,6,16,10,5,23,15,4,22,13,0,8,18];
function yrTrim(){const old=document.getElementById("yr");if(old)old.remove();const T=yrToday();document.documentElement.classList.toggle("yr-xmas",!!T&&["advent","christmas","hogmanay","newyear"].includes(T.k));if(!T)return;const host=$("#mast");if(!host)return;let h="";
 if(T.k==="advent"||T.k==="christmas"||T.k==="newyear"){const lit=T.k==="advent"?T.door:24;let w="M0 3";for(let i=0;i<24;i++)w+="Q"+(i*100+50)+" 22 "+(i*100+100)+" 3";
  h='<svg class="yr-wire" viewBox="0 0 2400 24" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="'+w+'" vector-effect="non-scaling-stroke"/></svg>';
  for(let i=1;i<=24;i++){const x=(7+(i-.5)*(86/24)).toFixed(2),st='left:'+x+'%;--i:'+i+';--j:'+YR_J[i-1],cls="yr-b"+(i<=lit?" lit":"");
   h+=(T.k==="advent"&&i===lit)?'<button type="button" class="'+cls+' today" data-act="yrDoor" data-n="'+i+'" style="'+st+'" aria-label="A light for '+i+' December. Open today’s door"><i></i></button>':'<span class="'+cls+'" style="'+st+'" aria-hidden="true"><i></i></span>'}
  /* an Edwardian parlour: paper chains looped from the rail, gilt baubles between */
  for(const k of [3,6,9,12,15,18,21]){h+='<span class="yr-orn'+(k%6?' yr-chain':'')+'" style="left:'+(7+k*(86/24)).toFixed(2)+'%" aria-hidden="true">'+(k%6?YR_CHAIN:YR_BAUBLE.replace("var(--bb,#c8233a)",k===12?"#d9a43a":"#c8233a"))+'</span>'}
  h+='<span class="yr-mist" aria-hidden="true">'+YR_MIST+'</span>';
  h+=T.k==="advent"?'<span class="yr-end" aria-hidden="true">'+YR_ART.cracker+'</span>':'<button type="button" class="yr-end yr-tap" data-act="yrDay" data-k="'+T.k+'" aria-label="A Christmas cracker. Pull it">'+YR_ART.cracker+'</button>'}
 else{const D=YD[T.k];if(!D||!QUOTE(D.qid))return;h='<button type="button" class="yr-hang yr-'+esc(D.charm)+'" data-act="yrDay" data-k="'+T.k+'" aria-label="'+esc(D.name)+': something hanging from the masthead"><i class="yr-str" aria-hidden="true"></i>'+(YR_ART[D.charm]||"")+'</button>'}
 const d=document.createElement("div");d.id="yr";d.className="yr yr-"+T.k;d.innerHTML=h;host.appendChild(d)}
/* the trim hangs over the top of the page only: once you scroll, it is drawn up so that it never covers what you are reading */
{let up=false;addEventListener("scroll",()=>{const n=scrollY>70;if(n!==up){up=n;R.toggleAttribute("data-trimup",n)}},{passive:true})}

/* ---------- the card: Edna's calling card, with its own words ---------- */
/* laid out as in Hereafter, Commonplace and Tidings (Daisy, 9 Dec 2026): a framed card at the foot of the page on the left,
   a small label line, a heading, the line, then what to do with it and the buttons */
function yrCard(art,top,body,title){const c=$("#eggcard");if(!c)return;
 c.innerHTML=`<span class="ec-art yr-art" aria-hidden="true">${art}</span><div class="ec-body yr-ec"><p class="ec-top">${top}</p>${title?`<h3 class="ec-h">${esc(title)}</h3>`:""}${body}</div><button type="button" class="x ec-x" data-act="closeE" aria-label="Put the card away">×</button>`;
 c.hidden=false;c.classList.remove("in");void c.offsetWidth;c.classList.add("in");clearTimeout(EGGT);
 const go=()=>{EGGT=setTimeout(()=>{c.classList.remove("in");setTimeout(()=>{if(!c.classList.contains("in"))c.hidden=true},500)},16000)};go();
 c.onmouseenter=()=>clearTimeout(EGGT);c.onmouseleave=go;c.onfocusin=()=>clearTimeout(EGGT)}
function yrRing(b){if(b&&b.closest(".yr")&&!$("html").hasAttribute("data-calm")){b.classList.remove("rung");void b.offsetWidth;b.classList.add("rung")}}
const yrLook=q=>`<button type="button" class="btn sm" data-act="explode" data-q="${q.id}">Look closer</button>`;
ACT.yrDay=b=>{const k=b.dataset.k,D=YD[k],q=D&&QUOTE(D.qid);if(!q)return;yrRing(b);const isNew=yrKeep(k);
 const body=frAllowed(q.act)?`<blockquote class="ec-q yr-q">“${esc(q.text)}”</blockquote><p class="yr-who">${esc(whoName(q.who))} · ${esc(actLabel(q.act))}</p><p class="ec-t">${rich(D.note)}</p>`:`<p class="ec-t">A line from ${esc(actLabel(q.act))}, under wraps while First reading is on.</p>`;
 yrCard(YR_ART[D.charm]||"",`${esc(D.name)} · ${isNew?yrDays(yrGot())+" of "+YR_ORDER.length+" days found":"found before"}`,`${body}<p class="ec-row">${frAllowed(q.act)?yrLook(q):""}<button type="button" class="btn sm" data-go="edna">Through the year</button></p>`,D.title)};
ACT.yrDoor=b=>{const T=yrToday(),max=T&&T.k==="advent"?T.door:24;const n=Math.max(1,Math.min(+b.dataset.n||1,max));const q=yrDoorQ(n);if(!q)return;yrRing(b);yrKeep("a"+n);
 const nav=(n>1?`<button type="button" class="btn sm" data-act="yrDoor" data-n="${n-1}">← Door ${n-1}</button>`:"")+(n<max?`<button type="button" class="btn sm" data-act="yrDoor" data-n="${n+1}">Door ${n+1} →</button>`:"");
 const close=`<button type="button" class="btn sm" data-act="closeE">Close</button>`;
 const body=frAllowed(q.act)?`<blockquote class="ec-q yr-q">${q.sd?"<i>"+esc(q.text)+"</i>":"“"+esc(q.text)+"”"}</blockquote><details class="yr-which"><summary>Name ${q.sd?"the moment":"the speaker"}, then check</summary><p class="yr-who">${esc(whoName(q.who))} · ${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</p></details><p class="ec-t">Then say what one word in it does.</p><p class="ec-row">${yrLook(q)}${nav}${close}</p>`:`<p class="ec-t">A line from ${esc(actLabel(q.act))}, under wraps while First reading is on.</p><p class="ec-row">${nav}${close}</p>`;
 yrCard(YR_ART.cracker,`Advent · door ${n} of 24`,body,q.sd?"Where is it?":"Who said it?")};

/* ---------- Through the year, on Edna's list (a plain section, so it is always open) ---------- */
{const _e=VIEWS.edna;VIEWS.edna=(a,b)=>{const f=yrGot(),n=yrDoors(f);
 const row=(ok,t,r)=>`<li class="yr-li${ok?" got":""}"><p class="yr-li-t">${ok?"✓ "+t:t}</p><p class="note">${r}</p></li>`;
 return _e(a,b)+`<section class="yr-sec"><h3 class="ph3">Through the year</h3><p class="note">On certain days something hangs from the top of the page. Come back then and tap it. ${yrDays(f)} of ${YR_ORDER.length} days found.</p><ul class="yr-ul">`+
  YR_ORDER.map(k=>k==="advent"?row(n>0,"Advent: "+n+" of 24 doors opened","1 to 24 December: a light for each day, and a line to place"):YD[k]?row(f.has(k),esc(YD[k].name)+(f.has(k)?": "+esc(YD[k].title):""),f.has(k)?"Found":"Come back "+esc(YD[k].when)):"").join("")+`</ul></section>`}}
yrTrim();
