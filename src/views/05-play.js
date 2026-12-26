/* ================= VIEWS: the play, acts, the chain ================= */
VIEWS.play=(a,b)=>{
  if(a==="games")return VIEWS.games(b,"");
  const stage=ACTL.filter(x=>arr(x.stage).length),irony=ACTL.filter(x=>arr(x.irony).length);
  return `${timelineHTML(a,b)}
  ${panel("ways","Ways in",`<p class="note">There is more than one way into a play. Start where you are most curious.</p><div class="cards tools"><button type="button" class="card" data-go="people"><b>A person</b><span>Who they are, and who is tied to whom.</span></button><button type="button" class="card" data-go="quotes"><b>A line</b><span>Pick one and look closer.</span></button><button type="button" class="card" data-go="ideas"><b>An idea</b><span>Responsibility, class, gender, age, hypocrisy.</span></button><button type="button" class="card" data-go="trace"><b>A thread</b><span>Follow one person or idea through every act.</span></button><button type="button" class="card" data-go="steps"><b>A question</b><span>Start from an exam question and work backwards.</span></button></div>`)}
  ${panel("whole","The whole play on one thread",`<p class="note">Every dot is a line in the quotation bank, in order, act by act. Choose a person or an idea in Trace and their lines light up.</p>${threadHTML([])}<p class="row">${goBtn("trace","Trace something","sm pri")}</p>`)}
  ${panel("chain","Eva Smith’s story: the chain of events",`<p class="note">The family learns about Eva one person at a time. Switch between the order it happened and the order Priestley reveals it, and notice what the second order does to the audience.</p>${loomArt()}${chainWrap()}`)}
  ${panel("timeline","Timeline: Eva Smith, 1910 to 1912",TLN.length?`<p class="note">When it happened, what happened, and why it matters. Most of this happens offstage: the audience is told it, by people with reasons to shape the telling.</p><ol class="timeline">${TLN.map(t=>`<li class="tl-item"><p class="tl-when">${esc(t.when||"")}</p><p class="tl-what">${rich(t.what||"")}</p>${t.why?`<p class="tl-why"><b>Why it matters:</b> ${cover(rich(t.why))}</p>`:""}</li>`).join("")}</ol>`:"")}
  ${panel("stagecraft","Stagecraft: lighting, doorbell, telephone, curtains",stage.length?stage.map(x=>`<div class="stage-block"><h4 class="lh">${esc(actLabel(x.n))}</h4>${plist(x.stage)}</div>`).join(""):"",{})}
  ${panel("irony","Dramatic irony",irony.length?irony.map(x=>`<div class="stage-block"><h4 class="lh">${esc(actLabel(x.n))}</h4>${plist(x.irony)}</div>`).join(""):"",{d:2})}
  ${nextStep([ACTL[0]&&["Start with "+actLabel(ACTL[0].n),"What happens, how it is staged, and the lines to know.",`data-go="act.${ACTL[0].n}"`],["Meet the people","Who they are, and who changes.",`data-go="people"`]])}`};
