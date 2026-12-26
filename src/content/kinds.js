/* KINDS (#kind, "What kind of play is it?"): five kinds of play that An Inspector Calls borrows from. Engine: src/features/kind.js.
   sym: a symbol from ART.symbol; bill: the small line on the playbill; d: the Show level it first appears at; what: the kind in one plain
   sentence; ex: what you would expect, with keep (true: this play does it) and why; use: bank ids; claim: a sentence to adapt; from: a start.
   SAID: what reviewers wrote, word for word, for Stretch. words has no quotation marks (the page adds them); src is shown. Checked 25 Dec 2026
   against the Spectator archive (18 October 1946; 26 September 1992) and two published stage histories of the 1946 production. */
const KINDS=[
{id:"detective",sym:"lens",d:1,name:"A detective story",bill:"Five suspects. One dining room.",what:"Somebody has died, and a detective has to find out who is guilty.",
 ex:[{t:"A death needs to be explained.",keep:true,why:"The Inspector says that a young woman has died almost as soon as he comes in."},
  {t:"A detective questions the suspects one after another.",keep:true,why:"He insists on it: “One person and one line of inquiry at a time”."},
  {t:"One of the suspects turns out to be guilty.",keep:false,why:"All of them had a part in it. The Inspector tells them “each of you helped to kill her”, so nobody can put the whole blame on somebody else."},
  {t:"The case is closed at the end.",keep:false,why:"No crime is charged, nobody can prove who the Inspector was, and a second one is on his way."}],
 use:["q21","q28","q51","q61"],claim:"Priestley makes us wait to find out who did it, so that the answer, all of them, comes as a shock.",from:"Priestley uses the shape of a detective story so that…"},
{id:"morality",sym:"signpost",d:1,name:"A morality play",bill:"A stranger comes to the door.",what:"A very old kind of play, from the Middle Ages, that shows people choosing between right and wrong so that the audience will choose better.",
 ex:[{t:"Somebody arrives to warn the others to change.",keep:true,why:"In his last speech the Inspector tells them that “We are responsible for each other”."},
  {t:"People have a chance to admit what they have done.",keep:true,why:"Each of them is given one. Sheila and Eric take it. Their parents do not. Gerald seems to, and then goes back on it."},
  {t:"The characters have names like Greed or Good Deeds.",keep:false,why:"They have ordinary names and lives. Mr Birling may stand for greed, but he is also a father who wants to be liked."},
  {t:"God is the judge.",keep:false,why:"Nobody mentions God’s judgement. One reading is that “fire and blood and anguish” means what people do to each other, in wars, when they refuse to learn."}],
 use:["q54","q55","q49","q44"],claim:"Like a morality play, it offers each character a chance to be sorry, and lets us watch who takes it.",from:"Like a morality play, An Inspector Calls…"},
{id:"political",sym:"ballot",d:1,name:"A political play",bill:"Who should pay for the way we live?",what:"A play that wants its audience to think differently about how a country is run.",
 ex:[{t:"Characters argue about money, work and power.",keep:true,why:"Mr Birling’s “duty to keep labour costs down” meets Sheila’s “But these girls aren’t cheap labour”."},
  {t:"Some speeches seem to be meant for us as well.",keep:true,why:"The Inspector moves from one girl to “millions and millions and millions of Eva Smiths and John Smiths”. That is bigger than one family."},
  {t:"It names a party and tells the audience to vote for it.",keep:false,why:"No party is asked for. The audience of 1945 and 1946 had to join the story to their own lives."},
  {t:"It is set in the year that it was performed.",keep:false,why:"It looks back to 1912, so the audience knows what is coming and the Birlings do not."}],
 use:["q22","q26","q52","q14"],claim:"Setting the play in 1912 lets Priestley ask his own audience whether they want to go back.",from:"Priestley was writing in 1945, so…"},
{id:"wellmade",sym:"clock",d:2,name:"A well-made play",bill:"Every entrance on time.",what:"A play built like a good clock: a tight plot, secrets that come out in the right order, and entrances at exactly the right moment.",
 ex:[{t:"It happens in one place, without gaps in time.",keep:true,why:"We never leave the dining room, and each act begins at the moment when the last one stopped."},
  {t:"Somebody comes in at exactly the right moment.",keep:true,why:"“We hear the sharp ring of a front door bell” just as Mr Birling is telling the young men to look after themselves."},
  {t:"Secrets come out one at a time.",keep:true,why:"The order is chosen to hurt. Mrs Birling blames the father of the child before she knows that he is her son."},
  {t:"The last scene ties up every loose end.",keep:false,why:"It pulls them all loose again. “As they stare guiltily and dumbfounded, the curtain falls.”"}],
 use:["q15","q43","q61","q62"],claim:"The neat plot makes the family feel safe at last, and that is when the telephone rings.",from:"The timing of the telephone call…"},
{id:"time",sym:"hourglass",d:2,name:"A time play",bill:"Has this evening happened yet?",what:"Priestley wrote several plays in which time goes wrong. People see the future, or get an evening back to live again.",
 ex:[{t:"Somebody seems to know what has not happened yet.",keep:true,why:"The Inspector talks about a dead girl. At the end the telephone says that a girl has just died."},
  {t:"An evening seems about to happen again.",keep:true,why:"“a police inspector is on his way here”, so the questions may be about to begin again. This time the family knows what is coming."},
  {t:"Somebody explains how it was done.",keep:false,why:"Nobody does. The play leaves us with the question, and it is safer to write that he may have come from outside time."},
  {t:"The people on stage know that time has gone wrong.",keep:false,why:"Nobody suspects it. Mr Birling thinks that it was all a trick, and he is making fun of the others when the telephone rings."}],
 use:["q61","q38","q29","q62"],claim:"The ending gives the family what most people never have, a second go at the same evening.",from:"When the telephone rings, time…"}
];
const SAID=[
{id:"agate",kind:"morality",who:"James Agate",where:"Sunday Times, 1946",words:"by what magic dullness has been kept away from this modern morality",plain:"He expected a play with a lesson in it to be boring, and it was not.",yes:["q15","q61"],no:["q54"],ask:"What does Priestley do to stop the lesson from being dull?"},
{id:"trewin",kind:"detective",who:"J. C. Trewin",where:"The Observer, 1946",words:"could have been stripped to half its length",plain:"He thought that the play took too long to make its point.",yes:["q28"],no:["q43","q38"],ask:"Which confession could you cut? What would the audience lose?"},
{id:"spectator",kind:"political",who:"The Spectator’s reviewer",where:"18 October 1946",words:"there are moments when the ideologue gets in the dramatist’s way",plain:"Sometimes Priestley the man with opinions pushes in front of Priestley the storyteller.",yes:["q52","q54"],no:["q21","q55"],ask:"Find a speech where you can hear the opinions. Is it less exciting on stage, or more?"},
{id:"caricature",kind:"political",who:"The Spectator’s reviewer",where:"18 October 1946",words:"Arthur Birling is something of a caricature",plain:"He seemed more like a cartoon of a businessman than a real one.",yes:["q11","q12"],no:["q23","q47"],ask:"Which of his lines could a real employer have said in 1912?"},
{id:"potter",kind:"wellmade",who:"Stephen Potter",where:"New Statesman, 1946",words:"coup de théâtre of the year",plain:"A coup de théâtre is a sudden surprise on stage. He meant the ending.",yes:["q61","q62"],no:["q60"],ask:"What has Priestley done just before the telephone rings, to make sure that it works?"},
{id:"morley",kind:"wellmade",who:"Sheridan Morley",where:"The Spectator, 26 September 1992",words:"a gimmicky travesty of the original",plain:"He hated a new production at the National Theatre that moved the play out of its dining room. It has been brought back many times since.",yes:["q01"],no:["q52","q53"],ask:"What is gained when we can see the world outside the dining room? What is lost?"}
];
