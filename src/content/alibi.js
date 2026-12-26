/* ALIBI (games.alibi, "Spot the lie"): made-up statements, one for each person and one for the family at the end. Engine: src/features/alibi.js.
   say: five sentences, each [sentence, what is true about it]; lie: which one is false (0-based); act: where to look; proof: three bank ids, the
   first is the one that proves it (the page shuffles them); why: how it proves it; half: at Stretch, a sentence that is true and hides
   something; hides: what it leaves out. The page says that the statements are invented. */
const ALIBI=[
{id:"birling",who:"birling",act:"1",name:"Mr Birling’s statement",say:[
  ["Eva Smith worked in my factory.","True. She was one of the women who worked the machines, and a good worker."],
  ["In September 1910 the women asked for twenty-five shillings a week instead of twenty-two and six.","True. That is half a crown more: two shillings and sixpence."],
  ["I thought about it and gave them the rise.","He refused it."],
  ["They went on strike for a week or two.","True. They were back at work before long, because they had no money left."],
  ["When it was over I let most of them come back.","True, but look at the word most."]],
 lie:2,proof:["q22","q10","q48"],why:"Calling it a duty is how he defends saying no. A man who had given them the rise would not need to.",half:4,hides:"The four or five women who had led the strike were not allowed back, and Eva Smith was one of them."},
{id:"sheila",who:"sheila",act:"1",name:"Sheila’s statement",say:[
  ["I went to Milwards to try on a dress.","True. Milwards is a smart shop, and the Birlings had an account there."],
  ["My mother and the assistant both thought that it would not suit me.","True. She tried it on in spite of them, and they were right."],
  ["I told the manager that one of the girls had been impertinent.","True. She also said that she would get her mother to close the family’s account if the girl stayed."],
  ["I felt bad about it later, so I helped her to find another job.","She felt bad, but she did nothing."],
  ["I knew at the time that I was in a temper.","True. She says that she was furious when she went to the manager."]],
 lie:3,proof:["q30","q05","q59"],why:"She says that she would help now, if she could. That means she never did.",half:2,hides:"The dress suited the girl, who was very pretty, and Sheila was jealous. All that the girl did was smile."},
{id:"gerald",who:"gerald",act:"2",name:"Gerald’s statement",say:[
  ["I met Daisy Renton in the bar of the Palace theatre.","True, in March 1911."],
  ["Another man was bothering her, and I got her away from him.","True. It was Alderman Meggarty, whom the Birlings know."],
  ["I let her stay in some rooms that belonged to a friend of mine.","True. The friend was Charlie Brunswick, who was away in Canada."],
  ["I told Sheila the truth about it while it was going on.","He told her that he was busy at the works."],
  ["I ended it at the beginning of September.","True. She said that she had known it could not last."]],
 lie:3,proof:["q09","q06","q36"],why:"Sheila is still asking about last summer when the play begins. She had noticed that he stayed away, and he had not told her why.",half:4,hides:"He decided when it began and when it ended. She lost her home as well as him."},
{id:"sybil",who:"sybil",act:"2",name:"Mrs Birling’s statement",say:[
  ["I am a member of a charity that helps women in trouble.","True. It is the Brumley Women’s Charity Organisation, and she is one of its leading members."],
  ["Two weeks ago a young woman came to ask us for help.","True. She was expecting a child."],
  ["She told us that her name was Mrs Birling.","True, at first. Mrs Birling took it as an insult."],
  ["I asked the committee to give her some money.","She made sure that they refused."],
  ["Her story changed while we were talking to her.","True. She began by saying that she was married."]],
 lie:3,proof:["q43","q39","q04"],why:"She says that the father ought to pay. That was her reason for sending the young woman away with nothing.",half:4,hides:"In the end the young woman told the truth: the father had given her money, she believed that it was stolen, and she would not take any more."},
{id:"eric",who:"eric",act:"3",name:"Eric’s statement",say:[
  ["I met her in the Palace bar, one night in November.","True. It was November 1911."],
  ["I had been drinking.","True. Gerald and Sheila already knew that he drank too much."],
  ["I gave her about fifty pounds altogether.","True. That is far more than she could have earned in the time."],
  ["I asked my father for the money, and he gave it to me.","He took it from his father’s office."],
  ["In the end she would not take any more.","True. She guessed that it was stolen."]],
 lie:3,proof:["q47","q46","q07"],why:"He could not go to his father, so he took the money and hoped to pay it back.",half:2,hides:"It sounds generous. It leaves out where the money came from, and it says nothing about the first night, when he threatened to make a row until she let him in."},
{id:"family",who:"",act:"3",name:"The family’s statement, after the Inspector has gone",say:[
  ["The local police have never heard of an Inspector Goole.","True. Gerald asks a police sergeant, and Mr Birling telephones the Chief Constable."],
  ["The infirmary told us that no girl had died there that day.","True. Gerald telephones to ask."],
  ["We cannot be sure that we were all shown the same photograph.","True. In Act 1 the others were kept from looking."],
  ["So none of us did anything wrong.","Everything that they admitted is still true."],
  ["Mr Birling thinks that it was all a trick.","True. By the end he is laughing about it."]],
 lie:3,proof:["q49","q60","q58"],why:"Eric does not care who the Inspector was. What each of them did has not changed.",half:1,hides:"It was true when Gerald asked. A few minutes later the telephone rings."}
];
