/* ================= LEARN YOUR LINES =================
   #quotes.learn: one quotation at a time, learned the way an actor learns a part. Five short goes (read it, some words gone, first letters
   only, from memory, what it is for), then the line comes back after 1, 3, 7, 21 and 45 days, straight at “from memory”.
   A typed line is checked word for word; a small slip in spelling is shown but does not count against the line.
   The mirror has a bulb for each core line (QUOTES[].core). Art: src/art/60-learn.js. Styles: zz-72-learn.css.
   U.notes.learn.<quotation id> = "<times known>|<day number it is due>", so saved work covers it. */
const LN_GAPS=[1,3,7,21,45],LN_STEPS=["Read it","Fill the gaps","First letters","From memory","What it is for"];
const lnRec=id=>{const m=String(nb("learn."+id)||"").match(/^(\d+)\|(\d+)$/);return m?{n:+m[1],due:+m[2]}:null};
const lnPut=(id,n,days)=>{nbSet("learn."+id,n+"|"+(dayIndex()+days));save()};
/* how a line stands: "" not begun, "a" learned once, "b" still known a week or more later; and whether it is due */
const lnState=id=>{const r=lnRec(id);return !r?"":r.n>=3?"b":"a"},lnDue=id=>{const r=lnRec(id);return !!r&&r.due<=dayIndex()};
const lnCore=()=>QB.filter(q=>q.core&&frAllowed(q.act)).map(q=>q.id);
const lnAllDue=()=>QB.filter(q=>qOK(q.id)&&lnDue(q.id)).map(q=>q.id);
const lnShort=l=>l.slice().sort((a,b)=>QUOTE(a).text.split(" ").length-QUOTE(b).text.split(" ").length);
const LN_DECKS=()=>[["core","Core lines"],["kept","Kept lines"],["all","Every line"]].concat(PPL.filter(p=>QB.some(q=>q.who===p.id&&qOK(q.id))).map(p=>[p.id,p.name]));
const lnDeck=()=>{const d=V.lnDeck||"core";return d==="core"?lnCore():d==="kept"?U.saved.map(s=>s.id).filter(qOK):QB.filter(q=>qOK(q.id)&&(d==="all"||q.who===d)).map(q=>q.id)};
/* what to learn next: a line that is due, then the shortest one not begun */
const lnNext=not=>{const l=lnDeck().filter(id=>id!==not),due=lnAllDue().filter(id=>id!==not);return due[0]||lnShort(l.filter(id=>!lnRec(id)))[0]||""};
const lnWhen=n=>n===1?"tomorrow":n<7?"on "+rpDay(n).toLocaleDateString("en-GB",{weekday:"long"}):"in "+(n===7?"a week":n===21?"three weeks":"six weeks");
function lnOpen(id){V.ln={id,step:lnDue(id)?3:0,back:lnDue(id),shown:{},typed:"",res:null,pick:"",look:false}}
const lnCur=()=>{if(!V.ln||!QUOTE(V.ln.id)||!qOK(V.ln.id)){const id=lnNext("")||lnDeck()[0]||lnCore()[0];if(!id)return null;lnOpen(id)}return V.ln};

/* one edit apart (a letter added, lost, changed, or two swapped): a slip of spelling in a word of five letters or more */
function lnNear(a,b){if(a.length<5||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]===b[i])i++;const x=a.slice(i),y=b.slice(i);
  return x.slice(1)===y.slice(1)||x.slice(1)===y||x===y.slice(1)||(x[0]===y[1]&&x[1]===y[0]&&x.slice(2)===y.slice(2))}
/* the line against what was typed: each word of the line as right, misspelt or missing, and the words that are not in it */
function lnMark(line,typed){
  const show=line.split(/\s+/).map(w=>({w,k:pcWords(w).join(" ")})),a=show.filter(x=>x.k),b=pcWords(typed),same=(x,y)=>x===y||x.replace(/'/g,"")===y.replace(/'/g,"")?2:lnNear(x,y)?1:0;
  const L=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=a.length-1;i>=0;i--)for(let j=b.length-1;j>=0;j--)L[i][j]=Math.max(L[i+1][j],L[i][j+1],same(a[i].k,b[j])?L[i+1][j+1]+1:0);
  const extra=[];let i=0,j=0;while(i<a.length||j<b.length){const s=i<a.length&&j<b.length?same(a[i].k,b[j]):0;
    if(s&&L[i][j]===L[i+1][j+1]+1){a[i].ok=s;i++;j++}else if(j<b.length&&(i>=a.length||L[i][j]===L[i][j+1])){extra.push(b[j]);j++}else i++}
  return {words:show,extra,got:a.filter(x=>x.ok).length,of:a.length}}

