/* ================= WHERE EVERYONE STANDS =================
   The picture at the top of People: the whole cast in the dining-room at six points in the evening. Choose a point and they walk to new
   places; choose a person and read where they are by now, with a line that shows it. The nearer two people stand, the more they agree.
   Content: STAND (src/content/stand.js). Picture: src/art/64-stand.js. The Stretch answer is kept under U.notes.stand. Also a Classroom board.
   Each figure is a button that stays in the page between points (stnSet moves it), so the walk is one CSS transition and calm turns it off. */
const STN=typeof STAND!=="undefined"?STAND:[];
const STN_ALL=["birling","sybil","sheila","gerald","eric","inspector","edna"];
const stnOpen=()=>STN.filter(s=>frAllowed(s.act));
const stnNow=()=>{const l=stnOpen();return l.find(s=>s.id===V.stn)||l[0]};
const stnWho=s=>s.p[V.stnW]?V.stnW:s.look;
const stnStyle=(s,id)=>{const p=s.p[id];return p?`--x:${p.x};--f:${p.f}`:`--x:${id==="edna"||id==="inspector"?98:3};--f:-1`};
const stnCls=(s,id)=>{const p=s.p[id];return "stn-f"+(p?p.out?" out":"":" gone")};
/* on the class board the words wait until somebody asks for them */
const stnLine=(s,plain)=>{const id=stnWho(s),p=s.p[id];
  if(plain&&!V.stnShow)return `<div><p class="stn-say">${s===STN[0]?"Who is close to whom, and who is on their own?":"Who has moved, and why?"}</p></div><p class="stn-one"><button type="button" class="btn" data-act="stnShow">Show one answer</button></p>`;
  return `<div><h4 class="stn-t">${esc(s.title)}</h4><p class="stn-say">${esc(s.say)}</p></div><div class="stn-one"><h4>${esc(whoName(id))}${p.out?` <small>not in the room</small>`:""}</h4><p>${esc(p.t)}</p>${p.q?`<p>${qchip(p.q)}</p>`:""}${plain?"":goBtn("person."+id,whoFirst(id)+"’s page","sm")}</div>`};
const stnHTML=board=>{const l=stnOpen(),s=stnNow();if(!s)return "";const i=l.indexOf(s),w=stnWho(s);
  return `<div class="stn" data-board="${board?1:0}">
   <ol class="stn-tabs" aria-label="Six points in the evening">${l.map((x,k)=>`<li><button type="button" data-act="stnGo" data-k="${x.id}" aria-pressed="${x===s}"><i aria-hidden="true">${k+1}</i>${esc(x.title)}</button></li>`).join("")}</ol>
   <div class="stn-stage ${s.light}">${ART.standRoom()}${STN_ALL.map(id=>`<button type="button" class="${stnCls(s,id)}" data-act="stnPick" data-w="${id}" style="${stnStyle(s,id)}" aria-pressed="${id===w}"${s.p[id]?"":` tabindex="-1" aria-hidden="true"`}><span class="stn-b">${ART.standFig(id)}</span><span class="stn-n">${esc(whoFirst(id))}</span></button>`).join("")}</div>
   <div class="stn-words" role="status">${stnLine(s,board)}</div>
   <p class="row stn-nav"><button type="button" class="btn" data-act="stnStep" data-v="-1"${i<1?" disabled":""}>← Back</button><button type="button" class="btn pri" data-act="stnStep" data-v="1"${i>=l.length-1?" disabled":""}>What happens next →</button></p></div>`};
/* move the figures that are already there, so that they walk; then put the new words in */
function stnSet(){const s=stnNow(),root=$("#main .stn");if(!s||!root)return;const l=stnOpen(),i=l.indexOf(s),w=stnWho(s);
  $$(".stn-f",root).forEach(b=>{const id=b.dataset.w,on=!!s.p[id];b.className=stnCls(s,id);b.style.cssText=stnStyle(s,id);b.setAttribute("aria-pressed",id===w);if(on){b.removeAttribute("tabindex");b.removeAttribute("aria-hidden")}else{b.tabIndex=-1;b.setAttribute("aria-hidden","true")}});
  $(".stn-stage",root).className="stn-stage "+s.light;
  $$(".stn-tabs button",root).forEach(b=>b.setAttribute("aria-pressed",b.dataset.k===s.id));
  $(".stn-words",root).innerHTML=stnLine(s,root.dataset.board==="1");
  const [a,b]=$$(".stn-nav .btn",root);a.disabled=i<1;b.disabled=i>=l.length-1}
ACT.stnShow=()=>{V.stnShow=true;stnSet()};
ACT.stnGo=b=>{V.stn=b.dataset.k;V.stnW=null;V.stnShow=false;stnSet()};
ACT.stnStep=b=>{const l=stnOpen(),n=l[l.indexOf(stnNow())+(+b.dataset.v)];if(n){V.stn=n.id;V.stnW=null;V.stnShow=false;stnSet()}};
ACT.stnPick=b=>{V.stnW=b.dataset.w;V.stnShow=true;stnSet()};
const stnPanel=()=>STN.length&&stnOpen().length&&ART.standRoom?panel("stand","Where everyone stands",`${stnHTML()}
  <p class="note stn-note"><span>This is one reading. The nearer two people stand, the more they agree about Eva.</span> <button type="button" class="link" data-go="games.seat">Who is really in the room?</button></p>
  <div data-d="3"><label class="lab" for="${fid("notes.stand")}">Move one person at one point in the evening. Where would you put them, and which line makes you think so?</label>${ta("notes.stand","By the end of Act 2 I would move … because …",2,"Move one person")}</div>`):"";
