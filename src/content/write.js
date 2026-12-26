/* Writing tools: THESIS (thesis builder parts), UPGRADES (sentence upgrade), REVISE_TASKS (Draft, revise, compare), AOCHECK (the scan words: short words are matched whole; those in context and method may be the start of a longer word).
   Quotations in « » must be exact bank fragments. Shapes and timings are advice, not AQA rules. */
const THESIS={
 frames:[
  {k:"a",label:"Priestley presents … as …",t:"Priestley presents {focus} as {role}, using {method} to suggest {purpose}."},
  {k:"b",label:"Through …",t:"Through {focus}, Priestley uses {method} to argue {purpose}."},
  {k:"c",label:"To what extent …",t:"To a large extent, {focus} shows {purpose}, because Priestley uses {method} to make the audience see it."}],
 methods:["dramatic-irony","stage-direction","contrast","rhetoric","foreshadowing","juxtaposition","repetition","foil"],
 roles:{changes:"someone who learns, late but really",unchanged:"someone who refuses to learn",between:"someone caught between the old way and the new"},
 ideaRoles:{R:"a debt that falls due whether or not anyone is ready to pay",C:"a wall that decides who is protected and who is not",W:"a measure of who is believed and who is not",Y:"a test of who can still learn",H:"a polite surface with something else underneath"},
 purposes:{
  R:["that responsibility is shared and cannot be handed on","that nobody can live as if their actions touch only themselves"],
  C:["that money and rank protect some people’s choices and remove other people’s","that a society which values profit over people will hurt its poorest"],
  W:["that women are judged and silenced in ways that men are not","that the people with least power are the easiest to blame"],
  Y:["that the young are more willing to learn, and the old more likely to hold on","that willingness to change matters more than age"],
  H:["that respectability can be a way of not looking","that a family’s image can matter more than a person’s life"]}
};
const UPGRADES=[
{id:"u01",weak:"Mr Birling is arrogant.",
 better:{t:"Birling is presented as arrogant: he is certain that the ship is «unsinkable, absolutely unsinkable».",moves:["Add a quotation"]},
 best:{t:"Priestley makes Birling’s certainty comic: the repeated «absolutely» piles one extreme on another, so that when the audience knows the Titanic sank, his judgement on everything else falls with it.",moves:["Zoom in on a word","Say what it does","Link to what the audience knows"],ao:["AO1","AO2","AO3"]}},
{id:"u02",weak:"Sheila changes in the play.",
 better:{t:"Sheila changes from «very pleased with life» to someone who questions her parents.",moves:["Add a quotation"]},
 best:{t:"Priestley may use Sheila to show that the young can learn: her early «very pleased with life» is replaced by «It frightens me the way you talk.», which suggests she can now see what her family cannot.",moves:["Tentative verb","Set two lines side by side","Say what the contrast shows"],ao:["AO1","AO2"]}},
{id:"u03",weak:"The Inspector says the family are all guilty.",
 better:{t:"The Inspector tells the family «each of you helped to kill her».",moves:["Add a quotation"]},
 best:{t:"The Inspector’s plural «each of you» refuses the family any place to hide, and the audience may feel it aimed at them as well.",moves:["Zoom in on a word","Say what it does","Widen to the audience"],ao:["AO1","AO2"]}},
{id:"u04",weak:"Mrs Birling is horrible to Eva.",
 better:{t:"Mrs Birling is cold about Eva, saying «Girls of that class –».",moves:["Add a quotation"]},
 best:{t:"The demonstrative «that» in «Girls of that class –» pushes Eva away as a category, and the dash marks the moment Sheila cuts in, so the audience hears the prejudice and the objection together.",moves:["Zoom in on a word","Notice the punctuation","Say what it does"],ao:["AO2"]}},
{id:"u05",weak:"The doorbell is important.",
 better:{t:"The doorbell rings just as Birling finishes his speech about looking after himself.",moves:["Say when it happens"]},
 best:{t:"Priestley times the doorbell, «the sharp ring of a front door bell», to cut across Birling’s advice about minding «his own business», so that the world answers him before any character does.",moves:["Quote the stage direction","Link two moments","Say what it does"],ao:["AO1","AO2"]}},
{id:"u06",weak:"Priestley uses lighting.",
 better:{t:"The lighting changes from «pink and intimate» to «brighter and harder».",moves:["Add a quotation"]},
 best:{t:"The shift from «pink and intimate» to «brighter and harder» may stage the family’s comfort being exposed, so the audience sees the change before any character explains it.",moves:["Tentative verb","Say what it does to the audience"],ao:["AO2"]}},
{id:"u07",weak:"Eric is a drunk.",
 better:{t:"Eric admits he was in a state when «a chap easily turns nasty».",moves:["Add a quotation"]},
 best:{t:"Eric’s «a chap easily turns nasty» makes his own act a general truth about young men, which may suggest he is both ashamed and looking for an excuse.",moves:["Zoom in on a phrase","Offer two readings"],ao:["AO1","AO2"]}},
{id:"u08",weak:"Birling does not care about Eva.",
 better:{t:"Birling says he cannot accept «any responsibility».",moves:["Add a quotation"]},
 best:{t:"Birling’s «I can’t accept any responsibility.» is flat and absolute, so the audience hears a man who has stopped listening, which makes his later panic about the scandal more telling.",moves:["Quote the whole line","Say what the tone does","Link to a later moment"],ao:["AO1","AO2"]}},
{id:"u09",weak:"At the end there is a phone call.",
 better:{t:"The play ends with a phone call that says «a police inspector is on his way here».",moves:["Add a quotation"]},
 best:{t:"Ending on a call that announces «a police inspector is on his way here» turns relief into suspense, and the audience is left in the family’s position: waiting for the knock.",moves:["Say what it does to the mood","Link to the audience"],ao:["AO2"]}},
{id:"u10",weak:"Priestley wants us to be more responsible.",
 better:{t:"Priestley uses the Inspector to speak to the audience: «We are members of one body».",moves:["Add a quotation"]},
 best:{t:"The Inspector’s switch to «We» in «We are members of one body» may be Priestley speaking to an audience that has just come through a war, and asking them to build a society that looks after each other.",moves:["Zoom in on a word","Link to 1945","Offer a reading"],ao:["AO1","AO2","AO3"]}}
];
const REVISE_TASKS=[
{k:"zoom",h:"Zoom in",t:"Choose one word in your quotation and give it a sentence of its own: what does that word suggest, and why that word and not another?"},
{k:"second",h:"A second reading",t:"Add a sentence that begins ‘Alternatively,’ or ‘However, it could also suggest …’ and offers a different reading of the same line."},
{k:"verbs",h:"Sharper verbs",t:"Swap every ‘shows’ for a more exact verb: suggests, exposes, undercuts, softens, insists, hints."},
{k:"context",h:"Context that matters",t:"Add one piece of context that changes how a line reads. Ask: so what does that make the line mean?"},
{k:"link",h:"Link to the whole play",t:"Add a sentence that links this moment to an earlier or later one, with a short quotation from it."},
{k:"cut",h:"Cut it down",t:"Cut ten words that do nothing. Look first at sentences that retell the story."}
];
/* the scan words (AO check): a scan for evidence of each objective, not a mark */
const AOCHECK={
 hedge:["may","might","could","suggests","suggest","perhaps","possibly","seems","one reading","arguably","implies","appears"],
 method:["the word","the phrase","the verb","adjective","adverb","noun","modal","pronoun","simile","metaphor","symbol","stage direction","staging","lighting","doorbell","dash","full stop","short sentence","repeats","repetition","repeated","list of three","tone","contrast","irony","structure"],
 effect:["suggests","suggesting","shows","showing","implies","conveys","creates","emphasises","reveals","means","reminds","hints","exposes","undercuts"],
 context:["1912","1914","1918","1939","1945","1946","Edwardian","Victorian","Titanic","world war","two wars","welfare","National Health","Labour government","Labour Party","capitalis","socialis","suffrage","the vote","trade union","class system","social class","upper class","upper-class","middle class","middle-class","working class","working-class","at the time","in those days"],
 link:["later","earlier","whereas","similarly","in contrast","however","by the end","at the start","compare","echoes"]
};
