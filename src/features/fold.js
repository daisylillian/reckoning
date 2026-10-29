/* ================= FOLDING PANELS =================
   Long pages are built from <section class="panel"><h3 class="ph3" id="pn-x">. When a view has three or more, each becomes a <details>,
   so a pupil sees the shape of the page before the detail. FOLD_OPEN sets which start open (default: the first); what you open is
   remembered for this visit (V.fold). A link to #view.a.x opens the panel with id pn-x. */
const FOLD_OPEN={home:["lot","cast"],pastq:["y2025"],soon:["plans"],play:["acts"],act:["onstage","key"],person:["about","quotes"],idea:["about","through"],exam:["paper","aos"],quotes:["filters","list"],games:["g-remember","g-detect","g-make"],book:["kept","mywork"],context:["era-1912"],ideas:["five"],models:["paras"],write:["tools"],arcs:["arcs"],trace:["thread","detail"]};
function foldPanels(r){
  const ps=$$("#main section.panel").filter(s=>s.firstElementChild&&s.firstElementChild.classList.contains("ph3"));
  if(ps.length<3)return;
  const key=r.v+"."+(r.a||""),st=V.fold[key]||(V.fold[key]={});
  ps.forEach((s,i)=>{
    const d=document.createElement("details");for(const a of s.attributes)d.setAttribute(a.name,a.value);
    const head=s.firstElementChild,id=head.id.replace(/^pn-/,"");
    const sum=document.createElement("summary");sum.append(head);d.append(sum);while(s.firstChild)d.append(s.firstChild);
    d.open=id in st?st[id]:FOLD_OPEN[r.v]?FOLD_OPEN[r.v].includes(id):i<1;
    d.addEventListener("toggle",()=>{st[id]=d.open});
    s.replaceWith(d);
  });
  const first=$("#main details.panel");
  if(first&&!$("#main .pn-all"))first.insertAdjacentHTML("beforebegin",`<div class="pn-all"><button type="button" class="btn sm" data-act="foldAll">Open every section</button></div>`);
}
ACT.foldAll=b=>{const ds=$$("#main details.panel"),open=!ds.every(d=>d.open);ds.forEach(d=>{d.open=open});b.textContent=open?"Close every section":"Open every section"};
