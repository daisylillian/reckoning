/* The newer games. GAPLINES (Fill the gap), PINKHARD (Pink or hard?), SEATING (Seating plan), DIRECT (Direct it), WHOAMI (Which character are you?).
   Every qid must be in the bank. Quotations in « » must be exact bank fragments. Readings are labelled as readings; where a fact is certain, it says so. */

/* Fill the gap: a line from the bank with one word taken out. word must be inside the line once. near: three words that would fit the
   sentence. why: what one of those would have done, and what Priestley's word does. The lines about how Eva died are left out of the game. */
const GAPLINES=[
{qid:"q01",word:"heavily",near:["richly","warmly","quietly"],why:"‘Richly’ would be praise. “heavily” makes the comfort sound like a weight on the room."},
{qid:"q02",word:"intimate",near:["cosy","gentle","romantic"],why:"‘Cosy’ is open to anybody. An “intimate” room has already decided who belongs in it."},
{qid:"q03",word:"portentous",near:["pompous","important","gloomy"],why:"‘Pompous’ only describes his manner. “portentous” also hints at omens, in a man whose predictions all turn out wrong."},
{qid:"q04",word:"cold",near:["proud","strict","quiet"],why:"‘Strict’ would give her rules to follow. “cold” tells us that something is missing."},
{qid:"q05",word:"pleased",near:["happy","content","busy"],why:"‘Content’ would sound settled. We are “pleased” with a present, as if life had been given to her."},
{qid:"q06",word:"easy",near:["charming","clever","honest"],why:"‘Charming’ would be about how others see him. “easy” is about his own life as well: nothing in it has been hard."},
{qid:"q07",word:"assertive",near:["confident","cheerful","angry"],why:"‘Confident’ would be a settled quality. “half assertive” suggests that he tries to insist and does not quite manage it."},
{qid:"q08",word:"costs",near:["wages","taxes","rents"],why:"‘Wages’ would admit that people are going to be paid less. “costs” leaves the people out."},
{qid:"q09",word:"never",near:["hardly","rarely","seldom"],why:"‘Hardly’ would let Gerald off a little. “never” does not."},
{qid:"q10",word:"knighthood",near:["medal","promotion","prize"],why:"A ‘medal’ is given for something you did. A “knighthood” also moves you up in society, and that is what Birling wants."},
{qid:"q11",word:"absolutely",near:["probably","completely","certainly"],why:"‘Probably’ would have been safer. “absolutely” leaves him no way out when the ship sinks."},
{qid:"q12",word:"fiddlesticks",near:["rubbish","never","perhaps"],why:"‘Rubbish’ might start an argument. “fiddlesticks” treats a war as too silly to argue about."},
{qid:"q14",word:"nonsense",near:["talk","charity","politics"],why:"‘Talk’ would only be impatient. “nonsense” says that the idea has no meaning at all."},
{qid:"q13",word:"business",near:["family","manners","money"],why:"‘Family’ would sound kind. “business” can mean his private affairs or his firm, and Birling hardly separates the two."},
{qid:"q15",word:"sharp",near:["loud","sudden","long"],why:"‘Loud’ would only measure the sound. “sharp” makes it cut into the scene."},
{qid:"q16",word:"called",near:["arrived","come","rung"],why:"‘Arrived’ would give the same news. “called” is what visitors do, and it is also the title of the play."},
{qid:"q17",word:"harder",near:["colder","clearer","whiter"],why:"‘Clearer’ light would be a help. “harder” light sounds like pressure."},
{qid:"q18",word:"solidity",near:["strength","danger","mystery"],why:"‘Danger’ would make him a threat. “solidity” makes him something that will not move."},
{qid:"q19",word:"hard",near:["kindly","briefly","sideways"],why:"‘Briefly’ would be good manners. When he looks “hard”, the other person feels it."},
{qid:"q21",word:"muddle",near:["scandal","quarrel","confusion"],why:"‘Confusion’ would sound official. “muddle” is a small household word, so finding out the truth sounds like tidying up."},
{qid:"q28",word:"chain",near:["list","number","series"],why:"In a ‘series’, one thing follows another. In a “chain”, each link holds the next."},
{qid:"q27",word:"any",near:["full","much","further"],why:"‘Full’ would admit to some of it. “any” admits to none."},
{qid:"q22",word:"duty",near:["job","right","plan"],why:"‘Job’ would be plain business. “duty” makes low wages sound like the moral thing to do."},
{qid:"q24",word:"earth",near:["moon","sky","stars"],why:"Nobody can give away ‘the moon’. “the earth” is something that people have to share, and a few already own most of it."},
{qid:"q25",word:"take",near:["keep","want","own"],why:"‘Keep’ would suggest that it was theirs. “take” suggests that it was not."},
{qid:"q23",word:"We",near:["You","They","Owners"],why:"‘You’ would put all the blame on his father. “We” includes himself."},
{qid:"q26",word:"people",near:["workers","strangers","women"],why:"‘Workers’ would leave them in the factory. “people” puts them level with the family round the table."},
{qid:"q30",word:"help",near:["find","thank","save"],why:"‘Save’ would make Sheila the heroine. “help” is smaller, and it is the thing that nobody gave Eva."},
{qid:"q31",word:"late",near:["sad","much","easy"],why:"‘Sad’ would only be sympathy. “late” tells them that there was a time to help."},
{qid:"q32",word:"anybody",near:["Eva","her","strangers"],why:"‘Her’ would be about one girl. “anybody” turns it into a rule for the rest of Sheila’s life."},
{qid:"q40",word:"class",near:["kind","age","town"],why:"‘Kind’ would be a vague insult. “class” names the exact thing that she is judging by."},
{qid:"q35",word:"install",near:["put","leave","invite"],why:"‘Put’ would be plain. “install” is what you do with a telephone, so Daisy sounds like something being fitted."},
{qid:"q34",word:"grateful",near:["happy","lonely","loyal"],why:"‘Happy’ would be about her. “grateful” is about him too, because it says that she owes him something."},
{qid:"q36",word:"wonderful",near:["selfish","false","faithless"],why:"‘False’ would say it openly. “wonderful” is sarcastic, and Gerald has to hear the insult for himself."},
{qid:"q37",word:"same",near:["lucky","happy","only"],why:"‘Lucky’ would be about what has happened to them. “same” is about who they are now."},
{qid:"q39",word:"privileges",near:["rights","pleasures","powers"],why:"Everybody has ‘rights’. “privileges” belong to a few people, and he is one of them."},
{qid:"q42",word:"ashamed",near:["guilty","accused","afraid"],why:"A court could decide whether she was ‘guilty’. Only Mrs Birling can say whether she is “ashamed”, and she has decided."},
{qid:"q43",word:"father",near:["family","friends","mother"],why:"‘Family’ would share the duty out. “father” points to one man, and the audience begins to guess who he is."},
{qid:"q41",word:"sort",near:["age","name","height"],why:"‘Age’ would be a fact about her. “sort” is an opinion that does not wait for any facts."},
{qid:"q44",word:"blame",near:["shame","thanks","interest"],why:"‘Shame’ would be about her feelings. “blame” is about what she did."},
{qid:"q45",word:"nasty",near:["violent","angry","foolish"],why:"‘Violent’ would be the honest word. “nasty” makes it sound like bad manners."},
{qid:"q46",word:"sport",near:["friend","person","worker"],why:"‘Friend’ would mean that he knew her. A “good sport” goes along with things, and that is what he wanted."},
{qid:"q47",word:"trouble",near:["debt","danger","doubt"],why:"‘Debt’ would name one problem. “trouble” covers the drinking, the baby and the stolen money without naming any of them."},
{qid:"q50",word:"wrong",near:["worst","same","last"],why:"‘Worst’ would only be bad luck. “wrong” means that there was a right time, and that Birling let it pass."},
{qid:"q51",word:"helped",near:["wanted","planned","hoped"],why:"‘Wanted’ would make them murderers, and they could deny it. “helped” is fairer, so it is harder to escape."},
{qid:"q52",word:"John",near:["Daisy","Mary","Edna"],why:"Another woman’s name would keep it a story about girls. “John Smiths” brings in working men as well."},
{qid:"q53",word:"chance",near:["promise","memory","certainty"],why:"‘Promise’ would mean that happiness was sure to come. “chance” means that it was possible, until somebody took it away."},
{qid:"q54",word:"members",near:["parts","owners","servants"],why:"‘Parts’ can be replaced. “members” belong, and it is also an old word for the limbs of a body."},
{qid:"q55",word:"anguish",near:["smoke","noise","death"],why:"‘Death’ would be the end of it. “anguish” goes on, in the people who are left."},
{qid:"q48",word:"matter",near:["mean","prove","cost"],why:"‘Mean’ would ask for an explanation. “matter” asks whether a title is worth caring about."},
{qid:"q49",word:"matters",near:["hurts","changes","lasts"],why:"‘Hurts’ would be about his own feelings. “matters” is an argument about what is important, and his parents are on the other side."},
{qid:"q56",word:"frightens",near:["annoys","surprises","bores"],why:"‘Annoys’ would be an ordinary family row. “frightens” is for real danger, and she is talking about her parents."},
{qid:"q60",word:"right",near:["over","quiet","forgotten"],why:"‘Over’ might even be true. “right” claims that the harm has been mended as well."},
{qid:"q59",word:"think",near:["go","rest","speak"],why:"‘Go’ would let her escape. “think” is what the others in the room have stopped doing."},
{qid:"q58",word:"famous",near:["foolish","noisy","modern"],why:"‘Foolish’ would be an honest insult. “famous” is sarcastic, and it saves him from answering what they said."},
{qid:"q61",word:"inspector",near:["doctor","constable","driver"],why:"A ‘constable’ could be routine. An “inspector” means that the whole evening is about to begin again."},
{qid:"q62",word:"dumbfounded",near:["silent","smiling","weeping"],why:"‘Silent’ would only mean that nobody speaks. “dumbfounded” means that they cannot."}
];

