const WHOSAID=["q08","q09","q10","q11","q12","q13","q14","q16","q20","q21","q22","q23","q24","q25","q26","q27","q28","q30","q31","q32","q34","q35","q36","q37","q38","q39","q40","q41","q42","q43","q44","q45","q46","q47","q48","q49","q50","q51","q52","q53","q54","q55","q56","q57","q58","q59","q60","q61"];

const WHOSAID_HINTS={
q08:"A toast that sounds like a set of accounts.",
q10:"Modesty so casual it needs a megaphone.",
q11:"A forecast the audience already knows is wrong.",
q12:"An old-fashioned word for a very big mistake.",
q13:"A creed with a doorbell ready to answer it.",
q16:"Five words from the person who is never asked.",
q20:"The least comfortable sentence in the play.",
q23:"A younger voice pointing at a double standard.",
q26:"A daughter correcting her father’s vocabulary.",
q36:"Sarcasm in a fairy-tale costume.",
q41:"Confident contempt that will turn out to be wrong.",
q43:"A rule that is about to rebound on her family.",
q45:"Slang doing a very bad job of hiding something.",
q48:"A question about a title, asked beside a death.",
q54:"Three sentences that answer a whole creed.",
q58:"Mockery from a man who has relaxed too soon.",
q60:"Relief dressed as reassurance."
};

const ORDER={
note:"Numbers are the order it happened; columns are the order Priestley reveals it. Play both ways.",
happened:["birling","sheila","gerald","eric","sybil"],
revealed:["birling","sheila","gerald","sybil","eric"],
items:[
{id:"birling",label:"Birling sacks Eva",clue:"A strike for 25 shillings, not 22s 6d.",when:"Late September 1910",act:1,qid:"q22"},
{id:"sheila",label:"Sheila has her dismissed from Milwards",clue:"A dress, a smile and a jealous complaint.",when:"Late January 1911",act:1,qid:"q26"},
{id:"gerald",label:"Gerald and Daisy Renton",clue:"The Palace bar, Alderman Meggarty and borrowed rooms.",when:"March to September 1911",act:2,qid:"q34"},
{id:"eric",label:"Eric and Eva",clue:"A drunken first visit, a pregnancy and stolen money.",when:"November 1911 onwards",act:3,qid:"q45"},
{id:"sybil",label:"Sybil’s committee refuses help",clue:"An applicant who called herself Mrs Birling.",when:"Spring 1912, about two weeks before the dinner",act:2,qid:"q41"}],
why:"Numbers 4 and 5 swap places on stage. Priestley reveals Sybil before Eric so that she can condemn the father of the child before she knows who he is. Eric can then walk in as the cliffhanger at the end of Act 2, and give his own account in Act 3. The order of telling is a dramatic choice, not the order things happened."};

const LEDGER=[
{id:"birling",who:"Arthur Birling",did:"Sacked Eva for leading a strike over pay.",power:"Employer: wages, jobs, references.",
prompts:["Could he have said yes to the pay demand? What would it have cost him?","Was the harm foreseeable?","How does he respond afterwards: guilt, defence, or fear of scandal?"],
rv:[
{label:"One reading: a straightforward exploiter",text:"He used economic power to punish a worker for asking, and called it duty."},
{label:"Another reading: a man of his time",text:"Employers often acted like this, which makes his guilt systemic as well as personal. That does not make him innocent."}],
share:"A decision about money for him, about survival for her."},
{id:"sheila",who:"Sheila Birling",did:"Had Eva dismissed from Milwards after a jealous complaint.",power:"Customer: a shop’s goodwill rested on people like her.",
prompts:["Was it a moment of temper or a pattern?","Did she understand what her complaint would cost?","What does she do next?"],
rv:[
{label:"One reading: petty cruelty with a heavy price",text:"A small, spiteful act cost Eva her living, and the play wants us to see how far apart those are."},
{label:"Another reading: guilt that she is willing to feel",text:"What separates her is her response. She admits, and keeps admitting after the Inspector has gone."}],
share:"A harm of insecurity and status, not of calculation."},
{id:"gerald",who:"Gerald Croft",did:"Rescued Daisy Renton from Meggarty, then kept her as his mistress and ended it when it suited him.",power:"Money, rooms, discretion, and the ability to leave.",
prompts:["Which of his acts were help and which were exploitation?","Could she say no to him freely?","How does he talk about it, and who is the hero of his story?"],
rv:[
{label:"One reading: kindness that cannot be separated from power",text:"His generosity was real and so was the dependence it created."},
{label:"Another reading: a rescuer who needs the story",text:"He tells it as a rescue, which protects his picture of himself, and Sheila’s sarcasm exposes it."}],
share:"Care and use together, in an unequal relationship."},
{id:"eric",who:"Eric Birling",did:"Forced his way into Eva’s lodgings while drunk, made her pregnant and stole from the firm to support her.",power:"A man’s power over a woman alone; the family firm’s money.",
prompts:["What does his euphemism hide?","What does it mean that Eva refused his stolen money?","Is his remorse about her or about his parents?"],
rv:[
{label:"One reading: genuine remorse after grave harm",text:"He holds to the lesson when the Inspector is gone. That matters, and does not undo what he did."},
{label:"Another reading: remorse mixed with blame",text:"His anger at his parents may shelter him from himself. Both can be true."}],
share:"Intimate and coercive. Not equivalent to Sheila’s harm."},
{id:"sybil",who:"Sybil Birling",did:"Used her committee’s influence to refuse help to a pregnant applicant who had used the name Mrs Birling.",power:"Charity chair: whether an applicant gets help.",
prompts:["What was she judging: need, or manners?","What does she say about the father, and why does it matter?","Could she have chosen differently, and what stopped her?"],
rv:[
{label:"One reading: prejudice with a procedure",text:"She let class contempt shape a decision about someone in desperate need."},
{label:"Another reading: authority in a narrow space",text:"A woman of her rank was given only this kind of power, and she guards it. That is context, not excuse."}],
share:"Deciding, on behalf of an institution, who deserves help."}
];

