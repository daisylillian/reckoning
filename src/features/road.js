/* ================= FIRST TO LAST =================
   games.road: one person's lines, shuffled; tap them in the order they are said and the thread runs on through the acts. A line out of turn says
   which act to look in. At the end, the person's one word for each act, and a sentence about what changed (U.notes.road_text.<who>).
   Everything comes from the bank (which is in play order) and from PEOPLE.path, so there is no content file. */
const RL_WHO=["sheila","birling","eric","gerald","sybil","inspector"];
const rlLines=(w,n)=>{const l=QB.filter(q=>q.who===w||(q.sd&&q.who===w)),k=Math.min(n,l.length);return Array.from({length:k},(_,i)=>l[Math.round(i*(l.length-1)/Math.max(1,k-1))].id)};
const rlPic=id=>typeof ART!=="undefined"&&ART.beat&&ART.beat[gpOf(id)]||"";
const rlNew=w=>{const l=rlLines(w,S.show>=3?7:5);return GS.road={who:w,list:l,pool:shuffle(l),got:[],miss:0,say:""}};
VIEW_GAMES.road=a=>{
  const st=GS.road||rlNew("sheila"),p=PERSON(st.who),done=st.got.length===st.list.length,acts=q=>S.show===1?`<small>${esc(actLabel(q.act))}</small>`:"";
  const first=miFirst(st.who);
  return `${gameHead("First to last","Tap one person’s lines in the order they come in the play. Then say what has changed.")}
  <section class="panel flat rl"><nav class="mi-who" aria-label="Whose lines">${RL_WHO.map(w=>`<button type="button" data-act="rlWho" data-k="${w}" aria-pressed="${w===st.who}">${personArt(w,"mi-face")}<span>${esc(miFirst(w))}</span></button>`).join("")}</nav>
  <div class="rl-two"><ol class="rl-road" aria-label="In order so far">${st.list.map((_,i)=>{const id=st.got[i],q=id&&QUOTE(id);return `<li class="${q?"got":i===st.got.length?"next":""}${q&&i===st.got.length-1?" new":""}"><i class="rl-pic" aria-hidden="true">${q?rlPic(id):""}</i>${q?`<small>${esc(actLabel(q.act))}</small>${qchip(id)}`:`<span>${i===0&&!st.got.length?"The first line":i===st.got.length?"What comes next?":""}</span>`}</li>`}).join("")}</ol>
  <div class="rl-side">${done?`<p class="rl-done"><b>${st.miss?`In order, with ${st.miss} line${st.miss===1?"":"s"} out of turn.`:"In order, first time."}</b></p>${arr(p&&p.path).length?`<p class="mi-h">One word for each act</p><p>${pathHTML(p,true)}</p>`:""}
     <div class="rl-ends" aria-hidden="true">${[["Where we meet them",st.list[0]],["Where we leave them",st.list[st.list.length-1]]].map(([t,id])=>`<span>${rlPic(id)}<small>${t}</small></span>`).join("")}</div>
     <label class="mi-h" for="${fid("notes.road_text."+st.who)}">What is different between the first line and the last? If nothing is, why might Priestley want that?</label>${ta("notes.road_text."+st.who,first+" begins the play…",3,"What has changed")}
     <div class="row"><button type="button" class="btn pri" data-act="rlWho" data-k="${RL_WHO[(RL_WHO.indexOf(st.who)+1)%RL_WHO.length]}">Next: ${esc(miFirst(RL_WHO[(RL_WHO.indexOf(st.who)+1)%RL_WHO.length]))}</button><button type="button" class="btn" data-act="rlWho" data-k="${st.who}">Shuffle these again</button></div>`
    :`<ul class="rl-pool">${st.pool.filter(id=>!st.got.includes(id)).map(id=>{const q=QUOTE(id);return `<li><button type="button" class="rl-card" data-act="rlPick" data-q="${id}">${acts(q)}<span>${qtext(q)}</span></button></li>`}).join("")}</ul><p class="rl-say" role="status">${esc(st.say)}</p>`}</div></div></section>`};
ACT.rlWho=b=>{rlNew(b.dataset.k);rerender()};
ACT.rlPick=b=>{const st=GS.road,id=b.dataset.q,want=st.list[st.got.length];if(id===want){st.got.push(id);st.say="";if(st.got.length===st.list.length){if(!st.miss)toastQ("right");bump("road");const n=isObj(nb("roads"))?nb("roads"):{};n[st.who]=1;nbSet("roads",n)}rerender();return}
  st.miss++;const w=QUOTE(want),same=String(QUOTE(id).act)===String(w.act);st.say=`Not yet. The next line is ${same?"earlier in the same act":"in "+actLabel(w.act)}. ${w.moment||""}`;
  const s=$("#main .rl-say");if(s)s.textContent=st.say;b.classList.remove("no");void b.offsetWidth;b.classList.add("no")};
gameCards.push(["road","First to last","One person’s lines, in the order you hear them. What has changed?",()=>QB.length>0,()=>{const n=Object.keys(nb("roads")||{}).length;return n?n+" of "+RL_WHO.length+" people":""}]);