/* the words that go first: the longer ones, about one in three, never two together where it can be helped */
function lnGaps(q){const w=q.text.split(/\s+/),key=q.ex&&q.ex.w?pcWords(q.ex.w.word):[],l=w.map((x,i)=>[i,pcWords(x).join("").length+(key.includes(pcWords(x)[0])?9:0)]).filter(x=>x[1]>2).sort((a,b)=>b[1]-a[1]||a[0]-b[0]),want=Math.max(1,Math.round(w.length/3)),out=[];
  l.forEach(([i])=>{if(out.length<want&&!out.includes(i-1)&&!out.includes(i+1))out.push(i)});return out}
/* three things a line could prove: its own, and two from lines by somebody else on other themes */
function lnUses(id){const q=QUOTE(id);if(!q.ex||!q.ex.arg)return null;const o=QB.filter(x=>x.id!==id&&x.ex&&x.ex.arg&&x.who!==q.who&&qOK(x.id)&&!arr(x.themes).some(t=>arr(q.themes).includes(t)));if(o.length<2)return null;
  let h=dayIndex();for(const c of id)h=h*31+c.charCodeAt(0)>>>0;const a=o[h%o.length],r=o.filter(x=>x.id!==a.id&&x.who!==a.who),b=(r.length?r:o.filter(x=>x!==a))[h%7%(r.length||1)]||o[0];
  const l=[id,a.id,b.id];return [l[h%3],l[(h+1)%3],l[(h+2)%3]]}

const lnLine=(q,inner)=>`<p class="ln-line${q.sd?" sd":""}${q.text.length>90?" long":""}">${q.sd?inner:`<span aria-hidden="true">“</span>${inner}<span aria-hidden="true">”</span>`}</p>`;
function lnStep(st,q){
  const nx=(l,x)=>`<button type="button" class="btn pri" data-act="lnStep" data-n="${st.step+1}">${l}</button>${x||""}`,s=st.step;
  if(s===0)return `${lnLine(q,esc(q.text))}${q.ex?`<p class="ln-say">${rich(q.ex.says)}</p>`:""}<p class="ln-do">Read it aloud twice. ${q.sd?"It is a stage direction, so nobody on stage says it: use it to write about what the audience sees.":"Say it the way "+esc(whoFirst(q.who))+" would."}</p><div class="row">${nx("I have said it twice")}${sbSayTwo(q.text)}${lensBtn(q.id)}</div>`;
  if(s===1){const g=lnGaps(q),left=g.filter(i=>!st.shown[i]).length;return `${lnLine(q,q.text.split(/\s+/).map((w,i)=>g.includes(i)?st.shown[i]?`<b class="ln-back">${esc(w)}</b>`:`<button type="button" class="ln-gap" data-act="lnGap" data-i="${i}" style="--w:${Math.min(12,w.length)}ch" aria-label="A missing word. Say it, then press to check."></button>`:esc(w)).join(" "))}<p class="ln-do">Say the whole line, with the missing words. Press a gap to check it.</p><div class="row">${nx(left?"Next":"Fewer words still")}</div>`}
  if(s===2)return `${lnLine(q,st.look?esc(q.text):pcHint(q.text))}<p class="ln-do">Only the first letters are left. Say the line, then look.</p><div class="row">${st.look?nx("I had it"):""}<button type="button" class="btn${st.look?"":" pri"}" data-act="lnLook">${st.look?"Hide it and go again":"Check"}</button></div>`;
  if(s===3)return st.res?lnResult(st,q):`${st.back?`<p class="ln-do ln-first">You learned this one before. ${q.sd?"":"Can you still hear it? "}The first word is <b>${esc(q.text.split(/\s+/)[0])}</b>.</p>`:`<p class="ln-do ln-first">Nothing to help you this time. Type it, or say it aloud and then check.</p>`}<label class="sr" for="ln-t">The line, from memory</label><textarea class="inp ln-t" id="ln-t" rows="2" data-in="lnType" placeholder="Type the line" autocapitalize="sentences" spellcheck="false">${esc(st.typed)}</textarea><div class="row"><button type="button" class="btn pri" data-act="lnCheck">Check it</button><button type="button" class="btn" data-act="lnStep" data-n="2">First letters again</button></div>`;
  return lnUse(st,q)}
