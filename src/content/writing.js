/* EXAM PRACTICE: the content of five tools on the Write page (src/features/writelab.js).
   SLIPS   a paragraph cut into sentences, in the right order. {id, pq, d (level), t, slips:[[job, sentence]], stray:[sentence, why], next}. Jobs are keys of SLIP_JOBS.
   ENDS    three openings or endings for one question. {id, pq, k:"open"|"end", o:[{t, ok, why}], start}
   PROOF   a passage with mistakes in it, written {wrong|right|why}. {id, d, t, p}
   CHOICE  for each past question, one line on what its wording asks for. {pq: line}
   Every paragraph here is made up for practice, not taken from a pupil's script. */
const SLIP_JOBS={point:"Makes the point",proof:"Gives the evidence",word:"Looks closely at the words",when:"Explains the context",other:"Offers another reading",link:"Adds a second moment",so:"Comes back to the question"};
const SLIPS=[
 {id:"sheila",pq:"2019-02",d:1,t:"What Sheila learns",slips:[
  ["point","Priestley presents Sheila as someone who learns that her choices affect other people."],
  ["proof","When she finds out that her complaint cost Eva a job, she promises, “I’ll never, never do it again to anybody.”"],
  ["word","The repeated word “never” makes the promise sound urgent, as if she is shocked by what she has done."],
  ["when","She has reason to be shocked: in 1912, a shop assistant could lose her living over one customer’s complaint."],
  ["so","So the lesson Sheila learns is partly about society: she had power over a poorer woman, and she used it carelessly."]],
  next:"Now try the same five jobs with a different line of Sheila’s."},
 {id:"birling",pq:"spec-02",d:1,t:"Birling and responsibility",slips:[
  ["point","Priestley uses Mr Birling to show how easily a powerful person can avoid responsibility."],
  ["proof","When the Inspector asks about Eva Smith, Birling answers, “I can’t accept any responsibility.”"],
  ["word","The word “can’t” makes it sound as if he is unable to, when the truth is that he will not."],
  ["when","Many people watching in 1945 wanted a country that looked after its workers, so this answer would have sounded like the past they were trying to leave."],
  ["so","In this way Priestley makes responsibility a choice, and lets us watch Birling choose badly."]],
  next:"Now try the same five jobs with Eric, who chooses differently."},
 {id:"sybil",pq:"2024-01",d:2,t:"Mrs Birling and class",slips:[
  ["point","Priestley uses Mrs Birling to show how class prejudice can hide inside respectable language."],
  ["proof","Talking about the young woman’s death, she begins, “Girls of that class –”, and gets no further."],
  ["word","The word “that” pushes Eva away, and the plural “Girls” loses her in a crowd."],
  ["word","The dash matters as well, because it is her own daughter who cuts in to stop her."],
  ["when","This way of thinking did real harm in 1912, when women like Mrs Birling sat on the charity committees that decided who deserved help."],
  ["so","Priestley therefore presents social class as the power to decide whose story is believed."]],
  next:"Now use the same jobs for something Mrs Birling says about the father of the child."},
 {id:"young",pq:"2023-02",d:2,t:"The older and the younger",slips:[
  ["point","Once the family doubt that the Inspector was real, Priestley separates the older characters from the younger ones."],
  ["proof","Birling is quick to relax, and laughs at “the famous younger generation who know it all”."],
  ["word","The word “famous” is sarcastic, so he turns his children’s worry into a joke."],
  ["link","Sheila, on the other hand, will not take back her ring: “No, not yet. It’s too soon. I must think.”"],
  ["word","Her three short sentences slow the scene down, and she sounds like someone who is still thinking."],
  ["when","An audience in 1945, at the end of a second world war, might well have hoped that the young would think again."]],
  next:"Now write one where Eric, and not Sheila, is the contrast with Birling."},
 {id:"gerald",pq:"2025-02",d:3,t:"Gerald and power",slips:[
  ["point","In Gerald, Priestley shows a kind of power that is easy to mistake for kindness."],
  ["proof","He gives Daisy Renton food, money and somewhere to live, and remembers her as “intensely grateful”."],
  ["word","He offers the adverb “intensely” as proof that he did no harm."],
  ["other","Yet gratitude as strong as that can also be read as a sign of how little she had, and how much depended on him."],
  ["link","The same difficulty runs through his defence of himself: “I didn’t install her there so that I could make love to her.”"],
  ["word","The verb “install” gives him away, because it is a word for putting a thing where you want it."],
  ["when","In 1912 a woman with no wage and no family behind her could lose such help as quickly as she had been given it, so the audience is asked to judge the arrangement as well as the man."]],
  stray:["Gerald is also the son of Sir George Croft, whose company is a rival of Birling’s.","It is true, and it could help an essay about business. In this paragraph it does nothing for the argument about Daisy."],
  next:"Now write one on power where the powerful person does not notice what they have."},
 {id:"speech",pq:"2024-02",d:3,t:"The Inspector’s last speech",slips:[
  ["point","Priestley gives the Inspector’s strongest argument for change some of the plainest language in the play."],
  ["proof","In his last speech he says, “We don’t live alone. We are members of one body. We are responsible for each other.”"],
  ["word","Every one of those sentences begins with “We”, so nobody on the stage or in the theatre is left out."],
  ["word","The metaphor of “one body” goes further, because a body cannot ignore an injury to a part of itself."],
  ["when","It is also close to words from the Bible that many people in a 1945 audience would have known."],
  ["other","Some critics, however, hear a sermon here, and the older Birlings do forget it almost as soon as he has gone."],
  ["so","That may be the most honest part of the case for change: a speech can ask for it, but only the people listening can bring it about."]],
  stray:["The Inspector is a man in his fifties, and he is dressed plainly.","It is a true detail, but the paragraph is about what he says, not how he looks."],
  next:"Now write one that ends by answering a doubt, as this one does."}];

