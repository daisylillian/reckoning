/* SCALES: The scales (games.scales), for questions that ask how far. Practice questions in the style of the paper, not past ones.
   claim: the words that follow "How far does Priestley present". yes/no: the two sides, each a clause that finishes a sentence.
   lines: a bank id, the side the guide puts it on (f for the claim, a against it, e either way), and why, in one sentence.
   judge: one way to weigh it, shown after the pupil has compared. Shape: docs/CONTENT-SCHEMA.md. */
const SCALES=[
{id:"sheila",t:"Sheila",claim:"Sheila as a character who changes",yes:"Sheila learns to question herself and her family",no:"her sense of right and wrong was there from the start",
 lines:[
  {q:"q05",s:"f",why:"This is where she starts. The happier and more careless she seems here, the further she has to travel."},
  {q:"q32",s:"f",why:"A promise about how she will act from now on. It is the first time anyone in the family says they will do something differently."},
  {q:"q56",s:"f",why:"By the end she hears her parents as the audience does, and says so to their faces."},
  {q:"q26",s:"a",why:"She sees the workers as people before she has heard her own part in the story, so perhaps the kindness is not new."},
  {q:"q09",s:"a",why:"Even at the happy dinner she has noticed what Gerald did not explain. She may always have been sharper than her family thinks."},
  {q:"q59",s:"e",why:"She will not go back to the old life at once, which shows change. But “not yet” is not “never”, so it can go on the other pan too."}],
 judge:"One reading: she changes in what she is willing to say aloud, more than in what she believes. That lets an essay use both pans."},
{id:"birling",t:"Mr Birling",claim:"Mr Birling as the person most to blame for what happens to Eva Smith",yes:"Mr Birling starts the chain and never regrets it",no:"every person in the room adds a link of their own",
 lines:[
  {q:"q22",s:"f",why:"He turns a choice into a “duty”, so that sacking her sounds responsible instead of cruel."},
  {q:"q24",s:"f",why:"He speaks about “they”, a crowd, and never about one young woman. It is easier to sack a crowd."},
  {q:"q27",s:"f",why:"He refuses the very thing the play asks for. His part came first, and he is the first to deny it."},
  {q:"q57",s:"a",why:"Sheila’s “we” shares it out. No single person could have done this alone."},
  {q:"q51",s:"a",why:"The Inspector does not rank them. His “each of you” gives everyone a full share."},
  {q:"q28",s:"e",why:"A chain needs a first link, which is his. It also needs all the others, or it is not a chain."}],
 judge:"One reading: Priestley makes Birling the first to blame and the least sorry, but not the only one guilty. Being first is not the same as being most."},
{id:"young",t:"Young and old",claim:"age as what decides who can change",yes:"the young learn from the evening and the old do not",no:"what matters is whether someone is willing to look at what they did",
 lines:[
  {q:"q44",s:"f",why:"Mrs Birling, one of the oldest in the room, will not move at all."},
  {q:"q49",s:"f",why:"Eric, one of the youngest, says “we all”, and counts himself in."},
  {q:"q56",s:"f",why:"Sheila is frightened by how quickly her parents go back to normal. The split in the room follows age."},
  {q:"q58",s:"e",why:"Birling is the one who draws the line between young and old. He means it as an insult, and the audience may hear a compliment."},
  {q:"q60",s:"a",why:"Gerald is young, and yet he wants the evening put away as if nothing had happened."},
  {q:"q54",s:"a",why:"“We” has no age in it. The Inspector asks the same of everybody in the room."}],
 judge:"One reading: the young are more likely to change, but Gerald stops it being a rule. Priestley may be asking the older people in his audience to prove him wrong."},
{id:"eric",t:"Eric",claim:"Eric as a character the audience can feel sympathy for",yes:"Eric is lonely, honest in the end, and truly sorry",no:"what he did to Eva cannot be explained away",
 lines:[
  {q:"q07",s:"f",why:"From the first stage direction he does not fit in at his own family’s table."},
  {q:"q47",s:"f",why:"It suggests he has been in trouble for a long time, with nobody to tell."},
  {q:"q49",s:"f",why:"He does not look for a way out, even when the others have found one."},
  {q:"q45",s:"a",why:"He admits he could be dangerous. Saying “a chap” makes it sound like something that happens to anybody, and it was his choice."},
  {q:"q46",s:"a",why:"He talks about her as if she had been company for an evening. He never says what she felt."},
  {q:"q23",s:"e",why:"He takes the workers’ side at the start, which is to his credit. It also makes what he did later harder to forgive, because he could see the unfairness."}],
 judge:"One reading: Priestley lets the audience understand Eric without letting him off. Sympathy and blame can sit in the same paragraph."},
{id:"gerald",t:"Gerald",claim:"Gerald as different from the Birlings",yes:"Gerald shows Eva some real kindness",no:"he belongs to the same world, and goes back to it",
 lines:[
  {q:"q35",s:"f",why:"He says he meant to help her and not to use her. Notice that it is his own account of himself."},
  {q:"q37",s:"f",why:"Sheila sees that telling the truth has altered both of them, at least for this evening."},
  {q:"q34",s:"e",why:"It shows that he did help. It also shows who had the power, and we have only his word for how she felt."},
  {q:"q36",s:"e",why:"She half admires him and half mocks him. A Fairy Prince rescues people, and then the story ends."},
  {q:"q06",s:"a",why:"The stage direction introduces him by his ease and his class. This is a world where doors open for him."},
  {q:"q60",s:"a",why:"Once he thinks there will be no scandal, he offers the ring again. For him, nothing has happened."}],
 judge:"One reading: Gerald is kinder than the Birlings to one woman, and no different from them about the system that made her need kindness."},
{id:"police",t:"The Inspector",claim:"the Inspector as an ordinary police officer",yes:"the Inspector asks questions and follows evidence as an officer would",no:"he has come to judge the family and to warn the audience",
 lines:[
  {q:"q21",s:"f",why:"It sounds like good police method: one thing at a time, in order."},
  {q:"q29",s:"f",why:"He has a document to work from, as a detective might."},
  {q:"q19",s:"e",why:"A policeman may stare to unsettle someone. So may somebody who already knows the answer."},
  {q:"q39",s:"a",why:"He is telling a magistrate how to behave. That is a moral lesson and not an inquiry."},
  {q:"q54",s:"a",why:"No police report ends like this. He speaks for a whole society, and perhaps for Priestley."},
  {q:"q55",s:"a",why:"This is a warning about the future. The audience of 1945 had just lived through what he describes."}],
 judge:"One reading: he borrows a policeman’s methods to do a different job. The gap between the two is what makes the family uneasy."},
{id:"happy",t:"The dinner",claim:"the Birlings as a happy family at the start of the play",yes:"the family have plenty to celebrate and seem close",no:"small signs show that the happiness is only on the surface",
 lines:[
  {q:"q02",s:"f",why:"The lighting flatters everybody. The audience sees the family as they would like to be seen."},
  {q:"q05",s:"f",why:"Sheila’s happiness seems real, whatever is going on around her."},
  {q:"q10",s:"e",why:"He is pleased with himself, and he makes light of it. A family party is also a chance to talk business and rank."},
  {q:"q01",s:"a",why:"The room is rich and solid, and it still does not feel like a home."},
  {q:"q09",s:"a",why:"She means it as a tease, and it is also a question he has not answered."},
  {q:"q07",s:"a",why:"One person at the table is not enjoying himself. Nobody asks why."}],
 judge:"One reading: they are happy, and their happiness depends on not asking questions. The Inspector’s job is to ask them."},
{id:"hope",t:"The ending",claim:"the ending as hopeful",yes:"the young have learned something that will not be unlearned",no:"the older characters have learned nothing, and it is all about to begin again",
 lines:[
  {q:"q57",s:"f",why:"She still says “we”, after the others have decided that it was all a trick."},
  {q:"q59",s:"f",why:"She will not wear the ring as if the evening had not happened."},
  {q:"q53",s:"e",why:"A “chance of happiness” is still possible for other people like Eva. Whether they get it depends on who was listening."},
  {q:"q62",s:"e",why:"They look guilty at last, which might be the start of something. The curtain falls before we can find out."},
  {q:"q60",s:"a",why:"He is sure that nothing needs to change."},
  {q:"q61",s:"a",why:"The evening is about to start again, as if nobody had learned anything the first time."}],
 judge:"One reading: the hope is handed to the audience. The family’s second chance happens after the curtain, and ours starts when we leave the theatre."}
];
