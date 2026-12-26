/* ================= MY NOTEBOOK =================
   Everything a pupil has made, pinned up in one place: kept lines, writing, notes and terms. Nothing here is stored twice. The writing is
   read from where each tool already saves it (NB_FROM: where it lives in U.notes, what to call it, where to open it again), so a new
   tool that saves text needs one line here and nothing else. */
const nbWho=id=>{const q=QUOTE(id);return q?(q.sd?"Stage direction":whoName(q.who))+": "+(q.text.length>60?q.text.slice(0,58)+"…":q.text):""};
const nbPQ=id=>{const p=PQ(id);return p?p.q:""};
const NB_FROM=[
 /* [place in U.notes, how many names after it make one piece, kind, title, page(id), what it is about(id)] */
 ["thesis_text",1,"w","A thesis",()=>"write.thesis",nbPQ],["plan2",1,"w","An essay plan",()=>"write.plan",nbPQ],["soon.plan",1,"w","A quick plan",()=>"soon.thirty.5",nbPQ],
 ["worked",1,"w","A worked example",()=>"write.worked",nbPQ],["timed",1,"w","Forty-five minutes",()=>"write.timed",nbPQ],["drc",1,"w","A redraft",()=>"write.drc",nbPQ],
 ["aocheck.text",0,"w","A paragraph, checked",()=>"write.check"],["up_text",1,"w","A better sentence",()=>"write.upgrade"],["lab.slips",1,"w","Your own paragraph",()=>"write.slips"],
 ["lab.ends",1,"w","An opening or an ending",()=>"write.ends"],["lab.mark.own",0,"w","A paragraph, marked",()=>"write.mark"],["sbs.q",1,"w","Step by step",id=>"steps.essay",id=>nbPQ(id)||nbWho(id)],
 ["interrogate",1,"w","An answer to the Inspector",()=>"games.interrogate",nbWho],["pick",1,"w","Evidence, picked",()=>"games.pick",nbPQ],["alibi_text",1,"w","The whole truth",()=>"games.alibi",id=>{const a=AL.find(x=>x.id===id);return a?a.name:""}],["rehearse_text",1,"w","Dress rehearsal",()=>"games.rehearse",id=>{const a=RH.find(x=>x.id===id);return a?a.t:""}],["kind_text",1,"w","What kind of play is it?",id=>"kind."+id,id=>{const k=KI.find(x=>x.id===id);return k?k.name:""}],["said_text",1,"w","An answer to a reviewer",()=>"kind",id=>{const s=SAY.find(x=>x.id===id);return s?s.who+": “"+s.words+"”":""}],["minute_text",1,"w","Sixty seconds",()=>"games.minute",id=>{const m=MIN.find(x=>x.id===id);return m?miFirst(m.who)+": "+m.charge:""}],["road_text",1,"w","First to last",()=>"games.road",id=>whoName(id)],["photo_text",0,"w","One girl or five?",()=>"games.photo"],["weigh_text",1,"w","A fairer claim",()=>"quotes.weigh"],["clinic_text",1,"w","A sentence, repaired",()=>"quotes.clinic"],
 ["poster.why",0,"n","Your 1945 poster",()=>"games.poster"],["stairs_text",1,"w","Five questions",id=>"games.stairs."+id,id=>actLabel(id)],["gas_text",1,"n","An act from memory",id=>"games.gas."+id,id=>actLabel(id)],["gas_why",1,"n","Why the scenes come in that order",id=>"games.gas."+id,id=>actLabel(id)],["way_text",1,"n","A harder question, argued",id=>id.replace("-","."),id=>{const [v,a]=id.split("-");return v==="act"?actLabel(a):((v==="person"?PERSON(a):IDEA(a))||{}).name||""}],["stand",0,"n","Where everyone stands",()=>"people"],["board.gap",0,"n","Words and deeds",()=>"games.board"],["cards",1,"n","A postcard",()=>"games.cards",nbWho],["ctxw",1,"n","Context, in a sentence",id=>"context."+id],["decode",1,"n","A question, decoded",()=>"decode",nbPQ],
 ["direct.note",0,"n","Notes for your production",()=>"games.direct"],["seat.note",0,"n","The seating plan",()=>"games.seat"],["week.line",0,"n","Eva’s week",()=>"games.week"],["blackout_why",1,"n","A blackout poem",()=>"games.blackout"],
 ["lens",1,"n","Looking closer",id=>"",nbWho],["echo",1,"n","An echo",id=>"quotes.echoes."+id],["knows",1,"n","Who knows what",()=>"play.knows"],["newq",1,"n","A new question",id=>"quotes.newq."+id]];
