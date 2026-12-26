/* RESOLVE (games.resolve, "New Year resolutions"): made-up cards for 1 January 1913, nine months after the play. Engine: src/features/resolve.js.
   who: whose card it is; t: the resolution; clue: what gives them away; keep: "yes", "no" or "maybe", our reading of whether they will keep it;
   qid: the line to argue from; why: the reading. No quotations inside the cards, because they are invented. Eva has no card. */
const RESOLVE=[
{id:"birling",who:"birling",t:"I shall see that callers prove who they are before anybody lets them in. I shall keep wages where they are.",
 clue:"He has learnt to check a caller’s papers, and nothing about wages.",keep:"yes",qid:"q22",why:"He thinks of low wages as a duty, so nothing has to change. He goes back to being pleased with himself as soon as he feels safe."},
{id:"sybil",who:"sybil",t:"I shall be more careful about the young women who come before my committee. They will have to show that they are respectable.",
 clue:"The committee is hers, and so is the word respectable.",keep:"yes",qid:"q44",why:"She thinks that she did nothing wrong, so she will only do more of it. It is the easiest promise in the pile to keep, and the worst."},
{id:"sheila",who:"sheila",t:"I shall never again complain about a shop girl because I am in a bad temper.",
 clue:"She was in a temper with a girl at Milwards.",keep:"yes",qid:"q32",why:"She makes this promise in Act 1, and she still means it when her parents start to laugh the evening off. You could argue that one evening is too short to be sure."},
{id:"eric",who:"eric",t:"I shall pay back every pound, and I shall not touch another drink.",
 clue:"He owes his father’s firm about fifty pounds.",keep:"maybe",qid:"q49",why:"He sees that what they did matters more than being found out. But he has been drinking for a long time, and he still lives in a house where nobody talks about it."},
{id:"gerald",who:"gerald",t:"I shall wait until spring, and then I shall offer her the ring again. By that time everybody will have forgotten.",
 clue:"There is only one person with a ring to offer.",keep:"maybe",qid:"q59",why:"He will probably ask. Whether she says yes depends on him. She has said that it is too soon, and he is hoping that she will forget, when she wants him to think."},
{id:"edna",who:"edna",t:"I shall ask for one more evening off each month. I shall choose a day when they are in a good mood.",
 clue:"She works for the family, and has to pick her moment.",keep:"maybe",qid:"q16",why:"We cannot know, because nobody in the play asks Edna what she wants. One reading: Priestley keeps her on the stage so that we notice the working woman who is still there."},
{id:"inspector",who:"inspector",t:"I have more doors to knock on.",
 clue:"Knocking on doors is his work, and one house was never the end of it.",keep:"yes",qid:"q52",why:"He says that there are millions of people like Eva, so there must be many families like the Birlings. The telephone rings at the end because the asking has not stopped."}
];
