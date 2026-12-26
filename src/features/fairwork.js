/* ================= CLOSE WORK WITH LINES =================
   Four tools under Quotes, each one thing to do at a time and each on one screen:
   #quotes.weigh          a claim that says too much hangs from three lines; cut the one that will not hold it, then say it more fairly (WEIGH)
   #quotes.clinic.<id>    find the word that goes too far, rewrite the sentence, compare (CLINIC)
   #quotes.echoes.<id>    two lines that answer each other; tap what comes back, and a thread is drawn between them (ECHOES)
   #quotes.newq.<quote>   a line you know and a question you do not (NEWQ)
   Kept in U.notes: weigh (count), weigh_text, clinic, clinic_text, clinic_over, echo, echo_t, newq.<quote>.{w,s}. */
const fwNav=(label,list,cur,go,done)=>`<nav class="ba-pick" aria-label="${label}">${list.map(([id,t])=>`<button type="button" data-go="${go}.${id}"${id===cur?' aria-current="true"':""}${done(id)?' class="done"':""}>${esc(t)}</button>`).join("")}</nav>`;
/* words of a line as buttons; the punctuation stays outside them */
const fwTokens=t=>{const out=[];let i=0;t.split(/(\s+)/).forEach(p=>{if(p&&!/^\s+$/.test(p)){const m=p.match(/^([^\wÀ-ÿ]*)(.*?)([^\wÀ-ÿ]*)$/)||[p,"",p,""];out.push({pre:m[1],w:m[2],post:m[3],s:i,e:i+p.length})}i+=p.length});return out};
const fwIn=(t,phrases,tok)=>arr(phrases).some(p=>{const s=t.indexOf(p);return s>=0&&tok.s<s+p.length&&tok.e>s});
const fwWords=(t,act,cls,off)=>fwTokens(t).map((k,j)=>!k.w?esc(k.pre+k.post):`${esc(k.pre)}${off?`<span class="fw-w ${cls(k,j)}">${esc(k.w)}</span>`:`<button type="button" class="fw-w ${cls(k,j)}" data-act="${act}" data-j="${j}">${esc(k.w)}</button>`}${esc(k.post)}`).join(" ");
const fwBy=q=>`${esc(whoName(q.who))}, ${esc(actLabel(q.act))}`;

/* ---------- Weigh the evidence ---------- */
const weighPool=()=>WGH.filter(w=>arr(w.lines).every(id=>QUOTE(id)&&frAllowed(QUOTE(id).act)));
function weighView(){
  const pool=weighPool(),H=l=>head("Quotes","Weigh the evidence",l);if(!pool.length)return H("")+empty("No claims yet");
  const st=gstate("weigh",()=>({i:0,ans:null,log:[]}));st.i=Math.min(st.i,pool.length);
  if(st.i>=pool.length){const n=st.log.filter(Boolean).length;return `${H("")}<section class="panel flat rd-end gend"><div class="rd-res"><span class="rd-e" aria-hidden="true">${artOf("game","scales")}</span><p class="big">${n} of ${pool.length}</p>${rdThread(pool.length,st.log,pool.length)}<p>A fair claim is easier to prove than a loud one.</p><div class="row"><button type="button" class="btn pri" data-act="gameAgain" data-k="weigh">Play again</button>${goBtn("quotes.clinic","Interpretation clinic")}</div></div></section>${nowUse("weigh")}`}
  const w=pool[st.i],done=st.ans!=null;if(!st.ord||st.ord.k!==w.id)st.ord={k:w.id,o:shuffle(w.lines.map((_,i)=>i))};
  const cut=done?st.ord.o.indexOf(w.against):-1,path="notes.weigh_text."+w.id;
  return `${H("The claim hangs from three lines. Two of them hold it up, and one argues against it. Cut that one.")}
  <section class="panel flat fw-weigh"><div class="rd-top"><p class="count">Claim ${st.i+1} of ${pool.length}</p>${rdThread(pool.length,st.log,st.i)}</div>
   <div class="fw-hang${done?" cut c"+cut:""}"><div class="fw-slips">${st.ord.o.map((i,k)=>{const q=QUOTE(w.lines[i]);return `<button type="button" class="opt fw-slip${done?(i===w.against?" right":st.ans===i?" wrong":""):""}" data-act="weighPick" data-i="${i}"${done?" disabled":""}><span class="opt-n">${qtext(q)}</span><small>${fwBy(q)}</small></button>`}).join("")}</div>
    <svg class="fw-ropes" viewBox="0 0 300 54" preserveAspectRatio="none" aria-hidden="true">${[[50,86],[150,150],[250,214]].map(([a,b],k)=>k===cut?`<path class="fw-end" d="M${a} 0q-2 9 1 18"/><path class="fw-end fw-low" d="M${b} 54q3-9-1-16"/>`:`<path d="M${a} 0L${b} 54"/>`).join("")}</svg>
    <p class="fw-claim">${rich(w.claim)}</p></div>
   ${done?`<div class="fw-two"><div class="gfb" role="status"><p><b>${st.ans===w.against?"Yes.":"Not that one."}</b> ${rich(w.why)}</p></div>
    <div><label class="lab" for="${fid(path)}">Say the claim more fairly</label>${ta(path,"Priestley shows that … , but …",2,"Your fairer claim")}<details class="fold fw-see"><summary>Compare with ours</summary><div class="fold-body"><p>${cover(rich(w.fairer))}</p></div></details>
    <div class="row"><button type="button" class="btn pri" data-act="weighNext">${st.i+1>=pool.length?"See my score":"Next claim"}</button></div></div></div>`:""}</section>`}