const ENDS=[
 {id:"o1",k:"open",pq:"2019-01",o:[
  {t:"Priestley presents selfishness as something the Birlings have learnt to call good sense. By the end of the play some of them can hear how that sounds, and some of them still cannot.",ok:1,why:"It answers the question in its first sentence, and the second gives the essay somewhere to go: who changes, and who does not."},
  {t:"In this essay I am going to write about how Priestley presents selfishness in An Inspector Calls. I will look at Mr Birling, Mrs Birling and Sheila.",why:"It announces an essay and does not begin one. Leave the announcement out and say what you think about selfishness."},
  {t:"J. B. Priestley was born in Bradford in 1894 and fought in the First World War. An Inspector Calls is set in 1912 and was first performed in 1945.",why:"All true, and none of it answers the question. Save a fact until it explains something in the play."}],
  start:"Priestley presents selfishness as …"},
 {id:"o2",k:"open",pq:"2022-01",o:[
  {t:"Priestley uses many techniques to present Eric, such as stage directions, metaphors, pronouns and dramatic irony.",why:"A list of techniques could open an essay on any play. Name one when you have something to say about it."},
  {t:"Eric learns some of the lesson. He sees that his family shared in Eva’s death and he says so, but Priestley leaves us less sure that he has faced what he did to her himself.",ok:1,why:"The question says how far, and this gives an amount: some of it. It also shows where the argument will turn."},
  {t:"Eric is a very important character because he learns lots of important lessons about society. This essay will explain how far he learns important lessons about society.",why:"It gives the question back, twice. Answer it instead: how much does he learn, and what does he miss?"}],
  start:"Eric learns …, but …"},
 {id:"o3",k:"open",pq:"2023-01",o:[
  {t:"Women in 1912 had no rights at all and were treated as property by everyone. Priestley shows this through the women in the play.",why:"The first sentence claims too much. Women could not vote for Parliament in 1912, but they could own property and some had real influence, as Mrs Birling does."},
  {t:"An Inspector Calls is a gripping play full of mystery, which keeps the audience on the edge of their seats from start to finish.",why:"This belongs in a review. An examiner wants to know what you think about the question."},
  {t:"Priestley shows that a woman’s life in 1912 depends heavily on her class. Sheila and her mother can complain and be listened to. When Eva complains, it costs her a job.",ok:1,why:"It has a clear idea, class, and it proves it at once by setting three women side by side."}],
  start:"Priestley shows that a woman’s life in 1912 depends on …"},
 {id:"o4",k:"open",pq:"2020-02",o:[
  {t:"Most of the men in the play behave irresponsibly, but Priestley does not treat them alike. What separates them is how each one answers when he is told what he has done.",ok:1,why:"It agrees, then makes a distinction. Each paragraph can now take one man and his answer."},
  {t:"All the men in the play are irresponsible, and all the women are responsible.",why:"Too simple to defend. Sheila and Mrs Birling both harm Eva, and the Inspector is a man."},
  {t:"The word irresponsible means not thinking about the results of your actions. Many people are irresponsible, even today.",why:"The examiner knows what the word means. Start with the men in the play."}],
  start:"Most of the men …, but …"},
 {id:"e1",k:"end",pq:"2019-01",o:[
  {t:"In conclusion, everyone today should learn from this play and stop being selfish, because the world would be a better place.",why:"This is advice about life. Finish with Priestley and what the play does."},
  {t:"In conclusion, I have shown that Priestley presents selfishness in many ways, for example through Birling, Sheila and Gerald.",why:"It tells the examiner what they have just read. Use the space for your judgement."},
  {t:"The most harmful selfishness in the play is the kind that feels like common sense. That is why the last telephone call matters: it comes just when the Birlings have decided that they need not think about Eva any more.",ok:1,why:"It makes a judgement, the most harmful kind, and it ends on a moment in the play that proves it."}],
  start:"The most harmful selfishness in the play is …"},
 {id:"e2",k:"end",pq:"2025-01",o:[
  {t:"By the end, the ring matters less than the reason why Sheila will not take it. Gerald thinks the evening is over. She does not, and Priestley leaves the engagement as unfinished as the investigation.",ok:1,why:"It shows what the relationship has become, using one object from the first scene and the last."},
  {t:"Finally, another important theme is age, because Sheila and Eric are younger than their parents, and this shows that the young can change.",why:"A new topic in the last sentence has nowhere to go. If it matters, give it a paragraph of its own."},
  {t:"So Gerald and Sheila’s relationship changes a lot during the play, which makes it interesting for the audience.",why:"How does it change, and why does that matter? A lot and interesting could be said about anything."}],
  start:"By the end, the ring …"},
 {id:"e3",k:"end",pq:"2020-01",o:[
  {t:"Overall, I agree with the statement because of all the reasons I have given in my essay.",why:"Which reason was the strongest? Say that one, and leave out the rest."},
  {t:"Birling does care about his family, but most of all he cares about its name. When Eric’s story comes out he is soon thinking about how to cover it up, so even the people he calls his own come second to how they look.",ok:1,why:"It answers how far with a careful amount, and it turns the words of the question, his own, back on him."},
  {t:"The Titanic sank on its first voyage in April 1912, and this shows that Birling was wrong about everything.",why:"The Titanic shows that he is too sure of himself. It does not show whether he cares for his family, which was the question."}],
  start:"Birling does care about …, but …"},
 {id:"e4",k:"end",pq:"2023-02",o:[
  {t:"The younger characters are good and the older characters are bad, and that is the message of the play.",why:"Eric and Sheila both did Eva harm. What sets them apart is what they do when they know."},
  {t:"I would have written more about Gerald here, but I ran out of time.",why:"Honest, but it earns nothing. Use that last minute to finish the sentence you are on."},
  {t:"Sheila and Eric respond better than their parents because they go on thinking about Eva after the Inspector has gone. Priestley does not pretend that this puts things right: when the telephone rings, it rings for them as well.",ok:1,why:"It answers the question, gives the reason, then adds a last thought that keeps the answer from being too neat."}],
  start:"The younger characters respond …, because …"}];

