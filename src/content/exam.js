const EXAM={
paper:{
name:"AQA GCSE English Literature (8702), Paper 2: Modern texts and poetry",
facts:[
"Paper 2 lasts 2 hours 15 minutes, carries 96 marks and counts for 60% of the GCSE.",
"Section A is the modern text. You answer one essay from a choice of two questions on the text you have studied.",
"There is no extract: you choose your moments from your own knowledge of the play. The exam is closed book.",
"Section A carries 30 content marks plus 4 marks for AO4 (spelling, punctuation, vocabulary and sentence control), so 34 in all.",
"Sections B and C are poetry: the anthology comparison (30 marks) and unseen poetry (24 marks, plus 8 for the comparison)."]},
aos:[
{ao:"AO1",marks:12,means:"Argue: answer this exact question with an informed, critical response and well-chosen references to the play."},
{ao:"AO2",marks:12,means:"Analyse: explain how Priestley’s language, form and structure create meanings and effects. Use terms when they help."},
{ao:"AO3",marks:6,means:"Context: connect the play to relevant ideas about its time, 1912, 1945 and Priestley’s purpose, so the context changes how we read."},
{ao:"AO4",marks:4,means:"Write accurately: spelling, punctuation, vocabulary and sentence control. Spell Priestley, Birling, Goole, Croft."}],
note:"A good paragraph usually does all four at once. Do not write one paragraph for each.",
advice:[
{label:"Advice, not an AQA rule",text:"About 45 minutes for Section A is a sensible budget, rehearsed as part of the whole paper."},
{label:"Advice, not an AQA rule",text:"One way to split it: about 5 minutes to choose and plan, about 35 to write, about 5 to check. Another: 5, 37 and 3. Adapt it to how fast you write."},
{label:"Advice, not an AQA rule",text:"Choose the question by the argument and evidence you can bring, not by one familiar quotation. Test both questions in a minute: can I say something clear, and support several different points?"},
{label:"Advice, not an AQA rule",text:"Three body paragraphs, a conclusion and an alternative reading are useful options, not requirements. A chronological argument can work if it explains development."},
{label:"Advice, not an AQA rule",text:"Quotations are not compulsory. If you cannot remember the words, describe the moment accurately and explain it; never invent a quotation or analyse a synonym as if Priestley chose it."}],
check:[
"Have I answered the question on the paper, every part of it, and not one I prepared earlier?",
"Have I made an argument, and supported each point with a quotation or a precise reference to a moment?",
"Have I explained how Priestley’s choices (stagecraft, the Inspector, the order of the revelations) shape the meaning, not just named them?",
"Is my context about this question, not a history lesson?",
"Have I checked spelling, punctuation and grammar? Four AO4 marks are for clear, accurate writing.",
"Have I left time for the poetry? Sections B and C come after this essay on the same paper."],
levels:"The 30-mark response is placed in one of six levels by best fit. The grade you get for the whole GCSE comes from your total across both papers, not from this essay alone."};

const LEVELS=[
{lvl:1,marks:"1–5",desc:"Simple comments about the play, some of them on the question.",key:"Simple"},
{lvl:2,marks:"6–10",desc:"Points that answer the question, with a detail or a quotation for each.",key:"Supported"},
{lvl:3,marks:"11–15",desc:"Points in a sensible order. Begins to explain what Priestley’s choices do.",key:"Explained"},
{lvl:4,marks:"16–20",desc:"Clear from start to finish: the question, the evidence and the methods are all explained.",key:"Clear"},
{lvl:5,marks:"21–25",desc:"Ideas are followed further, and the writer thinks about why Priestley chose this way.",key:"Thoughtful"},
{lvl:6,marks:"26–30",desc:"An argument that persuades, weighs other readings and is exact about words.",key:"Convincing"}];

const PASTQ=[
{id:"spec-01",year:"Specimen",series:"Sample set 1",paper:"8702/2 specimen",n:"01",q:"How and why does Sheila change in An Inspector Calls?",focus:"Sheila / change",verified:true},
{id:"spec-02",year:"Specimen",series:"Sample set 1",paper:"8702/2 specimen",n:"02",q:"How does Priestley explore responsibility in An Inspector Calls?",focus:"responsibility",verified:true},
{id:"2017-01",year:2017,series:"June 2017",paper:"8702/2 Section A",n:"01",q:"How far does Priestley present Mrs Birling as an unlikeable character?",focus:"Mrs Birling / likeability",verified:true},
{id:"2017-02",year:2017,series:"June 2017",paper:"8702/2 Section A",n:"02",q:"How does Priestley use the character of the Inspector to suggest ways that society could be improved?",focus:"Inspector / social improvement",verified:true},
{id:"2018-01",year:2018,series:"June 2018",paper:"8702/2 Section A",n:"01",q:"How far does Priestley present Eric as a character who changes his attitudes towards himself and others during the play?",focus:"Eric / changing attitudes",verified:true},
{id:"2018-02",year:2018,series:"June 2018",paper:"8702/2 Section A",n:"02",q:"How does Priestley explore the importance of social class in An Inspector Calls?",focus:"social class",verified:true},
{id:"2019-01",year:2019,series:"June 2019",paper:"8702/2 Section A",n:"01",q:"How does Priestley present selfishness and its effects in An Inspector Calls?",focus:"selfishness / consequences",verified:true},
{id:"2019-02",year:2019,series:"June 2019",paper:"8702/2 Section A",n:"02",q:"How does Priestley present Sheila as a character who learns important lessons about herself and society?",focus:"Sheila / learning",verified:true},
{id:"2020-01",year:2020,series:"November 2020",paper:"8702/2 Section A",n:"01",q:"Mr Birling says, ‘…a man has to mind his own business and look after himself and his own’. How far does Priestley present Mr Birling as a man who cares only for himself and his family?",focus:"Mr Birling / self-interest",verified:true,note:"Printed for June 2020, when normal examinations were cancelled, and issued for the November 2020 series."},
{id:"2020-02",year:2020,series:"November 2020",paper:"8702/2 Section A",n:"02",q:"How far does Priestley present male characters as irresponsible in the play?",focus:"male characters / irresponsibility",verified:true,note:"Printed for June 2020, when normal examinations were cancelled, and issued for the November 2020 series."},
{id:"2021-01",year:2021,series:"November 2021",paper:"8702/1M modern prose/drama",n:"01",q:"How does Priestley use Gerald to explore ideas about responsibility?",focus:"Gerald / responsibility",verified:true,note:"The 2021 summer exams were cancelled. Modern texts were examined separately as Paper 1M, worth 30 marks with no separate AO4 marks shown."},
{id:"2021-02",year:2021,series:"November 2021",paper:"8702/1M modern prose/drama",n:"02",q:"How far does Priestley present society as unfair in An Inspector Calls?",focus:"unfair society",verified:true,note:"The 2021 summer exams were cancelled. Modern texts were examined separately as Paper 1M, worth 30 marks with no separate AO4 marks shown."},
{id:"2022-01",year:2022,series:"June 2022",paper:"8702/1M modern prose/drama",n:"01",q:"How far does Priestley present Eric as a character who learns important lessons about society in An Inspector Calls?",focus:"Eric / lessons about society",verified:true,note:"The 2022 adaptations placed modern prose/drama in Paper 1M, worth 30 marks."},
{id:"2022-02",year:2022,series:"June 2022",paper:"8702/1M modern prose/drama",n:"02",q:"‘Priestley shows how inequality in society leads to tragedy.’ How far do you agree with this view of An Inspector Calls?",focus:"inequality / tragedy",verified:true,note:"The 2022 adaptations placed modern prose/drama in Paper 1M, worth 30 marks."},
{id:"2023-01",year:2023,series:"June 2023",paper:"8702/2 Section A",n:"01",q:"How does Priestley present what life is like for women in An Inspector Calls?",focus:"women’s lives",verified:true},
{id:"2023-02",year:2023,series:"June 2023",paper:"8702/2 Section A",n:"02",q:"How does Priestley present the different ways older and younger characters respond to the Inspector?",focus:"generations / response to Inspector",verified:true},
{id:"2024-01",year:2024,series:"June 2024",paper:"8702/2 Section A",n:"01",q:"How does Priestley use the character of Mrs Birling to explore ideas about social class?",focus:"Mrs Birling / social class",verified:true},
{id:"2024-02",year:2024,series:"June 2024",paper:"8702/2 Section A",n:"02",q:"How does Priestley use the Inspector to suggest the need for social change in An Inspector Calls?",focus:"Inspector / social change",verified:true},
{id:"2025-01",year:2025,series:"June 2025",paper:"8702/2 Section A",n:"01",q:"How does Priestley present Gerald and Sheila’s changing relationship in An Inspector Calls?",focus:"Gerald and Sheila / changing relationship",verified:true},
{id:"2025-02",year:2025,series:"June 2025",paper:"8702/2 Section A",n:"02",q:"How does Priestley present ideas about power in An Inspector Calls?",focus:"power",verified:true},
{id:"2026-a",year:2026,series:"May 2026 (reported)",paper:"8702/2 Section A, 19 May 2026",n:"?",q:"How Priestley uses Mr Birling to present selfishness.",focus:"Mr Birling / selfishness",verified:false,note:"Reported by contemporaneous accounts of the paper. This is a description, not the exact AQA wording, numbering or bullet points. Do not treat it as a verbatim question."},
{id:"2026-b",year:2026,series:"May 2026 (reported)",paper:"8702/2 Section A, 19 May 2026",n:"?",q:"How Priestley uses female characters to present ideas about responsibility.",focus:"female characters / responsibility",verified:false,note:"Reported by contemporaneous accounts of the paper. This is a description, not the exact AQA wording, numbering or bullet points. Do not treat it as a verbatim question."}
];

