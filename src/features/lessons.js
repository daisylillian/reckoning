/* ================= A WHOLE LESSON =================
   #classroom.lesson[.<id>-<step>]: six lessons that read the play (LESSONS, src/content/lessons.js), each in six steps: start, before you
   read, read together, one line, write, before you go. It is laid out as Test soon is (styles zz-66-soon.css), with the same ring clock.
   What the class sees is large; the note to the teacher at the foot of each step is folded away. Nothing is stored. */
const LE_L=typeof LESSONS!=="undefined"?arr(LESSONS):[];
const LE_STEPS=[["Start",5],["Before you read",5],["Read together",20],["One line",7],["Write",9],["Before you go",4]];
const LE_LENS=[["m","What does it mean?"],["i","What do you picture?"],["f","How does it make us feel?"],["a","What is Priestley doing?"],["l","Where else have we seen this?"]];
const LE_PART=[
 L=>soonAsk(L.start.map(([q,a])=>({q,a}))),
 L=>`<div class="le-two">${sceneArt(L.scene,"le-pic")}<div><h3>By the end of the lesson</h3><p class="le-aim">${rich(L.aim)}</p><h3>Words you will meet</h3><dl class="le-w">${L.words.map(([w,d])=>`<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl></div></div>`,
 L=>`<p class="le-big">${rich(L.read.what)}</p><div class="le-read"><section><h3>We need readers for</h3><ul class="le-parts">${L.read.parts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul></section><section><h3>Everybody else: listen for one of these</h3><ol class="sn-six le-jobs">${L.read.jobs.map((j,i)=>{const [a,b]=j.split(": ");return `<li><i aria-hidden="true">${i+1}</i><p><b>${esc(a)}.</b> ${esc(upFirst(b))}</p></li>`}).join("")}</ol></section></div>`,
 L=>{const q=QUOTE(L.line);return q?`<figure class="le-line"><blockquote><p>${qtext(q)}</p></blockquote><figcaption>${esc(whoName(q.who))}, ${esc(actLabel(q.act))} ${lensBtn(q.id)}</figcaption></figure><ol class="sn-ask le-lens">${LE_LENS.map(([k,t])=>`<li><p>${t}</p>${q.lens&&q.lens[k]?`<p class="sn-a">${hold(rich(q.lens[k],{plain:true}))}</p>`:""}</li>`).join("")}</ol>`:""},
 L=>`<p class="le-big">${rich(L.write.q)}</p><div class="le-two even"><section class="le-box"><h3>A way to begin</h3><p>${hold(rich(L.write.frame))}</p></section><section class="le-box"><h3>Going further</h3><p>${rich(L.write.more)}</p></section></div>`,
 L=>`<p class="le-big">${rich(L.exit.q)}</p><p class="sn-a big">${hold(rich(L.exit.a))}</p>`];
function lessonView(a,b){
  const L=LE_L.find(x=>x.id===a);
  if(!L)return `${head("Classroom","A whole lesson","Six lessons that read the play from beginning to end. Each is fifty minutes in six steps, with a clock.")}
  <div class="le-list">${LE_L.map((x,i)=>`<button type="button" class="le-c" data-go="classroom.lesson.${x.id}-1">${artOf("scene",x.scene)}<span><small>Lesson ${i+1}, ${esc(actLabel(x.act))}</small><b>${esc(x.t)}</b><em>${esc(x.aim)}</em></span></button>`).join("")}</div>
  <p class="note">The timings are advice. One of the lines or a whole step can go if the reading takes longer.</p>
  ${nextStep([["Things to print","A quiz, a case board and more, at three amounts of help.",`data-go="classroom.print"`],["Boards","A line, a hinge question or a debate on its own.",`data-go="classroom"`]])}`;
  const i=Math.min(6,Math.max(1,+b||1))-1,[h,m]=LE_STEPS[i],mins=LE_STEPS.map(x=>x[1]),id="les-"+L.id+"-"+(i+1),go=n=>`data-go="classroom.lesson.${L.id}-${n}"`,n=LE_L.indexOf(L),nx=LE_L[n+1];
  return `<div class="sn-run le-run"><aside class="sn-side"><div class="sn-clock" data-soon="${id}">${ART.soonRing?ART.soonRing(mins,i,soonUsed(id,m)):""}<p><b>${m}</b> minutes</p></div>${clockHTML(id,m,"")}
    <ol class="sn-steps">${LE_STEPS.map((x,j)=>`<li><button type="button" ${go(j+1)}${j===i?' aria-current="step"':""}${j<i?' class="done"':""}><i aria-hidden="true">${j<i?"✓":j+1}</i><span>${x[0]}</span><small>${x[1]} min</small></button></li>`).join("")}</ol></aside>
  <div class="sn-main"><header class="sn-t"><p class="sn-where"><button type="button" class="link" data-go="classroom.lesson">Lesson ${n+1}</button>, ${esc(L.t)}</p><h2 tabindex="-1">${h}</h2></header>
  <section class="sn-body">${LE_PART[i](L)}</section>
  <div class="le-note">${fold("For the teacher",`<p>${rich(L.notes[i])}</p>`)}</div>
  <nav class="sn-nav" aria-label="Steps">${i?`<button type="button" class="btn" ${go(i)}>Back</button>`:`<button type="button" class="btn" data-go="classroom.lesson">All six lessons</button>`}${i<5?`<button type="button" class="btn pri" ${go(i+2)}>Next: ${LE_STEPS[i+1][0]}</button>`:nx?`<button type="button" class="btn pri" data-go="classroom.lesson.${nx.id}-1">Next lesson: ${esc(nx.t)}</button>`:`<button type="button" class="btn pri" data-go="classroom.lesson">All six lessons</button>`}</nav></div></div>`}
{const _c=VIEWS.classroom;VIEWS.classroom=(a,b)=>a==="lesson"?lessonView(...String(b||"").split("-")):_c(a,b)}
SUB.classroom=()=>[["classroom","Boards"],["classroom.lesson","A whole lesson"],["classroom.print","Things to print"]];