/* Pink or hard?: which lighting does this moment belong to. The stage direction asks for «pink and intimate» before the Inspector arrives and
   «brighter and harder» when he does, so side comes from where the line falls in the evening. A director may realise it differently. */
const PINKHARD=[
{qid:"q08",side:"pink",why:"A toast at the engagement dinner, before the doorbell. Nobody has been questioned."},
{qid:"q09",side:"pink",why:"Sheila teasing Gerald is dinner-table chat: the evening is still easy."},
{qid:"q10",side:"pink",why:"Birling is showing off to Gerald at the table. The Inspector has not arrived."},
{qid:"q11",side:"pink",why:"The after-dinner speech comes before the doorbell, while the family is warm and certain."},
{qid:"q12",side:"pink",why:"Birling dismissing war is a pink-light line: he is comfortable enough to laugh at danger."},
{qid:"q13",side:"pink",why:"The last thing he says before the doorbell cuts him off."},
{qid:"q14",side:"pink",why:"He mocks the idea of community while the family’s evening is still intact."},
{qid:"q18",side:"hard",why:"The Inspector’s entrance is when the light turns."},
{qid:"q19",side:"hard",why:"Once he is in the room, the light has changed, and he fixes people with a look."},
{qid:"q20",side:"hard",why:"Spoken once the Inspector has arrived: nothing about it is intimate."},
{qid:"q21",side:"hard",why:"The Inspector is setting the rules of his inquiry in the brighter, harder light."},
{qid:"q22",side:"hard",why:"Birling is being questioned now: the light has turned."},
{qid:"q25",side:"hard",why:"The Inspector answers Birling in the hard light."},
{qid:"q26",side:"hard",why:"Sheila speaks up after the Inspector has arrived."},
{qid:"q27",side:"hard",why:"Birling refuses responsibility under questioning, in the hard light."},
{qid:"q31",side:"hard",why:"Spoken in the Inspector’s inquiry."},
{qid:"q33",side:"hard",why:"The name that ends Act 1 is spoken in the Inspector’s light."},
{qid:"q44",side:"hard",why:"Sybil is being questioned in Act 2: the light stays hard."},
{qid:"q49",side:"hard",why:"The Inspector has gone, but the light has not softened, and Eric will not let his parents forget."},
{qid:"q51",side:"hard",why:"The Inspector’s verdict in the hard light."},
{qid:"q54",side:"hard",why:"His closing speech is the hardest light in the play."}
];