const DECODE=[
{n:1,part:"How does Priestley use… / How far does Priestley present…",means:"The question is about Priestley’s choices and purposes, not about what the character is like in real life. Name him in your first sentence and keep him in your sentences.",ask:"What does Priestley want the audience to think or feel, and by what means?",slip:"Writing about Mrs Birling as if she were a real woman you know."},
{n:2,part:"the character of / Mr Birling / Sheila / the Inspector",means:"Priestley made this person out of stage directions, speech, actions, objects and what others say. Follow how that picture changes.",ask:"What does this character do, say and refuse to say, and what changes after the Inspector leaves?",slip:"Describing a trait with one adjective such as ‘selfish’ and stopping there."},
{n:3,part:"ideas about / social class / responsibility / power",means:"The idea is what your essay argues about. It tells you which context matters and which moments count. Choose the moments that argue this idea, not every moment you know.",ask:"What is Priestley arguing about this idea, and who in the play shows it or resists it?",slip:"Telling the whole plot instead of selecting evidence."},
{n:4,part:"How far… / ‘…’ How far do you agree?",means:"These words invite you to say how much: a clear view, and where it stops being true. A statement in quotation marks is a view to test, not a fact.",ask:"In what ways is this true, where does it fall short, and what is my overall judgement?",slip:"Agreeing with everything, or disagreeing without evidence."},
{n:5,part:"presents / explores / uses",means:"These ask how the play is made: its words, its order, its form and what happens on stage. Naming a method is only the start. Say what it does here.",ask:"Why this choice, in this place, for this audience?",slip:"Spotting a method and stopping: ‘this is a metaphor’, with no effect."},
{n:6,part:"Write about: bullet points",means:"A guide to getting started, not a checklist. You do not have to cover every bullet or use them in order.",ask:"Does my plan answer the main question, and do the bullets help me?",slip:"Writing two bullet-point mini-essays."},
{n:7,part:"in An Inspector Calls / during the play / throughout",means:"The whole play is available. Choose moments from different acts and show development, contrast or a turning point.",ask:"Can I trace start, turning point and end?",slip:"Writing only about Act 1."}
];

const EXAMINER=[
{year:"2025",asked:"Gerald and Sheila’s relationship; power",
worked:["Finding power in many places: gender, pay, jobs and housing, as well as Mr Birling.","Setting one moment against another, such as the Birlings’ house and the room Eva could afford.","Knowing what a method is, then saying what it does for this question.","A short plan at the start, and time left to check spelling."],
slipped:["Retelling the story of Sheila and Gerald.","Facts everybody learns (the Titanic, golf, Sheila’s words for her mother) with no link to the question.","A ready-made opening, or a critical theory learnt beforehand, that had little to do with the question.","Misspelling names, even Priestley’s."],
use:"Connect every fact to the exact question, and keep the Titanic for when it proves something."},
{year:"2024",asked:"Mrs Birling and class; the Inspector and social change",
worked:["Writing about characters as people Priestley made up for a reason.","Choosing moments from across the play.","Discussing the order in which Priestley lets us find things out."],
slipped:["Naming the genre, or calling the Inspector Priestley’s mouthpiece, and leaving it there.","An introduction that would fit any question."],
use:"Write your opening about this question. If you name a label, say what it explains here."},
{year:"2023",asked:"Life for women; how older and younger characters respond to the Inspector",
worked:["An opening sentence that gave a clear view of the question.","Careful readings: Mrs Birling looks down on the Inspector’s class, and may also be trying to keep shame away from her family.","Seeing that Gerald does not fit a simple split between the young who learn and the old who refuse.","Using the room itself, and how the play opens and ends, as evidence.","Referring to an exact moment when the exact words would not come. Quotations are not compulsory."],
slipped:["Saying only how a line makes the reader feel.","Forcing a second meaning on to a line when the first was the better one.","Adding history to the end of a paragraph."],
use:"You can use a precise moment without exact words. Do not invent wording."}
];

const FRAMES=[
{label:"A minimal frame (support, not a rigid formula)",text:"Priestley presents [idea] as [interpretation]. When [moment / short quotation], his use of [specific dramatic or language choice] suggests [close reading]. This [complicates / develops / contrasts] [earlier moment], encouraging the audience to consider [larger implication]."},
{label:"For a theme question",text:"What does Priestley argue? Who shows it, and who resists it? How does it build across the acts? Why would it matter in 1945?"},
{label:"For a character question",text:"Start: how are they first presented? Turning point: what changes, or fails to change? End: what has the audience learnt from them?"},
{label:"From the beginning to the end",text:"Initially Priestley presents… This changes when… However, Priestley complicates this… Perhaps… Ultimately, Priestley warns that… so that…"}
];

const EXPLODE=[
{lens:"meaning",ask:"What does it say in plain English, and who says it to whom?"},
{lens:"imagery",ask:"What word, picture or sound pattern stands out? What does it add?"},
{lens:"feeling",ask:"What mood or tone does it set, and how does the audience respond?"},
{lens:"link",ask:"What earlier or later moment does it answer?"},
{lens:"writer’s aims",ask:"What does Priestley want the audience to learn, and what context sharpens it?"}
];

const PRACTICE={
note:"These are independently written practice questions, not AQA past-paper questions. Each is a 30 mark question with 4 marks for AO4.",
items:[
{g:"Characters",q:"How does Priestley use Eva Smith to explore different attitudes towards suicide in An Inspector Calls?",bullets:["how Eva is presented during the play","what some of these attitudes to suicide are"]},
{g:"Characters",q:"How far does Priestley present Sheila as a woman of her time in An Inspector Calls?",bullets:["what Sheila says and does throughout the play","how far Priestley presents Sheila as a character who is different to other women of her time"]},
{g:"Characters",q:"How does Priestley use Mrs Birling to explore different attitudes towards the poor in An Inspector Calls?",bullets:["what Mrs Birling says and does throughout the play","what some of her attitudes towards the poor are and how they contrast with others"]},
{g:"Characters",q:"How does Priestley use Gerald Croft to explore the conflict between an individual’s public and private lives in An Inspector Calls?",bullets:["what Gerald says and does throughout the play","the conflict between public and private lives"]},
{g:"Characters",q:"How does Priestley use Mr Birling to explore male attitudes towards women in An Inspector Calls?",bullets:["how Mr Birling is presented during the play","what some of these attitudes to women are"]},
{g:"Characters",q:"How far does Priestley present Eric Birling as emotional in An Inspector Calls?",bullets:["what Eric says and does throughout the play","how far Priestley presents Eric as an emotional character"]},
{g:"Characters",q:"How does Priestley use Inspector Goole to explore ideas about equality and injustice in An Inspector Calls?",bullets:["what the Inspector says and does throughout the play","what some of these ideas about equality and justice are"]},
{g:"Relationships",q:"How does Priestley use the relationship between Eva Smith and Mr Birling to explore ideas about social injustice in An Inspector Calls?",bullets:["some ideas about social injustice in the play","how Priestley presents the relationship between Eva Smith and Mr Birling throughout the play"]},
{g:"Relationships",q:"How does Priestley use the relationship between Eva and Gerald to explore attitudes towards honesty and truth in An Inspector Calls?",bullets:["how Eva Smith’s relationship with Gerald is presented in the play","why their relationship helps Priestley to explore honesty and truth"]},
{g:"Relationships",q:"How does Priestley present the relationship between Eva Smith and Eric Birling in An Inspector Calls?",bullets:["how Eva and Eric’s relationship is presented throughout the play","the effects that this relationship has on individuals in the play"]},
{g:"Relationships",q:"How does Priestley use the relationship between Eva and Mrs Birling to explore different attitudes towards the poor in An Inspector Calls?",bullets:["how the relationship between Eva and Mrs Birling is presented throughout the play","what some of their attitudes towards the poor are"]},
{g:"Relationships",q:"How does Priestley use the relationship between Eva and Sheila to explore insecurities in An Inspector Calls?",bullets:["how the relationship between Eva and Sheila is presented throughout the play","how Priestley uses this relationship to explore insecurities"]},
{g:"Relationships",q:"How does Priestley use the relationship between Sheila and Gerald to explore secrets and secrecy in An Inspector Calls?",bullets:["how Priestley presents the relationship between Sheila and Gerald","how secrecy is explored through their relationship"]},
{g:"Relationships",q:"How does Priestley use the relationship between Sheila and Mrs Birling to explore different attitudes towards class in An Inspector Calls?",bullets:["how Priestley presents the relationship between Sheila and Mrs Birling","what some of their attitudes to class are"]},
{g:"Relationships",q:"How does Priestley present the relationship between Mr Birling and Eric Birling in An Inspector Calls?",bullets:["how Priestley presents the relationship between Mr Birling and Eric","the effects that their relationship has on themselves and other individuals in the play"]},
{g:"Relationships",q:"How does Priestley use the relationship between Mr Birling and Mrs Birling to explore ideas about capitalism in An Inspector Calls?",bullets:["how Priestley presents the relationship between Mr Birling and Mrs Birling","how their relationship helps Priestley to explore ideas about capitalism"]},
{g:"Relationships",q:"How does Priestley use the relationship between Inspector Goole and Mr Birling to explore the battle between socialism and capitalism in An Inspector Calls?",bullets:["how Priestley presents the relationship between the Inspector and Mr Birling throughout the play","how Priestley uses their relationship to explore ideas about socialism and capitalism"]},
{g:"Themes",q:"How does Priestley explore different attitudes towards accountability in An Inspector Calls?",bullets:["some ideas about accountability in the play","what some of these attitudes to accountability are"]},
{g:"Themes",q:"How does Priestley explore the importance of guilt in An Inspector Calls?",bullets:["how guilt is presented throughout the play","why guilt is important in the play"]},
{g:"Themes",q:"How does Priestley present suicide in An Inspector Calls?",bullets:["how suicide is presented throughout the play","why suicide is important in the play"]},
{g:"Themes",q:"How does Priestley present characters who are learning in An Inspector Calls?",bullets:["characters’ attitudes to learning throughout the play","why learning is important in the play"]},
{g:"Themes",q:"How does Priestley use inspection to promote social change?",bullets:["how inspection is presented throughout the play","why inspection is important throughout the play"]},
{g:"Themes",q:"How does Priestley present age in An Inspector Calls?",bullets:["how age is presented throughout the play","how generations contrast"]},
{g:"Themes",q:"How does Priestley present different attitudes towards gender in An Inspector Calls?",bullets:["how gender is presented throughout the play","what some of these attitudes to gender are"]},
{g:"Themes",q:"How does Priestley present ideas about love in An Inspector Calls?",bullets:["how love is presented during the play","what some of these ideas about love are"]},
{g:"Themes",q:"How does Priestley use time to explore consequences in An Inspector Calls?",bullets:["how timing is used throughout the play","how timing exposes characters’ actions and consequences"]},
{g:"Themes",q:"How does Priestley use honesty and truth to encourage characters’ development in An Inspector Calls?",bullets:["how honesty and truth are presented during the play","ways in which characters are shown to develop and change because of honesty and truth"]},
{g:"Themes",q:"How does Priestley present the contrast between individual responsibility and collective responsibility in An Inspector Calls?",bullets:["how individual and collective responsibility is presented throughout the play","how attitudes towards responsibility change and develop throughout the play"]}
]};

const MODEL_NOTE="We wrote these to show the kind of thinking at each grade. They are not real scripts and AQA has not marked them. There are many other good ways to answer.";

