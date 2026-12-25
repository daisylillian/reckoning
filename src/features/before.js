/* ================= BEFORE AND AFTER =================
   games.before[.<id>]: two lines by one person. The pupil says which is spoken first, then what lies between them, then chooses the
   word in each that shows it, and ends with a comparing sentence. Content: BEFORE (src/content/before.js). The picture is ART.turn.
   Kept under U.notes.ba.<id> {o: first answer right or not, k, wa, wb, line}. */
const BA_L=typeof BEFORE!=="undefined"?BEFORE:[];
const baOpen=()=>BA_L.filter(x=>QUOTE(x.a)&&QUOTE(x.b)&&frAllowed(QUOTE(x.b).act)&&frAllowed(QUOTE(x.a).act));
const baState=id=>nb("ba."+id)||{};
const baOver=x=>{const s=baState(x.id);return s.wa!=null&&s.wb!=null};
const baSet=(x,o)=>{nbSet("ba."+x.id,Object.assign({},baState(x.id),o));save()};
const baHere=()=>BA_L.find(x=>x.id===V.ba);
/* a line as words to press; the punctuation stays outside the button */
const baWords=(x,side,st)=>{const q=QUOTE(x[side]),got=st["w"+side],open=st.k!=null;
  return `“${q.text.split(/\s+/).map(w=>{const m=w.match(/^([^\wÀ-ÿ]*)(.*?)([^\wÀ-ÿ]*)$/);if(!m||!m[2]||!open)return esc(w);
    return `${esc(m[1])}<button type="button" class="ba-w${got===m[2]?" on":""}" data-act="baWord" data-s="${side}" data-w="${esc(m[2])}" aria-pressed="${got===m[2]}">${esc(m[2])}</button>${esc(m[3])}`}).join(" ")}”`};
const baSaid=(x,side,st)=>{const w=st["w"+side];if(w==null)return "";const why=(side==="a"?x.wa:x.wb)[w];
  return `<p class="ba-why" role="status"><b>${esc(w)}</b> ${why?rich(why):"You may have a good reason for this one. Say it aloud, then try a stronger word if you can’t."}</p>`};
VIEW_GAMES.before=(a,b)=>{
  const list=baOpen();if(!list.length)return gameHead("Before and after","")+empty("Nothing here yet","These lines open when you have read to the end of the play.");
  const x=list.find(y=>y.id===(b||V.ba))||list.find(y=>!baOver(y))||list[0];V.ba=x.id;
  const st=baState(x.id),i=list.indexOf(x),seed=pkSeed(x.id),told=st.o!=null,said=st.k!=null,all=baOver(x),path="notes.ba."+x.id+".line";
  const sides=told?["a","b"]:seed%2?["b","a"]:["a","b"],qa_=QUOTE(x.a),qb=QUOTE(x.b);
  const card=s=>{const q=QUOTE(x[s]);return told?`<figure class="ba-card ba-${s}"><blockquote><p>${baWords(x,s,st)}</p></blockquote><figcaption>${esc(actLabel(q.act))}. ${esc(q.moment||"")}</figcaption>${baSaid(x,s,st)}</figure>`
    :`<button type="button" class="opt ba-card" data-act="baFirst" data-s="${s}"><span class="opt-n">${qtext(q)}</span></button>`};
  const step=!told?"Which of these is said first?":!said?"What lies between the two lines?":!all?"Now choose one word in each line that shows it.":"";
  return `${gameHead("Before and after","Two lines by the same person. Has anything changed between them?")}
  <section class="panel flat ba">
   <nav class="ba-pick" aria-label="People">${list.map(y=>`<button type="button" data-go="games.before.${y.id}"${y===x?' aria-current="true"':""}${baOver(y)?' class="done"':""}>${esc(y.name)}</button>`).join("")}</nav>
   <div class="ba-stage">${ART.turn?ART.turn(x.who,said?x.turn:""):""}</div>
   ${step?`<h3 class="lh ba-ask">${step}</h3>`:""}
   <div class="ba-two${told?"":" choices"}">${sides.map(card).join("")}</div>
   ${told&&!said?`<p class="note" role="status">${st.o?"Yes.":"It is the other way round."} ${esc(actLabel(qa_.act))}${qa_.act===qb.act?", and later in the same act.":", then "+esc(actLabel(qb.act))+"."}</p>
   <div class="choices ba-say">${shuffleStable([0,1,2],seed).map(k=>`<button type="button" class="opt" data-act="baSay" data-k="${k}"><span class="opt-n">${rich(x.say[k],{plain:true})}</span></button>`).join("")}</div>`:""}
   ${said?`<div class="gfb ba-fb"><p>${st.k===x.k?`<b>Yes.</b> ${esc(x.say[x.k])}`:`<b>Not quite.</b> ${rich(x.no[st.k]||"")} ${esc(x.say[x.k])}`}</p></div>`:""}
   ${all?`<div class="ba-end"><div><h4 class="lh">A sentence that compares them</h4><p class="sc-frame">${rich(x.cmp)}</p><p class="note" data-d="2">Look at the joining word. A comparison needs one: <i>but</i>, <i>whereas</i>, <i>only</i>, <i>so</i>.</p><p data-d="3"><b>Push it further.</b> ${rich(x.push)}</p></div>
    <div><label class="lab" for="${fid(path)}">Your own</label>${ta(path,x.turn==="same"?"Both times, … uses the word … , which shows that nothing has …":"At first … , with the word … , but later … , because …",3,"Your own comparing sentence")}
    <div class="row"><button type="button" class="btn" data-act="baAgain">Start this pair again</button><button type="button" class="btn pri" data-act="baNext">Another pair</button></div></div></div>`:""}
  </section>`};
ACT.baFirst=b=>{const x=baHere();if(!x)return;const o=b.dataset.s==="a"?1:0;baSet(x,{o});toastQ(o?"right":"wrong");rerender()};
ACT.baSay=b=>{const x=baHere();if(!x)return;const k=+b.dataset.k;baSet(x,{k});toastQ(k===x.k?"right":"wrong");V.baMove=true;rerender();V.baMove=false};
ACT.baWord=b=>{const x=baHere();if(!x)return;baSet(x,{["w"+b.dataset.s]:b.dataset.w});rerender()};
ACT.baAgain=()=>{const x=baHere();if(!x)return;nbSet("ba."+x.id,{line:baState(x.id).line||""});save();rerender()};
ACT.baNext=()=>{const l=baOpen(),i=l.findIndex(x=>x.id===V.ba),n=l.slice(i+1).concat(l.slice(0,i+1)).find(x=>!baOver(x))||l[(i+1)%l.length];go("games.before."+n.id)};
gameCards.push(["before","Before and after","Two lines by one person. Work out what has changed.",()=>baOpen().length>0,()=>{const n=BA_L.filter(baOver).length;return n?n+" of "+BA_L.length+" compared":""}]);