/* Seating plan: who is in the room at four moments. Each fact comes from acts.js. present lists who is on stage with the family. */
const SEATING={
intro:"Seven moments in the evening. Decide who is in the dining-room at each one, then check.",
moments:[
 {id:"toast",title:"The toast, before the doorbell",act:"1",present:["birling","sybil","sheila","gerald","eric"],
  fact:"The family and Gerald celebrate the engagement. The Inspector has not arrived, and the light is pink and intimate."},
 {id:"advice",title:"Birling’s advice, just before the doorbell",act:"1",present:["birling","gerald","eric"],
  fact:"Mrs Birling and Sheila have gone to the drawing-room. Birling gives his views on business and looking after yourself to the two young men, and the doorbell cuts him off."},
 {id:"alone",title:"The end of Act 1",act:"1",present:["sheila","gerald"],
  fact:"Eric has taken the Inspector to the drawing-room. For a moment the couple are alone, and Sheila makes Gerald admit that he knew Daisy Renton. Then the Inspector opens the door."},
 {id:"daisy",title:"Gerald tells the truth about Daisy Renton",act:"2",present:["birling","sybil","sheila","gerald","inspector"],
  fact:"Everyone hears it except Eric, who is out of the room. Sheila insists on staying, because she wants to know."},
 {id:"sybil",title:"Mrs Birling is questioned",act:"2",present:["sybil","birling","sheila","inspector"],
  fact:"Gerald has left to compose himself, and Eric is absent for most of the act. Sheila tries to stop her mother, and the Inspector waits."},
 {id:"speech",title:"The Inspector’s closing speech",act:"3",present:["birling","sybil","sheila","eric","inspector"],
  fact:"Gerald is out of the house, and does not return until the Inspector has left. The Inspector warns of «fire and blood and anguish», then leaves."},
 {id:"call",title:"The last telephone call",act:"3",present:["birling","sybil","sheila","eric","gerald"],
  fact:"The Inspector has gone, and Gerald has come back. The family hear that «a police inspector is on his way here»."}],
note:"The opening stage direction seats them: Birling at one end, his wife at the other, Eric nearest the audience, and Sheila and Gerald side by side at the back. After the doorbell the seats are the director’s choice. Notice how much of Act 2 Eric misses."
};

