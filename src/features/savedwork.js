/* ================= SAVED WORK · MY WORK ================= */
/* "My work": every rk-, rk3- … rk9- key saved to one file (or copied as text), brought back in with a preview of
   what will change, and the last import undone. Its own piece, not a patch.
   Entry points carry data-sw-open: the "My work" button in the tools bar, and the storage warning.
   Clicks: data-sw="…" and data-sw-open; radios: data-swr. Keys of its own: rk-ver (savedwork-version.js),
   rk-sw-undo (the safety copy of the last import) and rk-sw-return (read once, after a reload). */
const SW_FORMAT=1,SW_APP="reckoning",SW_MAXFILE=5e6,SW_MAXKEYS=5000,SW_MAXVAL=2e6;
/* rk-, rk3- … rk9-; never rk10- or higher, never rk-ver or rk-sw-… */
const swAllowed=k=>typeof k==="string"&&/^rk[3-9]?-./.test(k)&&!/^rk-(sw-|ver$)/.test(k);
const SW_CATS=[["notes","Notes and drafts"],["kept","Kept lines and words"],["progress","Progress and review"],["secrets","Secrets"],["settings","Settings"],["other","Other saved items"]];
/* each key: [category, how two different values are combined]. Kinds:
   saved (array of kept lines, one per id), words (word list, one per word), eggs (a set of strings),
   studied (object of booleans, true wins), rc (review records, the larger n wins),
   nest (nested notes: sub-keys joined, a clash follows the pupil's choice), settings (one object, same rule),
   text (anything else: the pupil chooses) */
const SW_EXACT={
 "rk-u-saved":["kept","saved"],"rk-u-words":["kept","words"],
 "rk-u-studied":["progress","studied"],"rk-u-rc":["progress","rc"],"rk-u-self":["progress","nest"],
 "rk-u-eggs":["secrets","eggs"],"rk-set":["settings","settings"]};
const SW_PAT=[[/^rk-u-./,"notes","nest"]];   /* notes, ex, steps, plan, bookNotes and any later field */
/* what the page writes for itself at start-up (the settings in 01-app-core.js): on this device they count as "not set", so a file's choice wins */
const SW_DEFAULTS=S_DEFAULTS;   /* from 01-app-core.js */
const swIsO=v=>!!v&&typeof v==="object"&&!Array.isArray(v),swS=x=>typeof x==="string",swN=x=>typeof x==="number"&&isFinite(x),swB=x=>typeof x==="boolean",swHas=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const swScalar=x=>x===null||swS(x)||swN(x)||swB(x);
/* a nested object of notes: strings, numbers, booleans or short lists of them at the leaves; no deeper than 8; no __proto__ */
function swNestOK(j,d){d=d||0;return swIsO(j)&&d<=8&&Object.keys(j).every(k=>k!=="__proto__"&&(swIsO(j[k])?swNestOK(j[k],d+1):swScalar(j[k])||(Array.isArray(j[k])&&j[k].length<=500&&j[k].every(swScalar))))}
/* the JSON each key needs, as its reader in src/ uses it: [container, test for one entry]. Container: a = array, o = object, x = the whole value.
   Looked up by key, then by kind. A file value of the wrong shape is left out (it would stop the page loading). "" (a cleared box) is always fine. */
const SW_SHAPE={
 saved:["a",o=>swIsO(o)&&swS(o.id)&&o.id!==""&&swS(o.p)&&swS(o.q)&&(o.l==null||swS(o.l)||swN(o.l))&&swN(o.t)],
 words:["a",o=>swIsO(o)&&swS(o.w)&&o.w.trim()!==""&&swS(o.m)&&(o.h==null||swS(o.h))],
 eggs:["a",swS],
 studied:["o",swB],
 rc:["o",o=>swIsO(o)&&["b","d","w","n"].every(f=>swN(o[f]))],
 nest:["x",swNestOK],
 settings:["x",j=>swIsO(j)&&Object.keys(j).every(k=>k!=="__proto__"&&swScalar(j[k]))]};
function swRule(k){if(SW_EXACT[k])return SW_EXACT[k];for(const [re,c,m] of SW_PAT)if(re.test(k))return [c,m];return ["other","text"]}
function swJ(s){try{return JSON.parse(s)}catch(e){return undefined}}
function swOk(k,v){const t=SW_SHAPE[swRule(k)[1]];if(!t||v==="")return true;const j=swJ(v);
 return t[0]==="a"?Array.isArray(j)&&j.every(t[1]):t[0]==="o"?swIsO(j)&&Object.keys(j).every(x=>x!=="__proto__"&&t[1](j[x])):t[1](j)}
