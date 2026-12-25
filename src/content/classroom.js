/* Classroom boards. HINGES: a hinge question (one right answer, three that show a misconception). CLS_DEBATES: statements for the debate line.
   who / act tag a board to a person or an act (the focus selector). Quotations in « » must be exact bank fragments. */
const HINGES=[
{id:"h1",who:"birling",act:"1",q:"Birling says the Titanic is unsinkable. What does that do for the audience in 1945?",
 opts:["It shows he is a knowledgeable businessman.","It makes the audience trust his predictions.","It is dramatic irony: the audience knows the ship sank, so they trust him less.","It tells us what the weather was like."],right:2,
 why:"The audience knows more than Birling does, so his certainty works against him. The wrong answers all treat him as a reliable source."},
{id:"h2",who:"sheila",act:"3",q:"Which sentence best describes how Sheila changes?",
 opts:["She does not change at all.","She becomes more like her mother.","She learns to question her parents, and keeps it up when they want to forget.","She leaves the house."],right:2,
 why:"Her «It frightens me the way you talk.» shows she sees what the others will not. The answer that makes her like her mother swaps her for Sybil, and the one that says she does not change ignores the play’s shape."},
{id:"h3",who:"inspector",act:"3",q:"The Inspector says «We are members of one body.» What is the speech mostly for?",
 opts:["To threaten the family.","To speak to the audience about shared responsibility.","To prove he is a policeman.","To end the evening politely."],right:1,
 why:"He widens it from one family to everyone. It is the play’s argument, spoken aloud."},
{id:"h4",who:"sybil",act:"2",q:"Why is «Girls of that class –» a useful line to quote?",
 opts:["It shows she is polite.","It shows that she judges Eva by her class before she knows her.","It shows she knows Eva well.","It shows her age."],right:1,
 why:"The demonstrative “that” pushes Eva away as a type. The dash is Sheila cutting in to stop her."},
{id:"h5",who:"gerald",act:"2",q:"Which description of Gerald best fits what the play shows?",
 opts:["A villain and nothing else.","A rescuer and nothing else.","Someone who does real kindness and real harm.","Someone who does not matter to the plot."],right:2,
 why:"He rescues Daisy, then ends the affair and leaves. The play asks us to hold both in mind."},
{id:"h6",who:"eric",act:"3",q:"What does «you’re not the kind of father a chap could go to when he’s in trouble» show?",
 opts:["That Eric hates drink.","That Eric could not go to his father, and that is a failure of the family as well as of Eric.","That Eric is lying.","That Eric is proud of his father."],right:1,
 why:"The line points at the household as well as at the speaker."},
{id:"h7",who:"",act:"end",q:"What does the final telephone call do?",
 opts:["It settles everything.","It proves the Inspector was a ghost.","It reverses the family’s relief and leaves the ending open.","It shows the family is innocent."],right:2,
 why:"The play does not prove what the Inspector was. The call is the second signal: «a police inspector is on his way here»."},
{id:"h8",who:"",act:"1",q:"Why might Priestley set the play in 1912 but write it in 1945?",
 opts:["Because the past was better.","So the audience knows what is coming, and sees the family’s confidence as foolish.","Because he forgot the date.","Because it was cheaper to stage."],right:1,
 why:"An audience in 1945 knows about the war and the Titanic. Birling’s speeches are funny and chilling for that reason."}
];
const CLS_DEBATES=[
{id:"d1",s:"Mr Birling is more to blame than anyone else in the family.",who:"birling",act:"1",
 for:["q22","q27"],against:["q44","q42"],push:"Ask: does more power mean more blame, or just more choices?"},
{id:"d2",s:"Sheila really has changed by the end of the play.",who:"sheila",act:"3",
 for:["q32","q56"],against:["q59"],push:"Ask: what would you need to see to be sure?"},
{id:"d3",s:"Gerald did more good than harm.",who:"gerald",act:"2",
 for:["q34"],against:["q35","q36"],push:"Ask: does kindness cancel out what comes after?"},
{id:"d4",s:"The young are better than the old in this play.",who:"eric",act:"3",
 for:["q56","q49"],against:["q45"],push:"Ask: is willing to learn the same as good?"},
{id:"d5",s:"The ending is a warning.",who:"",act:"end",
 for:["q61","q60"],against:["q57"],push:"Ask: warning of what, and for whom?"},
{id:"d6",s:"Priestley wants us to dislike Mrs Birling.",who:"sybil",act:"2",
 for:["q40","q41"],against:["q43"],push:"Ask: how do you tell dislike from criticism?"}
];