ACT.weighPick=b=>{const st=GS.weigh,w=weighPool()[st.i];if(st.ans!=null)return;st.ans=+b.dataset.i;const ok=st.ans===w.against;st.log.push(ok);bump("weigh");toastQ(ok?"right":"wrong");rerender()};
ACT.weighNext=()=>{const st=GS.weigh;st.i++;st.ans=null;rerender()};

/* ---------- Interpretation clinic ---------- */
function clinicView(id){
  const H=head("Quotes","Interpretation clinic","This sentence says more than anyone could prove. Find the word that goes too far, then write the sentence again.");if(!CLN.length)return H+empty("Nothing here yet");
  const c=CLN.find(x=>x.id===(id||V.clN))||CLN.find(x=>!nb("clinic."+x.id))||CLN[0];V.clN=c.id;
  const i=CLN.indexOf(c),got=nb("clinic_over."+c.id),shown=!!nb("clinic."+c.id),found=got!=null,over=arr(c.over),path="notes.clinic_text."+c.id,toks=fwTokens(c.bad),hit=k=>over.includes(k.w.toLowerCase());
  const cls=(k,j)=>found?(hit(k)?"over":got===j?"no":""):"";
  return `${H}
  <section class="panel flat fw-clinic"><p class="count">Sentence ${i+1} of ${CLN.length}</p>
   <p class="fw-bad">${fwWords(c.bad,"clinicTap",cls,found)}</p>
   ${found?`<p class="fw-say" role="status">${toks[got]&&hit(toks[got])?"<b>Yes.</b>":"<b>Look again.</b> The ringed words are the ones to change."} ${rich(c.why)}</p>
   <div class="fw-two"><div><label class="lab" for="${fid(path)}">Write it again, so that a careful reader would agree</label>${ta(path,"Use may or seems. Add a few words from the play. Say what they show.",4,"Your new sentence")}</div>
    <div>${shown?`<div class="fw-ours"><p class="lab">One way to do it</p><p>${rich(c.fix)}</p></div>`:`<p class="note">Write yours first. There is more than one good answer.</p>`}
     <div class="row"><button type="button" class="btn${shown?"":" pri"}" data-act="clinicShow">${shown?"Hide ours":"Compare with ours"}</button><button type="button" class="btn${shown?" pri":""}" data-act="clinicGo" data-d="1">${i<CLN.length-1?"Next sentence":"Back to the first"}</button></div></div></div>`
    :`<p class="note">Tap a word.</p>`}
   ${i?`<p class="row"><button type="button" class="btn sm" data-act="clinicGo" data-d="-1">Previous sentence</button></p>`:""}</section>${shown&&i===CLN.length-1?nowUse("clinic"):""}`}