const MODELS=[
/* ---------- 2024-01: Mrs Birling and social class ---------- */
{qid:"2024-01",grade:4,
text:"Mrs Birling is a snobbish character who thinks she is better than people from the working class. In Act 2 she says “Girls of that class –” and this shows that she looks down on Eva because of her class. She is also on a charity committee but she refuses to help Eva, which shows she is not very kind. Priestley makes her sound posh and cold to show the audience that rich people in 1912 looked down on poor people. This is important because it shows that class was a big problem in society.",
ao:[
{span:"“Girls of that class –” and this shows that she looks down on Eva because of her class",ao:"AO1",note:"A relevant quotation, tied to the question. The explanation repeats the quotation instead of looking at it."},
{span:"she refuses to help Eva, which shows she is not very kind",ao:"AO1",note:"Accurate knowledge of what happens. ‘Not very kind’ describes a trait, not an idea about class."},
{span:"Priestley makes her sound posh and cold",ao:"AO2",note:"Sees that Priestley made a choice, but does not say how the language does it."},
{span:"rich people in 1912 looked down on poor people",ao:"AO3",note:"True but general. It is not tied to a line or an action."}],
lift:"Pick one word (‘that’) and say what it does. Say what Sybil’s committee could actually do to Eva, so the context explains her power rather than just describing 1912."},
{qid:"2024-01",grade:6,
text:"Priestley uses Mrs Birling to show how class prejudice can turn charity into exclusion. When she dismisses Eva with “Girls of that class –”, the demonstrative “that” pushes Eva away and replaces a person with a category, while the dash, where Sheila cuts in to stop her, lets the audience hear a daughter alarmed by what her mother thinks is common sense. This matters because Sybil chairs a charity committee: in 1912 help often depended on committees judging who deserved it, so her prejudice has real power over whether Eva eats. Priestley therefore presents social class as something that shapes the language of respectable people as well as their wealth, making the audience hear how politeness can be cruel.",
ao:[
{span:"Priestley uses Mrs Birling to show how class prejudice can turn charity into exclusion",ao:"AO1",note:"A clear argument that answers ‘class’ and ‘how Priestley uses’ in one sentence."},
{span:"the demonstrative “that” pushes Eva away and replaces a person with a category, while the dash, where Sheila cuts in to stop her",ao:"AO2",note:"Analyses a specific word and a punctuation choice, and says what each does."},
{span:"in 1912 help often depended on committees judging who deserved it, so her prejudice has real power over whether Eva eats",ao:"AO3",note:"Context linked to a specific action and to Sybil’s power."},
{span:"making the audience hear how politeness can be cruel",ao:"AO1",note:"Ends on Priestley’s purpose and the audience."}],
lift:"Compare two moments in the play. How does the confident Sybil in Act 2 differ from Sybil when she realises the father is Eric? Add a second reading, and connect to what a 1945 audience was debating."},
{qid:"2024-01",grade:8,
text:"Priestley uses Mrs Birling to show how class gives people respectable words for cruelty, so that they can feel principled while they do harm. “As if a girl of that sort would ever refuse money!” turns on the scornful “As if” and the absolute “ever”: Sybil does not examine Eva’s account, she files it under a category. The irony is structural. The audience learns that Eva did refuse money, Eric’s stolen money, so Sybil’s certainty about “that sort” is exposed as ignorance and her class judgement fails on its own terms. Her demand makes the point sharper: the instruction “Go and look for the father of the child. It’s his responsibility” is sound in principle, but her assumption that the guilty man must belong to another class blinds her to her own son. For a 1945 audience debating whether help should be a matter of charitable discretion or of right, Priestley shows how easily discretion turns into prejudice.",
ao:[
{span:"Priestley uses Mrs Birling to show how class gives people respectable words for cruelty, so that they can feel principled while they do harm",ao:"AO1",note:"A conceptual thesis that makes the question’s idea do work."},
{span:"turns on the scornful “As if” and the absolute “ever”",ao:"AO2",note:"Precise attention to small words and what each contributes."},
{span:"The audience learns that Eva did refuse money, Eric’s stolen money, so Sybil’s certainty about “that sort” is exposed as ignorance",ao:"AO2",note:"Explains dramatic irony and ties it to the order in which Priestley reveals facts."},
{span:"For a 1945 audience debating whether help should be a matter of charitable discretion or of right",ao:"AO3",note:"Context that changes how the scene reads, instead of sitting beside it."}],
lift:"Weigh an alternative: she may be using one of the few kinds of authority open to a woman of her class, so her cruelty is also a product of the system. Let your thesis hold both and keep your judgement of Priestley’s purpose."},
{qid:"2024-01",grade:9,
text:"Priestley presents Mrs Birling’s class as a habit of language, one that fails as soon as her rules are applied to her own family. When she begins “Girls of that class –”, the demonstrative “that” holds Eva at a distance, and the plural “Girls” has already lost her in a crowd. It is Sheila, and not the Inspector, who breaks in to stop her. The Inspector’s method with Sybil is to wait. She repeats with pride the order she gave Eva, “Go and look for the father of the child. It’s his responsibility”, and the dramatic irony is exact, because the principle is fair and it condemns her son. One reading is that class pride blinds her: she cannot imagine that the guilty man might be a Birling. Another is that the committee room was one of the few places where a woman of her rank held authority, so she guards it fiercely, and Priestley is criticising the system as well as the woman. Both readings would matter to a 1945 audience, in a country debating whether help should depend on a committee’s judgement or be a citizen’s right. They have just watched what a committee’s judgement can do to someone it has already decided to dislike.",
ao:[
{span:"Priestley presents Mrs Birling’s class as a habit of language",ao:"AO1",note:"A thesis that says how class works in the play, and that the whole paragraph can prove."},
{span:"the demonstrative “that” holds Eva at a distance, and the plural “Girls” has already lost her in a crowd",ao:"AO2",note:"Two small words, each with its own effect."},
{span:"the dramatic irony is exact, because the principle is fair and it condemns her son",ao:"AO2",note:"Names the method, then explains why this example of it is so strong."},
{span:"One reading is that class pride blinds her",ao:"AO1",note:"The first of two labelled readings, tied to the evidence just given."},
{span:"Priestley is criticising the system as well as the woman",ao:"AO1",note:"The second reading widens the argument and keeps Priestley’s purpose in view."},
{span:"in a country debating whether help should depend on a committee’s judgement or be a citizen’s right",ao:"AO3",note:"Context that changes how the scene feels to a particular audience."}],
lift:"It is already exploratory. To stay there, anchor each claim in a moment and cut any sentence that only repeats; finish by answering the exact words of the question."},

/* ---------- 2019-02: Sheila learns ---------- */
{qid:"2019-02",grade:4,
text:"Sheila learns a lot about herself in the play. At the start she is spoilt and happy, but when the Inspector comes she finds out that she got Eva sacked and she is very sorry. She says “I’ll never, never do it again to anybody” which shows she has learned her lesson. She also gives the ring back to Gerald because he was unfaithful, which shows she has changed. Priestley wants the audience to learn that young people can change and be better than their parents.",
ao:[
{span:"she finds out that she got Eva sacked and she is very sorry",ao:"AO1",note:"Accurate plot knowledge, but it tells the story."},
{span:"“I’ll never, never do it again to anybody” which shows she has learned her lesson",ao:"AO1",note:"A good choice of quotation, and the comment is relevant but thin."},
{span:"She also gives the ring back to Gerald because he was unfaithful",ao:"AO2",note:"Notices a prop but explains only the plot reason."},
{span:"young people can change and be better than their parents",ao:"AO3",note:"A sense of purpose, with no link to 1945."}],
lift:"Say what the repeated ‘never’ does to the sound of the line, and what the ring means beyond the affair. Name a lesson about society, not just herself, since the question asks for both."},
{qid:"2019-02",grade:6,
text:"Priestley shows Sheila learning about society before she learns about herself. Her protest that “these girls aren’t cheap labour – they’re people” corrects her father’s language: “cheap labour” treats workers as goods bought at the lowest price, while the plain noun “people” gives them faces, and the dash makes the correction sharp. Her indignant interruption makes the audience side with her. Yet minutes later she learns that she had Eva sacked, which makes her protest ironic and shows how hard it is to see your own part in a wrong. By ordering the lessons this way, Priestley suggests that the young can learn to see workers as people, a lesson for a 1945 audience thinking about how to rebuild the country.",
ao:[
{span:"Priestley shows Sheila learning about society before she learns about herself",ao:"AO1",note:"A thesis that uses both halves of the question."},
{span:"“cheap labour” treats workers as goods bought at the lowest price, while the plain noun “people” gives them faces",ao:"AO2",note:"Explains the effect of a contrast in diction."},
{span:"which makes her protest ironic and shows how hard it is to see your own part in a wrong",ao:"AO2",note:"Uses structure: the order in which Priestley reveals things."},
{span:"a lesson for a 1945 audience thinking about how to rebuild the country",ao:"AO3",note:"Context linked to purpose, though brief."}],
lift:"Follow the lesson into Acts 2 and 3. Show what she does when the Inspector has left, which is where learning is tested."},
{qid:"2019-02",grade:8,
text:"Priestley presents Sheila’s learning as a process whose real test comes after the Inspector has gone. Introduced as “very pleased with life and rather excited”, she begins sheltered, so that her later shame has the furthest to travel. In Act 2 she tells Gerald “You and I aren’t the same people who sat down to dinner here”, and the return of the ring turns a prop into a verdict on the old arrangement. But Priestley saves the lesson that matters for Act 3. Once the Inspector has gone and her parents begin to relax, she tells them “It frightens me the way you talk”: the plain verb “frightens” shows learning measured by what she does when punishment seems unlikely. Priestley is careful, though. Her recognition follows serious harm, and when Gerald holds out the ring with “Everything’s all right now, Sheila”, her reply, “No, not yet. It’s too soon. I must think”, leaves her future open, so the play offers the possibility of change, not a guarantee, to an audience in 1945 deciding what to do with a peace.",
ao:[
{span:"Priestley presents Sheila’s learning as a process whose real test comes after the Inspector has gone",ao:"AO1",note:"Thesis that follows development across the play."},
{span:"the return of the ring turns a prop into a verdict on the old arrangement",ao:"AO2",note:"Reads a stage object as meaning, not decoration."},
{span:"the plain verb “frightens” shows learning measured by what she does when punishment seems unlikely",ao:"AO2",note:"Close reading of a word, linked to the structure of Act 3."},
{span:"Her recognition follows serious harm",ao:"AO1",note:"Qualifies the claim with evidence, avoiding a simple conversion story."},
{span:"to an audience in 1945 deciding what to do with a peace",ao:"AO3",note:"Context used to explain purpose."}],
lift:"Bring in one rival reading, for example that her change is as much about Gerald as about Eva, and decide which the evidence supports."},
{qid:"2019-02",grade:9,
text:"Priestley presents Sheila as someone who learns to notice, first other people and then herself, so her lessons about society and about herself arrive together. Even before the Inspector comes, her teasing about last summer, “when you never came near me”, shows an eye for what has been left unsaid. By the end of the act she has turned it on the investigation: “I hate to think how much he knows that we don’t know yet” makes her the audience’s guide to his method, well ahead of her parents. The strongest evidence is structural. Priestley makes her learning clearest after the Inspector leaves, when nobody is forcing it. Birling sneers at “the famous younger generation who know it all”, yet Sheila claims to know very little. Offered the ring, she says, “No, not yet. It’s too soon. I must think”, and the modal “must” turns thinking into a duty. One reading is that Sheila embodies the hope of a generation that had fought and would now rebuild. Another is that she has recognised her privilege without yet giving any of it up, so the hope is conditional. The ending supports both, since Priestley closes the play before we can see what she does next.",
ao:[
{span:"Priestley presents Sheila as someone who learns to notice, first other people and then herself",ao:"AO1",note:"A thesis of its own that still answers both halves of the question."},
{span:"makes her the audience’s guide to his method, well ahead of her parents",ao:"AO2",note:"Explains what Priestley uses the character for, as well as what she says."},
{span:"Priestley makes her learning clearest after the Inspector leaves, when nobody is forcing it",ao:"AO2",note:"A point about structure, supported by what follows."},
{span:"the modal “must” turns thinking into a duty",ao:"AO2",note:"One word, one clear effect."},
{span:"One reading is that Sheila embodies the hope of a generation that had fought and would now rebuild",ao:"AO3",note:"The first labelled reading, with the context built in."},
{span:"Another is that she has recognised her privilege without yet giving any of it up",ao:"AO1",note:"A second reading that sets a limit on the first."},
{span:"Priestley closes the play before we can see what she does next",ao:"AO1",note:"Ends on evidence for the judgement, and avoids a grand last line."}],
lift:"Already at the top of the range. It could name one lesson about society in so many words, for example that workers are people, so that the link to the question is impossible to miss."},

/* ---------- 2020-01: Mr Birling ---------- */
{qid:"2020-01",grade:4,
text:"Mr Birling does only care about himself and his family because he says “a man has to mind his own business and look after himself and his own”. He is a businessman and he sacks Eva because he wants to keep costs down and make more money. He also wants a knighthood and he says “I can’t accept any responsibility”, which shows he does not want to be blamed. Priestley uses Birling to show that capitalists are selfish and do not care about the working class.",
ao:[
{span:"“a man has to mind his own business and look after himself and his own”",ao:"AO1",note:"A good, relevant quotation taken straight from the question’s idea."},
{span:"he sacks Eva because he wants to keep costs down and make more money",ao:"AO1",note:"Accurate knowledge, and it supports the claim."},
{span:"“I can’t accept any responsibility”, which shows he does not want to be blamed",ao:"AO1",note:"A second quotation, but the comment restates it."},
{span:"capitalists are selfish and do not care about the working class",ao:"AO3",note:"A general point about capitalists, not a context idea tied to Birling’s language."}],
lift:"Test ‘only’ and ‘his family’: does he really care about his family? Say what ‘can’t’ does that ‘won’t’ would not. Link the context to a specific line."},
{qid:"2020-01",grade:6,
text:"Priestley presents Birling as caring mainly for himself, with his family valued as a reflection of him. His toast hopes for “lower costs and higher prices”, so even Sheila’s engagement becomes a merger, and his language shows how the semantic field of business invades a family celebration. When he describes sacking Eva as “my duty to keep labour costs down”, “duty” turns selfishness into virtue and “labour costs” turns a person into a figure. The question says ‘his family’, but Priestley undercuts that: Eric’s accusation “you’re not the kind of father a chap could go to when he’s in trouble” shows Birling has not cared enough about his own son to be someone he can trust. So Priestley suggests that Birling cares about his family only as part of his own status, a criticism of a capitalist idea of success in 1912.",
ao:[
{span:"Priestley presents Birling as caring mainly for himself, with his family valued as a reflection of him",ao:"AO1",note:"A qualified judgement that answers ‘how far’ and ‘only’."},
{span:"the semantic field of business invades a family celebration",ao:"AO2",note:"Names a method and says what it does."},
{span:"“duty” turns selfishness into virtue and “labour costs” turns a person into a figure",ao:"AO2",note:"Analyses two words in one quotation."},
{span:"The question says ‘his family’, but Priestley undercuts that",ao:"AO1",note:"Engages directly with the exact words of the question."},
{span:"a criticism of a capitalist idea of success in 1912",ao:"AO3",note:"Context tied to a purpose, though brief."}],
lift:"Bring in a moment from Act 3, after the Inspector leaves, to show whether Birling’s priorities change. Add what a 1945 audience would make of a man like this."},
{qid:"2020-01",grade:8,
text:"Priestley sets up Birling’s creed in order to answer it with an action. His maxim, “a man has to mind his own business and look after himself and his own”, is built from the modal “has to”, which makes selfishness sound like duty, and from the repeated “own”, which tightens a circle round a man and his property. Then the doorbell rings mid-speech: the world outside the circle arrives at the door, and the play begins by contradicting him. Yet the question’s ‘only’ is too strong. Birling does think about his family, his firm and his honours, but mostly as parts of his own image. Exposure worries him more than Eva does, which is why Eric asks “What does it matter now whether they give you a knighthood or not?” For a 1945 audience, which was debating how much people owe each other beyond their own business, Birling is a man whose care has a very small radius, and Priestley makes him wrong about the Titanic first so that we are ready to doubt him on responsibility.",
ao:[
{span:"Priestley sets up Birling’s creed in order to answer it with an action",ao:"AO1",note:"A thesis that already links method and purpose."},
{span:"the modal “has to”, which makes selfishness sound like duty, and from the repeated “own”, which tightens a circle round a man and his property",ao:"AO2",note:"Precise analysis of grammar and repetition."},
{span:"Then the doorbell rings mid-speech: the world outside the circle arrives at the door",ao:"AO2",note:"Analyses a sound cue and its timing as an argument."},
{span:"Yet the question’s ‘only’ is too strong",ao:"AO1",note:"Evaluates the wording of the question."},
{span:"For a 1945 audience, which was debating how much people owe each other beyond their own business",ao:"AO3",note:"Context used to sharpen a judgement."}],
lift:"Add one rival reading of whether he truly cares for his children, and use a moment from Act 3 to show whether he changes at all."},
{qid:"2020-01",grade:9,
text:"Priestley presents Birling as a man whose care stops at his own reputation, and he shows this best when a member of Birling’s family needs him. Eric tells him, “you’re not the kind of father a chap could go to when he’s in trouble”, and the phrase “the kind of father” judges him in the one role for which the question gives him credit. His maxim in Act 1, “a man has to mind his own business and look after himself and his own”, sounds generous to a family until we listen to the repeated “own”, which makes a wife and children sound like property. The doorbell cuts the speech off, so the stage action answers the creed before any character can. In Act 3 it is scandal that frightens him, and Eric asks, “What does it matter now whether they give you a knighthood or not?” One reading is that Priestley wants us to condemn a capitalist who runs his family as he runs his firm. Another, less comfortable, is that Birling believes he is protecting them, as many fathers would. An audience in 1945 had lived through what happens when nations look after only their own, so even the kinder reading of Birling is a warning.",
ao:[
{span:"Priestley presents Birling as a man whose care stops at his own reputation",ao:"AO1",note:"Answers ‘how far’ straight away with a limit of its own."},
{span:"judges him in the one role for which the question gives him credit",ao:"AO1",note:"Uses the wording of the question as part of the argument."},
{span:"the repeated “own”, which makes a wife and children sound like property",ao:"AO2",note:"Close reading of a repetition."},
{span:"the stage action answers the creed before any character can",ao:"AO2",note:"A sound cue and its timing, tied to meaning."},
{span:"One reading is that Priestley wants us to condemn a capitalist who runs his family as he runs his firm",ao:"AO1",note:"The first labelled reading."},
{span:"Birling believes he is protecting them, as many fathers would",ao:"AO1",note:"A second reading that makes the first less easy."},
{span:"An audience in 1945 had lived through what happens when nations look after only their own",ao:"AO3",note:"Context stated as an interpretation of what one audience might feel."}],
lift:"Check that your last sentence answers ‘how far’ in plain words, and that each reading is tied to a moment you can name."},

/* ---------- 2025-02: power ---------- */
{qid:"2025-02",grade:4,
text:"Priestley shows that power belongs to people with money and status. Mr Birling has power because he owns the factory and can sack Eva when she asks for more money. Mrs Birling has power because she is in charge of the charity and decides who gets help. The Inspector has power because he says he is a police officer and makes the family answer his questions, saying “One person and one line of inquiry at a time.” This shows that power can be used to help or hurt people, and Priestley wants us to think about how it is used.",
ao:[
{span:"Mr Birling has power because he owns the factory and can sack Eva when she asks for more money",ao:"AO1",note:"Accurate, relevant knowledge applied to ‘power’."},
{span:"Mrs Birling has power because she is in charge of the charity and decides who gets help",ao:"AO1",note:"A second example, different in kind."},
{span:"“One person and one line of inquiry at a time.”",ao:"AO1",note:"A good quotation, left unexplained."},
{span:"Priestley wants us to think about how it is used",ao:"AO3",note:"A hint of purpose, with no context."}],
lift:"Explain what the Inspector’s quotation does: why one person at a time? Link the owner’s power to 1912 so the context explains something."},
{qid:"2025-02",grade:6,
text:"Priestley presents power as something that moves through jobs, charity and shops, and each time the person with less of it pays. Birling’s power over Eva is economic: calling the sacking “my duty to keep labour costs down” turns a decision about a wage into a matter of virtue, and in 1912 a sacked striker had little to fall back on. The Inspector’s power is of another kind. When he says “One person and one line of inquiry at a time”, the short, orderly sentence sounds like tidiness, but it separates the family so they cannot defend each other, so his method becomes a use of power. Priestley therefore shows that power can be exercised by those with money and by those with moral authority, and invites the audience to ask which kind they would trust.",
ao:[
{span:"Priestley presents power as something that moves through jobs, charity and shops, and each time the person with less of it pays",ao:"AO1",note:"A thesis with a shape: it names where power sits and who pays."},
{span:"calling the sacking “my duty to keep labour costs down” turns a decision about a wage into a matter of virtue",ao:"AO2",note:"Analyses a word choice and its effect."},
{span:"in 1912 a sacked striker had little to fall back on",ao:"AO3",note:"Context that explains the power."},
{span:"the short, orderly sentence sounds like tidiness, but it separates the family so they cannot defend each other",ao:"AO2",note:"Explains how structure and register create control."}],
lift:"Add Eva’s own power, such as her strike or her refusal of stolen money, so power does not only flow downward. Weigh whether the Inspector’s power is justified."},
{qid:"2025-02",grade:8,
text:"Priestley shows that power in the play is also power over the story. Eva, whose life is the subject, never appears, and the only trace of her own voice is “a sort of diary” held by the Inspector, so the people with the power to speak, the family and the Inspector, compete to tell her story. The Inspector controls it with a photograph shown to one person at a time and with the pause of “a disconcerting habit of looking hard at the person he addresses before actually speaking”, so authority is built from attention and withholding. The Birlings use a different power, status: Birling’s “Just a knighthood, of course” advertises a rank he hopes to buy protection from. In 1945, an audience that was debating who should hold power over health, work and homes could see in Eva’s silence how much the powerful had always spoken for the powerless.",
ao:[
{span:"Priestley shows that power in the play is also power over the story",ao:"AO1",note:"A thesis that widens ‘power’ beyond money."},
{span:"the only trace of her own voice is “a sort of diary” held by the Inspector",ao:"AO2",note:"Uses absence and a hedge in the language as a method."},
{span:"authority is built from attention and withholding",ao:"AO2",note:"Interprets a stage direction as a form of power."},
{span:"Birling’s “Just a knighthood, of course” advertises a rank he hopes to buy protection from",ao:"AO2",note:"Close reading of a small phrase."},
{span:"an audience that was debating who should hold power over health, work and homes",ao:"AO3",note:"Context built into the argument."}],
lift:"Add a counter-view: the Inspector’s control of the story could be a tool of coercion, which makes his power ethically uncertain. Weigh it."},
{qid:"2025-02",grade:9,
text:"Priestley presents power in the play as the power to be listened to. Birling’s speeches fill the opening scene, and “unsinkable, absolutely unsinkable” sounds like authority until the audience remembers the Titanic, when the same confidence becomes dramatic irony. Sybil’s power works through labels: with “Girls of that class –” she decides who deserves a hearing before the girl has been heard. The Inspector has no rank that impresses this family, so Priestley gives him “an impression of massiveness, solidity and purposefulness” and lets his silences unsettle them. When he says, “You’re offering the money at the wrong time, Mr Birling”, the one kind of power the family has always relied on stops working. One reading is that the Inspector’s power is moral, and therefore better than theirs. Another is that his control over who sees the photograph, and who may speak, is also coercive, and that Priestley wants us to be uneasy about a man who answers to nobody. Eva has the least power of all, because she is never heard: we have only “a sort of diary”, described by someone else. For an audience in 1945, debating how much say ordinary people should have over their own lives, that silence is one of the strongest arguments in the play.",
ao:[
{span:"Priestley presents power in the play as the power to be listened to",ao:"AO1",note:"A short, original thesis that every later sentence can use."},
{span:"sounds like authority until the audience remembers the Titanic, when the same confidence becomes dramatic irony",ao:"AO2",note:"Names the method and explains when it takes effect."},
{span:"she decides who deserves a hearing before the girl has been heard",ao:"AO2",note:"Reads a label as an act of power."},
{span:"the one kind of power the family has always relied on stops working",ao:"AO1",note:"Interprets the line as a turning point."},
{span:"One reading is that the Inspector’s power is moral, and therefore better than theirs",ao:"AO1",note:"The first labelled reading."},
{span:"his control over who sees the photograph, and who may speak, is also coercive",ao:"AO1",note:"A rival reading, drawn from what happens on stage."},
{span:"debating how much say ordinary people should have over their own lives",ao:"AO3",note:"Context that explains why Eva’s silence would matter."}],
lift:"Very full. In an exam, you may not have room for every strand: keep the thesis, two strongest pieces of evidence and the rival reading, and cut the rest."},

/* ---------- 2018-01: Eric ---------- */
{qid:"2018-01",grade:4,
text:"Eric changes a lot in the play. At the start he is a bit shy and drinks too much, and he doesn’t seem to care about much. Later he finds out about Eva and he says “the girl’s dead and we all helped to kill her – and that’s what matters”. This shows that he feels guilty and has changed his attitudes. He also stands up to his father by saying “you’re not the kind of father a chap could go to when he’s in trouble”. Priestley uses Eric to show that the younger generation can learn.",
ao:[
{span:"At the start he is a bit shy and drinks too much",ao:"AO1",note:"Relevant knowledge of how he starts."},
{span:"“the girl’s dead and we all helped to kill her – and that’s what matters”",ao:"AO1",note:"A strong, relevant quotation."},
{span:"This shows that he feels guilty and has changed his attitudes",ao:"AO1",note:"Answers the question, but only repeats it."},
{span:"Priestley uses Eric to show that the younger generation can learn",ao:"AO3",note:"A sense of purpose, with no context."}],
lift:"Say what ‘we all’ does to the line, and explain what changes for him: attitudes towards himself and towards others are two different things. Add context about 1945."},
{qid:"2018-01",grade:6,
text:"Priestley presents Eric as changing from an uneasy son who hides things to a man who accuses his parents and himself. He is introduced as “not quite at ease, half shy, half assertive”, and the balanced halves show a young man divided and out of place. In Act 3 his admission that “a chap easily turns nasty” uses colloquial euphemism, which shows he cannot yet say plainly what he did; the casual word ‘chap’ spreads the blame across a type. But by the end he says “we all helped to kill her”, and the inclusive pronoun “we” widens guilt to the whole family. This shows that his attitude to himself has moved from excuse to responsibility, and his attitude to others has moved from obedience to challenge. A 1945 audience, which had seen the older generation’s world fail, would see in Eric a son who stops deferring.",
ao:[
{span:"Priestley presents Eric as changing from an uneasy son who hides things to a man who accuses his parents and himself",ao:"AO1",note:"A clear thesis that uses ‘himself and others’ from the question."},
{span:"the balanced halves show a young man divided and out of place",ao:"AO2",note:"Analyses a stage direction’s structure."},
{span:"uses colloquial euphemism, which shows he cannot yet say plainly what he did",ao:"AO2",note:"Names a method and explains its effect."},
{span:"the inclusive pronoun “we” widens guilt to the whole family",ao:"AO2",note:"Short, specific analysis."},
{span:"A 1945 audience, which had seen the older generation’s world fail",ao:"AO3",note:"Context in a reasonable but general form."}],
lift:"Take care with the euphemism: it describes intimidation, so do not let ‘change’ sound too tidy. Add a qualification about whether his remorse is about Eva or about his parents."},
{qid:"2018-01",grade:8,
text:"Priestley presents Eric’s change as real but tangled, and he marks each stage in the way Eric speaks. Early on, his rhetorical question “Why shouldn’t they try for higher wages? We try for the highest possible prices” shows a mind that can see a double standard, but sympathy for workers is no proof of innocence, as his later conduct shows. In Act 3 his euphemism “a chap easily turns nasty” makes intimidation sound like bad manners, so his attitude to himself begins as evasion. The turn comes when he rounds on Birling: “you’re not the kind of father a chap could go to when he’s in trouble” uses direct address to turn a private complaint into a charge, though it also moves blame from himself to his father. Only with “we all helped to kill her – and that’s what matters” does Priestley let him hold a position that costs him something, because “we all” includes him. For a 1945 audience, a son who refuses his father’s denial is a promise that the next generation need not repeat it.",
ao:[
{span:"Priestley presents Eric’s change as real but tangled, and he marks each stage in the way Eric speaks",ao:"AO1",note:"A thesis with a built-in method of tracking."},
{span:"his rhetorical question “Why shouldn’t they try for higher wages? We try for the highest possible prices” shows a mind that can see a double standard",ao:"AO2",note:"Names a method and explains what it shows."},
{span:"makes intimidation sound like bad manners",ao:"AO2",note:"Explains the effect of euphemism."},
{span:"uses direct address to turn a private complaint into a charge, though it also moves blame from himself to his father",ao:"AO1",note:"A qualification inside the analysis."},
{span:"For a 1945 audience, a son who refuses his father’s denial is a promise that the next generation need not repeat it",ao:"AO3",note:"Context linked to the purpose of the character."}],
lift:"Name the 1945 audience’s hopes more specifically, and add an alternative view of whether his remorse is about Eva or about being found out."},
{qid:"2018-01",grade:9,
text:"Priestley presents Eric’s attitude to himself as something that changes slowly, because he has to give up his excuses first. The stage direction “not quite at ease, half shy, half assertive” introduces a divided young man, and his confession in Act 3 shows the division at work: “a chap easily turns nasty” uses the colloquial ‘chap’ to make his own behaviour sound like something that happens to men in general. His attitude to others changes faster. “You’re not the kind of father a chap could go to when he’s in trouble” breaks a silence that the whole family has kept, although it also moves the blame away from himself. Priestley waits until the Inspector has gone to let him speak without an excuse: “the girl’s dead and we all helped to kill her – and that’s what matters”. The plural “we” includes him, and “what matters” pushes aside his father’s worries about honours and scandal. One reading is that this is genuine remorse, since nobody is making him say it. Another is that anger at his parents still shelters him from what he did to Eva, whom he can only describe as “pretty and a good sport”. An audience in 1945, hoping for better from the young, is given a son whose conscience is real and whose learning is unfinished.",
ao:[
{span:"Priestley presents Eric’s attitude to himself as something that changes slowly, because he has to give up his excuses first",ao:"AO1",note:"A thesis that explains the change as well as noticing it."},
{span:"uses the colloquial ‘chap’ to make his own behaviour sound like something that happens to men in general",ao:"AO2",note:"A precise point about one word."},
{span:"His attitude to others changes faster",ao:"AO1",note:"Takes the two halves of the question separately, and compares them."},
{span:"although it also moves the blame away from himself",ao:"AO1",note:"A qualification that keeps the argument honest."},
{span:"“what matters” pushes aside his father’s worries about honours and scandal",ao:"AO2",note:"Connects a phrase to an earlier motif."},
{span:"One reading is that this is genuine remorse, since nobody is making him say it",ao:"AO1",note:"The first labelled reading, tied to when he speaks."},
{span:"anger at his parents still shelters him from what he did to Eva",ao:"AO1",note:"A rival reading, with a quotation to support it."},
{span:"An audience in 1945, hoping for better from the young",ao:"AO3",note:"Context used to explain Priestley’s purpose."}],
lift:"Already exploratory. If you have time, add one detail of the 1945 context (for example, the generation who had fought and now wanted a say in what came next) so the final sentence has something specific to stand on."},
/* ---------- spec-02: responsibility ---------- */
{qid:"spec-02",grade:4,
text:"Priestley shows that responsibility is important in the play. Mr Birling does not think he is responsible for Eva because he says “I can’t accept any responsibility.” This shows he is selfish and only cares about his business. The Inspector is different because he says “We are responsible for each other”, which means we should all help other people. Sheila and Eric feel bad about what they did but their parents do not. Priestley was a socialist so he wanted people to look after each other.",
ao:[
{span:"he says “I can’t accept any responsibility.” This shows he is selfish",ao:"AO1",note:"A well-chosen line. The comment names a trait and does not look at the words."},
{span:"The Inspector is different",ao:"AO1",note:"A comparison starts here. The next step is to say what the difference is."},
{span:"which means we should all help other people",ao:"AO2",note:"Says what the line means. How it is put is still to come."},
{span:"Priestley was a socialist so he wanted people to look after each other",ao:"AO3",note:"Right, and linked to the message. It could be linked to a moment as well."}],
lift:"Put the two lines side by side. Birling says ‘I’ and the Inspector says ‘we’. Say what that difference shows."},
{qid:"spec-02",grade:6,
text:"Priestley explores responsibility by setting two people’s words against each other. Birling tells the young men that “a man has to mind his own business and look after himself and his own”. The phrase “has to” makes selfishness sound like a rule that sensible people follow, and “his own” draws a line round the family so that workers like Eva are left outside it. He has hardly finished when the doorbell rings, so Priestley makes the Inspector’s arrival feel like an answer. At the end of his visit the Inspector says “We are responsible for each other”, and the pronoun “We” rubs out the line that Birling drew. An audience in 1945 had just been through a war in which people had to depend on one another, so many of them would see Birling’s idea as out of date and dangerous.",
ao:[
{span:"setting two people’s words against each other",ao:"AO1",note:"One clear idea that holds the whole paragraph together."},
{span:"“has to” makes selfishness sound like a rule that sensible people follow",ao:"AO2",note:"Two small words, and what they do."},
{span:"Priestley makes the Inspector’s arrival feel like an answer",ao:"AO2",note:"Timing is a method in a play. This says what the timing means."},
{span:"the pronoun “We” rubs out the line that Birling drew",ao:"AO2",note:"Comes back to the first quotation, so the two are really compared."},
{span:"had just been through a war in which people had to depend on one another",ao:"AO3",note:"Context that explains how the audience would react."}],
lift:"Ask who does accept responsibility, and whether it lasts. One sentence on Sheila or Eric after the Inspector has gone would take the argument further."},
{qid:"spec-02",grade:8,
text:"Priestley explores responsibility as something people are quick to see in others and slow to see in themselves. Birling’s “I can’t accept any responsibility” uses the verb “accept”, as though responsibility were a parcel he could refuse at the door. Sybil goes further and passes it on. “Go and look for the father of the child. It’s his responsibility” is a perfectly good principle, and Priestley lets her repeat it until the audience can see where it will land. When Eric walks in, the rule she made for a stranger applies to her son. The structure does the arguing here, because both parents are given time to explain why somebody else is to blame. Against this Priestley sets the Inspector’s “chain of events”, an image in which every link holds the next. For people in 1945, choosing what kind of country should follow the war, the question of whose job it was to look after the poor was a practical one, and the play answers that it belongs to everybody on the chain.",
ao:[
{span:"something people are quick to see in others and slow to see in themselves",ao:"AO1",note:"A thesis with a pattern in it, which the evidence can then prove."},
{span:"as though responsibility were a parcel he could refuse at the door",ao:"AO2",note:"Takes one verb seriously and shows what it lets Birling do."},
{span:"the rule she made for a stranger applies to her son",ao:"AO2",note:"Explains the dramatic irony without needing to name it."},
{span:"The structure does the arguing here",ao:"AO2",note:"Moves from single words to the shape of the play."},
{span:"the question of whose job it was to look after the poor was a practical one",ao:"AO3",note:"Context that belongs to this question and to no other."}],
lift:"Test your own thesis. Eric and Sheila do accept blame. Does that weaken the argument, or does Gerald’s last line show that accepting it once is not enough?"},
{qid:"spec-02",grade:9,
text:"Priestley makes responsibility a matter of grammar, because the play turns on who says “I” and who says “we”. Birling’s “I can’t accept any responsibility” keeps him separate, and Sybil’s “I accept no blame for it at all” almost repeats him, so that husband and wife refuse in nearly the same words. The Inspector’s last speech begins its sentences with “We”, and Eric, who has the most to hide, is the one who takes the word up: “we all helped to kill her – and that’s what matters”. One reading is that this is the play’s answer, and that the young have learned to speak for more than themselves. Another is less comfortable. If everybody is responsible, nobody in particular has to pay. Priestley seems aware of the danger, because the Inspector says “each of you” before he says “We”: he tells them that “each of you helped to kill her” and only then widens the lesson to “millions and millions and millions of Eva Smiths and John Smiths”. Shared responsibility in this play is built out of separate confessions. That would have mattered in 1945, when it was possible to vote for a fairer country and still go home feeling that somebody else would see to it.",
ao:[
{span:"the play turns on who says “I” and who says “we”",ao:"AO1",note:"A thesis that is also a way of reading the whole play."},
{span:"husband and wife refuse in nearly the same words",ao:"AO2",note:"Hears an echo between two acts and says what it shows."},
{span:"the young have learned to speak for more than themselves",ao:"AO1",note:"The first reading, tied to one pronoun."},
{span:"If everybody is responsible, nobody in particular has to pay",ao:"AO1",note:"A rival reading that really does push against the first."},
{span:"the Inspector says “each of you” before he says “We”",ao:"AO2",note:"The order of the words settles the argument, so method and idea work together."},
{span:"it was possible to vote for a fairer country and still go home feeling that somebody else would see to it",ao:"AO3",note:"Context used to say what the play asks of its first audiences."}],
lift:"Already exploratory. The risk at this level is that ideas outrun evidence, so check that every idea has a moment in the play under it."},

/* ---------- 2023-01: life for women ---------- */
{qid:"2023-01",grade:4,
text:"Priestley shows that life was hard for women in 1912. Eva Smith works in a factory for low pay and when she asks for more money she gets sacked. Then Sheila gets her sacked from the shop because she was jealous. Eva has no money left so she has to depend on men like Gerald. Sheila says “these girls aren’t cheap labour – they’re people” which shows that women were treated badly at work. In 1912 women did not have the vote so they did not have much power.",
ao:[
{span:"when she asks for more money she gets sacked",ao:"AO1",note:"Accurate, and it fits the question. So far it tells the story."},
{span:"she has to depend on men like Gerald",ao:"AO1",note:"A real idea about women’s lives, and the best sentence here to build on."},
{span:"which shows that women were treated badly at work",ao:"AO1",note:"The quotation is a good one. The comment could be written without it."},
{span:"In 1912 women did not have the vote",ao:"AO3",note:"True of general elections. Which moment in the play does it help to explain?"}],
lift:"Stay with one moment. Look at ‘cheap labour’ and say what it turns the women into. Then say what choices Eva had left."},
{qid:"2023-01",grade:6,
text:"Priestley shows that in 1912 a working woman’s life could depend on what other people decided to do with it. Eva loses her place at the factory because she asks for more, and at Milwards because Sheila is in a bad temper. When Sheila tells her father that “these girls aren’t cheap labour – they’re people”, the word “cheap” shows how he sees them: as a cost, like coal. Priestley never brings Eva on to the stage, so the audience hears about her life from the people who damaged it, and we notice that nobody thought of asking her. A young woman without family or savings had little help from the state in 1912 if she lost her job. That is why each small decision by a Birling matters so much to Eva, and so little to them.",
ao:[
{span:"a working woman’s life could depend on what other people decided to do with it",ao:"AO1",note:"Answers ‘what life is like’ with an idea, and the paragraph keeps to it."},
{span:"the word “cheap” shows how he sees them: as a cost, like coal",ao:"AO2",note:"One word, explained with a picture of its own."},
{span:"Priestley never brings Eva on to the stage",ao:"AO2",note:"A choice that only a playwright can make, and what it makes us notice."},
{span:"had little help from the state in 1912 if she lost her job",ao:"AO3",note:"The fact explains why losing a job was so dangerous."},
{span:"matters so much to Eva, and so little to them",ao:"AO1",note:"Finishes on the question, with a contrast that sums up the paragraph."}],
lift:"The question says ‘women’, and this is nearly all about Eva. What is life like for Sheila or Mrs Birling, who have money and still have limits?"},
{qid:"2023-01",grade:8,
text:"Priestley presents life for women in 1912 as narrow at every level of society, though some pay far more for it than others. Sheila is introduced as “very pleased with life and rather excited”, and what excites her is a ring: marriage is the one future that anyone at the table imagines for her. When she hands the ring back and says “You and I aren’t the same people who sat down to dinner here”, she is turning down the only plan that has been made for her. Eva has no such safety. The men describe her by how she looked or by what she gave them. Eric’s “she was pretty and a good sport” is the worst of these, because the cheerful slang hides the fact that he forced his way into her lodgings, and Gerald’s “intensely grateful” tells us how much power he had. Priestley puts two young women into one play, one who can afford to say no and one who could not. An audience in 1945 had seen women do the jobs that men had left to fight, and would have been less willing to believe that any of this was natural.",
ao:[
{span:"narrow at every level of society, though some pay far more for it than others",ao:"AO1",note:"Covers all the women in the play and keeps the difference between them."},
{span:"marriage is the one future that anyone at the table imagines for her",ao:"AO3",note:"Context read out of the scene, with no separate history lesson."},
{span:"the cheerful slang hides the fact that he forced his way into her lodgings",ao:"AO2",note:"Says what the tone is covering up."},
{span:"one who can afford to say no and one who could not",ao:"AO1",note:"The comparison becomes the argument."},
{span:"had seen women do the jobs that men had left to fight",ao:"AO3",note:"A particular reason why this audience might see it differently."}],
lift:"Bring in Mrs Birling, who has power over other women and uses it against them. Does she prove your argument, or spoil it?"},
{qid:"2023-01",grade:9,
text:"Priestley presents women’s lives in 1912 as something that other people put into words for them. Eva is the clearest case. She is Eva Smith to Birling, “Daisy Renton” to Gerald, and to Sybil she is one of the “Girls of that class –”, so that by the end of Act 2 the audience has met several descriptions and no woman. One reading is that her absence lets her stand for everybody in her position, and the Inspector’s “millions and millions and millions of Eva Smiths and John Smiths” supports this, although it is worth noticing that he adds a man. Another is that Priestley is showing how people are silenced, since all we have of Eva’s own words is “a sort of diary”, and we hear about that from the Inspector. The women who do speak are not free either. Sybil has a voice, and uses it to say about girls like Eva what the men around her already think. Sheila’s parents try to send her out of the room, and it is when she chooses her own words, “It frightens me the way you talk”, that she stops being treated as a child. By 1945 women had had the vote on the same terms as men for seventeen years, and many had worked through two wars. Priestley could expect them to hear how often, in this house, a woman is spoken for.",
ao:[
{span:"something that other people put into words for them",ao:"AO1",note:"An unexpected answer to ‘what life is like’, and one that can be proved."},
{span:"the audience has met several descriptions and no woman",ao:"AO2",note:"Turns a fact about the cast into a point about meaning."},
{span:"although it is worth noticing that he adds a man",ao:"AO1",note:"Checks the evidence against the claim, and is honest about it."},
{span:"all we have of Eva’s own words is “a sort of diary”",ao:"AO2",note:"A small detail that carries the second reading."},
{span:"it is when she chooses her own words",ao:"AO1",note:"Brings the thesis back in a new character."},
{span:"By 1945 women had had the vote on the same terms as men for seventeen years",ao:"AO3",note:"An exact fact, used to say how this audience would listen."}],
lift:"Already exploratory. To make it tighter, choose two of the three women and give the time you save to one more word of Sybil’s."},

/* ---------- 2025-01: Gerald and Sheila ---------- */
{qid:"2025-01",grade:4,
text:"At the start of the play Gerald and Sheila are happy because they are getting engaged. Sheila is “very pleased with life and rather excited” and Gerald gives her a ring. Then Sheila finds out that he had an affair with Daisy Renton so she gives the ring back to him. This shows that she is upset and does not trust him any more. At the end Gerald asks her to take the ring again but she says “No, not yet. It’s too soon. I must think.” This shows that their relationship has changed. In 1912 men had more power than women in a marriage.",
ao:[
{span:"Sheila is “very pleased with life and rather excited” and Gerald gives her a ring",ao:"AO1",note:"A good place to start, with a quotation that shows how things stood."},
{span:"so she gives the ring back to him",ao:"AO2",note:"The ring is a strong choice. So far it is only part of the story."},
{span:"This shows that their relationship has changed",ao:"AO1",note:"This repeats the question. Say how it has changed."},
{span:"In 1912 men had more power than women in a marriage",ao:"AO3",note:"Useful, if it is joined to something that Gerald or Sheila does."}],
lift:"Write about the ring as something the audience watches. It goes on, it comes off, and it is held out again. What is different each time?"},
{qid:"2025-01",grade:6,
text:"Priestley shows the relationship between Gerald and Sheila changing from a match that pleases their parents into something more honest. Even at the start there is a warning. Sheila teases Gerald about last summer, “when you never came near me”, and it sounds light, but the audience remembers it when his affair comes out. In Act 2 she calls him “the wonderful Fairy Prince”, a sarcastic picture from a children’s story, which shows that she can see how much he enjoyed being Daisy’s hero. When she gives back the ring, the prop that stood for the whole engagement becomes a sign that it was built on a lie. For families like these in 1912 a marriage could also join two businesses, so her decision costs her father something as well as Gerald.",
ao:[
{span:"from a match that pleases their parents into something more honest",ao:"AO1",note:"Says what the relationship changes from, and what it changes to."},
{span:"it sounds light, but the audience remembers it when his affair comes out",ao:"AO2",note:"Links two acts and shows how Priestley prepares us."},
{span:"a sarcastic picture from a children’s story",ao:"AO2",note:"Tone and image explained together."},
{span:"the prop that stood for the whole engagement becomes a sign that it was built on a lie",ao:"AO2",note:"Reads an object on stage for its meaning."},
{span:"a marriage could also join two businesses",ao:"AO3",note:"Context that shows what is at stake in giving back a ring."}],
lift:"Follow them to the end. He holds the ring out again in Act 3. What has she learned by then, and has he learned the same?"},
{qid:"2025-01",grade:8,
text:"Priestley presents Gerald and Sheila as a couple who become more honest with each other just as they stop being engaged. Their first conversation is careful. Her “when you never came near me” is a question disguised as a joke, and he answers it with an excuse about work. In Act 2 the Inspector’s questions do what courtship has not done, and Sheila tells him “You and I aren’t the same people who sat down to dinner here.” The phrase “You and I” is generous, since it takes in her own guilt over Milwards as well as his over Daisy, and for a moment they are equals. Priestley then pulls them apart. Once Gerald believes that the Inspector was a fraud he says “Everything’s all right now, Sheila”, where “now” means that the truth can be cleared away like the dinner things. She has changed, and he would like to go back. In 1912 her parents think him an excellent match. An audience in 1945, after years in which many couples had been parted by the war, would know how hard it is to pick up where you left off.",
ao:[
{span:"become more honest with each other just as they stop being engaged",ao:"AO1",note:"A thesis with a surprise in it, and the whole paragraph follows from it."},
{span:"a question disguised as a joke",ao:"AO2",note:"Hears what lies under a light line."},
{span:"it takes in her own guilt over Milwards as well as his over Daisy",ao:"AO2",note:"Three plain words, read closely."},
{span:"“now” means that the truth can be cleared away like the dinner things",ao:"AO2",note:"One word shows that he has not changed."},
{span:"after years in which many couples had been parted by the war",ao:"AO3",note:"Context chosen for this question about a relationship."}],
lift:"Say what their story does to the end of the play. She does not say no. Why might Priestley leave it there?"},
{qid:"2025-01",grade:9,
text:"Priestley uses the engagement to test whether a private promise can survive the truth, and he uses the ring to show us the result. In Act 1 Sheila says that she will never let it out of her sight. In Act 2 she gives it back, and in Act 3 Gerald holds it out as though the evening could be run backwards. The object is the same each time and its meaning has moved. Her reply, “No, not yet. It’s too soon. I must think”, is three sentences of three words each, as even as somebody keeping her voice steady. One reading is that she is wavering, and that “not yet” shows comfort pulling her back, so that Priestley is being realistic about how hard it is to give up a secure life. Another is that the refusal to decide is itself the change: the girl who was “very pleased with life” at dinner now wants to think before she takes what she is offered. Gerald is “the easy well-bred young man-about-town” when we meet him and he is easy again at the end, which is why he cannot see what the difficulty is. Moments later the telephone rings, and the question is left open. In 1945, when many people were looking again at promises made before the war, Priestley lets his audience see that a relationship can be saved too quickly.",
ao:[
{span:"to test whether a private promise can survive the truth",ao:"AO1",note:"Gives the relationship a job to do in the play."},
{span:"The object is the same each time and its meaning has moved",ao:"AO2",note:"Three moments, one prop, one clear point about structure."},
{span:"three sentences of three words each",ao:"AO2",note:"Notices the rhythm of the line, then says what it sounds like."},
{span:"One reading is that she is wavering",ao:"AO1",note:"The first reading, resting on two words."},
{span:"the refusal to decide is itself the change",ao:"AO1",note:"The second reading uses the same line and turns it round."},
{span:"when many people were looking again at promises made before the war",ao:"AO3",note:"Careful context. It says ‘many people’ and does not claim to know what everyone felt."}],
lift:"Already exploratory. It could say in so many words which reading it prefers, since the examiner will want your judgement as well as the choices."},

/* ---------- 2023-02: older and younger characters ---------- */
{qid:"2023-02",grade:4,
text:"The older characters and the younger characters act differently towards the Inspector. Mr Birling is rude to the Inspector and tells him how important he is. He says “I can’t accept any responsibility.” Mrs Birling also does not think she has done anything wrong. Sheila is different because she is upset and says she is sorry, and Eric admits what he did as well. This shows that younger people were more caring than older people. Priestley thought young people could change things after the war.",
ao:[
{span:"Mr Birling is rude to the Inspector and tells him how important he is",ao:"AO1",note:"Right, and it answers ‘respond’. Which moment shows it?"},
{span:"Mrs Birling also does not think she has done anything wrong",ao:"AO1",note:"True. Her own line about blame would prove it."},
{span:"This shows that younger people were more caring than older people",ao:"AO1",note:"An overall point, which is good. Is it true of Gerald?"},
{span:"Priestley thought young people could change things after the war",ao:"AO3",note:"A sense of Priestley’s purpose, ready to be joined to a character."}],
lift:"Choose one person from each side and compare how they speak. Birling’s ‘can’t’ and Sheila’s ‘never’ would be a good pair."},
{qid:"2023-02",grade:6,
text:"Priestley shows the older Birlings treating the Inspector as a nuisance and the younger ones treating him as somebody worth listening to. Sheila answers him in plain words: “I’ll never, never do it again to anybody.” The repeated “never” sounds like a promise, and it is one that he has not asked for. In the next act her mother tells him “I did nothing I’m ashamed of or that won’t bear investigation”, where the formal language sounds like a statement to a committee, as if she were the one in charge. Because Priestley puts Sheila’s response first, the audience has something to measure her mother against. In 1912 children were expected to respect their parents’ judgement, so it is striking that the daughter sees further than the mother. This suggests to a 1945 audience that age and position do not make people wise.",
ao:[
{span:"treating the Inspector as a nuisance and the younger ones treating him as somebody worth listening to",ao:"AO1",note:"A clear contrast that uses the word ‘respond’ properly."},
{span:"The repeated “never” sounds like a promise, and it is one that he has not asked for",ao:"AO2",note:"Repetition, its sound, and what it tells us about her."},
{span:"the formal language sounds like a statement to a committee",ao:"AO2",note:"Links how Sybil talks to who she is."},
{span:"Because Priestley puts Sheila’s response first",ao:"AO2",note:"A simple point about order that does real work."},
{span:"In 1912 children were expected to respect their parents’ judgement",ao:"AO3",note:"Explains why the contrast would have been surprising."}],
lift:"Where does Gerald belong? He is young, but at the end he sides with the parents. Using him would make the argument less tidy and more true."},
{qid:"2023-02",grade:8,
text:"Priestley presents the generations as hearing different questions from the same man. The older Birlings think that the Inspector is asking about facts, and facts can be denied: Arthur’s “I can’t accept any responsibility” and Sybil’s “I accept no blame for it at all” are answers for a court. Sheila thinks that he is asking what kind of person she is. Her warning to Gerald, “I hate to think how much he knows that we don’t know yet”, shows that she has understood his method, and the pronoun “we” already counts her among the guilty. The difference is clearest when he has gone. Birling sneers at “the famous younger generation who know it all”, although his children have just admitted how little they knew. Priestley then complicates the pattern with Gerald, who is young and sides with the old as soon as he can argue that the Inspector was a fraud, so that age turns out to matter less than having something to protect. For an audience in 1945, who had seen one generation fight a war that another had failed to prevent, that is a pointed choice.",
ao:[
{span:"hearing different questions from the same man",ao:"AO1",note:"Finds the reason behind the different responses."},
{span:"are answers for a court",ao:"AO2",note:"Puts a name to the way both parents speak."},
{span:"the pronoun “we” already counts her among the guilty",ao:"AO2",note:"A tiny word used to show a whole attitude."},
{span:"although his children have just admitted how little they knew",ao:"AO2",note:"Explains why Birling’s sneer is ironic."},
{span:"age turns out to matter less than having something to protect",ao:"AO1",note:"Changes the argument when the evidence asks for it."},
{span:"who had seen one generation fight a war that another had failed to prevent",ao:"AO3",note:"Context about generations, for a question about generations."}],
lift:"Weigh Eric more carefully. His answer to the Inspector is honest, and what he is being honest about is one of the worst things in the play."},
{qid:"2023-02",grade:9,
text:"Priestley sets up a contest between the generations and then makes it harder to judge. At first the sides are clear. The parents answer the Inspector with their position: Birling mentions that he knows the Chief Constable, and Sybil declares “I did nothing I’m ashamed of”, so that rank is offered in place of an answer. The young answer with themselves. Sheila’s “if I could help her now, I would –” is cut off by the Inspector because nothing useful could follow it, and her unfinished sentence is more honest than anything her mother completes. Yet Priestley gives the fairest question about the workers to Eric, “Why shouldn’t they try for higher wages?”, before we learn how badly he has treated one of them. One reading is that the young are better because they can still be ashamed, and shame is where change begins. Another is that they have had less time to practise, and Gerald, who is only about thirty, shows how soon the habit sets. The Inspector says that the young are easier to impress, but he leaves before anybody can see whether the impression will last. In 1945 the audience held people who remembered 1912 and people young enough to have just come home from the war, and the play asks each half to look hard at the other.",
ao:[
{span:"sets up a contest between the generations and then makes it harder to judge",ao:"AO1",note:"A thesis that promises a turn, and then keeps the promise."},
{span:"rank is offered in place of an answer",ao:"AO2",note:"Sums up a way of speaking shared by two characters."},
{span:"her unfinished sentence is more honest than anything her mother completes",ao:"AO2",note:"Reads a dash as part of the argument."},
{span:"before we learn how badly he has treated one of them",ao:"AO2",note:"Uses the order of events to trouble a simple view of Eric."},
{span:"Another is that they have had less time to practise",ao:"AO1",note:"A second reading that is a real challenge to the first."},
{span:"the audience held people who remembered 1912 and people young enough to have just come home from the war",ao:"AO3",note:"Puts both generations in the theatre as well as on the stage."}],
lift:"Already exploratory. If time is short, keep Eric and Gerald, since they are what lifts this above a list of who is sorry and who is not."}
];