const swArr=s=>{const v=swJ(s);return Array.isArray(v)?v:null};
const swObj=s=>{const v=swJ(s);return v&&typeof v==="object"&&!Array.isArray(v)?v:null};
const swEq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
/* the leaves of a nested value that hold something */
function swLeaves(o){let n=0;if(swIsO(o))Object.keys(o).forEach(k=>{n+=swLeaves(o[k])});else if(Array.isArray(o))n+=o.length?1:0;else if(typeof o==="string")n+=o.trim()?1:0;else if(o===true||swN(o))n+=1;return n}
/* nested join: sub-keys from both; where both hold different leaves the pupil chooses (pick "here" or "file"). defs: values that count as "not set" at the top level.
   Returns {v, n (items added or replaced), clash: [paths of leaves that differ]} */
function swNest(a,b,pick,defs){const R={v:null,n:0,clash:[]};
 const go=(x,y,path,df)=>{const r=Object.assign({},x);
  for(const k of Object.keys(y)){if(k==="__proto__")continue;const p=y[k];
   if(!swHas(r,k)){r[k]=p;R.n+=Math.max(1,swLeaves(p));continue}
   const q=r[k];if(swEq(q,p))continue;
   if(swIsO(q)&&swIsO(p)){r[k]=go(q,p,path.concat(k),null);continue}
   if(df&&swHas(df,k)&&swEq(q,df[k])){r[k]=p;R.n+=1;continue}   /* this device only holds the page's own default */
   if(p===""||p==null)continue;   /* an emptied box in the file is never a clash */
   if(q===""||q==null){r[k]=p;R.n+=1;continue}
   R.clash.push(path.concat(k));if(pick==="file"){r[k]=p;R.n+=1}}
  return r};
 R.v=go(a,b,[],defs||null);return R}
function swAt(o,path){return path.reduce((x,k)=>x==null?x:x[k],o)}
/* two different values for one key → the combined value, or null when the pupil must choose. Nested kinds go through swNest instead. */
function swMerge(kind,h,f){
 if(kind==="saved"||kind==="words"||kind==="eggs"){const A=swArr(h),B=swArr(f);if(!A||!B)return null;const ok=SW_SHAPE[kind][1],
   id=kind==="saved"?x=>x.id:kind==="words"?x=>x.w.toLowerCase():x=>x,seen=new Set(A.filter(ok).map(id)),r=A.slice();
  B.forEach(x=>{if(!ok(x))return;const i=id(x);if(!seen.has(i)){seen.add(i);r.push(x)}});return JSON.stringify(r)}
 if(kind==="studied"){const A=swObj(h),B=swObj(f);if(!A||!B)return null;const r=Object.assign({},A);
  for(const k of Object.keys(B)){if(k==="__proto__"||!swB(B[k]))continue;r[k]=swHas(r,k)?!!(r[k]||B[k]):B[k]}return JSON.stringify(r)}
 if(kind==="rc"){const A=swObj(h),B=swObj(f);if(!A||!B)return null;const ok=SW_SHAPE.rc[1],r=Object.assign({},A);
  for(const k of Object.keys(B)){if(k==="__proto__"||!ok(B[k]))continue;if(!swHas(r,k)||!ok(r[k])||B[k].n>r[k].n)r[k]=B[k]}return JSON.stringify(r)}
 return null}
/* how many things a value holds, for the counts a pupil sees */
function swCount(k,v){if(v==null||v==="")return 0;const kind=swRule(k)[1];
 if(kind==="saved"||kind==="words"||kind==="eggs"){const a=swArr(v);return a?a.length:1}
 if(kind==="studied"){const o=swObj(v);return o?Object.values(o).filter(x=>x===true).length:1}
 if(kind==="rc"){const o=swObj(v);return o?Object.keys(o).length:1}
 if(kind==="nest"){const o=swObj(v);return o?swLeaves(o):1}
 if(kind==="settings"){const o=swObj(v);return o?Object.keys(o).filter(x=>!(swHas(SW_DEFAULTS,x)&&swEq(o[x],SW_DEFAULTS[x]))).length:1}
 return String(v).trim()?1:0}
function swProbe(){try{const L=localStorage;L.setItem("rk-sw-probe","1");L.removeItem("rk-sw-probe");return "ok"}catch(e){return e&&e.name==="QuotaExceededError"?"full":"blocked"}}
function swCollect(){const o={};try{const L=localStorage;for(let i=0;i<L.length;i++){const k=L.key(i);if(swAllowed(k)){const v=L.getItem(k);if(v!=null)o[k]=v}}}catch(e){}return o}
/* the page saves a moment after a change (saveSoon): write anything waiting before reading, importing or undoing */
function swFlush(){try{clearTimeout(svT);save()}catch(e){}}
const SWS={st:swProbe(),file:null,picks:{},ret:null,dl:null,undoAsk:false,busy:false,failed:false,warnHidden:false};
if(SWS.st==="full"&&!Object.keys(swCollect()).length)SWS.st="blocked";