const clnNow=()=>CLN.find(x=>x.id===V.clN)||CLN[0];
ACT.clinicTap=b=>{const c=clnNow(),j=+b.dataset.j;nbSet("clinic_over."+c.id,j);save();toastQ(arr(c.over).includes(fwTokens(c.bad)[j].w.toLowerCase())?"right":"wrong");rerender()};
ACT.clinicShow=()=>{const c=clnNow(),was=nb("clinic."+c.id);nbSet("clinic."+c.id,was?0:1);if(!was)bump("clinic");save();rerender()};
ACT.clinicGo=b=>{const n=CLN.length;go("quotes.clinic."+CLN[(CLN.indexOf(clnNow())+(+b.dataset.d)+n)%n].id)};

/* ---------- Echoes ---------- */
const echPool=()=>ECH_L.filter(e=>QUOTE(e.a)&&QUOTE(e.b)&&frAllowed(QUOTE(e.a).act)&&frAllowed(QUOTE(e.b).act));
const echPic=q=>q.who==="sd"?`<span class="fw-lamp ${q.act&&/hard/.test(q.text)?"hard":"soft"}" aria-hidden="true">${typeof ART!=="undefined"&&ART.symbol&&ART.symbol.lamp||""}</span>`:personArt(q.who,"");
function echoesView(id){
  const pool=echPool(),H=head("Quotes","Echoes","A line from one act answers a line from another. Use a pair like this and one paragraph can cover the whole play.");if(!pool.length)return H+empty("Nothing here yet");
  const e=pool.find(x=>x.id===(id||V.ecN))||pool[0];V.ecN=e.id;const A=QUOTE(e.a),B=QUOTE(e.b),got=nb("echo_t."+e.id),open=got!=null,path="notes.echo."+e.id,same=arr(e.same);
  const line=(q,k)=>`<figure class="fw-line fw-l${k}">${echPic(q)}<div><blockquote><p>${q.sd?"":"“"}${k?fwWords(q.text,"echTap",(t,j)=>open?(fwIn(q.text,[same[1]],t)?"echo":got===j?"no":""):"",open):fwTokens(q.text).map(t=>`${esc(t.pre)}<span class="fw-w${open&&fwIn(q.text,[same[0]],t)?" echo":""}">${esc(t.w)}</span>${esc(t.post)}`).join(" ")}${q.sd?"":"”"}</p></blockquote><figcaption>${fwBy(q)}</figcaption></div></figure>`;
  return `${H}
  <section class="panel flat fw-echo">${fwNav("Pairs of lines",pool.map(x=>[x.id,x.title]),e.id,"quotes.echoes",k=>nb("echo_t."+k)!=null)}
   <div class="fw-pair${open?" open":""}">${line(A,0)}${line(B,1)}<svg class="fw-thread" aria-hidden="true"><path d=""/></svg></div>
   ${open?`<div class="fw-two"><div><p class="lh">${rich(e.ask)}</p>${ta(path,"In Act 1 … , but later …",3,"Your answer")}</div><div class="gfb"><p class="lab">One reading</p><p>${rich(e.what)}</p><div class="row">${lensBtn(e.a)}${lensBtn(e.b)}</div></div></div>`:`<p class="lh fw-ask">Tap the word in the second line that answers the first.</p>`}</section>`}
ACT.echTap=b=>{const e=echPool().find(x=>x.id===V.ecN);if(!e)return;const j=+b.dataset.j,t=QUOTE(e.b).text;nbSet("echo_t."+e.id,j);save();toastQ(fwIn(t,[e.same[1]],fwTokens(t)[j])?"right":"wrong");rerender()};
/* the thread runs from the words in one line to the words in the other, wherever the page has put them */
function fwThread(){const p=$(".fw-pair.open");if(!p)return;const a=$$(".fw-l0 .echo",p),b=$$(".fw-l1 .echo",p),s=$(".fw-thread",p);if(!a.length||!b.length||!s)return;
  const o=p.getBoundingClientRect(),wide=innerWidth>860;s.setAttribute("viewBox",`0 0 ${o.width} ${o.height}`);
  /* leave each line on the side nearer to its words, so that the thread does not cross the quotation */
  const end=l=>{const f=l[0].getBoundingClientRect(),row=l.filter(x=>Math.abs(x.getBoundingClientRect().top-f.top)<6),g=row[row.length-1].getBoundingClientRect(),q=l[0].closest("blockquote").getBoundingClientRect(),up=f.top-q.top<=q.bottom-f.bottom;
    return {x:(f.left+g.right)/2-o.left,y:(up?f.top+3:f.bottom+1)-o.top,up}};
  const A=end(a),B=end(b);if(!wide){const l=b[0].closest(".fw-line").getBoundingClientRect().top-o.top;s.firstElementChild.setAttribute("d",`M${A.x} ${A.up?A.y+30:A.y}C${A.x} ${l} ${B.x} ${l-10} ${B.x} ${b[0].getBoundingClientRect().top-o.top}`)}
  else{const c=e=>e.up?-12:Math.max(A.y,B.y)+40;s.firstElementChild.setAttribute("d",`M${A.x} ${A.y}C${A.x} ${c(A)} ${B.x} ${c(B)} ${B.x} ${B.y}`)}
  s.firstElementChild.setAttribute("pathLength","1")}
