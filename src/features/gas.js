/* ================= TURN UP THE GAS =================
   games.gas, and a Classroom board. Free recall: the scenes of an act are drawn in the dark, and as you write what happened the lamp over
   each scene you mention comes on. Then a question for each lamp still out, then the rest. Which words light which scene: GAS
   (src/content/gas.js). Pictures: ART.beat. The writing is U.notes.gas_text.<act>; the counts are U.notes.play.gas.<act>. The class board saves nothing. */
const GAS_=typeof GAS!=="undefined"&&typeof ART!=="undefined"&&ART.beat?GAS:{};
const gasIds=n=>Object.keys(GAS_).filter(id=>id.split(".")[0]===String(n));
const gasActs=()=>[1,2,3].filter(n=>frAllowed(n)&&gasIds(n).length);
const gasAt=id=>{const [n,k]=id.split("."),m=arr(((typeof MOMENTS!=="undefined"?MOMENTS:{})[n]||{}).moments).find(m=>m.beat===k-1)||{};return {t:m.t||"",say:arr((ACTN(n)||{}).onstage)[k-1]||""}};
const gasNorm=t=>String(t||"").toLowerCase().replace(/[’']s\b/g,"").replace(/[’']/g,"").replace(/&/g," and ");
/* one letter wrong, missing, extra or swapped with its neighbour */
function gasNear(a,b){if(a===b)return true;const d=a.length-b.length;if(Math.abs(d)>1)return false;let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++;
  if(d===0)return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2));return d>0?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1)}
const gasIs=(w,stem)=>stem[0]==="="?w===stem.slice(1):w.startsWith(stem)||(stem.length>5&&w.length>=stem.length-1&&[-1,0,1].some(d=>gasNear(w.slice(0,stem.length+d),stem)));
/* which scenes of this act the writing mentions: all the words of one entry within fourteen words of each other in a sentence */
function gasLit(n,text){const parts=gasNorm(text).split(/[.!?;:\n]+/).map(s=>s.split(/[^\p{L}\p{N}]+/u).filter(Boolean)).filter(l=>l.length);
  return gasIds(n).filter(id=>GAS_[id].w.some(e=>{const st=e.split(" ");
    return parts.some(ws=>{const at=st.map(s=>ws.reduce((l,w,i)=>gasIs(w,s)?l.concat(i):l,[]));
      return at.every(l=>l.length)&&at[0].some(i=>at.every(l=>l.some(j=>Math.abs(i-j)<=14)))})}))}
/* lines from the play that turn up in the writing: four words of one in a row, or all of a shorter one */
const gasQuoted=(n,text)=>{const ws=x=>gasNorm(x).split(/[^\p{L}\p{N}]+/u).filter(Boolean),t=" "+ws(text).join(" ")+" ";return QB.filter(q=>String(q.act)===String(n)&&!q.sd).filter(q=>{const w=ws(q.text),k=Math.min(4,w.length);if(k<3)return false;for(let i=0;i+k<=w.length;i++)if(t.includes(" "+w.slice(i,i+k).join(" ")+" "))return true;return false}).map(q=>q.id)};

/* where a go has got to: 0 writing, 1 with the questions, 2 finished. The board and the game keep separate goes. */
const gasGo=(board,n)=>{const k=(board?"gasB":"gas")+n;if(!GS[k]){const text=board?"":nb("gas_text."+n)||"",rec=nb("play.gas."+n)||{};GS[k]={n,text,step:!board&&text&&rec.end?2:0,own:!board&&rec.end?rec.last||0:0}}return GS[k]};
const gasN=()=>{const l=gasActs();return l.includes(+V.gasN)?+V.gasN:l[0]};
const gasLamp=`<svg class="gas-lamp" viewBox="0 0 40 34" aria-hidden="true" focusable="false"><path class="gas-arm" d="M20 34V26M12 26H28"/><path class="gas-glass" d="M13 25C8 19 8 12 13 8L15 3H25L27 8C32 12 32 19 27 25Z"/><path class="gas-fl" d="M20 23C15 20 16 15 20 9C24 15 25 20 20 23Z"/></svg>`;
function gasCell(id,st,lit){const on=lit.includes(id),a=gasAt(id),end=st.step>1;
  return `<li class="gas-c${on?" on":end?" late":""}${arr(st.had).includes(id)?" had":""}" data-id="${id}">${gasLamp}<div class="gas-p">${ART.beat[id]}</div>
   <p class="gas-t">${on||end?esc(a.t):st.step?`<span class="gas-ask">${esc(GAS_[id].ask)}</span>`:`<span class="gas-no">Still dark</span>`}</p>${end&&!on?`<p class="gas-say">${rich(a.say.split(". ")[0].replace(/\.$/,"")+".")}</p>`:""}</li>`}