/* ---------- export ---------- */
function swDoc(){swFlush();const H=swCollect(),data={};Object.keys(H).sort().forEach(k=>{data[k]=H[k]});
 return {app:SW_APP,kind:"my-work",format:SW_FORMAT,ver:+lsGet("rk-ver")||SW_VER,exportedAt:new Date().toISOString(),
  from:location.protocol==="file:"?"file":location.origin,count:Object.keys(data).length,
  note:"Your saved work from Reckoning. To bring it back, open Reckoning, choose ‘My work’, then ‘Choose a file’.",data}}
function swExportText(){return JSON.stringify(swDoc(),null,1)}
function swFileName(){const d=new Date(),p=n=>String(n).padStart(2,"0");return "reckoning-my-work-"+d.getFullYear()+"-"+p(d.getMonth()+1)+"-"+p(d.getDate())+".json"}
const SWM={empty:"There’s nothing saved on this device yet. When you keep a line, write a note or mark an act as read, it is saved here, and then you can save it to a file.",
 noFiles:"Saving files isn’t allowed here, so your work is shown as text below. Select all of it, copy it, and keep it somewhere safe.",
 blocked:"Nothing can be brought in, because this browser isn’t letting Reckoning keep work."};
function swSay(slot,text,bad){const p=$("#sw-m-"+slot);if(!p)return;p.textContent=text||"";p.classList.toggle("bad",!!bad)}
function swShowText(text,msg){const b=$("#sw-textbox"),o=$("#sw-out");if(!b||!o)return;o.value=text;b.hidden=false;swSay("save",msg);o.focus();o.select()}
function swBlob(text,name,box){try{const u=URL.createObjectURL(new Blob([text],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download=name;a.rel="noopener";a.hidden=true;
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),10000);
  if(box)swShowText(text,"Your file should now be in your Downloads folder: "+name+". If no file appeared, select all the text below and copy it (Ctrl+A, then Ctrl+C; Cmd on a Mac).");
  else swSay("save","Your file should now be in your Downloads folder: "+name+". If nothing appeared, use Copy as text.")}
 catch(e){swShowText(text,SWM.noFiles)}}
function swHasWork(){swFlush();const H=swCollect();return Object.keys(H).some(k=>swCount(k,H[k])>0)}
function swSave(){if(SWS.saving)return;if(!swHasWork()){swSay("save",SWM.empty);return}
 const text=swExportText(),name=swFileName();SWS.saving=true;   /* one save at a time: a double click must not give two files */
 if(!SWS.dl){swBlob(text,name);setTimeout(()=>{SWS.saving=false},1500);return}   /* no claude.ai host: download at once, inside the click */
 swSay("save","Getting your file ready…");let slow;const fin=()=>{clearTimeout(slow);SWS.saving=false};
 Promise.race([SWS.dl,new Promise(r=>setTimeout(()=>r("wait"),2500))]).then(dl=>{
  if(!dl||dl==="wait"||typeof dl.save!=="function"){fin();swBlob(text,name,true);return}   /* a sandboxed frame may drop a download without a word: the text is there too */
  slow=setTimeout(()=>{if(SWS.saving){SWS.saving=false;swSay("save","Still waiting. If no save box appeared, you can use Copy as text instead.")}},8000);
  dl.save({filename:name,data:text}).then(()=>{fin();swSay("save","Saved. Look for "+name+" where your downloads usually go.")},e=>{fin();const c=e&&e.code;
   if(c==="declined")swSay("save","Not saved. You can try again, or use Copy as text.");
   else if(c==="rate_limited")swSay("save","A save box is already open. Finish with that one first, then try again. If you can’t see one, use Copy as text.");
   else swShowText(text,SWM.noFiles)})})}
function swCopy(){if(!swHasWork()){swSay("save",SWM.empty);return}
 const text=swExportText(),ok=()=>swSay("save","Copied. Paste it somewhere safe, such as an email to yourself or a file in your school OneDrive.");
 const fb=()=>{let done=false;try{const ta=document.createElement("textarea");ta.value=text;ta.setAttribute("readonly","");ta.style.position="fixed";ta.style.opacity="0";
   ($("#dlg-sw")||document.body).appendChild(ta);ta.select();done=document.execCommand("copy");ta.remove()}catch(e){}
  if(done)ok();else swShowText(text,"Your browser wouldn’t copy it for you. Select all the text below (Ctrl+A, or Cmd+A on a Mac), then copy it (Ctrl+C or Cmd+C).")};
 try{navigator.clipboard.writeText(text).then(ok,fb)}catch(e){fb()}}

