/* SAMPLE CONTENT: exam facts, one past question, one decoder, one model. Shape: docs/CONTENT-SCHEMA.md. */
const EXAM={paper:"AQA GCSE English Literature (8702) Paper 2: Modern texts and poetry. Section A: one essay question from a choice of two on An Inspector Calls.",
 aos:[{ao:"AO1",marks:12,means:"Read, understand and respond to the text, with a critical, personal response backed by quotation."},
  {ao:"AO2",marks:12,means:"Analyse the language, form and structure the writer uses, using subject terminology."},
  {ao:"AO3",marks:6,means:"Show understanding of the ideas, perspectives and contexts of the text."},
  {ao:"AO4",marks:4,means:"Use vocabulary and sentence structures for clarity, purpose and effect, with accurate spelling and punctuation."}],
 advice:["Advice: plan for five minutes before you write. This is a teacher’s suggestion, not an exam rule."]};
const PASTQ=[{id:"pq01",year:2019,series:"June",paper:"Paper 2",n:"01",q:"How does Priestley present ideas about responsibility in An Inspector Calls?",focus:"Responsibility",verified:true}];
const DECODE=[{n:1,h:"Find the command",t:"What exactly are you asked to do?"},{n:2,h:"Find the focus",t:"Which idea or character is the question about?"}];
const MODELS=[{qid:"pq01",grade:6,text:"Priestley presents responsibility as shared when the Inspector says, “We are members of one body.” The word “members” suggests that people are parts of a single whole.",
 ao:[{span:"We are members of one body.",ao:"AO1",note:"A well-chosen quotation that supports the idea."},{span:"The word “members” suggests",ao:"AO2",note:"Zooms in on a single word."}],lift:"To reach a 7, say what the single word does to the audience, and link to the 1945 context."}];
