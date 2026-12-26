/* ================= SEARCH ================= */
let INDEX=[];
function buildIndex(){
  INDEX=[];
  Object.keys(PAGE_TITLES).forEach(v=>{if(v!=="home")INDEX.push({k:"Page",t:PAGE_TITLES[v],s:v==="askme"?"Questions for a parent, carer or friend to ask you":"",go:v})});
  INDEX.push({k:"Page",t:"Title page",s:"",go:"home"});
  ACTL.forEach(a=>INDEX.push({k:"Act",t:a.title||actLabel(a.n),s:arr(a.onstage).map(b=>typeof b==="string"?b:(pick(b,"t","text","beat","what")||"")).join(" ").slice(0,160),go:"act."+a.n,a:a.n}));
  PPL.forEach(p=>INDEX.push({k:"Person",t:p.name,s:[p.also,p.tag,p.role].filter(Boolean).join(" · "),go:"person."+p.id}));
  IDL.forEach(i=>INDEX.push({k:"Theme",t:i.name,s:i.line||"",go:"idea."+i.id}));
  CTX.forEach(c=>INDEX.push({k:"Context",t:c.title,s:c.fact||"",go:"context"}));
  QB.forEach(q=>INDEX.push({k:"Quotation",t:q.text,s:whoName(q.who)+", "+actLabel(q.act)+(q.moment?", "+q.moment:""),q:q.ex?q.id:"",go:q.ex?"":"quotes",a:q.act}));
  Object.keys(SUB).forEach(sec=>SUB[sec]().forEach(([go,l])=>{if(!INDEX.some(x=>x.go===go))INDEX.push({k:"Tool",t:l.replace(/ \(\d+\)$/,""),s:"",go})}));
  gameCards.forEach(([k,t,d])=>{const go="games."+k,at=INDEX.find(x=>x.go===go);if(at)at.s=d;else INDEX.push({k:"Game",t,s:d,go})});
  LE_L.forEach((x,i)=>INDEX.push({k:"Lesson",t:x.t,s:"Lesson "+(i+1)+". "+x.aim,go:"classroom.lesson."+x.id+"-1"}));
  Object.keys(PS).forEach(k=>INDEX.push({k:"To print",t:PS[k].t,s:PS[k].d,go:"classroom.print."+k}));
  RVL.forEach(r=>INDEX.push({k:"Rival readings",t:r.q,s:"Two readings, and the lines for each",go:"ideas..rivals"}));
  Object.keys(TRM).forEach(k=>{const t=TERM(k);INDEX.push({k:"Term",t:t.term||k,s:t.def||"",go:"glossary."+k})});
  PQL.forEach(p=>INDEX.push({k:"Past question",t:p.q,s:[p.year,p.series].filter(Boolean).join(" "),go:"steps.essay."+p.id}));
  DBT.forEach(d=>INDEX.push({k:"Debate",t:d.q,s:d.known||"",go:"ideas..debates"}));
  FXS.forEach(f=>INDEX.push({k:"Common mix-up",t:f.wrong,s:f.right||"",go:"context..fixes"}));
  TLN.forEach(t=>INDEX.push({k:"Timeline",t:t.what,s:t.when||"",go:"play..timeline"}));
  FRM.forEach(f=>INDEX.push({k:"Sentence frame",t:f.label,s:f.text||"",go:"exam..frames"}));
  PRL.forEach(p=>INDEX.push({k:"Practice question",t:p.q,s:p.g,go:"steps.essay."+p.id}));
  SBST.forEach(s=>INDEX.push({k:"Step",t:s.n+". "+(s.h||s.t||""),s:String(s.goal||"").slice(0,120),go:"steps."+s.id}));
  SBQ.forEach(q=>INDEX.push({k:"Step",t:"Quotation: "+String(q.quote||"").slice(0,60),s:String(q.say||"").slice(0,120),go:"steps.quotes."+q.qid}));
  SBPE.forEach(p=>INDEX.push({k:"Step",t:"Person: "+whoName(p.id),s:String(p.who||"").slice(0,120),go:"steps.people."+p.id}));
}
ACT.openSearch=()=>{const d=$("#sdlg");d.innerHTML=`<div class="dlg-top"><h2 class="h2s">Search</h2><button type="button" class="x" data-act="closeS">Close</button></div><input class="inp" id="s-in" data-in="search" placeholder="A person, a line, a method…" autocomplete="off" aria-label="Search" style="margin-top:12px"><div class="sres" id="s-res" role="list"></div>`;openDlg(d);setTimeout(()=>{const i=$("#s-in");i&&i.focus()},20)};
ACT.closeS=()=>$("#sdlg").close();
ACT.searchQuote=b=>{$("#sdlg").close();openExplode(b.dataset.q)};
IN.search=t=>{const q=t.value.trim().toLowerCase();const r=$("#s-res");if(!q){r.innerHTML="";return}
  const words=q.split(/\s+/);const res=INDEX.filter(x=>{const h=(x.t+" "+x.s).toLowerCase();return words.every(w=>h.includes(w))&&(x.a==null||frAllowed(x.a))}).slice(0,30);
  r.innerHTML=res.map(x=>`<button type="button" ${x.q?`data-act="searchQuote" data-q="${x.q}"`:`data-go="${x.go}"`} role="listitem"><span class="k">${esc(x.k)}</span><span><span class="t">${esc(x.t)}</span><span class="s">${esc(x.s)}</span></span></button>`).join("")||`<p class="note" style="padding:10px 0">No matches.</p>`};
/* Enter in the search box: a typed secret is checked (secrets.js), then the first result opens */
document.addEventListener("keydown",e=>{
  if(e.key!=="Enter"||!e.target||e.target.id!=="s-in")return;
  const v=e.target.value;let hit=false;try{hit=eggType(v,true)}catch(x){console.error(x)}
  if(hit){e.preventDefault();$("#sdlg").close();return}
  const f=$("#s-res button");if(f){e.preventDefault();f.click()}
});