/* ---------- import ---------- */
function swParse(text){if(typeof text!=="string"||!text.trim())return {err:"empty"};if(text.length>SW_MAXFILE)return {err:"big"};
 let d=swJ(text.trim());if(d===undefined){const a=text.indexOf("{"),b=text.lastIndexOf("}");if(a>=0&&b>a)d=swJ(text.slice(a,b+1))}
 if(!d||typeof d!=="object"||Array.isArray(d))return {err:"notjson"};
 if(d.app!==SW_APP)return {err:"app",app:typeof d.app==="string"?d.app.slice(0,40):""};
 if(!Number.isInteger(d.format)||d.format<1||!d.data||typeof d.data!=="object"||Array.isArray(d.data))return {err:"notjson"};
 const ver=Number.isInteger(d.ver)&&d.ver>0?d.ver:1;if(d.format>SW_FORMAT||ver>SW_VER)return {err:"newer"};
 const ks=Object.keys(d.data);if(ks.length>SW_MAXKEYS)return {err:"big"};
 let F={},skipped=0;for(const k of ks){const v=d.data[k];if(swAllowed(k)&&k.length<=200&&typeof v==="string"&&v.length<=SW_MAXVAL&&swOk(k,v))F[k]=v;else skipped++}
 if(ver<SW_VER)F=swMigrateData(F,ver);
 if(!Object.keys(F).length)return {err:"nothing",skipped};
 return {F,skipped,at:typeof d.exportedAt==="string"?d.exportedAt:"",from:typeof d.from==="string"?d.from:""}}
function swErr(r){switch(r.err){
 case "empty":return "There’s nothing to check yet. Paste all of your saved work first.";
 case "big":return "That’s too big to be saved work from Reckoning.";
 case "app":return "This file comes from another app"+(r.app?" (‘"+r.app+"’)":"")+", not Reckoning, so it can’t be brought in here.";
 case "newer":return "This file was made by a newer version of Reckoning. Open the newest Reckoning and bring it in there.";
 case "nothing":return "This file has no saved work from Reckoning in it.";
 default:return "This doesn’t look like saved work from Reckoning. If you copied it, make sure you copied all of it, from the first { to the last }."}}
const SW_PASTEHINT=" If you can, choose the saved file instead.";
/* what an import would do. picks: {category: "here"|"file"} for values that differ. differ: [{k, path}] one per clashing item */
function swPlan(F,picks){const H=swCollect(),P={cats:{},writes:{},total:0,things:0};SW_CATS.forEach(([c])=>{P.cats[c]={new:0,joined:0,differ:[],same:0,here:0}});
 for(const k of Object.keys(F)){const [c,kind]=swRule(k),C=P.cats[c],h=H[k],pick=(picks&&picks[c])||"here",f=F[k];
  if(f==="")continue;   /* a box the pupil emptied counts as nothing: never written, never "different" */
  if(h===undefined||h===""){const n=swCount(k,f);if(n>0){P.writes[k]=f;C.new+=n;P.things+=n}continue}
  if(h===f){C.same+=swCount(k,h);continue}
  if(kind==="nest"||kind==="settings"){const A=swObj(h),B=swObj(f);
   if(!A||!B){C.differ.push({k,path:[]});if(pick==="file"){P.writes[k]=f;P.things+=1}continue}
   const R=swNest(A,B,pick,kind==="settings"?SW_DEFAULTS:null);R.clash.forEach(path=>C.differ.push({k,path}));
   const m=JSON.stringify(R.v);if(m===h){C.same+=swCount(k,h);continue}
   const added=R.n-(pick==="file"?R.clash.length:0);P.writes[k]=m;C.joined+=Math.max(0,added);P.things+=R.n;continue}
  const m=swMerge(kind,h,f);
  if(m==null){C.differ.push({k,path:[]});if(pick==="file"){P.writes[k]=f;P.things+=1}continue}
  if(m===h){C.same+=swCount(k,h);continue}
  const n=Math.max(1,swCount(k,m)-swCount(k,h));P.writes[k]=m;C.joined+=n;P.things+=n}
 for(const k of Object.keys(H))if(!swHas(F,k)||F[k]==="")P.cats[swRule(k)[0]].here+=swCount(k,H[k]);
 P.total=Object.keys(P.writes).length;return P}
function swRead(text,pasted){if(SWS.st==="blocked"){swSay("in",SWM.blocked,true);return}
 const r=swParse(text);if(r.err){swSay("in",swErr(r)+(pasted&&r.err==="notjson"?SW_PASTEHINT:""),true);return}
 SWS.file=r;SWS.picks={};const box=$("#sw-imp");if(box)box.innerHTML=swImpHTML();const h=$("#sw-h-prev");if(h)h.focus()}