const ESSAY={
qid:"2024-02",
label:"One possible grade 9 model essay",
note:"This is one way to answer, written for this guide. It is longer than most exam answers, so do not try to match its length. Look at how the argument is built.",
q:"How does Priestley use the Inspector to suggest the need for social change in An Inspector Calls?",
plan:["Thesis: the Inspector argues for change by making responsibility visible, then tests whether anyone has really changed.","Beginning: arrival, light and sound, and the contrast with Birling’s creed.","Method: one person at a time, and the chain of events.","Turn: Sybil and the trap, and what the Inspector refuses to do.","End: the one body speech, the warning, and the telephone.","Stretch: is the Inspector reliable? Does that weaken the case for change?"],
paras:[
{kind:"Introduction",text:"Priestley uses the Inspector to suggest that social change is needed by letting us watch one family being asked to change: he arrives, interrupts, interrogates and leaves, and the play tests whether his lesson lasts without him. Written in 1944 to 1945 and set in 1912, the play lets a 1945 audience, thinking about what kind of peace to build, watch a household that thinks it needs no change. In a house where everyone relies on rank, he relies on attention, and that is why his argument for change still holds when the family begins to doubt who he is.",
 ao:[{span:"letting us watch one family being asked to change",ao:"AO1",note:"Says in one phrase how the Inspector is used. The rest of the essay proves it."},{span:"Written in 1944 to 1945 and set in 1912",ao:"AO3",note:"Keeps the date of writing apart from the date of the setting."}]},
{kind:"Body paragraph 1: the interruption",text:"Priestley begins with the creed the Inspector must answer. Birling’s maxim, “a man has to mind his own business and look after himself and his own”, is built from the modal “has to”, which turns selfishness into duty. At that moment the stage directs a sound, “We hear the sharp ring of a front door bell”, and the light turns “brighter and harder”. The timing makes the point: the outside world arrives just as Birling is saying that it need not matter, so change is shown as something that comes to the door whether or not the family is ready. The Inspector’s entrance, with “an impression of massiveness, solidity and purposefulness”, completes the answer, because his weight owes nothing to the rank that Birling prizes.",
 ao:[{span:"the modal “has to”, which turns selfishness into duty",ao:"AO2",note:"Close reading of grammar."},{span:"The timing makes the point",ao:"AO2",note:"Interprets sound cue and structure as meaning."},{span:"change is shown as something that comes to the door",ao:"AO1",note:"Keeps the paragraph tied to the question."}]},
{kind:"Body paragraph 2: method as message",text:"The Inspector’s method suggests what a changed society would require. “One person and one line of inquiry at a time” sounds like tidiness, but by questioning separately he breaks the family’s habit of closing ranks; the same man then widens the lens with “A chain of events”, a minor sentence with no verb that carries the weight of a title. The metaphor of a chain makes responsibility structural: pull one link and the rest move. This is Priestley’s case for change in miniature, because a society that is a chain cannot treat its weakest link as someone else’s business. Birling’s reply, “I can’t accept any responsibility”, turns on a modal, ‘can’t’, which makes refusal sound like inability. The Inspector does not argue with him; he moves on to the next link.",
 ao:[{span:"The metaphor of a chain makes responsibility structural",ao:"AO2",note:"Interprets a metaphor as an idea about society."},{span:"a society that is a chain cannot treat its weakest link as someone else’s business",ao:"AO1",note:"Links the idea to the question’s call for change."}]},
{kind:"Body paragraph 3: the trap",text:"The Inspector’s patience is itself a way of suggesting that change must come from within. When Sybil explains that she told Eva “Go and look for the father of the child. It’s his responsibility”, he does not argue; he waits, and her own principle condemns her son. Priestley thus presents change as a matter of applying one’s own rules fairly, which is also why the Inspector refuses Birling’s late offer with “You’re offering the money at the wrong time, Mr Birling”: charity after the event, from the powerful, is not the change he is calling for. A 1945 audience, debating whether help should rest on a committee’s discretion or on a citizen’s right, is invited to hear that Sybil’s committee is exactly the kind of arrangement that needs replacing. One reading is that the Inspector is a fair judge. Another is that his waiting is a tactic that manipulates, and the play’s unease about his methods leaves the audience to decide whether the end justifies them.",
 ao:[{span:"Priestley thus presents change as a matter of applying one’s own rules fairly",ao:"AO1",note:"A claim that connects evidence to the idea of change."},{span:"charity after the event, from the powerful, is not the change he is calling for",ao:"AO1",note:"Interprets the quotation as an argument."},{span:"A 1945 audience, debating whether help should rest on a committee’s discretion or on a citizen’s right",ao:"AO3",note:"Context that changes the reading."},{span:"One reading is that the Inspector is a fair judge. Another is that his waiting is a tactic that manipulates",ao:"AO1",note:"Two labelled readings that deepen the question."}]},
{kind:"Body paragraph 4: the one body and the test",text:"The Inspector’s last speech turns the argument into a vision. “We don’t live alone. We are members of one body. We are responsible for each other” is three short sentences, each opening with the inclusive “we”, and the metaphor of “one body” presents interdependence as a fact of life. The warning that follows, “fire and blood and anguish”, uses polysyndeton, the repeated ‘and’, so that the list sounds like a drum, and a 1945 audience that had lived through two wars hears a prophecy that has already begun to come true. Yet Priestley is most persuasive about change in what comes after he leaves. Sheila’s “It frightens me the way you talk” shows a learner, Birling’s “the famous younger generation who know it all” shows a man avoiding the lesson, and Gerald’s “Everything’s all right now, Sheila” shows how easily relief can be mistaken for improvement. The final telephone call, with a police inspector “on his way here”, restarts the conditions of choice: the play does not tell us the family will change, only that change is what the evening asked of them.",
 ao:[{span:"the metaphor of “one body” presents interdependence as a fact of life",ao:"AO2",note:"Interprets a metaphor with a precise claim."},{span:"uses polysyndeton, the repeated ‘and’, so that the list sounds like a drum",ao:"AO2",note:"Names the method and its sound effect."},{span:"Priestley is most persuasive about change in what comes after he leaves",ao:"AO1",note:"A structural claim supported by three contrasting characters."},{span:"the play does not tell us the family will change, only that change is what the evening asked of them",ao:"AO1",note:"A precise judgement about an open ending."}]},
{kind:"Conclusion",text:"Priestley therefore uses the Inspector to show change being demanded, resisted and half-accepted. The doubt about who he is strengthens the case, because a call for change that does not depend on a police badge cannot be dismissed on a technicality. For a 1945 audience thinking about how to build a peace, finding one culprit would have been easier; the play asks them to look at how a whole society treats the people it employs, serves and turns away.",
 ao:[{span:"a call for change that does not depend on a police badge cannot be dismissed on a technicality",ao:"AO1",note:"Resolves the question’s tension with a judgement."},{span:"For a 1945 audience thinking about how to build a peace",ao:"AO3",note:"Context used for purpose in the final sentence."}]}
],
why:"It never retells the plot; every paragraph begins with a claim about change; each quotation is followed by a comment on a word, a sentence shape or a stage action; context is used to explain purpose; and a second reading appears only where the play really supports it."
};

/* what each past question was about, for the picture on Past questions: people by id, themes by id. A question that names no person has only a theme.
   This is our own sorting of the questions, not the exam board's. */
const PQ_ABOUT={"spec-01":["sheila","Y"],"spec-02":["R"],"2017-01":["sybil"],"2017-02":["inspector","R"],"2018-01":["eric","Y"],"2018-02":["C"],"2019-01":["R"],"2019-02":["sheila","Y"],
 "2020-01":["birling","R"],"2020-02":["R","W"],"2021-01":["gerald","R"],"2021-02":["C"],"2022-01":["eric","Y"],"2022-02":["C"],"2023-01":["W"],"2023-02":["Y"],"2024-01":["sybil","C"],
 "2024-02":["inspector","R"],"2025-01":["gerald","sheila","W"],"2025-02":["C"],"2026-a":["birling","R"],"2026-b":["R","W"]};