const gasCount=(k,of)=>k===0?`${of} lamps, all out`:k===of?`All ${of} lamps are lit`:`${k} of ${of} lamps lit`;
function gasFoot(st,lit,board){const all=gasIds(st.n),left=all.length-lit.length,rec=nb("play.gas."+st.n)||{};
  if(st.step>1){const q=gasQuoted(st.n,st.text);
    return `<p class="gas-res">${left?(st.own?`You lit <b>${st.own} of ${all.length}</b> before any help${lit.length>st.own?`, and ${lit.length-st.own} more with a question`:""}.`:`You lit <b>${lit.length} of ${all.length}</b>${lit.length?" with the questions":""}.`):st.own===all.length?`<b>All ${all.length}</b>, with no help. That is ${esc(actLabel(st.n))} from memory.`:`<b>All ${all.length}</b> in the end, and ${st.own} before any help.`}${!board&&rec.prev!=null?` Last time it was ${rec.prev} before any help.`:""}</p>
     ${q.length?`<p class="gas-q">You remembered words from the play: ${q.slice(0,4).map(qchip).join(" ")}</p>`:board?"":`<p class="note">Next time, try to get a few words of the play in as well.</p>`}
     <p class="row"><button type="button" class="btn pri" data-act="gasNew">Another go</button>${board?"":left?goBtn("act."+st.n,"Read "+actLabel(st.n)+" again","sm"):goBtn("games.stairs."+st.n,"Now five questions on it","sm")}</p>
     ${board?"":`<div data-d="3"><label class="lab" for="${fid("notes.gas_why."+st.n)}">Choose two scenes that come next to each other. Why might Priestley have put them in that order?</label>${ta("notes.gas_why."+st.n,"Priestley puts … straight after … so that",2,"Why the scenes come in that order")}</div>`}`}
  return `<p class="row"><button type="button" class="btn pri" data-act="gasOn">${!left?"Finish":st.step?"Light the rest":`That is all ${board?"we":"I"} remember`}</button><span class="note">${!left?"The whole act is lit. Finish your sentence first.":st.step?"There is a question under each dark scene.":board?"Books shut. Call it out, and somebody types.":"Any order. Spelling does not matter here."}</span></p>`}
function gasHTML(board){const l=gasActs();if(!l.length)return empty("Read Act 1 first");const n=gasN(),st=gasGo(board,n),lit=gasLit(n,st.text),ids=gasIds(n),key=board?"b":"p";
  return `<div class="gas" data-b="${board?1:0}" data-step="${st.step}" data-of="${ids.length}">
   <div class="gas-w"><div class="row"><span class="seg" role="group" aria-label="Which act">${l.map(a=>`<button type="button" data-act="gasAct" data-v="${a}" aria-pressed="${a===n}">${esc(actLabel(a))}</button>`).join("")}</span></div>
    <label class="gas-h" for="gas-${key}">${board?"What happens in ":"Write what happens in "}${esc(actLabel(n))}${board?"?":"."}</label>
    <textarea class="ta" id="gas-${key}" data-in="gas" rows="7" placeholder="${["It begins with","Gerald tells them","Eric comes back and"][n-1]} …"${st.step>1?" readonly":""}>${esc(st.text)}</textarea>
    <p class="gas-n" role="status">${gasCount(lit.length,ids.length)}</p><div class="gas-f">${gasFoot(st,lit,board)}</div></div>
   <ol class="gas-l" aria-label="The scenes of ${esc(actLabel(n))}">${ids.map(id=>gasCell(id,st,lit)).join("")}</ol></div>`}