AFTER.quotes=(f=>(x,y)=>{if(f)f(x,y);if(x==="echoes")fwThread()})(AFTER.quotes);
addEventListener("resize",()=>{if(ROUTE&&ROUTE.v==="quotes")fwThread()});

/* ---------- Old line, new question ---------- */
const nqPool=()=>NQ_L.filter(n=>QUOTE(n.qid)&&frAllowed(QUOTE(n.qid).act));
function newqView(id){
  const pool=nqPool(),H=head("Quotes","Old line, new question","The exam will ask something you have not practised. Take a line you know, and find the words in it that answer.");if(!pool.length)return H+empty("Nothing here yet");
  const n=pool.find(x=>x.qid===(id||V.nqN))||pool.find(x=>!arr(nb("newq."+x.qid+".w")).length)||pool[0];V.nqN=n.qid;
  const i=pool.indexOf(n),q=QUOTE(n.qid),mine=arr(nb("newq."+n.qid+".w")),shown=V.nqShow===n.qid,path="notes.newq."+n.qid+".s";
  return `${H}
  <section class="panel flat fw-new"><p class="count">Line ${i+1} of ${pool.length}</p><h3 class="fw-q">${rich(n.ask)}</h3>
   <figure class="fw-line fw-one">${echPic(q)}<div><blockquote><p>${q.sd?"":"“"}${fwWords(q.text,"nqTap",(k,j)=>(mine.includes(j)?"on":"")+(shown&&fwIn(q.text,n.pick,k)?" echo":""))}${q.sd?"":"”"}</p></blockquote><figcaption>${fwBy(q)}</figcaption></div></figure>
   <div class="fw-two"><div><label class="lab" for="${fid(path)}">Answer in one sentence, using only the words you picked</label>${ta(path,"The word … suggests that …",3,"Your sentence")}</div>
    <div>${shown?`<div class="gfb" role="status"><p>${rich(n.why)}</p><p class="note">Our words are underlined. If you chose others, can you defend them?</p></div>`:`<p class="note">${mine.length?`You have picked ${mine.length} word${mine.length===1?"":"s"}.`:"Tap the words that answer the question."}</p>`}
     <div class="row"><button type="button" class="btn${shown?"":" pri"}" data-act="nqShow"${mine.length?"":" disabled"}>${shown?"Hide ours":"Compare with ours"}</button>${lensBtn(n.qid)}<button type="button" class="btn${shown?" pri":""}" data-act="nqGo">${i<pool.length-1?"Next line":"Back to the first"}</button></div></div></div></section>`}
ACT.nqTap=b=>{const k="newq."+V.nqN+".w",j=+b.dataset.j,m=arr(nb(k)).slice(),at=m.indexOf(j);if(at<0)m.push(j);else m.splice(at,1);nbSet(k,m);save();rerender()};
ACT.nqShow=()=>{V.nqShow=V.nqShow===V.nqN?"":V.nqN;rerender()};
ACT.nqGo=()=>{const l=nqPool(),i=l.findIndex(x=>x.qid===V.nqN);go("quotes.newq."+l[(i+1)%l.length].qid)};
{const _q=VIEWS.quotes,Q4={weigh:weighView,clinic:clinicView,echoes:echoesView,newq:newqView};VIEWS.quotes=(a,b)=>Q4[a]?Q4[a](b):_q(a,b)}