VIEWS.chain=()=>`${head("An Inspector Calls","Chain of events","Each person in the family played a part in Eva Smith’s story. Priestley does not tell it in the order it happened.")}<section class="panel flat">${loomArt()}${chainWrap()}</section>`;
/* what happens, one moment at a time: the picture from the Timeline, a plain line or two, and from Useful the detail worth adding */
const beatsHTML=x=>{const beats=arr(x.onstage),more=arr(x.detail),ms=arr(((typeof MOMENTS!=="undefined"?MOMENTS:{})[x.n]||{}).moments);
  const pic=i=>{const k=ms.findIndex(m=>m.beat===i),n=x.n==="end"&&i===0?"3.6":k>=0?x.n+"."+(k+1):"";return n?artOf("moment",n):""};
  const only=V.btOnly&&!!ART.beat,seen=V.btSeen||{};
  return beats.length?`${ART.beat?`<p class="row bt-row"><button type="button" class="btn sm" data-act="btOnly" aria-pressed="${!!only}">${only?"Show all the words":"Tell it from the pictures"}</button>${x.n==="end"?"":goBtn("games.freeze","Freeze frame","sm")}</p>`:""}<ol class="beats bt" data-n="${beats.length}">${beats.map((b,i)=>{const p=(ART.beat||{})[x.n+"."+(i+1)]||pic(i);return `<li class="beat${p?" has-pic":""}">${p?`<span class="bt-pic" aria-hidden="true" style="--i:${i}">${p}</span>`:""}<div class="bt-t">${only&&!seen[x.n+"."+i]?`<p>Say what happens here, then check.</p><p><button type="button" class="btn sm" data-act="btSee" data-k="${x.n}.${i}">Check scene ${i+1}</button></p></div></li>`:`<p>${richBeat(b)}</p>${more[i]?`<p class="bt-more" data-d="2">${rich(more[i])}</p>`:""}</div></li>`}`}).join("")}</ol>`:""};
ACT.btOnly=()=>{V.btOnly=!V.btOnly;V.btSeen={};rerender()};
ACT.btSee=b=>{(V.btSeen=V.btSeen||{})[b.dataset.k]=1;rerender()};
VIEWS.act=a=>{
  const x=ACTN(a);if(!x)return `${head("The play","Act "+esc(a||""))}${empty("This act is not written yet","Try the list of acts.")}${goBtn("play","The play")}`;
  if(!frAllowed(x.n))return `${head(x.n==="end"?"The end":"Act "+x.n,x.title||actLabel(x.n),"")}${frLocked(x.n)}`;
  const i=ACTL.indexOf(x),prev=ACTL[i-1],next=ACTL[i+1],done=!!U.studied["act."+x.n];
  const beats=arr(x.onstage);
  const kq=arr(x.key).filter(q=>QUOTE(q));
  const body=`${head(x.n==="end"?"The end":"Act "+x.n,x.title||actLabel(x.n),pick(x,"summary","lede")||"")}
  ${ptHTML(String(x.n))}
  <div class="row act-bar"><button type="button" class="btn sm" data-act="markStudied" data-p="act.${x.n}" aria-pressed="${done}">${done?"Marked as read":"Mark as read"}</button>${prev?goBtn("act."+prev.n,"← "+actLabel(prev.n),"sm"):""}${next?goBtn("act."+next.n,actLabel(next.n)+" →","sm"):""}</div>
  ${panel("onstage","What happens onstage",beatsHTML(x))}
  ${panel("learn","What we learn, and the turning point",(x.reveals?`<h4 class="lh">What is revealed</h4><p>${cover(rich(x.reveals))}</p>`:"")+(x.turning?`<h4 class="lh">The turning point</h4><p>${cover(rich(x.turning))}</p>`:""))}
  ${panel("stagecraft","Stagecraft",plist(x.stage,"stage"))}
  ${panel("irony","Dramatic irony",plist(x.irony),{d:2})}
  ${panel("key","The lines to know",kq.length?qcards(kq):"")}
  ${panel("chain","Eva’s story in this act",CHN.some(c=>String(c.revealed)===String(x.n))?`<p class="note">These parts of the chain are revealed in this act.</p>${chainWrap(x.n)}`:"")}
  ${panel("stairs","Five questions, each harder than the last",typeof srHTML==="function"?srHTML(String(x.n)):"")}
  ${panel("stretch","A harder question",x.stretch?wayHTML("act."+x.n,x.stretch):"",{d:3})}
  ${nextStep([next?["Read "+actLabel(next.n),"The next act.",`data-go="act.${next.n}"`]:["Plan an essay","Pick a past question and take it one step at a time.",`data-go="steps"`],kq[0]?["Look closer at a line",`Take apart one of the lines to know.`,`data-act="explode" data-q="${kq[0]}"`]:null])}`;
  return body};
