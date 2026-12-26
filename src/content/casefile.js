/* The case file: content for Who knows what?, Echoes, Old line new question, the Case board, Blackout, the 1945 poster,
   the fingerprint hunt and the Resources shelf (engine: src/features/casefile.js). Every quotation in « » must be in QUOTES. */

/* Who knows what? Four moments; for each person on stage, what they know and what they do not; then what the audience knows. */
const KNOWS=[
 {id:"dinner",act:1,title:"The engagement dinner",qid:"q11",
  set:"Birling makes his speech about the future before the bell rings.",
  rows:[
   {who:"birling",knows:"He expects a knighthood and believes there will be no war.",not:"That a girl he sacked from his works died a few hours ago."},
   {who:"gerald",knows:"His own affair with a girl called Daisy Renton last summer.",not:"That the evening will drag it into the open."},
   {who:"sheila",knows:"That Gerald stayed away from her all last summer.",not:"Where he was, or with whom."},
   {who:"eric",knows:"His own secret, and how much he has been drinking.",not:"That the evening will drag it out in front of his parents."}],
  audience:"In 1945 the audience know the Titanic sank in April 1912 and that two world wars followed. Birling is wrong about everything they can check.",
  ask:"If Birling is wrong about the Titanic, why should we trust him on «community and all that nonsense»?"},
 {id:"daisy",act:1,title:"A second name",qid:"q33",
  set:"The Inspector mentions that the girl changed her name to «Daisy Renton».",
  rows:[
   {who:"gerald",knows:"Exactly who Daisy Renton was.",not:"How much the Inspector already knows."},
   {who:"sheila",knows:"From Gerald’s start that the name means something to him.",not:"The whole story, yet."},
   {who:"inspector",knows:"Seemingly all of it, and in what order he will ask.",not:"Nothing, as far as we are shown."}],
  audience:"The audience now suspect that each person in the room has a part in the story. The play has shown us its shape.",
  ask:"Why does Priestley let us see Gerald’s secret slip out before he confesses it?"},
 {id:"father",act:2,title:"The father of the child",qid:"q43",
  set:"Sybil insists that the young man who made the girl pregnant should be made an example of.",
  rows:[
   {who:"sybil",knows:"That she turned the girl away from her committee.",not:"That the father is her own son."},
   {who:"sheila",knows:"She has begun to guess who the father is.",not:"How to stop her mother in time."},
   {who:"birling",knows:"That Eric has been drinking and is out of the house.",not:"What Eric has done, or the money he took."},
   {who:"inspector",knows:"Who the father is.",not:"Nothing, as far as we are shown. He lets Sybil go on."}],
  audience:"The audience have been given enough clues to work it out before Sybil does. Every word she says against the young man lands on Eric.",
  ask:"How does dramatic irony make Sybil’s «It’s his responsibility» condemn her as well as Eric?"},
 {id:"phone",act:3,title:"The telephone rings",qid:"q61",
  set:"The family have decided that the Inspector was a hoax. Then they hear that a girl has just died and «a police inspector is on his way here».",
  rows:[
   {who:"birling",knows:"That the Chief Constable has never heard of an Inspector Goole.",not:"Who the man was, or what happens next."},
   {who:"gerald",knows:"That there is no Inspector Goole on the force, and the girls may not all have been the same girl.",not:"Who the man was."},
   {who:"sheila",knows:"That what they each did is still true, hoax or not.",not:"Who the man was."},
   {who:"eric",knows:"The same as Sheila: the girl is dead and they all helped.",not:"Who the man was."}],
  audience:"Nobody on stage or in the audience ever learns who the Inspector was. The play suggests that whether he was real matters less than what the family did.",
  ask:"Why might Priestley refuse to explain the Inspector, even at the very end?"}
];

/* Echoes: lines that answer each other across the play. a and b are quote ids; same is the words that come back, one phrase from each line; what explains the change. */
const ECHOES=[
 {id:"earth",a:"q24",b:"q25",title:"The earth",same:["the earth","the earth"],ask:"Who, in the play, takes the earth?",what:"Birling uses «the earth» to laugh at workers who want too much. The Inspector picks up his words and changes the verb. Asking is honest. The people who «take» it are the ones with power."},
 {id:"knight",a:"q10",b:"q48",title:"The knighthood",same:["knighthood","knighthood"],ask:"What does «now» do in Eric’s question?",what:"In Act 1 the knighthood is what Birling is looking forward to. In Act 3 Eric throws the word back at him. It sounds small now that a girl is dead."},
 {id:"body",a:"q13",b:"q54",title:"Looking after his own",same:["his own","one body"],ask:"Which single word in each line carries its argument?",what:"Birling’s world stops at the family: «himself and his own». The Inspector’s has no edge to it: we are all «one body»."},
 {id:"blame",a:"q27",b:"q44",title:"No blame",same:["responsibility","blame"],ask:"Why might Priestley give the parents such similar words?",what:"Husband and wife say almost the same thing, an act apart. Neither has listened to anything that happened in between."},
 {id:"kill",a:"q51",b:"q49",title:"Helped to kill her",same:["helped to kill her","helped to kill her"],ask:"What changes when «you» becomes «we»?",what:"Eric repeats the Inspector’s words to his parents after the Inspector has gone. He changes «you» to «we», and so he includes himself."},
 {id:"ring",a:"q60",b:"q59",title:"All right now?",same:["now","not yet"],ask:"How do Sheila’s three short sentences show her thinking?",what:"Gerald says that it is over «now». Sheila says «not yet». He wants to go back to the dinner, and she cannot."},
 {id:"light",a:"q02",b:"q17",title:"The lighting",same:["intimate","harder"],ask:"What could each kind of light say about the way the family see themselves?",what:"Two stage directions, one before the Inspector and one as he arrives. The soft light flatters the family. The hard light lets us see them."}
];