/* Direct it: choices a director makes, and what each may do. Effects are readings (“may”), not rules. */
const DIRECT={
intro:"Six cues from the evening, on a model stage. Choose how to play each one and see what it may do to the audience.",
choices:[
 {id:"bell",title:"The doorbell",short:"The doorbell",qid:"q15",wait:"Dinner is over. Sheila and Mrs Birling have gone, and Birling is giving Gerald and Eric his advice in the pink light.",options:[
  {k:"sharp",label:"One loud, sharp ring that cuts across Birling",see:"The bell rings hard beside the door and the talk stops.",effect:"A sharp ring interrupts his speech about looking after himself, so the play answers him at once."},
  {k:"soft",label:"A polite ring, almost missed",see:"The bell gives one small ring that a guest might miss.",effect:"A polite ring makes the arrival ordinary, and may suggest that nobody in the room yet realises it matters."}]},
 {id:"light",title:"The lighting when the Inspector arrives",short:"The lighting",qid:"q17",wait:"The door is open and the Inspector is in it.",options:[
  {k:"snap",label:"A sudden change on his entrance",see:"The room is suddenly bright, with a hard edge to the light.",effect:"The audience sees the change before anyone says anything, so the Inspector arrives like a shock."},
  {k:"creep",label:"A slow brightening over several lines",see:"The brightness spreads from the door and the pink drains away.",effect:"The family would not notice the change, but the audience might, which may make the Inspector feel like something gradual and unavoidable."},
  {k:"none",label:"No change at all",see:"He stands in the doorway and the room is still pink.",effect:"Without the change, the audience has only the dialogue to tell them the evening has turned. It may make the play feel more like a drawing-room drama and less like a trial."}]},
 {id:"ins",title:"How the Inspector looks at people",short:"His look",qid:"q19",wait:"The Inspector faces Sheila. Gerald and Eric are the only ones left at the table.",options:[
  {k:"long",label:"A long look before every question",see:"His look holds Sheila before a word is said.",effect:"A long look makes the audience wait with the person being questioned, so the silence becomes part of the pressure."},
  {k:"quick",label:"Questions fired quickly, no looks",see:"The questions come one on top of another.",effect:"A quick pace may make him seem more like an ordinary detective, and the family’s answers sound more like admissions."}]},
 {id:"photo",title:"The photograph",short:"The photograph",qid:"q29",wait:"The Inspector has the photograph, and Birling is waiting.",options:[
  {k:"close",label:"Held close, shown to one person at a time",see:"Birling leans in, and nobody at the table can see.",effect:"Only the person questioned (and the audience) can see his reaction, so the audience does not know what the photograph shows."},
  {k:"pass",label:"Passed round the table",see:"The photograph goes from hand to hand round the table.",effect:"A photograph that passes round makes everyone a witness, and loses some of the secrecy."}]},
 {id:"exit",title:"How the Inspector leaves",short:"His exit",qid:"q54",wait:"The Inspector has finished speaking. Gerald is out of the house.",options:[
  {k:"walk",label:"He walks out and the door closes",see:"He goes out by the door he came in by.",effect:"A plain exit lets the audience decide whether he is a policeman or something else."},
  {k:"fade",label:"The light drops and he is simply gone",see:"The room goes dark, and he fades in the last of the light.",effect:"An unexplained exit leans towards the Inspector as something more than a man."},
  {k:"stay",label:"He stays at the edge of the stage for the telephone",see:"He stands outside the frame of the room, watching it.",effect:"His presence at the end makes the final call feel like his, and may suggest the lesson cannot be left behind."}]},
 {id:"call",title:"The final telephone",short:"The telephone",qid:"q62",wait:"The family and Gerald are together again, and the telephone is beside them.",options:[
  {k:"loud",label:"A loud ring and silence",see:"The telephone is close to us, and everyone turns to it.",effect:"A loud ring and silence leaves the curtain to fall on a shock, which is close to the play’s ending."},
  {k:"quiet",label:"A faint ring, heard half-way across a room",see:"The telephone is small and far off, by the back wall.",effect:"A faint ring pulls the audience in, so that they strain to hear it and feel the dread build."}]}
]};