const gasBoard=()=>!!$("#main #board .gas");
const gasRec=(n,o)=>nbSet("play.gas."+n,Object.assign({},nb("play.gas."+n)||{},o));
/* finished: the first count is the one that is remembered, because it is the one with no help */
function gasEnd(st,board){st.step=2;if(board)return;const rec=nb("play.gas."+st.n)||{},of=gasIds(st.n).length;gasRec(st.n,{prev:rec.last==null?null:rec.last,last:st.own,best:Math.max(rec.best||0,st.own),of,end:1});nbSet("gas_text."+st.n,st.text);save();if(st.own===of)eggDo("gas-all")}
/* the page is patched, not drawn again, so the writing is never interrupted */
IN.gas=t=>{const board=gasBoard(),st=gasGo(board,gasN()),was=gasLit(st.n,st.text);if(st.step>1)return;st.text=t.value;if(!board)nbSet("gas_text."+st.n,st.text);
  const lit=gasLit(st.n,st.text),of=gasIds(st.n).length;
  lit.filter(id=>!was.includes(id)).forEach((id,i)=>tone(330+60*gasIds(st.n).indexOf(id),i*.12,.7,.05));
  $$("#main .gas-c").forEach(c=>{const id=c.dataset.id,on=lit.includes(id);if(on!==c.classList.contains("on")){c.classList.toggle("on",on);$(".gas-t",c).innerHTML=on?esc(gasAt(id).t):st.step?`<span class="gas-ask">${esc(GAS_[id].ask)}</span>`:`<span class="gas-no">Still dark</span>`}});
  if(lit.length!==was.length)$("#main .gas-n").textContent=gasCount(lit.length,of);
  if((lit.length===of)!==(was.length===of))$("#main .gas-f").innerHTML=gasFoot(st,lit,board)};
ACT.gasOn=()=>{const board=gasBoard(),st=gasGo(board,gasN());if(!st.step){st.had=gasLit(st.n,st.text);st.own=st.had.length;if(st.own===gasIds(st.n).length){gasEnd(st,board);return rerender()}st.step=1;rerender();const t=$("#main .gas textarea");if(t&&!board){t.focus({preventScroll:true});t.setSelectionRange(t.value.length,t.value.length)}}else{gasEnd(st,board);rerender()}};
ACT.gasAct=b=>{V.gasN=+b.dataset.v;rerender()};
ACT.gasNew=()=>{const board=gasBoard(),n=gasN(),k=(board?"gasB":"gas")+n,old=GS[k];GS[k]={n,text:"",step:0,own:0};if(!board){nbSet("gas_text."+n,"");gasRec(n,{end:0});V.gasOld=old;save();toastUndo("A clean page.","gasBack")}rerender();const t=$("#main .gas textarea");if(t)t.focus({preventScroll:true})};
ACT.gasBack=()=>{const o=V.gasOld;if(!o)return;GS["gas"+o.n]=o;V.gasN=o.n;nbSet("gas_text."+o.n,o.text);gasRec(o.n,{end:1});V.gasOld=null;save();$("#toast").hidden=true;if((location.hash||"").includes("games.gas"))rerender();else go("games.gas")};
if(Object.keys(GAS_).length){
 VIEW_GAMES.gas=(a,b)=>{const n=+(b||a);if(gasActs().includes(n)&&V.gasR!==n){V.gasR=n;V.gasN=n}return `${gameHead("Turn up the gas","Shut your book and write what you remember. The lamp comes on over every scene you mention.")}<section class="panel flat">${gasHTML(false)}</section>${gasGo(false,gasN()).step>1?nowUse("gas"):""}`};
 gameCards.push(["gas","Turn up the gas","Write what you remember of an act, and light its scenes.",()=>gasActs().length>0,()=>{const o=nb("play.gas")||{},l=Object.keys(o).filter(n=>o[n]&&o[n].of);if(!l.length)return "";return "Lit: "+l.reduce((s,n)=>s+(o[n].best||0),0)+" of "+[1,2,3].reduce((s,n)=>s+gasIds(n).length,0)}]);
 BOARDS.push(["gas","Turn up the gas"]);
 const _bb=boardBody;boardBody=k=>k==="gas"?gasHTML(true):_bb(k)}