const INTERROGATE=[
{qid:"q13",ask:"Mr Birling, you say “a man has to mind his own business”. Who, exactly, counts as “his own”?",model:"His own means his family, his firm and his reputation: a short circle. The word ‘own’ appears again and again, so the circle tightens while the doorbell rings outside it."},
{qid:"q11",ask:"You said the ship was “unsinkable, absolutely unsinkable”. How did that confidence feel at the time?",model:"Certain, which is the problem. ‘Absolutely’ stacks an extreme on an extreme. The audience knows the Titanic sank, so Priestley makes his certainty a reason not to trust him on other things."},
{qid:"q22",ask:"You called it “my duty to keep labour costs down”. Whose duty, and to whom?",model:"His duty to himself and his firm. ‘Duty’ borrows a moral word for a money decision, and ‘labour costs’ turns Eva into a figure. The Inspector’s question exposes how little the phrase thinks of her."},
{qid:"q26",ask:"Miss Birling, you said “these girls aren’t cheap labour – they’re people”. Why did you say it, and what did it cost you?",model:"It came out of instinct: the dash separates his phrase from mine. It cost me nothing to say, and minutes later I learn I did the same thing to Eva."},
{qid:"q36",ask:"Miss Birling, you called Mr Croft “the wonderful Fairy Prince”. What were you doing with that phrase?",model:"I was exposing the story he tells about himself. A fairy prince saves a helpless girl; it flatters him and leaves out what he gained. Sarcasm let me say it without shouting."},
{qid:"q35",ask:"Mr Croft, you say you did not “install her there so that I could make love to her”. Why “install”?",model:"It is a word for fittings, and it shows how I treated her: arranged, placed where I could manage her. I meant it kindly, which does not change what the word reveals."},
{qid:"q41",ask:"Mrs Birling, you said, “As if a girl of that sort would ever refuse money!” What did you know about that girl?",model:"Nothing that I had checked. I filed her under a category. The audience learns she did refuse money, so my certainty about “that sort” was ignorance dressed as principle."},
{qid:"q43",ask:"You told that girl to “Go and look for the father of the child.” Are you sure you want him found?",model:"I was sure, because I assumed he belonged to another class. My own rule was sound, and it is the rule that condemns my son. The Inspector let me say it before I knew."},
{qid:"q45",ask:"Mr Birling, your son says “a chap easily turns nasty”. What does that phrase do to what he is describing?",model:"It softens it: ‘nasty’ is a child’s word and ‘a chap’ makes it a type. A threat is made to sound like bad manners, which is exactly what the Inspector will not allow."},
{qid:"q47",ask:"Eric, you told your father he was not “the kind of father a chap could go to”. What did you mean?",model:"That honesty was not safe in this house. It is also partly a way of putting blame somewhere else, and the play lets both be true."},
{qid:"q50",ask:"Mr Birling, you offered money. Why did I say it was “the wrong time”?",model:"Because help offered after a death is not help; it is payment for silence. The right time was when she asked for a rise, or later when a charity might have helped."},
{qid:"q54",ask:"I said “We are members of one body.” Why a body, and not a team or a town?",model:"A body cannot lose a part without hurting itself. It makes interdependence a fact, not a choice, and answers Birling’s ‘his own’ with a picture of something that cannot be divided."},
{qid:"q55",ask:"I warned of “fire and blood and anguish”. Why three nouns joined by ‘and’?",model:"The repeated ‘and’ is polysyndeton: each word lands separately like a drum beat. It sounds prophetic, and after two world wars the 1945 audience hears the list as history."},
{qid:"q59",ask:"Miss Birling, why did you say “No, not yet”?",model:"Because the ring would put everything back as it was. ‘Not yet’ means I am not rejecting him for ever; I am refusing to pretend nothing has changed."},
{qid:"q60",ask:"Mr Croft, you said “Everything’s all right now”. What had changed?",model:"Only the fear. Nothing about what was done had changed, which is why his reassurance sounds like relief wearing the clothes of comfort."}
];