function swReadFile(file){if(file.size>SW_MAXFILE){swSay("in",swErr({err:"big"}),true);return}swSay("in","Reading the file…");
 (file.text?file.text():new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>res(String(fr.result));fr.onerror=rej;fr.readAsText(file)}))
  .then(swRead,()=>swSay("in","That file couldn’t be opened. Try saving it again.",true))}
function swApply(){if(SWS.busy||!SWS.file)return;swFlush();const P=swPlan(SWS.file.F,SWS.picks),ks=Object.keys(P.writes);if(!ks.length)return;SWS.busy=true;SWS.failed=false;
 const before={};ks.forEach(k=>{before[k]=lsGet(k)});   /* null: the key was not here */
 const prev=lsGet("rk-sw-undo");   /* the last import's safety copy: back again if this import is rolled back */
 let L;try{L=localStorage;L.setItem("rk-sw-undo",JSON.stringify({at:new Date().toISOString(),n:P.things,before}))}
 catch(e){SWS.busy=false;swSay("in","There isn’t enough room on this device to bring this in safely. Nothing was changed.",true);return}
 const done=[];
 try{for(const k of ks){L.setItem(k,P.writes[k]);done.push(k)}}
 catch(e){let bad=false;   /* put back in the reverse of the order written, so each step fits as it did before */
  for(const k of done.reverse()){try{before[k]==null?L.removeItem(k):L.setItem(k,before[k])}catch(_){bad=true}}
  SWS.busy=false;
  if(bad){SWS.failed=true;SWS.undoAsk=false;SWS.file=null;SWS.picks={};swRender();swSay("in","There wasn’t room for all of it, and not everything could be put back as it was. Use ‘Undo that import’ below to put your work back.",true);const ub=$("#dlg-sw [data-sw=undo]");if(ub){ub.setAttribute("aria-describedby","sw-m-in");ub.focus()}else{const m=$("#sw-m-in");if(m){m.tabIndex=-1;m.focus()}}return}
  try{prev==null?L.removeItem("rk-sw-undo"):L.setItem("rk-sw-undo",prev)}catch(_){}   /* the last import stays undoable */
  swSay("in","There wasn’t room on this device for all of it, so nothing was changed.",true);return}
 swReload("added",P.things)}
function swUndo(){swFlush();const u=swObj(lsGet("rk-sw-undo")||"");if(!u||!u.before||typeof u.before!=="object")return;
 try{const L=localStorage;const sz=(k,v)=>v==null?0:k.length+String(v).length,cur=k=>{const c=L.getItem(k);return c==null?0:k.length+c.length};   /* least room first: keys that shrink or go, then those that grow */
  for(const k of Object.keys(u.before).filter(swAllowed).sort((a,b)=>(sz(a,u.before[a])-cur(a))-(sz(b,u.before[b])-cur(b)))){const v=u.before[k];if(v==null)L.removeItem(k);else L.setItem(k,String(v))}L.removeItem("rk-sw-undo")}
 catch(e){swSay("undo","Sorry, the undo didn’t finish. Try again, or ask your teacher.",true);return}
 swReload("undone",0)}
/* reload so every part of the page reads the new work (the page must not write its old copy back first); come back to the same place */
function swReload(m,n){clearTimeout(svT);try{localStorage.setItem("rk-sw-return",JSON.stringify({at:Date.now(),h:location.hash||"#home",y:Math.round(scrollY),m,n}))}catch(e){}
 location.reload();
 setTimeout(()=>{SWS.busy=false;swSay(m==="undone"?"undo":"in","Done. Reload the page to see all of it in place.")},1500)}

/* ---------- the dialogue ---------- */
const SW_NAMES={"rk-set":"Settings","rk-u-saved":"Kept lines","rk-u-words":"Terms","rk-u-eggs":"Secrets found","rk-u-studied":"Acts read","rk-u-rc":"Review records",
 "rk-u-notes":"Your notes and games","rk-u-ex":"Notes on quotations","rk-u-steps":"Step by step","rk-u-plan":"Plans","rk-u-bookNotes":"Notes on kept lines","rk-u-self":"Self-assessment"};