function lnResult(st,q){const r=st.res,typed=r.got>0||r.extra.length,sp=r.words.some(w=>w.ok===1),right=r.got===r.of&&!r.extra.length;
  const line=lnLine(q,typed?r.words.map(w=>!w.k?esc(w.w):w.ok===2?esc(w.w):w.ok===1?`<b class="ln-sp">${esc(w.w)}</b>`:`<b class="ln-miss">${esc(w.w)}</b>`).join(" "):esc(q.text));
  const say=!typed?"Did you have it, word for word?":right?sp?"You have the line. Check the spelling of the underlined word.":"Word for word.":r.got===r.of?`Every word is there, with ${r.extra.length} extra: <s>${esc(r.extra.join(" "))}</s>`:`${r.got} of ${r.of} words. The ones you missed are in red.`;
  const ok=right||(typed&&r.got===r.of);
  return `${line}<p class="ln-do" role="status">${say}</p><div class="row">${typed?ok?`<button type="button" class="btn pri" data-act="lnGot">${st.back?"Carry on":"Next"}</button>`:`<button type="button" class="btn pri" data-act="lnAgain">Try it again</button><button type="button" class="btn" data-act="lnStep" data-n="2">First letters again</button>`:`<button type="button" class="btn pri" data-act="lnGot">Yes, I had it</button><button type="button" class="btn" data-act="lnAgain">Not yet</button>`}</div>`}
function lnUse(st,q){const u=lnUses(q.id);
  const done=()=>{const n=(lnRec(q.id)||{n:1}).n,d=LN_GAPS[Math.min(n,LN_GAPS.length)-1],nx=lnNext(q.id);return `<p class="ln-end" role="status"><b>${st.back?"Still there.":"That one is yours."}</b> It comes back ${lnWhen(d)}, to see if it has stayed.</p><div class="row">${nx?`<button type="button" class="btn pri" data-act="lnGo" data-k="${nx}">${lnDue(nx)?"The next one due":"Learn another"}</button>`:""}${lensBtn(q.id)}</div>`};
  if(!u)return lnLine(q,esc(q.text))+done();
  return `${lnLine(q,esc(q.text))}<p class="ln-do">You know the words. Which of these points could you use it to prove?</p><ul class="ln-uses">${u.map((id,i)=>{const c=!st.pick?"":id===q.id?" yes":id===st.pick?" no":" dim";return `<li><button type="button" class="ln-u${c}" data-act="lnPick" data-k="${id}"${st.pick?" disabled":""}>${rich(QUOTE(id).ex.arg,{plain:true})}</button></li>`}).join("")}</ul>${st.pick?`${st.pick!==q.id?`<p class="ln-do" role="status">The first point fits a different line: ${qtext(QUOTE(st.pick))}</p>`.replace("The first point","The one you chose"):""}${done()}`:""}`}