const TRUEFALSE=[
{s:"Eva Smith appears on stage at some point in the play.",a:false,why:"She never appears. We only hear other people’s versions of her, and a letter and “a sort of diary” the Inspector mentions."},
{s:"Sheila gets Eva dismissed from Birling’s factory.",a:false,why:"Birling sacks her from his works. Sheila has her dismissed from Milwards, the shop."},
{s:"Eva’s strike was for a pay rise from 22s 6d to 25 shillings a week.",a:true,why:"These are the figures in the account of the strike."},
{s:"The Inspector shows Gerald the photograph.",a:false,why:"Gerald is not shown it, and neither is Eric. Photographs are shown selectively, and the others cannot check whether any two are the same."},
{s:"Sheila gives the ring back to Gerald in Act 2.",a:true,why:"She returns it after his confession, and in Act 3 refuses to take it back at once."},
{s:"Sybil’s committee refused a woman who had called herself Mrs Birling.",a:true,why:"She treated the name as an affront and let dislike affect the decision."},
{s:"Eva accepted Eric’s stolen money for as long as she needed it.",a:false,why:"When she learned the money was stolen, she refused further payments."},
{s:"The doorbell rings in the middle of Birling’s speech about looking after yourself.",a:true,why:"The sound cue answers his creed with an action."},
{s:"The Titanic sank in the same spring in which the play is set.",a:true,why:"It sailed on 10 April 1912 and sank on 15 April."},
{s:"Women had the vote in the UK in 1912.",a:false,why:"Some women over 30 gained it in 1918, and equal terms with men came in 1928."},
{s:"The NHS was already running when the play was first staged in London.",a:false,why:"The first London staging was in October 1946. The NHS began on 5 July 1948."},
{s:"The play was first performed in London.",a:false,why:"It was first staged in the Soviet Union in 1945, then at the New Theatre, London, in October 1946."},
{s:"Priestley was a member of the Labour Party.",a:false,why:"The Priestley Society says he was not. He was the first chairman of Common Wealth in 1942."},
{s:"The hospital check proves no girl died.",a:false,why:"It denies a recent matching death. The final call reports a new one. Neither proves the Inspector’s nature."},
{s:"The final telephone call proves the Inspector was a ghost.",a:false,why:"It reports a new death and a coming inquiry. The play leaves identity and cause open."},
{s:"Gerald only exploits Daisy Renton.",a:false,why:"He protects and supports her, while also controlling the resources and ending the affair on his terms."},
{s:"Sheila and Eric both harmed Eva, and their harms were the same kind.",a:false,why:"Sheila’s was a vindictive complaint; Eric’s was intimate and coercive. Their changes are not moral equivalents."},
{s:"Birling is a former Lord Mayor and a magistrate.",a:true,why:"He is proud of civic office, which makes his refusal of civic obligation sharper."},
{s:"Priestley wrote the play in 1912.",a:false,why:"It is set in 1912. Priestley dates the writing to 1944 to 1945."},
{s:"Sybil is socially above Arthur by upbringing.",a:true,why:"The stage direction calls her “a rather cold woman and her husband’s social superior”."},
{s:"The play ends with a second inspector arriving and questioning the family.",a:false,why:"The curtain falls on the news that an inspector is on his way. We do not see the questioning."},
{s:"Edna announces the Inspector.",a:true,why:"Her “Please, sir, an inspector’s called” opens the reckoning."},
{s:"Eva has no agency in the story.",a:false,why:"She strikes, changes her name, refuses stolen money and approaches a charity. Calling her only helpless ignores these."},
{s:"The Inspector’s identity is explained by the end.",a:false,why:"The play never settles whether he is a police officer, impostor, supernatural visitor or conscience."}
];
