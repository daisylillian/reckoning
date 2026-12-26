/* Small things the shell uses: QUIPS (toast lines in character), NOWUSE (the task after a game), CNOTES (content notes, off by default).
   Quotations in « » must be in the bank (tools/check.mjs). */
const QUIPS={
keep:["Pinned into the Inspector’s notebook.","Kept. He does like to write things down.","Edna has put it somewhere safe.","Kept. Now say why you kept it."],
right:["Yes. The Inspector makes a small mark.","Right. Sheila would be pleased.","Correct. Even Mr Birling would have to agree.","Yes, and no fiddlesticks about it."],
wrong:["Not quite. Edna would have known.","Not that one. Mrs Birling is not impressed.","Close, but the Inspector is looking at you.","No. Have another look, and the line will tell you."],
read:["One act down. The evening has moved on.","Marked as read. The light has changed.","Done. The curtain has come down on that one."],
done:["Done, and ticked off.","Done. Mr Birling would call that good business.","Banked. Nobody can say you did nothing."],
ribbon:["The ribbon is in this page. The title page will offer it back.","Ribbon in. You can come back to this."],
found:["Edna smiles. She does not say a word.","One more for Edna’s list."],
strike:["The clock in the hall strikes. Time.","Time. The clock has struck."],
review:["Review done. Come back tomorrow, and the hard ones will be waiting.","That is today’s review. Edna will clear the glasses."],
grade:["A sharp marker.","The examiner makes a small tick."],
seal:["A new seal for your notebook.","You have earned a seal."]
};
const NOWUSE={
rehearse:"Choose one stage and write a sentence: what the audience should see, and what it makes them think.",
resolve:"Choose one person. Write one sentence on whether they have changed by the end of the play, and use a line to prove it.",
freeze:"Choose one scene and write two sentences: what the audience can see, and what Priestley wants them to think.",
gas:"Choose the scene you left dark for longest. Write two sentences about it: what happens, and why Priestley needs it.",
stairs:"Take your answer to the fourth or fifth question. Add a short quotation, and say why Priestley wanted his audience to notice it.",
who:"Pick one line you got wrong. Write one sentence that uses it as evidence for an idea: responsibility, class, gender, age or hypocrisy.",
tf:"Take one of the false claims and write the true version as a sentence an examiner would like, with a short quotation.",
order:"In one sentence, say why Priestley does not tell Eva’s story in the order it happened. Begin with the audience.",
gap:"Choose one line from the game and write a sentence about the word that was missing. What does that one word do?",
pink:"Choose one line and say, in a sentence, which kind of lighting it belongs to. One reading is enough, and use a word from the line.",
terms:"Choose one of these methods. Write a sentence that names it, uses a line, and says what an audience may feel.",
seat:"Write one sentence for a director: where would you put one person at the table, and what does that say about them?",
direct:"Now for an essay: name one stage direction, and write a sentence on what it may make an audience feel.",
grade:"Take one paragraph you misjudged. Write the single sentence that would lift it a grade.",
review:"Pick one thing you got wrong today and write it out correctly in your own words, so it sticks.",
ledger:"Write a sentence that argues the other side from the one you slid towards. Begin with the word However.",
interrogate:"Take your answer to one of the Inspector’s questions and shorten it to a single sentence that could open a paragraph.",
quiz:"Choose the character you got and write one sentence explaining what Priestley uses them to show.",
before:"Choose another person from the play. Find a line from early on and a line from late on, and compare them in one sentence.",
cards:"Choose a card you have just used. Write one sentence about it that could go straight into an essay.",
weigh:"Choose one claim you weighed and write it again so that it is fair to both sides.",
clinic:"Take one repaired sentence and add a short quotation to it."
};
const CNOTES=[
{id:"eva",h:"A note before you read",where:["act.1","act.3","act.end","person.eva","chain","idea.W"],text:"This page deals with the death of a young woman by swallowing disinfectant, and with how she was treated before it. You can read it as a study of how the play works. If it is hard to read, take a break, or talk to someone you trust."},
{id:"power",h:"A note on power",where:["act.2","person.gerald","person.eric","person.sybil"],text:"These pages deal with a powerful man’s relationship with a much poorer young woman, and with a pregnancy. The play judges the adults, and so should you, with evidence."},
{id:"drink",h:"A note on drink",where:["person.eric","act.3"],text:"Eric’s drinking comes up here. The play treats it as one more thing the family prefers not to look at."},
{id:"class",h:"A note on language",where:["person.sybil","person.birling","quotes"],text:"Some of the lines are cruel about poor people and about women. They are quoted so that you can see how the play exposes them."}
];