const PROOF=[
 {id:"names",d:1,t:"Names and spellings",p:"{Priestly|Priestley|The writer’s name has an e before the y.} sets the play in 1912, so that we can see how a {buisness|business|Think of it as busi-ness: u, then s, then i.} man like Mr Birling behaved before the First World War. {Shelia|Sheila|The e comes before the i.} is the first of the family to admit that she was wrong. Her {charachter|character|There is only one h, straight after the c.} changes because she listens to the Inspector. Priestley makes the audience {beleive|believe|The i comes before the e. There is a lie in believe.} that other people could change too, if they took {responsability|responsibility|An i, not an a: responsible turns into responsibility.} for what they had done."},
 {id:"words",d:1,t:"Words that catch people out",p:"In 1912 the {goverment|government|There is an n in the middle: govern, then ment.} had only just begun to help people who were ill or out of work. Mrs Birling’s charity could {chose|choose|Choose is now and chose is past. After could, you need choose.} who to help, and she {prefered|preferred|Double the r before you add ed.} not to help Eva. {Their|There|This one is about there being something. Their means belonging to them.} was nobody else for Eva to ask, {wich|which|There is an h after the w.} is why the refusal is so cruel. Mrs Birling is {definately|definitely|Look for finite in the middle: de-finite-ly.} proud of it."},
 {id:"marks",d:2,t:"Apostrophes and pairs",p:"The {Birling’s|Birlings|More than one Birling. Nothing belongs to them in this sentence, so there is no apostrophe.} are celebrating when the Inspector arrives, and his {affect|effect|The effect is the result, a noun. To affect something is a verb.} on them is immediate. Mr Birling thinks that {Evas|Eva’s|The death of Eva belongs to her, so it needs an apostrophe before the s.} death has nothing to do with him. Sheila sees that any one of them could {of|have|Could have, or could’ve. It only sounds like of.} helped. The Inspector leaves the family to decide what {there|their|Belonging to them: their.} part in it was, and Gerald, {who’s|whose|Who’s is short for who is. The story belongs to him: whose.} story comes in the middle, tries hardest to explain it away."},
 {id:"style",d:3,t:"Sentences and style",p:"Mr Birling is {well full of himself|very sure of himself|A phrase for talking to friends. Choose one that suits an essay.} at the start of the play. He says that there will not be a {war he|war. He|Two sentences have run together. They need a full stop between them.} also says that the Titanic cannot sink. Priestley {use|uses|One writer, so uses.} these predictions to make us doubt him. This is dramatic {irony, its|irony: it is|A comma cannot join two sentences, and it is needs both of its words here.} when the audience know something that a character does not. {Alot|A lot|Always two words.} of people in 1945 had lived through two wars, so {they was|they were|They were, she was.} unlikely to share his confidence."}];

