/* ================= FROM THE PROMPT CORNER =================
   games.prompt: the prompter's book shows who speaks, when, and the first letter of each word. Say or type the line, then see it.
   Lines come from the bank only (spoken lines of sixteen words or fewer). A line you miss is marked wrong in the review queue
   (its Who said it? item), so it comes back in Review today. The best score lives under U.notes.play.prompt, which saved work covers. */
const PC_N=6;
const pcPool=()=>QB.filter(q=>!q.sd&&frAllowed(q.act)&&q.text.split(/\s+/).length>=4&&q.text.split(/\s+/).length<=16).map(q=>q.id);
/* each word to its first letter, keeping its punctuation: “Ask for the earth” becomes A f t e */
const pcHint=t=>t.split(/\s+/).map(w=>{const m=w.match(/^([^\p{L}\p{N}]*)([\p{L}\p{N}])[\p{L}\p{N}’'-]*(.*)$/u);return m?`<span class="pc-w">${esc(m[1])}<b>${esc(m[2])}</b>${esc(m[3])}</span>`:`<span class="pc-w">${esc(w)}</span>`}).join(" ");
const pcWords=t=>String(t||"").toLowerCase().replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}' ]+/gu," ").split(/\s+/).filter(Boolean);
/* how many of the line's words the pupil's try has, in order (a longest common run, so a small slip does not lose the rest) */
function pcMatch(line,tryT){const a=pcWords(line),b=pcWords(tryT);if(!b.length)return null;
  const L=Array.from({length:a.length+1},()=>new Array(b.length+1).fill(0));
  for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)L[i][j]=a[i-1]===b[j-1]?L[i-1][j-1]+1:Math.max(L[i-1][j],L[i][j-1]);
  return {got:L[a.length][b.length],of:a.length}}
VIEW_GAMES.prompt=()=>{
  const pool=pcPool();if(pool.length<4)return `${gameHead("From the prompt corner","")}${empty("Not enough lines yet")}`;
  const st=gstate("prompt",()=>({list:shuffle(pool).slice(0,Math.min(PC_N,pool.length)),i:0,score:0,shown:false,tryT:"",res:null}));
  if(st.i>=st.list.length){const P=nb("play.prompt")||{};
    return `${gameHead("From the prompt corner","")}<section class="panel flat gend"><p class="big">${st.score} of ${st.list.length}</p><p>${st.score===st.list.length?"Word perfect. You could prompt the whole cast.":"The lines you missed come back in Review today."}</p>${P.best?`<p class="note">Your best: ${P.best}.</p>`:""}
    <div class="row"><button type="button" class="btn pri" data-act="pcAgain">Six more lines</button>${goBtn("games","All games")}</div></section>${nowUse("who")}`}
  const id=st.list[st.i],q=QUOTE(id),m=st.shown?st.res:null;
  return `${gameHead("From the prompt corner",`Line ${st.i+1} of ${st.list.length}. Score ${st.score}.`)}
  <section class="panel flat pc-game"><div class="pc-book">
   <p class="pc-cue"><span class="pc-who">${esc(whoName(q.who))}</span> <span class="pc-where">${esc(actLabel(q.act))}${q.moment?" · "+esc(q.moment):""}</span></p>
   <p class="pc-hint" aria-label="The first letter of each word">${pcHint(q.text)}</p>
   ${st.shown?`<figure class="quote game-q pc-line"><blockquote class="q-text"><p>${qtext(q)}</p></blockquote></figure>`:""}</div>
   ${st.shown?`<div class="gfb" role="status">${m?`<p>Your try had <b>${m.got} of ${m.of}</b> words in the right order.</p>`:""}<p>Did you have it, word for word?</p>
     <div class="row"><button type="button" class="btn pri" data-act="pcMark" data-k="1">I had it</button><button type="button" class="btn" data-act="pcMark" data-k="0">Not yet</button>${lensBtn(id)}</div></div>`
   :`<p class="note">Say the line aloud, or type it. Then check.</p><label class="sr" for="pc-try">Your try</label><textarea class="inp pc-try" id="pc-try" rows="2" data-in="pcTry" placeholder="Type the line, if you like">${esc(st.tryT)}</textarea>
     <div class="row"><button type="button" class="btn pri" data-act="pcShow">Check the line</button></div>`}
  </section>`};
IN.pcTry=t=>{const st=GS.prompt;if(st)st.tryT=t.value};
ACT.pcShow=()=>{const st=GS.prompt;if(!st)return;const q=QUOTE(st.list[st.i]);st.res=pcMatch(q.text,st.tryT);st.shown=true;rerender()};
ACT.pcMark=b=>{const st=GS.prompt;if(!st||!st.shown)return;const id=st.list[st.i],ok=b.dataset.k==="1";if(ok)st.score++;
  if(ITEMS["who."+id])mark("who."+id,ok);toastQ(ok?"right":"wrong");st.i++;st.shown=false;st.tryT="";st.res=null;
  if(st.i>=st.list.length){const P=nb("play.prompt")||{};if(st.score>(+P.best||0))nbSet("play.prompt",{best:st.score});bump("prompt");save()}rerender()};
ACT.pcAgain=()=>{delete GS.prompt;rerender()};
gameCards.push(["prompt","From the prompt corner","The prompter’s book gives you the first letter of each word. Can you say the line?",()=>pcPool().length>3,()=>{const b=best("prompt","best");return b?`Best: ${b}`:""}]);