function lnView(){
  const st=lnCur(),core=lnCore(),lit=core.filter(lnState).length,deck=lnDeck(),due=lnAllDue();
  if(!st)return `${head("Quotes","Learn your lines","")}${empty("No lines to learn yet")}`;
  const q=QUOTE(st.id),r=lnRec(st.id);
  const row=id=>{const x=QUOTE(id),s=lnState(id);return `<li><button type="button" class="ln-r" data-act="lnGo" data-k="${id}" aria-current="${id===st.id}"><i class="ln-b ${s}${lnDue(id)?" due":""}" aria-hidden="true"></i><span>${esc(x.text)}</span><small>${lnDue(id)?"Due today":s?s==="b"?"Known":"Learned":esc(x.sd?"Stage direction":whoFirst(x.who))}</small></button></li>`};
  return `${head("Quotes","Learn your lines","Five short goes at one line. Then it comes back tomorrow, in three days, in a week and in three weeks, so that it stays.")}
  <div class="ln-two"><aside class="ln-side" aria-label="The lines you know"><div class="ln-mir" data-egg="mirror">${ART.learn?ART.learn.mirror(core.map(lnState)):""}<span class="ln-face" aria-hidden="true">${q.who&&q.who!=="sd"?faceArt(q.who):artOf("learn","lamp")}</span></div>
    <p class="ln-n"><b>${lit}</b> of ${core.length} core lines learned</p><p class="note">${lit?"A bulb lights when you know a core line. It burns brighter if you still know it a week later.":"Learn a core line from memory and a bulb lights."}</p></aside>
   <section class="ln-card" aria-label="Learning one line"><p class="ln-cue"><b>${esc(q.sd?"Stage direction":whoName(q.who))}</b> ${esc(actLabel(q.act))}${q.moment?`, ${esc(q.moment)}`:""}</p>
    <ol class="ln-steps">${LN_STEPS.map((t,i)=>{const off=st.back&&i<3;return `<li${off?' class="off"':""}><button type="button" data-act="lnStep" data-n="${i}"${i===st.step?' aria-current="step"':""}${i>st.step&&!(r&&i<4)?" disabled":""}><i>${i+1}</i><span>${t}</span></button></li>`}).join("")}</ol>
    <div class="ln-go ln-s${st.step}">${lnStep(st,q)}</div></section></div>
  <section class="ln-script" aria-labelledby="ln-h"><div class="ln-sh"><h3 id="ln-h">The script</h3><span class="note">${due.length?`${due.length} due today`:"Nothing due today"}</span><label class="sr" for="ln-d">Which lines</label><select class="inp" id="ln-d" data-ch="lnDeck">${LN_DECKS().map(([k,l])=>`<option value="${esc(k)}"${(V.lnDeck||"core")===k?" selected":""}>${esc(l)}</option>`).join("")}</select></div>
   ${deck.length?`<ul class="ln-list">${deck.map(row).join("")}</ul>`:empty("No kept lines yet","Press the pin beside a line in Quotes to keep it.")}</section>`}
{const _q=VIEWS.quotes;VIEWS.quotes=(a,b)=>{if(a!=="learn")return _q(a,b);if(!b)V.lnFor="";else if(QUOTE(b)&&qOK(b)&&V.lnFor!==b){V.lnFor=b;lnOpen(b)}return lnView()}}
{const _s=SUB.quotes;SUB.quotes=()=>{const l=_s(),n=lnAllDue().length;l.splice(1,0,["quotes.learn","Learn your lines"+(n?` (${n})`:"")]);return l}}
const lnShow=()=>{rerender();const c=$("#main .ln-card");if(c){const y=c.getBoundingClientRect();if(y.top<0||y.top>innerHeight*.6)c.scrollIntoView({block:"start",behavior:S.calm?"auto":"smooth"})}};
ACT.lnGo=b=>{lnOpen(b.dataset.k);lnShow()};
ACT.lnStep=(b,e)=>{const st=V.ln;st.step=Math.min(4,+b.dataset.n);st.look=false;st.res=null;if(st.step<3){st.back=false;st.shown={}}rerender();const f=st.step===3?$("#ln-t"):e&&e.detail===0?$("#main .ln-go .btn"):null;if(f)f.focus({preventScroll:true})};
ACT.lnGap=b=>{V.ln.shown[b.dataset.i]=1;rerender();const f=$("#main .ln-gap")||$("#main .ln-go .btn");if(f)f.focus({preventScroll:true})};
ACT.lnLook=()=>{V.ln.look=!V.ln.look;rerender()};
IN.lnType=t=>{V.ln.typed=t.value};
ACT.lnCheck=()=>{const st=V.ln,q=QUOTE(st.id);st.res=lnMark(q.text,st.typed);const r=st.res;if((r.got||r.extra.length)&&r.got<r.of&&lnRec(st.id))lnPut(st.id,1,0);rerender();const b=$("#main .ln-go .btn");if(b)b.focus({preventScroll:true})};
ACT.lnAgain=()=>{const st=V.ln;if(!st.typed&&lnRec(st.id))lnPut(st.id,1,0);st.res=null;st.typed="";rerender();const t=$("#ln-t");if(t)t.focus({preventScroll:true})};
ACT.lnGot=()=>{const st=V.ln,r=lnRec(st.id),n=!r?1:r.due<=dayIndex()?Math.min(LN_GAPS.length,r.n+1):r.n;if(!r||r.due<=dayIndex()){lnPut(st.id,n,LN_GAPS[n-1]);bump("learn")}st.step=4;st.res=null;rerender();eggDo("learn-line")};
ACT.lnPick=b=>{V.ln.pick=b.dataset.k;rerender()};
CH.lnDeck=t=>{V.lnDeck=t.value;const id=lnNext("");if(id)lnOpen(id);rerender()};
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&e.target&&e.target.id==="ln-t"){e.preventDefault();V.ln.typed=e.target.value;ACT.lnCheck()}});
