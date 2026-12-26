/* ================= LUCKY DIP (a Classroom board) =================
   Seat numbers in the Inspector's hat, so that no pupil's name is ever typed in. Draw one at a time (nobody twice until the hat is empty), or deal
   the whole class into pairs, threes or fours. A tap on a number takes it out for the lesson (an absent pupil) or puts it back.
   Only the size of the class is remembered (U.notes.dipn); the draw itself lasts as long as the page is open. */
const DP_MODES=[["1","One at a time"],["2","Pairs"],["3","Threes"],["4","Fours"]];
const dpNew=()=>({n:Math.min(36,Math.max(2,+nb("dipn")||30)),out:[],off:[],mode:"1",groups:null});
const dpS=()=>V.dip||(V.dip=dpNew());
const dpLeft=s=>Array.from({length:s.n},(_,i)=>i+1).filter(x=>!s.off.includes(x)&&!s.out.includes(x));
const DP_HAT=`<svg viewBox="0 0 220 120" aria-hidden="true" focusable="false"><ellipse class="hat-in" cx="110" cy="38" rx="66" ry="13"/><path class="hat-k" d="M44 38C44 54 176 54 176 38L170 92C168 102 52 102 50 92Z"/><path class="hat-r" d="M47.4 72C70 82 150 82 172.6 72L171 88C150 98 70 98 49 88Z"/><path class="hat-k" d="M6 92C14 80 38 84 50 90C84 102 136 102 170 90C182 84 206 80 214 92C210 112 160 118 110 118S10 112 6 92Z"/></svg>`;
function dpBoard(){const s=dpS(),left=dpLeft(s),now=s.out[s.out.length-1],one=s.mode==="1";
  const top=`<div class="hat-top"><label class="qf-f hat-n" for="hat-n"><span class="lab">Seats</span><input class="inp" id="hat-n" type="number" min="2" max="36" inputmode="numeric" value="${s.n}" data-ch="dpN"></label><div class="seg" role="group" aria-label="How to draw">${segBtns("dpMode",s.mode,DP_MODES)}</div></div>`;
  const pic=one?`<div class="hat-pic${V.dpGo?" go":""}"><div class="hat-t" role="status">${now?`<span class="hat-tk"><small>Seat</small><b>${now}</b></span>`:`<span class="hat-none">Draw a number.</span>`}</div>${DP_HAT}</div>
    <p class="row"><button type="button" class="btn pri" data-act="dpDraw"${left.length?"":" disabled"}>${now?"Draw another":"Draw a number"}</button><button type="button" class="btn" data-act="dpBack"${s.out.length?"":" disabled"}>Put them all back</button></p>`
   :`${s.groups?`<ol class="hat-gs${V.dpGo?" go":""}">${s.groups.map((g,i)=>`<li style="--i:${i}">${g.map(x=>`<b>${x}</b>`).join("")}</li>`).join("")}</ol>`:`<p class="hat-none">Deal the class into ${DP_MODES.find(m=>m[0]===s.mode)[1].toLowerCase()}.</p>`}<p class="row"><button type="button" class="btn pri" data-act="dpDeal">${s.groups?"Deal again":"Deal"}</button></p>`;
  V.dpGo=false;
  return `${top}<div class="hat-two${one?" one":""}"><div>${pic}</div><div class="hat-all"><p class="note">${one?`${left.length} still in the hat. `:""}Tap a number to take it out if somebody is away.</p><div class="hat-g">${Array.from({length:s.n},(_,i)=>i+1).map(x=>{const off=s.off.includes(x),out=one&&s.out.includes(x);return `<button type="button" class="${off?"off":out?"out":""}" data-act="dpOff" data-n="${x}" aria-pressed="${!off}" aria-label="Seat ${x}${off?", away":out?", drawn":""}">${x}</button>`}).join("")}</div></div></div>`}
CH.dpN=t=>{const n=Math.min(36,Math.max(2,Math.round(+t.value)||30));nbSet("dipn",n);V.dip=Object.assign(dpNew(),{mode:dpS().mode,n});rerender()};
ACT.dpMode=b=>{const s=dpS();s.mode=b.dataset.v;s.groups=null;rerender()};
ACT.dpDraw=()=>{const s=dpS(),l=dpLeft(s);if(!l.length)return;s.out.push(l[Math.floor(Math.random()*l.length)]);V.dpGo=true;rerender()};
ACT.dpBack=()=>{dpS().out=[];rerender()};
/* pairs, threes or fours. The ones left over join other groups, so nobody works alone; a class of five in fours is a three and a two */
ACT.dpDeal=()=>{const s=dpS(),l=shuffle(Array.from({length:s.n},(_,i)=>i+1).filter(x=>!s.off.includes(x))),k=+s.mode,m=Math.max(1,k===4?Math.ceil(l.length/4):Math.floor(l.length/k)),g=Array.from({length:m},()=>[]);
  l.forEach((x,i)=>g[i%m].push(x));g.forEach(x=>x.sort((a,b)=>a-b));s.groups=g;V.dpGo=true;rerender()};
ACT.dpOff=b=>{const s=dpS(),n=+b.dataset.n;s.off=s.off.includes(n)?s.off.filter(x=>x!==n):s.off.concat(n);s.out=s.out.filter(x=>x!==n);s.groups=null;rerender()};
BOARDS.push(["dip","Lucky dip"],["minute","Sixty seconds"],["kind","What kind of play?"],["stand","Where everyone stands"],["stairs","Five questions"]);
{const _bb=boardBody;boardBody=k=>k==="dip"?dpBoard():k==="minute"?miHTML():k==="stairs"?srBoard():k==="stand"?stnHTML(true):k==="kind"?`<div class="kb">${kiHTML(KIB,true)}</div>`:_bb(k)}
