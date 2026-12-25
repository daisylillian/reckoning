/* MAKE A QUESTION (Past questions, Make one; src/features/qmaker.js). Practice questions put together from parts, in the shapes past papers
   have used, and always labelled as practice. A question's id is its parts (mk-far-sheila-strong), so a plan saved under it opens again: never
   rename a key, only add. Leave out any pair that is already a real past question.
   people: name as the question gives it. use: ideas that person really does carry in the play (keys of QMAKE.ideas).
   far: a view to test, with a line where it fits (yes) and a line where it does not (no); each is [quotation id, a note].
   ideas: name as it stands in "to explore …"; th is the site theme it belongs to; look: three lines to begin with (for a question on the idea alone). */
const QMAKE={
people:{
sheila:{name:"Sheila",use:["generations","marriage","guilt","women","learning"],far:{
 strong:{t:"a strong character",yes:["q59","She will not take the ring back, though it would please everyone in the room."],no:["q05","At the start she is happy to be looked after, and lets her parents and Gerald decide things."]},
 sympathetic:{t:"a sympathetic character",yes:["q26","She speaks up for the factory girls before she knows what she did herself."],no:["q32","Think about what she is promising never to do again: she had a girl dismissed out of jealousy and temper."]},
 different:{t:"different from her parents",yes:["q56","She is alarmed by the relief her mother and father feel."],no:["q05","In the first scene she enjoys the same comforts and asks no questions about them."]}}},
birling:{name:"Mr Birling",use:["power","wealth","class","reputation","work"],far:{
 foolish:{t:"a foolish character",yes:["q11","The audience knows what happened to the ship."],no:["q22","About his own business he knows exactly what he is doing. That may be worse than being foolish."]},
 unchanged:{t:"a character who learns nothing",yes:["q58","By the end he is laughing at the two people who have learnt something."],no:["q50","For a moment he is upset enough to offer money. Decide whether that counts as learning."]},
 powerful:{t:"a powerful character",yes:["q22","He settles what hundreds of people are paid."],no:["q39","In his own dining-room, somebody else is now telling him the rules."]}}},
sybil:{name:"Mrs Birling",use:["reputation","charity","women","responsibility","family"],far:{
 cold:{t:"a cold-hearted character",yes:["q04","Priestley uses the word before she has spoken."],no:["q43","She is shaken when she learns who the father is. So she can feel for somebody, if it is her own son."]},
 unchanging:{t:"a character who refuses to change",yes:["q44","She says it with the facts in front of her."],no:["q43","She is badly shaken when this turns out to mean Eric. Ask whether that lasts."]},
 blame:{t:"the person most to blame for what happens to Eva Smith",yes:["q41","Of the five, she had the last chance to help, and she made sure that the committee refused."],no:["q51","The Inspector shares it out among all five of them."]}}},
eric:{name:"Eric",use:["family","guilt","women","wealth","learning"],far:{
 victim:{t:"a victim of his own family",yes:["q47","He had nobody at home he could tell."],no:["q45","Eva is his victim. An unhappy home does not excuse that."]},
 honest:{t:"more honest than his parents",yes:["q49","He says it aloud, and counts himself in."],no:["q07","He hides his drinking and the stolen money until he has no choice."]},
 immature:{t:"immature",yes:["q07","He is in his early twenties and has not grown into himself."],no:["q49","By the end he faces something his parents will not look at."]}}},
gerald:{name:"Gerald",use:["class","marriage","women","secrets","generations"],far:{
 forgiven:{t:"a character who deserves to be forgiven",yes:["q34","He gave Daisy food, somewhere to live and some kindness."],no:["q60","He offers the ring again as if the evening had not happened."]},
 older:{t:"more like the older generation than the younger",yes:["q60","He joins the parents, and is glad to."],no:["q35","He does tell the truth about Daisy, and in front of Sheila."]},
 dishonest:{t:"a dishonest character",yes:["q09","Sheila has already noticed that part of last summer is missing."],no:["q35","Once he has been asked, he tells the story himself."]}}},
inspector:{name:"the Inspector",use:["guilt","truth","responsibility","class","justice"],far:{
 powerful:{t:"a powerful character",yes:["q18","He fills the room before he says anything."],no:["q60","Once he has gone, some of them decide that nothing he said matters."]},
 fair:{t:"fair to everyone he questions",yes:["q51","He leaves nobody out."],no:["q20","He means to shock them, and he does it before he has asked a question."]},
 ordinary:{t:"an ordinary police officer",yes:["q21","He works in order, with a notebook and a photograph."],no:["q55","No police inquiry ends with a warning to the whole world."]}}},
eva:{name:"Eva Smith",use:["class","women","work","wealth","justice"],look:["q22","q41","q52"],far:{
 powerless:{t:"powerless",yes:["q22","She can be dismissed for asking for a little more."],no:["q41","She did refuse money, because it was stolen. She helped to lead a strike, too."]},
 symbol:{t:"a symbol rather than a real person",yes:["q52","One name is made to stand for a whole class."],no:["q29","She kept a record of her own feelings, as a real person might."]}}}
},
ideas:{
responsibility:{t:"ideas about responsibility",th:"R"},
class:{t:"ideas about social class",th:"C"},
power:{t:"ideas about power",th:"C"},
wealth:{t:"ideas about money",th:"C",look:["q01","q24","q50"]},
work:{t:"the way workers are treated",th:"C",look:["q22","q23","q26"]},
women:{t:"the way women are treated",th:"W"},
marriage:{t:"ideas about marriage",th:"W",look:["q09","q36","q59"]},
generations:{t:"the differences between older and younger people",th:"Y",look:["q58","q37","q49"]},
learning:{t:"the importance of learning from mistakes",th:"R",look:["q32","q37","q58"]},
guilt:{t:"feelings of guilt",th:"R",look:["q31","q44","q49"]},
reputation:{t:"the importance of reputation",th:"H",look:["q10","q42","q48"]},
charity:{t:"ideas about charity",th:"R",look:["q40","q41","q43"]},
family:{t:"tension within a family",th:"Y",look:["q07","q43","q47"]},
secrets:{t:"secrets and lies",th:"H",look:["q09","q38","q35"]},
truth:{t:"the importance of telling the truth",th:"H",look:["q09","q38","q49"]},
justice:{t:"ideas about justice",th:"R",look:["q31","q39","q51"]}
},
alone:["class","wealth","work","marriage","learning","guilt","reputation","family","secrets","truth","justice"],
kinds:{
present:["How does Priestley present","Say what the play argues about this idea. Then find who shows it, who resists it, and how it builds from act to act."],
use:["How does Priestley use","The question is about the person and the idea together. Keep both in every paragraph: what they do, and what it lets Priestley say."],
far:["How far does Priestley present","Weigh it. Say where the view fits and where it stops fitting, then give your own judgement. You can agree a great deal and still have a limit."]
}
};
