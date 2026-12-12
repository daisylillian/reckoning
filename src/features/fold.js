/* ================= FOLDING PANELS =================
   Long pages are built from <section class="panel"><h3 class="ph3" id="pn-x">. When a view has three or more, each becomes a <details>,
   so a pupil sees the shape of the page before the detail. FOLD_OPEN sets which start open (default: the first); what you open is
   remembered for this visit (V.fold). A link to #view.a.x opens the panel with id pn-x. */
const FOLD_OPEN={home:["lot","cast"],pastq:["y2025"],soon:["plans"],play:["acts"],act:["onstage","key"],person:["about","quotes"],people:["map","cast"],idea:["about","through"],exam:["paper","aos"],quotes:["filters","list"],games:["g-remember","g-detect","g-make"],book:["kept","mywork"],context:["era-1912"],ideas:["five"],models:["paras"],write:["tools"],arcs:["arcs"],trace:["thread","detail"]};
function foldPanels(r){
  const ps=$$("#main section.panel").filter(s=>s.firstElementChild&&s.firstElementChild.classList.contains("ph3"));
  if(ps.length<3)return;
  const key=r.v+"."+(r.a||""),st=V.fold[key]||(V.fold[key]={});
  ps.forEach((s,i)=>{
    const d=document.createElement("details");for(const a of s.attributes)d.setAttribute(a.name,a.value);
    const head=s.firstElementChild,id=head.id.replace(/^pn-/,"");
    const sum=document.createElement("summary");sum.append(head);d.append(sum);while(s.firstChild)d.append(s.firstChild);
    d.open=id in st?st[id]:FOLD_OPEN[r.v]?FOLD_OPEN[r.v].includes(id):i<1;
    d.addEventListener("toggle",()=>{st[id]=d.open;if(!d.open)d.classList.remove("opening")});
    sum.addEventListener("click",()=>{if(!d.open)d.classList.add("opening")});   /* only a fold the pupil opens fades in */
    s.replaceWith(d);
  });
  /* On this page: a jump to each section, then Open all and Close all, as in the sister books. The title page writes its own list. */
  const first=$("#main details.panel");
  if(!first||$("#main .pn-all"))return;
  const ctl=`<span class="pn-all"><button type="button" class="tog" data-act="foldAll" data-v="1">Open all</button><button type="button" class="tog" data-act="foldAll" data-v="0">Close all</button></span>`;
  const otp=$("#main .otp");
  if(otp){otp.insertAdjacentHTML("beforeend",ctl);return}
  const jumps=$$("#main details.panel").map(d=>{const h=$(".ph3",d);return h?`<button type="button" class="link" data-act="jump" data-k="${h.id}"${d.dataset.d?` data-d="${d.dataset.d}"`:""}>${esc((h.firstChild&&h.firstChild.textContent||"").trim())}</button>`:""}).join("");
  first.insertAdjacentHTML("beforebegin",`<nav class="otp" aria-label="On this page"><span class="otp-l">On this page</span><span class="otp-j">${jumps}</span>${ctl}</nav>`);
}
ACT.foldAll=b=>{const open=b.dataset.v==="1";$$("#main details.panel").forEach(d=>{d.open=open})};
