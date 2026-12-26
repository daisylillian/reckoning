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
rdDef("prompt",{title:"From the prompt corner",each:"Line",say:()=>"The actor has dried. Say the line aloud from its first letters, or type it, then check.",hard:"Only every other letter is in the book.",
  list:()=>{const p=pcPool();return p.length<4?[]:shuffle(p).slice(0,PC_N).map(id=>ITEMS["who."+id]?"who."+id:id)},right:()=>"1",use:"who",again:"Six more lines",
  q:(id,st)=>{const q=QUOTE((ITEMS[id]||{q:id}).q),m=st.shown?pcMatch(q.text,st.typed):null;let n=0;
   const hint=st.hard?pcHint(q.text).replace(/<b>(.*?)<\/b>/g,(x,l)=>n++%2?`<b class="off">_</b>`:x):pcHint(q.text),ws=q.text.split(/\s+/),given=Math.min(st.given||0,ws.length-1);
   return `${gpHTML(gpOf(q.id),`<div class="pc-book"><p class="pc-cue"><span class="pc-who">${esc(whoName(q.who))}</span> <span class="pc-where">${esc(actLabel(q.act))}${q.moment?", "+esc(q.moment):""}</span></p>
    <p class="pc-hint" aria-label="The first letter of each word">${given?`<span class="pc-given">${esc(ws.slice(0,given).join(" "))}</span> `+hint.split("</span> ").slice(given).join("</span> "):hint}</p>${st.shown?`<p class="pc-full">${qtext(q)}</p>`:""}</div>`)}
   ${st.shown?`<div class="gfb rd-fb" role="status"><p>${m?`Your try had <b>${m.got} of ${m.of}</b> words in the right order. `:""}Did you have it, word for word?</p><div class="row">${lensBtn(q.id)}<button type="button" class="btn" data-act="pcMark" data-k="0">Not yet</button><button type="button" class="btn pri" data-act="pcMark" data-k="1">I had it</button></div></div>`
    :`<div class="pc-say"><label class="sr" for="pc-try">Your try</label><textarea class="inp pc-try" id="pc-try" rows="2" data-in="rdType" placeholder="Type the line, if you like">${esc(st.typed||"")}</textarea><button type="button" class="btn pri" data-act="pcShow">Check the line</button></div>${given<ws.length-1?`<p class="row pc-more"><button type="button" class="btn sm quiet" data-act="pcGive">Give me ${given?"another":"a"} word</button></p>`:""}`}`},
  miss:id=>{const q=QUOTE((ITEMS[id]||{q:id}).q);return `${qchip(q.id)} ${esc(whoName(q.who))}`},
  end:(st,all)=>all?"Word perfect. You could prompt the whole cast.":"Try the missed ones again now, while you can still hear them."});
ACT.pcShow=()=>{const st=GS.prompt;if(!st)return;st.shown=true;rerender()};
ACT.pcGive=()=>{const st=GS.prompt;if(!st)return;st.given=(st.given||0)+1;rerender()};
ACT.pcMark=(b,e)=>{const st=GS.prompt;if(!st||!st.shown)return;st.ans=b.dataset.k;rdFinish(st.ans==="1");st.shown=false;st.given=0;ACT.rdNext(b,e)};
gameCards.push(["prompt","From the prompt corner","The prompter’s book gives you the first letter of each word. Can you say the line?",()=>pcPool().length>3,()=>{const b=best("prompt","best");return b?`Best: ${b}`:""}]);