/* Old line, new question: a familiar quotation, an unexpected question, and the words that answer it. pick lists the key words (as they appear). */
const NEWQ=[
 {qid:"q54",ask:"How could this line be about the Birlings’ own family?",pick:["one body","each other"],why:"One reading: a family should be «one body», but the Birlings have been keeping secrets from «each other» for months."},
 {qid:"q25",ask:"What does this line suggest about how the rich get their wealth?",pick:["take"],why:"One reading: Birling thinks that he earned his money. «take» suggests that some of it came out of Eva’s wages."},
 {qid:"q26",ask:"How does this line show Sheila changing before her own part is revealed?",pick:["But","people"],why:"One reading: she begins with «But», so she is contradicting her father, and «people» is the word he has avoided."},
 {qid:"q43",ask:"How is this line really about parents and children?",pick:["father","child","his responsibility"],why:"One reading: Mrs Birling thinks that «the father» is a stranger. He is her own «child», and she is the last to know what he has become."},
 {qid:"q13",ask:"What does this line suggest about how Birling sees his own family?",pick:["his own"],why:"One reading: «his own» could mean his family or his property. Birling does not seem to notice the difference."},
 {qid:"q37",ask:"How is this line about time?",pick:["aren’t the same","sat down to dinner"],why:"One reading: dinner was an hour or two ago, but Sheila talks about it as if it were another time, when they were different people."}
];

/* Case board: anonymised clues, one for each member of the family (who is the answer). */
const CASEBOARD=[
 {who:"birling",when:"September 1910",clue:"Sacked after asking for twenty-five shillings a week instead of twenty-two and six.",say:"q22",beside:"Duty is a moral word. He uses it for saving money."},
 {who:"sheila",when:"January 1911",clue:"Dismissed from a shop after a customer’s jealous complaint.",say:"q32",beside:"She admits it and makes a promise. The promise comes too late for Eva."},
 {who:"gerald",when:"Spring to summer 1911",clue:"Rescued from an alderman in a theatre bar, given rooms, then let go.",say:"q35",beside:"He explains why he did it. He says less about who paid for the rooms, and who could end it."},
 {who:"eric",when:"November 1911 onwards",clue:"Pregnant, and offered money she would not take because it was stolen.",say:"q45",beside:"He does not hide what he did, yet “in that state” lets the drink take some of the blame."},
 {who:"sybil",when:"Spring 1912",clue:"Refused help by a charity committee when she most needed it.",say:"q42",beside:"She sounds certain. By the end of Act 2 she finds that she has been talking about her own son."}
];

/* Blackout: whose lines to black out, and the challenge. The text is drawn from the quotation bank; skip leaves out stage directions that describe the character. */
const BLACKOUT=[
 {who:"inspector",skip:["q18","q19"],ask:"Black out words until the Inspector says something in six words or fewer that sums up the play."},
 {who:"birling",skip:["q03"],ask:"Leave a message Birling would never want anyone to hear."},
 {who:"sheila",skip:["q05"],ask:"Leave the moment Sheila changes, in as few words as you can."},
 {who:"sybil",skip:["q04"],ask:"Leave a sentence that shows what Sybil really thinks of «Girls of that class»."},
 {who:"eric",skip:["q07"],ask:"Leave a confession."},
 {who:"gerald",skip:["q06"],ask:"Leave what Gerald would say if he were honest."}
];

/* The 1945 poster: lines to choose from, headlines to start with, palettes and figures. */
const POSTER={
 lines:["q54","q52","q25","q26","q51","q53","q30","q37"],
 heads:["Let us face the future","Members of one body","Never forget it","Fire and blood and anguish","They’re people"],
 palettes:[["red","Poster red"],["green","Art Nouveau green"],["blue","Night blue"]],
 figures:["inspector","sheila","eric","eva","edna"],
 why:"Which word in your line earns its place on the poster, and why would a 1945 audience stop to read it?",
 note:"‘Let Us Face the Future’ was the title of Labour’s 1945 manifesto. The other headlines are lines from the play."
};

/* The fingerprint hunt: where the seven prints hide. route is a view name; sel is where the print goes. */
const PRINTS=[
 {n:1,route:"home",sel:".home-sub",hint:"On the title page, near the words under the title."},
 {n:2,route:"people",sel:".head .lede",hint:"Under the heading of the people in the play."},
 {n:3,route:"chain",sel:".head .lede",hint:"Where the events are linked together."},
 {n:4,route:"context",sel:".head .lede",hint:"Somewhere in history."},
 {n:5,route:"quotes",sel:".head .lede",hint:"Where every line is kept."},
 {n:6,route:"glossary",sel:".head .lede",hint:"Among the words for words."},
 {n:7,route:"exam",sel:".head .lede",hint:"Where the marks are explained."}
];

/* Resources shelf: videos and links your teacher recommends. Shape: {title, kind:"video"|"link"|"audio", url, note}. Empty until Daisy adds some. */
const RESOURCES=[];
