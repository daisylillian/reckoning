/* ================= HEARD TWICE =================
   games.heard[.<quote id>]: one line and two listeners. First what a guest at the table might make of it in 1912; then the pupil
   chooses which of three things that happened afterwards changes it most; then what somebody in the stalls may hear in 1946, and a
   sentence for an essay. Content: HEARD (src/content/heard.js). Kept under U.notes.heard.<quote id> {k, line}. */
const HD_L=typeof HEARD!=="undefined"?HEARD:[];
const hdOpen=()=>HD_L.filter(h=>QUOTE(h.q)&&frAllowed(QUOTE(h.q).act));
const hdState=id=>nb("heard."+id)||{};
const hdDone=()=>HD_L.filter(h=>hdState(h.q).k!=null).length;
VIEW_GAMES.heard=(a,b)=>{
  const list=hdOpen();if(!list.length)return gameHead("Heard twice","")+empty("Nothing here yet");
  const h=list.find(x=>x.q===(b||V.hd))||list.find(x=>hdState(x.q).k==null)||list[0];V.hd=h.q;
  const q=QUOTE(h.q),st=hdState(h.q),done=st.k!=null,i=list.indexOf(h),path="notes.heard."+h.q+".line";
  const order=shuffleStable([0,1,2],pkSeed(h.q));
  return `${gameHead("Heard twice","The play is set in 1912 and was written for people who knew what came next. One line, two listeners.")}
  <section class="panel flat hd">
   <div class="ask-row"><label class="qf-f" for="hd-pick"><span class="lab">Line ${i+1} of ${list.length}</span><select id="hd-pick" data-ch="hd-pick">${list.map(x=>`<option value="${x.q}"${x===h?" selected":""}>${esc(QUOTE(x.q).text)}${hdState(x.q).k!=null?" (heard)":""}</option>`).join("")}</select></label>
   <figure class="quote game-q"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote><figcaption class="pk-who">${esc(whoName(q.who))}, ${esc(actLabel(q.act))}</figcaption></figure></div>
   <div class="hd-two">
    <section class="hd-ear hd-a"><div class="hd-pic">${artOf("ear","1912")||""}</div><h4>A guest at the table, 1912</h4><p>${rich(h.then)}</p></section>
    <section class="hd-gap"><h4>Which of these changes the line most?</h4>
   <div class="choices hd-facts" role="group" aria-label="What happened in between">${order.map(k=>`<button type="button" class="opt${done?(k===h.k?" right":k===st.k?" wrong":""):""}" data-act="hdAns" data-k="${k}"${done?" disabled":""}><span class="opt-n">${esc(h.facts[k])}</span></button>`).join("")}</div></section>
    <section class="hd-ear hd-b${done?"":" dark"}"><div class="hd-pic">${artOf("ear","1946")||""}</div><h4>Somebody in the stalls, 1946</h4>${done?`<p role="status">${rich(h.now)}</p>`:`<p class="note">First, choose what has happened in between.</p>`}</section></div>
   ${done?`<div class="gfb"><p><b>${st.k===h.k?"Yes.":"That is not the one that matters here."}</b> ${st.k!==h.k&&/19(5|7)\d/.test(h.facts[st.k])?"The people in the stalls could not know about that yet.":""}</p>
    <h4 class="lh">Use it in an essay</h4><p class="sc-frame">${rich(h.use)}</p>
    <p data-d="2">Notice that the history arrives after the word <i>because</i>, <i>so</i> or <i>to an audience</i>. That way it explains the effect of the line.</p>
    <p data-d="3"><b>Push it further.</b> Is there a third ear? Say what a listener today might hear that neither of these two would.</p>
    <label class="lab" for="${fid(path)}">Your own version</label>${ta(path,"In 1912 this might sound … but to an audience in 1946 …",2,"Your own version")}
    <div class="row">${lensBtn(h.q)}${keepBtn(h.q)}<button type="button" class="btn pri" data-act="hdNext">Another line</button></div></div>`:""}
  </section>`};
ACT.hdAns=b=>{const h=HD_L.find(x=>x.q===V.hd),k=+b.dataset.k;if(!h||hdState(h.q).k!=null)return;nbSet("heard."+h.q,Object.assign({},hdState(h.q),{k}));save();toastQ(k===h.k?"right":"wrong");rerender()};
ACT.hdNext=()=>{const l=hdOpen(),i=l.findIndex(x=>x.q===V.hd),n=l.slice(i+1).concat(l.slice(0,i+1)).find(x=>hdState(x.q).k==null)||l[(i+1)%l.length];go("games.heard."+n.q)};
CH["hd-pick"]=t=>go("games.heard."+t.value);
gameCards.push(["heard","Heard twice","One line, a 1912 ear and a 1946 ear. What changed in between?",()=>hdOpen().length>0,()=>{const n=hdDone();return n?n+" of "+HD_L.length+" heard":""}]);
