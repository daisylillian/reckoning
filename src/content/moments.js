/* The play as a line of moments, as Hereafter's Timeline shows Macbeth. Each act has a short tag for the line, a big
   question, and its moments in order: t is the title, beat the matching line of ACTS[n].onstage (0-based) for what
   happens, q the bank lines (QUOTES ids) spoken or set in that moment. The end of the play is the last moment of Act 3. */
const MOMENTS={
1:{tag:"Evening",bigQ:"Is Birling a man to laugh at, or a man to blame?",moments:[
 {t:"The engagement dinner",beat:0,q:["q01","q02","q03","q04","q05","q06","q07","q09"]},
 {t:"Birling’s speeches",beat:1,q:["q08","q12","q11","q10","q14","q13"]},
 {t:"The doorbell",beat:2,q:["q15","q16","q17","q18","q19"]},
 {t:"A girl has died",beat:3,q:["q20","q29","q21"]},
 {t:"Birling, then Sheila",beat:4,q:["q28","q27","q22","q24","q25","q23","q26","q30","q31","q32"]},
 {t:"Daisy Renton",beat:5,q:["q33","q38"]}]},
2:{tag:"Secrets",bigQ:"Who is more to blame: Gerald, who was kind, or Sybil, who was cold?",moments:[
 {t:"Mrs Birling comes in, then Gerald’s story",beat:0,q:["q40","q35","q34"]},
 {t:"Sheila returns the ring",beat:1,q:["q36","q37"]},
 {t:"Sybil and the committee",beat:2,q:["q39","q42"]},
 {t:"Find the father",beat:3,q:["q43","q41","q44"]},
 {t:"Eric walks in",beat:4,q:[]}]},
3:{tag:"Verdict",bigQ:"Does the family change, or only the two youngest?",moments:[
 {t:"Eric’s story",beat:0,q:["q45","q46"]},
 {t:"Eric and his father",beat:1,q:["q47"]},
 {t:"The Inspector’s last word",beat:2,q:["q51","q50","q52","q53","q54","q55"]},
 {t:"Was he a real inspector?",beat:3,q:["q48","q49","q57","q56"]},
 {t:"Too soon",beat:4,q:["q60","q59"]},
 {t:"The telephone rings",beat:5,q:["q58","q61","q62"]}]}
};