const SW_SET={show:"Show level",size:"Text size",ov:"Colour overlay",ovA:"Overlay strength",clear:"Clear reading",ruler:"Reading ruler",calm:"Calmer motion",theme:"Lighting",rate:"Reading speed",chosen:"Show chosen",present:"Present",recall:"Recall",sound:"Sound",rung:"Doorbell rung",lastAct:"Last act opened",morning:"Morning",year:"Class",timed:"Timed tasks",first:"First reading",cnotes:"Content notes",big:"Bigger buttons",spacing:"Line and letter spacing",contrast:"High contrast",curtainCall:"Curtain call unlocked",exl:"Look closer help"};
function swShort(s,n){s=String(s).replace(/\s+/g," ").trim();return s.length>n?s.slice(0,n-1)+"…":s}
function swLabel(k,path){const base=SW_NAMES[k]||k;path=path||[];if(!path.length)return base;
 if(k==="rk-set")return base+" · "+(SW_SET[path[0]]||path[0]);
 const q=typeof QUOTE==="function"?(()=>{try{return QUOTE(path[0])}catch(e){return null}})():null;
 return base+" · "+[q?swShort(q.text,24):path[0]].concat(path.slice(1)).map(x=>swShort(x,30)).join(" · ")}
function swWords(s){const n=String(s).trim()?String(s).trim().split(/\s+/).length:0;return n===1?"1 word":n+" words"}
function swDiffText(h,f,c){h=h==null?"":typeof h==="string"?h:JSON.stringify(h);f=f==null?"":typeof f==="string"?f:JSON.stringify(f);
 if(c==="notes")return "this device: "+swWords(h)+" · file: "+swWords(f);
 if(h.length>40||f.length>40)return "different on each";const q=s=>s===""?"(empty)":"“"+swShort(s,30)+"”";return "this device: "+q(h)+" · file: "+q(f)}