const nbText=v=>nestVals(v).filter(x=>typeof x==="string"&&x.trim().length>2).map(x=>x.trim());
function nbMade(){
  const out=[],put=(kind,t,go,about,v,id,k)=>{const x=nbText(v);if(x.length)out.push({kind,t,go,about:about||"",text:x,id,k})};
  NB_FROM.forEach(([at,deep,kind,t,go,about])=>{const v=nb(at);if(v==null)return;if(!deep)put(kind,t,go(),"",v,"",at);else if(isObj(v))Object.keys(v).forEach(id=>put(kind,t,go(id),about?about(id):"",v[id],id,at))});
  /* a note in Look closer from before the five lenses had boxes of their own */
  Object.keys(U.ex||{}).forEach(id=>{const n=U.ex[id]&&U.ex[id].note;if(!n||!String(n).trim())return;const had=out.find(x=>x.k==="lens"&&x.id===id);if(had)had.text.push(String(n).trim());else put("n","Looking closer","",nbWho(id),String(n),id,"lens")});
  return out}
const NB_TABS=[["all","Everything"],["l","Lines"],["w","Writing"],["n","Notes"],["t","Terms"]];
function nbSheet(x,i){
  const long=x.text.join(" ").length>420,open=(V.nbOpen||{})[x.k+x.id],body=(long&&!open?[x.text.join(" ").slice(0,400).replace(/\s+\S*$/,"")+"…"]:x.text).map(t=>`<p>${esc(t)}</p>`).join("");
  return `<article class="bk-i bk-${x.kind}"><h4>${esc(x.t)}</h4>${x.about?`<p class="bk-ab">${esc(x.about)}</p>`:""}<div class="bk-tx">${body}</div>
   <p class="bk-do">${x.k==="lens"?`<button type="button" class="link" data-act="explode" data-q="${esc(x.id)}">Open</button>`:x.go?`<button type="button" class="link" data-act="nbGo" data-go-to="${esc(x.go)}" data-q="${esc(x.id)}">Open</button>`:""}<button type="button" class="link" data-act="nbCopy" data-k="${esc(x.k+x.id)}">Copy</button>${long?`<button type="button" class="link" data-act="nbMore" data-k="${esc(x.k+x.id)}">${open?"Show less":"Show it all"}</button>`:""}</p></article>`}
function nbWall(){
  const made=nbMade(),kept=U.saved.slice().sort((a,b)=>b.t-a.t),words=U.words||[],n={l:kept.length,w:made.filter(x=>x.kind==="w").length,n:made.filter(x=>x.kind==="n").length,t:words.length};
  n.all=n.l+n.w+n.n+n.t;const tab=NB_TABS.some(t=>t[0]===V.nbTab&&(n[t[0]]||t[0]==="all"))?V.nbTab:"all",on=k=>tab==="all"||tab===k;
  if(!n.all)return `<div class="bk-none">${artOf("notebook","empty")}<div><h3>Nothing pinned up yet</h3><p>Whatever you keep or write in this guide will be here, ready to use again.</p><ul class="bk-ways">
    <li>${goBtn("quotes","Keep a line","pri")}<span>Press the pin beside it.</span></li><li>${goBtn("write.thesis","Write one sentence")}<span>What do you think the play is saying?</span></li><li>${goBtn("games.interrogate","Answer the Inspector")}<span>He asks. You explain a line.</span></li></ul></div></div>`;
  const terms=words.map((x,i)=>`<article class="bk-i bk-t"><h4>${esc(x.w)}</h4><p>${esc(x.m)}</p><p class="bk-do"><button type="button" class="link" data-act="dropWord" data-i="${i}">Remove</button></p></article>`);
  const items=[].concat(on("w")?made.filter(x=>x.kind==="w").map(nbSheet):[],on("l")?kept.map(keptCard):[],on("n")?made.filter(x=>x.kind==="n").map(nbSheet):[],on("t")?terms:[]);
  return `<div class="bk-tabs seg" role="group" aria-label="What to show">${NB_TABS.filter(([k])=>n[k]).map(([k,l])=>`<button type="button" data-act="nbTab" data-k="${k}" aria-pressed="${k===tab}">${l} <small>${n[k]}</small></button>`).join("")}</div><div class="bk-wall">${items.join("")}</div>`}