const CHOICE={
 "spec-01":"It asks two things, how and why. Say what causes the change as well as describing it.",
 "spec-02":"It names an idea and no character, so you choose the people. Two or three is plenty.",
 "2017-01":"How far means you may argue. What could be said for her?",
 "2017-02":"It asks about the Inspector and about society. Every paragraph needs both.",
 "2018-01":"Himself and others are two different things. Eric may change faster in one than in the other.",
 "2018-02":"It names an idea, so choose moments where class decides what happens to somebody.",
 "2019-01":"And its effects is half of the question. Follow each selfish act to what it does.",
 "2019-02":"The question tells you that she learns. Your job is to say what, when and how.",
 "2020-01":"The quotation is a free start. Look closely at a few words of it, then find moments that test it.",
 "2020-02":"Male characters means more than one. Choose two or three who are different from each other.",
 "2021-01":"Gerald takes some responsibility and dodges some. A good answer uses both sides of him.",
 "2021-02":"How far do you agree? Look for who is treated unfairly, and for who could have changed it.",
 "2022-01":"Learning about society is more than feeling sorry. Does Eric see beyond his own family?",
 "2022-02":"The view has three parts: inequality, tragedy, and one leading to the other. Test the link.",
 "2023-01":"It says women, so do not write only about Eva. Compare lives.",
 "2023-02":"It asks for different ways. Plan by response, and not one paragraph for each character.",
 "2024-01":"Mrs Birling is the way in, and social class is the subject. Do not write a character sketch.",
 "2024-02":"Suggest the need is about persuading. How does Priestley use him to win us over?",
 "2025-01":"Changing means at least two moments, one before the Inspector and one after.",
 "2025-02":"Power comes in several kinds: money, class, sex, age, knowledge. Choose, and do not list them all."};