function swWhen(iso){const d=new Date(iso);return iso&&!isNaN(d)?d.toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit"}):""}
function swFrom(s){if(!s||s==="null")return "";if(s==="file")return "a copy of the page saved on a computer";if(s===location.origin)return "this web address";if(/claude/i.test(s))return "the Reckoning link on claude.ai";return s.replace(/^https?:\/\//,"")}
function swHaveHTML(){const H=swCollect(),n={};Object.keys(H).forEach(k=>{const c=swRule(k)[0];n[c]=(n[c]||0)+swCount(k,H[k])});
 const parts=SW_CATS.filter(([c])=>n[c]).map(([c,t])=>esc(t)+": <b>"+n[c]+"</b>");
 return '<p class="sw-have">'+(parts.length?"On this device: "+parts.join(" · "):"Nothing is saved on this device yet.")+'</p>'}
function swSumText(P,nd){return P.total?"Adding this will change "+P.things+" saved item"+(P.things===1?"":"s")+" on this device. A safety copy of each is kept first, so you can undo it."+(lsGet("rk-sw-undo")?" This replaces the safety copy from your last import.":"")
 :nd?"Nothing will change unless you choose ‘Use the file’s’ above.":"Nothing new: everything in this file is already here."}
function swPrevHTML(){const R=SWS.file,P=swPlan(R.F,SWS.picks),when=swWhen(R.at),from=swFrom(R.from);let nd=0;
 const rows=SW_CATS.map(([c,t])=>{const C=P.cats[c],d=C.differ.length;if(!(C.new||C.joined||d||C.same||C.here))return "";if(d)nd++;
  const bits=[C.new&&'<span class="sw-new">'+C.new+' new</span>',C.joined&&C.joined+' joined together',d&&'<span class="sw-dif">'+d+' different</span>',C.same&&C.same+' already here',C.here&&C.here+' only on this device (kept)'].filter(Boolean);
  const pick=SWS.picks[c]||"here";
  return '<li class="sw-cat"><p class="sw-cn">'+esc(t)+'</p><p class="sw-ct">'+bits.join(" · ")+'</p>'+(d?
   '<fieldset class="sw-r"><legend>'+(d===1?"1 item is":d+" items are")+' different here and in the file. Which do you want?</legend>'+
   '<label><input type="radio" name="sw-r-'+c+'" value="here" data-swr="'+c+'"'+(pick==="here"?" checked":"")+'> Keep this device’s</label>'+
   '<label><input type="radio" name="sw-r-'+c+'" value="file" data-swr="'+c+'"'+(pick==="file"?" checked":"")+'> Use the file’s</label></fieldset>'+
   '<details class="sw-diff"><summary>See what’s different</summary><ul>'+C.differ.slice(0,50).map(({k,path})=>'<li><b>'+esc(swLabel(k,path))+'</b><span>'+esc(swDiffText(path.length?swAt(swObj(lsGet(k)||""),path):lsGet(k),path.length?swAt(swObj(R.F[k]),path):R.F[k],c))+'</span></li>').join("")+(d>50?'<li>and '+(d-50)+' more</li>':'')+'</ul></details>':'')+'</li>'}).join("");
 return '<div class="sw-prev"><h4 id="sw-h-prev" tabindex="-1">What’s in this file</h4>'+
  ((when||from)?'<p class="sw-meta">Saved'+(when?" "+esc(when):"")+(from?", from "+esc(from):"")+'.</p>':'')+
  '<ul class="sw-cats">'+rows+'</ul>'+
  (nd>1?'<div class="sw-row"><button type="button" class="btn sm" data-sw="allhere">Keep this device’s for everything</button><button type="button" class="btn sm" data-sw="allfile">Use the file’s for everything</button></div>':'')+
  (R.skipped?'<p class="sw-note">'+(R.skipped===1?"1 item in the file was":R.skipped+" items in the file were")+' left out, because Reckoning can’t use them.</p>':'')+
  '<p class="sw-sum" id="sw-sum">'+swSumText(P,nd)+'</p>'+
  '<div class="sw-row"><button type="button" class="btn pri" data-sw="apply"'+(P.total?"":" disabled")+'>Add to my work</button><button type="button" class="btn" data-sw="cancel">Choose another file</button></div>'+
  '<p class="sw-msg" id="sw-m-in" role="status"></p></div>'}
function swImpHTML(){if(SWS.file)return swPrevHTML();
 return '<p>Choose a file you saved from Reckoning, or paste the text. You will see what will change before anything does. Close any other Reckoning tabs first.</p>'+
 '<div class="sw-row"><label class="btn sw-pick"><input type="file" id="sw-file" class="sr" accept=".json,application/json,text/plain">Choose a file</label></div>'+
 '<details class="sw-paste"><summary>Paste text instead</summary><label class="sr" for="sw-in">Paste your saved work</label><textarea id="sw-in" rows="5" spellcheck="false" placeholder="Paste all of it, from the first { to the last }"></textarea><button type="button" class="btn" data-sw="check">Check this text</button></details>'+
 '<p class="sw-msg" id="sw-m-in" role="status"></p>'}
function swUndoHTML(){const u=swObj(lsGet("rk-sw-undo")||"");if(!u||!u.before)return "";const when=swWhen(u.at),n=+u.n||Object.keys(u.before).length;
 return '<section class="sw-sec" aria-labelledby="sw-h-undo"><h3 id="sw-h-undo">Undo the last import</h3>'+(SWS.failed?'<p>An import did not finish'+(when?" on "+esc(when):"")+'. Undo puts back what was here before.</p>':'<p>You brought in work'+(when?" on "+esc(when):"")+' ('+n+' item'+(n===1?"":"s")+' changed). Undo puts back what was here before.</p>')+
 '<div class="sw-row"><button type="button" class="btn" data-sw="undo">Undo that import</button></div><p class="sw-msg" id="sw-m-undo" role="status"></p></section>'}
function swRender(){const d=$("#dlg-sw");if(!d)return;
 d.innerHTML='<div class="dlg-top"><div><p class="mono">My work</p><h2 id="sw-title" tabindex="-1">Keep your work safe.</h2></div><button type="button" class="x" data-close>Close</button></div>'+
 '<p class="sw-lede">Reckoning keeps your kept lines, words, notes and review in this browser, at this web address only. To use them somewhere else, such as another computer, save them to a file here, then bring the file in there.</p>'+
 (SWS.st==="blocked"?'<p class="sw-alert"><b>This browser isn’t letting Reckoning keep your work.</b> Nothing is saved here, so there is nothing to save to a file, and nothing can be brought in. Try a normal window (not a private one), or another browser.</p>':
 swHaveHTML()+
 '<section class="sw-sec" aria-labelledby="sw-h-save"><h3 id="sw-h-save">Save my work</h3><p>One file with all of it. Keep it somewhere safe, such as an email to yourself or your school OneDrive.</p>'+
 '<div class="sw-row"><button type="button" class="btn pri" data-sw="save">Save to a file</button><button type="button" class="btn" data-sw="copy">Copy as text</button></div>'+
 '<p class="sw-msg" id="sw-m-save" role="status"></p>'+
 '<div class="sw-text" id="sw-textbox" hidden><label for="sw-out">Your work as text</label><textarea id="sw-out" rows="6" readonly spellcheck="false"></textarea></div></section>'+
 '<section class="sw-sec" aria-labelledby="sw-h-in"><h3 id="sw-h-in">Bring in work</h3><div id="sw-imp">'+swImpHTML()+'</div></section>'+
 swUndoHTML())}
function openDlg(d){if(!d.open){try{d.showModal()}catch(e){d.setAttribute("open","")}}}
function swOpen(opener){const d=$("#dlg-sw");if(!d)return;swFlush();
 SWS.ret=opener||null;
 SWS.file=null;SWS.picks={};SWS.undoAsk=false;SWS.busy=false;SWS.saving=false;
 if(!SWS.dl&&window.claude&&typeof window.claude.use==="function")SWS.dl=Promise.resolve().then(()=>window.claude.use("downloads")).catch(()=>null);
 swRender();openDlg(d);const h=$("#sw-title");if(h)h.focus()}
function swClosed(){const r=SWS.ret;SWS.ret=null;const ok=el=>el&&el.isConnected&&el.getClientRects().length;if(ok(r)){r.focus();return}const b=document.querySelector("#tools [data-sw-open]");if(ok(b))b.focus()}
function swSum(){if(!SWS.file)return;const P=swPlan(SWS.file.F,SWS.picks),nd=SW_CATS.filter(([c])=>P.cats[c].differ.length).length,s=$("#sw-sum"),b=document.querySelector('#dlg-sw [data-sw="apply"]');
 if(s)s.textContent=swSumText(P,nd);if(b)b.disabled=!P.total}
/* the warning when work can't be kept: on load if storage is blocked or full, or the first time a save fails */
function swWarn(){const w=$("#sw-warn");if(!w||SWS.warnHidden||!w.hidden)return;
 const mode=SWS.st!=="ok"?SWS.st:swFail.n?(swFail.q?"full":swProbe()):"ok";   /* a quota error says "full" itself; a small probe can still fit */if(mode==="ok")return;
 w.innerHTML=mode==="full"?'<b>Reckoning is running out of room on this device.</b> New work may not be kept. <button type="button" class="btn sm" data-sw-open>Save my work to a file</button> <button type="button" class="btn sm" data-sw="hide">Hide this</button>'
  :'<b>Your work isn’t being saved.</b> This browser isn’t letting Reckoning keep anything, so kept lines, notes and progress will be lost when you close the page. Try a normal window (not a private one), or another browser. <button type="button" class="btn sm" data-sw="hide">Hide this</button>';
 w.hidden=false}

/* ---------- wiring ---------- */
document.addEventListener("click",ev=>{const t=ev.target;if(!(t instanceof Element))return;
 const o=t.closest("[data-sw-open]");if(o){ev.preventDefault();swOpen(o);return}
 const cl=t.closest("#dlg-sw [data-close]");if(cl){$("#dlg-sw").close();return}
 const a=t.closest("[data-sw]");if(!a)return;const k=a.dataset.sw;
 if(k==="hide"){SWS.warnHidden=true;$("#sw-warn").hidden=true;return}
 if(k==="save"){swSave();return}
 if(k==="copy"){swCopy();return}
 if(k==="check"){const i=$("#sw-in");swRead(i?i.value:"",true);return}
 if(k==="apply"){swApply();return}
 if(k==="cancel"){SWS.file=null;SWS.picks={};const b=$("#sw-imp");if(b)b.innerHTML=swImpHTML();const f=$("#sw-file");if(f)f.focus();return}
 if(k==="allhere"||k==="allfile"){const v=k==="allfile"?"file":"here";SW_CATS.forEach(([c])=>{SWS.picks[c]=v});document.querySelectorAll("#dlg-sw input[data-swr]").forEach(r=>{r.checked=r.value===v});swSum();return}
 if(k==="undo"){if(!SWS.undoAsk){SWS.undoAsk=true;a.textContent="Yes, undo it";swSay("undo","Anything you changed in those items since then will go back too. Press again to undo.");return}swUndo();return}});
document.addEventListener("change",ev=>{const t=ev.target;
 if(t.id==="sw-file"&&t.files&&t.files[0]){const f=t.files[0];t.value="";swReadFile(f);return}
 if(t.dataset&&t.dataset.swr){SWS.picks[t.dataset.swr]=t.value;swSum()}});
{const d=$("#dlg-sw");if(d)d.addEventListener("close",swClosed)}
swFail.on=swWarn;swWarn();
/* back from an import or an undo: the same place, and a note of what happened */
{const raw=lsGet("rk-sw-return");if(raw!=null){try{localStorage.removeItem("rk-sw-return")}catch(e){}
 const r=swObj(raw);if(r&&Date.now()-(+r.at||0)<120000){
  if(typeof r.h==="string"&&/^#[\w.:-]*$/.test(r.h)&&r.h!==location.hash){try{history.replaceState(null,"",r.h)}catch(e){}}
  const msg=r.m==="undone"?"Import undone. Your work is back as it was.":"Your work is in: "+(+r.n||0)+" item"+(+r.n===1?"":"s")+" added or updated. To take it back, open My work and choose Undo.";
  setTimeout(()=>{if(+r.y)window.scrollTo({top:+r.y});toast(msg)},600)}}}
/* a link ending #mywork opens My work (at start-up) */
if(location.hash==="#mywork"){try{history.replaceState(null,"","#home")}catch(e){}setTimeout(()=>swOpen(null),400)}