/* Which character are you? Each answer adds a point to the characters named. ins is the joke: the Inspector is never a result. */
const WHOAMI={
intro:"Eight small questions. No right answers, and no marks. The point is to think about what each character would do.",
people:["sheila","eric","gerald","birling","sybil","edna"],
questions:[
 {q:"A friend has been left out of a group chat. What do you do?",a:[
  {t:"Add them back and say something, even if it is awkward.",w:{sheila:2,eric:1}},
  {t:"Tell yourself it is not your business.",w:{birling:2,sybil:1}},
  {t:"Message them privately and keep your name out of it.",w:{gerald:2,edna:1}},
  {t:"Ask everyone, one at a time, what happened.",w:{ins:2}}]},
 {q:"You are told off for something you did do. What is your first thought?",a:[
  {t:"I should say sorry before I make it worse.",w:{sheila:2,gerald:1}},
  {t:"It is not as bad as they are making it sound.",w:{birling:2,gerald:1}},
  {t:"Who told them?",w:{sybil:2,birling:1}},
  {t:"I need to be somewhere else.",w:{eric:2,edna:1}}]},
 {q:"Your plans go wrong in front of other people.",a:[
  {t:"I laugh it off and change the subject.",w:{gerald:2,eric:1}},
  {t:"I get louder.",w:{birling:2,eric:1}},
  {t:"I get very, very polite.",w:{sybil:2,edna:1}},
  {t:"I stop and think about what I could do differently.",w:{sheila:2}}]},
 {q:"What matters most to you in a house?",a:[
  {t:"That it looks right when people visit.",w:{sybil:2,birling:1}},
  {t:"That there is somewhere to go when things are bad.",w:{eric:2,sheila:1}},
  {t:"That everything is running smoothly.",w:{edna:2,gerald:1}},
  {t:"That nobody is left outside it.",w:{sheila:2,ins:1}}]},
 {q:"Someone you respect says something you think is wrong.",a:[
  {t:"I say so, even if my voice shakes.",w:{sheila:2,eric:1}},
  {t:"I say nothing, but I remember it.",w:{edna:2,gerald:1}},
  {t:"I agree. It is easier.",w:{gerald:1,birling:1,sybil:1}},
  {t:"I decide they are right, and I was mistaken.",w:{birling:2,sybil:1}}]},
 {q:"Which would you rather be called?",a:[
  {t:"Reliable.",w:{edna:2,gerald:1}},
  {t:"Respected.",w:{birling:2,sybil:2}},
  {t:"Honest, even when it costs me.",w:{sheila:2,eric:1}},
  {t:"Charming.",w:{gerald:2,eric:1}}]},
 {q:"If the news was bad, how would you want to hear it?",a:[
  {t:"All at once, plainly.",w:{sheila:1,ins:2}},
  {t:"Gently, from someone I trust.",w:{eric:2,gerald:1}},
  {t:"In private, with time to think.",w:{sybil:1,edna:2}},
  {t:"I would rather not hear it.",w:{birling:2,sybil:1}}]},
 {q:"At the end of a long evening, what would you do?",a:[
  {t:"Go over what happened, and what I would change.",w:{sheila:2,eric:1}},
  {t:"Decide it was all a misunderstanding.",w:{birling:2,gerald:1,sybil:1}},
  {t:"Tidy up, quietly.",w:{edna:2}},
  {t:"Stay up and talk, honestly, until it is light.",w:{eric:1,sheila:1,ins:1}}]}
],
results:{
 sheila:{line:"You change when you see something clearly, even if it is uncomfortable. Sheila is the one who is shocked into learning, then keeps going.",qid:"q56"},
 eric:{line:"You feel things strongly, and you are hardest on yourself. Eric’s story is of someone who does wrong and cannot simply move on.",qid:"q49"},
 gerald:{line:"You smooth things over and you are good company. Gerald is helpful in a crisis, and slow to look at his own part.",qid:"q60"},
 birling:{line:"You trust your own judgement, perhaps too much. Birling is the voice that will not take responsibility.",qid:"q27"},
 sybil:{line:"You keep your standards high and your guard higher. Sybil is certain of her own good judgement, and seldom counts what it costs other people.",qid:"q44"},
 edna:{line:"You notice more than you say. Edna is the one who opens the door, and what she sees we are never told.",qid:"q16"}},
joke:"The Inspector does not take quizzes. He sets them. Nobody gets to be him, but you leaned his way: that means you ask questions before you judge."
};