ACT.nbTab=b=>{V.nbTab=b.dataset.k;rerender()};
ACT.nbMore=b=>{V.nbOpen=V.nbOpen||{};V.nbOpen[b.dataset.k]=!V.nbOpen[b.dataset.k];rerender()};
ACT.nbCopy=b=>{const x=nbMade().find(x=>x.k+x.id===b.dataset.k);if(x)copyText((x.about?x.about+"\n\n":"")+x.text.join("\n\n"))};
/* opening a piece again puts its own question back in the tool */
ACT.nbGo=b=>{const q=b.dataset.q,to=b.dataset.goTo;if(PQ(q)&&/^write\./.test(to)){V.wq=q;nbSet("wq",q);save()}if(PQ(q)&&/^soon\./.test(to)){V.soon=V.soon||{};V.soon.pq=q}go(to==="decode"&&PQ(q)?"decode."+q:to)};
/* whose lines have been looked at closely, and whose have not. A face opens the next one of theirs that is still to do */
const nbLeft=w=>{const seen=nb("seenEx")||{};return QB.filter(q=>q.who===w&&q.ex&&frAllowed(q.act)&&!seen[q.id])};
function nbFaces(){const l=["sheila","birling","sybil","eric","gerald","inspector"].map(w=>{const all=QB.filter(q=>q.who===w&&q.ex).length,left=nbLeft(w).length;return {w,all,got:all-left}}),none=l.filter(x=>!x.got),names=none.map(x=>miFirst(x.w));
  return `<div class="bk-faces" role="group" aria-label="Whose lines you have looked at">${l.map(x=>`<button type="button" class="${x.got?"":"none"}" data-act="nbFace" data-k="${x.w}" aria-label="${esc(whoName(x.w))}: ${x.got} of ${x.all} lines looked at. Open the next">${personArt(x.w,"mi-face")}<small>${x.got}/${x.all}</small></button>`).join("")}</div><p class="note">${none.length===l.length?"Tap a face to look closely at that person’s first line.":none.length?`Nothing by ${esc(names.length>1?names.slice(0,-1).join(", ")+" or "+names[names.length-1]:names[0]).replace("The Inspector","the Inspector")} yet. Tap a face for a line.`:"You have looked at everybody. Tap a face for the next line."}</p>`}
ACT.nbFace=b=>{const q=nbLeft(b.dataset.k)[0]||QB.find(q=>q.who===b.dataset.k&&q.ex);if(q)openExplode(q.id)};
/* so far: four acts as doors, the lines looked at, reviews and seals */
function nbSoFar(){
  const P=progressStats(),got=sealsEarned(),due=dueToday(),all=QB.filter(q=>q.ex).length,bar=(n,t)=>`<span class="meter-bar"><i style="width:${Math.min(100,Math.round(n/Math.max(1,t)*100))}%"></i></span>`;
  return `<aside class="bk-far" aria-label="So far"><h3>So far</h3>
   <p class="bk-acts2">${ACTL.map(a=>`<button type="button" class="bk-door${U.studied["act."+a.n]?" open":""}" data-go="act.${a.n}" aria-label="${esc(actLabel(a.n))}: ${U.studied["act."+a.n]?"read":"not read yet"}">${ART.notebook?ART.notebook.door(!!U.studied["act."+a.n]):""}<small>${esc(actLabel(a.n))}</small></button>`).join("")}</p>
   <p><b>${lnCore().filter(lnState).length}</b> of ${lnCore().length} core lines <button type="button" class="link" data-go="quotes.learn">learned</button>${bar(lnCore().filter(lnState).length,lnCore().length)}</p>
   <p><b>${P.looked}</b> of ${all} lines looked at closely${bar(P.looked,all)}</p>
   ${nbFaces()}
   <p><b>${got.length}</b> of ${SEALS.length} seals earned${bar(got.length,SEALS.length)}</p>
   <p><b>${U.eggs.length}</b> of ${EGGS.length} secrets found <button type="button" class="link" data-go="edna">Edna’s list</button></p>
   <p class="row">${goBtn("games.review",due?`Review ${due} due today`:"Review today","sm pri")}</p></aside>`}
VIEWS.book=()=>{
  const trail=trailRows();
  return `${head("Yours","My notebook","It is kept in this browser and nowhere else, so save a copy to a file now and then.")}
  <div class="bk-two"><section class="bk-main" aria-label="What you have kept and written">${nbWall()}</section>${nbSoFar()}</div>
  ${panel("mywork","Save or move my work",`<div class="bp-sw"><p>Save everything in this notebook to a file, or bring it back from one. Do this before you clear your browser, or when you move to another computer.</p><div class="row"><button type="button" class="btn pri" data-sw-open>Save or move my work</button></div></div>`)}
  ${panel("seals","Seals",sealsHTML())}
  ${panel("trail","Where you have been",trail.length?`<ol class="trail">${trail.slice(0,12).map(([k,t,iso])=>`<li><button type="button" class="link" data-go="${esc(k)}">${esc(t)}</button> <span class="note">${esc(ago(iso))}</span></li>`).join("")}</ol>`:`<p class="note">The pages you open will be listed here.</p>`)}`};
