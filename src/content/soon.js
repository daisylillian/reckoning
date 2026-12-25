const SOON={
intro:"You do not need to read everything. Choose how long you have, and this page takes you through it one step at a time.",
/* four routes. Each step is [minutes, heading, what to do, what to show]: six, donow.N, five, lines, chain, words, who, plan.1, plan.2, draft, calm or sleep (soon-planner.js). */
plans:[
{id:"ten",title:"Ten minutes",tag:"On the way in",run:[
[2,"The whole story","Read the six sentences. Then look away and say as many as you can.","six"],
[3,"Five quick questions","Say your answer first. Then tap to check it.","donow.5"],
[3,"Five lines to keep","For each line, say what it does to the audience. Then tap.","five"],
[2,"One question","Say what you think in one sentence. That is already the start of an essay.","plan.1"]]},
{id:"thirty",title:"Thirty minutes",tag:"A proper session",run:[
[3,"The whole story","Read the six sentences. Then look away and say as many as you can.","six"],
[3,"Two orders","The top row is what happened to Eva. The bottom row is how Priestley tells it. Which two change places, and why?","chain"],
[5,"Eight quick questions","Say your answer first. Then tap to check it.","donow.8"],
[5,"Two lines, up close","Look closer at each one. Find the word that does the most work.","lines"],
[5,"A plan","Your view, then three moments from different acts.","plan.3"],
[9,"One paragraph","Write the paragraph you feel surest of. Finish with a second way of reading it.","draft"]]},
{id:"night",title:"The night before",tag:"Keep it calm",run:[
[3,"The whole story","Read the six sentences. Then look away and say as many as you can.","six"],
[5,"Three words each","Say one word for each person in each act. Then tap to see ours.","words"],
[5,"Who, and when?","Read the line. Say who says it and in which act. Then tap.","who"],
[10,"A plan","Your view, then three moments. If you have time, change the question and plan a second one.","plan.3"],
[0,"That is enough","Sleep helps your memory to keep what you have just done. Put your pens in your bag and close this.","sleep"]]},
{id:"morning",title:"The morning of",tag:"One warm-up",run:[
[2,"The whole story","Say the six sentences once, quietly.","six"],
[3,"Five lines to keep","Read each one aloud. Which word would you write about?","five"],
[1,"Before you go in","Three things to remember in the room.","calm"]]}
],
calm:["Read both questions. Choose the one you have more to say about, not the one with a name you like.","Look at how the question begins. How far means that you should say how much.","Spell Priestley, Birling and Sheila correctly in the first two lines, and then copy yourself."],
/* the big question the organiser opens on (12 Dec 2026) */
bigQ:"Will the Birlings learn that “We are members of one body”, or go back to minding “his own business”?",
sixSentences:[
"Spring 1912, Brumley: the Birlings are celebrating Sheila’s engagement to Gerald Croft, and Arthur Birling is full of confident speeches.",
"The doorbell interrupts, and Inspector Goole says a young woman, Eva Smith, has died after swallowing disinfectant.",
"One by one he shows that each of them played a part: Birling sacked her, Sheila got her dismissed from Milwards, Gerald kept her as his mistress under the name Daisy Renton, Eric forced his way into her lodgings and she became pregnant, and Sybil’s charity refused to help her.",
"The Inspector warns that we are all responsible for each other, and leaves.",
"The parents and Gerald decide he may have been a fraud and that nothing needs to change; Sheila and Eric say that what they did is what matters.",
"Then the telephone rings: a girl has died, and a police inspector is on his way."],
doNow:[
{q:"Who is the Inspector, and what do we know for certain about him?",a:"Inspector Goole, who says he is a police inspector. We cannot be sure whether he is a police officer, a fraud, a ghost or a conscience, and the play never settles it."},
{q:"What do Birling and the Inspector each believe about responsibility?",a:"Birling: a man looks after himself and his own. Inspector: we are members of one body and responsible for each other."},
{q:"What happens at the end of Act 1?",a:"The Inspector gives Eva’s later name, Daisy Renton. Gerald’s reaction gives him away. Alone with Sheila he admits he knew her and asks Sheila to keep it from the Inspector. Then the Inspector opens the door."},
{q:"What does Eric do, and what does Eva do in reply?",a:"He forces his way into her lodgings while drunk, she becomes pregnant and he steals money to support her. She refuses the money when she learns it is stolen."},
{q:"Which two sound cues frame the play?",a:"The doorbell in Act 1 (interrupting Birling’s speech) and the telephone at the end (interrupting the family’s relief)."},
{q:"Name the two lightings in the opening stage directions.",a:"“pink and intimate”, then “brighter and harder” when the Inspector arrives."},
{q:"What does Sheila do with the ring?",a:"She returns it to Gerald in Act 2, and in Act 3 refuses to take it back straight away."},
{q:"What is dramatic irony, and where is the clearest example?",a:"When the audience knows something a character does not. Birling’s claim that the Titanic is unsinkable, when we know it sank."},
{q:"How does the order of revelation differ from the order of events?",a:"Events: Birling, Sheila, Gerald, Eric, Sybil. Revealed: Birling, Sheila, Gerald, Sybil, Eric."},
{q:"What was missing in 1912 that the 1945 audience was debating?",a:"A welfare state: the NHS began in 1948, after the play’s first London staging. Beveridge’s report was 1942 and Labour won in 1945."},
{q:"Which characters change, and which do not?",a:"Sheila and Eric change; Birling and Sybil do not; Gerald is between. Being young does not make them innocent: Sheila and Eric both hurt Eva."},
{q:"What is the final stage direction?",a:"“As they stare guiltily and dumbfounded, the curtain falls.”"}],
recall:[
{id:"r1",prompt:"Say a line for each of the five who played a part in Eva’s story, and what it shows.",answer:"Birling: “my duty to keep labour costs down” (he makes saving money sound like a duty). Sheila: “I’ll never, never do it again to anybody” (a promise). Gerald: “I didn’t install her there so that I could make love to her” (he defends himself). Sybil: “Girls of that class –” (she judges Eva by her class). Eric: “a chap easily turns nasty” (he avoids saying what he did)."},
{id:"r2",prompt:"Give three methods and an example of each.",answer:"Dramatic irony (“unsinkable, absolutely unsinkable”). Sound cue (the doorbell, “We hear the sharp ring of a front door bell.”). Polysyndeton (“fire and blood and anguish”)."},
{id:"r3",prompt:"Give three contexts that change how you read a line.",answer:"The Titanic (1912) for Birling’s confidence; no votes for women and little help for the poor (1912) for Eva’s lack of power; the war years and the move towards a welfare state (1945) for the Inspector’s speech."},
{id:"r4",prompt:"Which line shows Sheila’s learning is tested after the Inspector leaves?",answer:"“It frightens me the way you talk.” (Act 3), or “No, not yet. It’s too soon. I must think.”"},
{id:"r5",prompt:"Which line shows Birling’s priorities?",answer:"“Just a knighthood, of course.”, and Eric’s answer, “What does it matter now whether they give you a knighthood or not?”"},
{id:"r6",prompt:"Which line gives the play’s central argument?",answer:"“We don’t live alone. We are members of one body. We are responsible for each other.”"},
{id:"r7",prompt:"What are the two readings of the ending?",answer:"It may be a warning, the same story coming round again. Or it may be a test: will the family behave any better this time? The play does not say."},
{id:"r8",prompt:"What is one way to add stretch to a paragraph on Gerald?",answer:"Give two readings. His help was real, and yet he held all the power. Sheila’s sarcasm about it shows that his story flatters him."}],
five:["q13","q26","q43","q54","q61"],
checklist:[
"I can say in one sentence what the question wants.",
"I have a stance I could argue.",
"I have three moments from different parts of the play.",
"For each I know one word or choice to zoom into.",
"I know one piece of context that changes a reading.",
"I have one rival reading ready.",
"I can spell Priestley, Birling, Goole, Croft."],
panic:[
"Breathe out slowly. You only need one idea to start.",
"Write the question’s key word at the top (power, class, responsibility, change).",
"Ask: who has it, who lacks it, what changes? That gives you a plan.",
"If you cannot recall a quotation exactly, describe the moment accurately and explain it. Do not invent.",
"Write one paragraph well before writing three badly."]
};
