/* Edna’s list. Each secret: id, riddle (what the pupil reads), how (mechanic id), arg (parameter for the mechanic), hint, qid (optional bank quote), reveal (what the pupil learns).
   Mechanic ids used here:
   type          pupil types arg (case-insensitive, spaces ignored) into the secrets box
   bell3         tap the doorbell icon three times
   ring-return   give back the ring (drag or tap the ring on Sheila’s mount)
   photo-each    show the photograph to each of the five family members; the page keeps count
   phone-last    the telephone rings only when every other secret has been found
   edna-corner  Edna appears briefly in a corner of a page; tap her
   flicker       tap the lamp: the lighting flickers pink to harder
   morning       switch the Morning toggle on and off
   hold-eva      press and hold Eva’s empty oval mount
   props-all     tap each character’s prop once */
const EDNA=[
{id:"s01",riddle:"Say the word that made an iceberg laugh. Two words, one repeated for emphasis.",how:"type",arg:"unsinkable",hint:"Birling says it twice, in an after-dinner speech.",qid:"q11",
reveal:"“unsinkable, absolutely unsinkable”: look at the second word. The word “absolutely” piles an extreme on an extreme, which is hyperbole by repetition. It is dramatic irony because the audience knows the ship sank within days of sailing."},
{id:"s02",riddle:"Type the name that sounds like something that goes bump in the night.",how:"type",arg:"goole",hint:"Say it out loud, then say ‘ghoul’.",qid:"q18",
reveal:"Goole sounds like ghoul. That sound association is suggestive, not proof, and your notes warn against treating it as evidence of a supernatural visitor. The play never settles whether he is a police officer, impostor, ghost or conscience."},
{id:"s03",riddle:"Where did it all happen? Type the town Priestley made up.",how:"type",arg:"brumley",hint:"Industrial, fictional, and probably borrowed from somewhere with wool.",
reveal:"Brumley is fictional, but Bradford’s industrial life helped shape Priestley’s imagination. His own background was in the wool trade, so the factory in the play had a real place to come from."},
{id:"s04",riddle:"Type the shop where a dress, a smile and one complaint ended a job.",how:"type",arg:"milwards",hint:"Eva worked here after the factory.",qid:"q32",
reveal:"At Milwards, Sheila’s jealous complaint cost Eva her place in January 1911. Sheila’s account shows insecurity turning into aggression through consumer power. Her promise “I’ll never, never do it again to anybody” follows it."},
{id:"s05",riddle:"Type the ship Birling bet his reputation on.",how:"type",arg:"titanic",hint:"It sailed on 10 April 1912.",qid:"q11",
reveal:"The Titanic sank on 15 April 1912, five days after sailing, in the same spring as the play. The boast belongs to Arthur as a character, not to everyone. Use it to show his certainty is unreliable, not to say a single fact disproves all his ideas."},
{id:"s06",riddle:"Type the drink Birling is passing round in the opening stage directions.",how:"type",arg:"port",hint:"It comes in a decanter, with cigars.",
reveal:"Port, champagne and cigars are the opening ritual of abundance and prestige. The decanter matters because handling it later can disclose a habit (Eric’s) that polite family speech minimises. A prop is evidence if you watch what people do with it."},
{id:"s07",riddle:"Type the two words that make a metaphor about everybody.",how:"type",arg:"one body",hint:"The Inspector says we are members of it.",qid:"q54",
reveal:"“We don’t live alone. We are members of one body.” The metaphor presents interdependence as a fact of life, not a choice. A biblical echo (Romans 12:4 to 5) is a plausible resonance and not a proved source."},
{id:"s08",riddle:"Ring the bell. Then ring it again. And once more.",how:"bell3",arg:"3",hint:"Find the doorbell and give it three sharp taps.",qid:"q15",
reveal:"Priestley asks for one sharp ring that cuts across Birling’s speech about looking after yourself. The doorbell at the start and the telephone at the end are the play’s two audible signals. Both arrive just as a comfortable reading is closing."},
{id:"s09",riddle:"Give back what Gerald gave her.",how:"ring-return",arg:"",hint:"Look for Sheila and something small and gold.",qid:"q59",
reveal:"Sheila returns the ring in Act 2, and in Act 3 refuses to take it back at once: “No, not yet. It’s too soon.” A prop has no single meaning. The ring moves from a prize to a test of whether a social ritual can be restored without any ethical change."},
{id:"s10",riddle:"Show the photograph to all five, and notice who never gets it.",how:"photo-each",arg:"5",hint:"Try all five, even the two the Inspector would never show it to.",qid:"q29",
reveal:"The Inspector controls who sees the photograph, so recognition is staged and cannot be checked. Gerald and Eric are never shown one, which is why the family can later argue about whether there was one woman or several. Do not claim he shows everybody the same picture."},
{id:"s11",riddle:"Find everything else first. Then wait by the phone.",how:"phone-last",arg:"",hint:"It rings only after the rest of Edna’s list is complete.",qid:"q61",
reveal:"The play’s last sound is a telephone: a girl has died and an inspector is on his way. Relief had just arrived, and the call interrupts it. The audience never sees the second inquiry, so the final moral test is left to them."},
{id:"s12",riddle:"Someone is standing in the corner of a page, waiting to be asked. Ask.",how:"edna-corner",arg:"",hint:"She does not say much. Look for a tray.",qid:"q16",
reveal:"“Please, sir, an inspector’s called.” Edna’s polite register shows the household hierarchy in four words, and her verb “called” hides the play’s title. Your notes caution that her silence is not evidence of what she thinks."},
{id:"s13",riddle:"Tap the lamp. See what the Inspector does to a room.",how:"flicker",arg:"",hint:"The light is not meant to stay flattering.",qid:"q17",
reveal:"The stage direction asks for “pink and intimate” light, then “brighter and harder” when the Inspector arrives. Priestley prescribes the change, but directors realise it differently, and the 1946 London production reportedly kept the lighting more naturalistic."},
{id:"s14",riddle:"Try to find the morning after. How many evenings does this play have?",how:"morning",arg:"",hint:"Switch Morning on, then off again.",
reveal:"One. The play is one evening in one room, with earlier events told, not acted out: no flashbacks. That compression keeps the family in the same space as the people who accuse them. Eva’s whole story is reconstructed in an evening."},
{id:"s15",riddle:"She had a new name by the time she met Gerald. Type her first name under it.",how:"type",arg:"daisy",hint:"A flower.",qid:"q33",
reveal:"Act 1 ends on the name Daisy Renton, and Gerald’s reaction gives him away. Why change a name? One reading is that it signals reinvention. Another is that the Inspector describes several women. Your notes warn against treating any etymology as a key."},
{id:"s16",riddle:"Type the name of the Alderman everyone in Brumley respects.",how:"type",arg:"meggarty",hint:"Gerald rescued Daisy from him in the Palace bar.",qid:"q34",
reveal:"Alderman Joe Meggarty is offstage, a man whose civic standing shields his predation. He undermines any equation of local eminence with virtue. It also makes Gerald briefly a rescuer by comparison, which is part of why his story flatters him."},
{id:"s17",riddle:"Type the surname of the friend whose rooms Gerald borrowed.",how:"type",arg:"brunswick",hint:"Charlie.",
reveal:"Charlie Brunswick’s absent rooms show networks and resources that Daisy simply did not have. Gerald’s kindness depended on privilege: a friend’s spare address is a form of power you can lend."},
{id:"s18",riddle:"Type the sum, in shillings a week, that cost her a job.",how:"type",arg:"25",hint:"They wanted it up from 22s 6d.",qid:"q22",
reveal:"The workers asked for 25 shillings, up from 22s 6d: a difference of half a crown (2s 6d) a week. Birling calls refusing it “my duty to keep labour costs down”. Look at how a tiny sum is turned into a matter of principle."},
{id:"s19",riddle:"Type the slang word for a gentleman slightly drunk.",how:"type",arg:"squiffy",hint:"It starts with an S and sounds like a sneeze that went to a party.",qid:"q45",
reveal:"Squiffy is a colloquial understatement. Words like it, and “a chap easily turns nasty”, soften a serious account. Compare the casual register with the conduct described: analysis should not let a euphemism soften what is admitted."},
{id:"s20",riddle:"Type the word Birling uses to wave away war.",how:"type",arg:"fiddlesticks",hint:"It is a nonsense word with an exclamation mark.",qid:"q12",
reveal:"“Fiddlesticks!” is an old-fashioned nonsense word that shrinks a serious fear into something silly. The First World War began in 1914 and the Second in 1939. The triviality of the word and the scale of what it dismisses are the irony."},
{id:"s21",riddle:"Press and hold the empty frame. What does silence look like?",how:"hold-eva",arg:"",hint:"Eva is the only one who never leaves her frame blank by choice.",qid:"q29",
reveal:"Eva never appears onstage. The audience learns of her through the Inspector’s account and through people with reasons to shape it, and her own words reach us only as “a sort of diary”. That absence is a structural choice about who gets to tell a story."},
{id:"s22",riddle:"Type the honour Birling hopes for, and Priestley turned down.",how:"type",arg:"knighthood",hint:"Just one, of course.",qid:"q10",
reveal:"Birling says it casually, “Just a knighthood, of course”, which advertises how much he wants it. Priestley declined a knighthood and a peerage, though he accepted the Order of Merit in 1977. That is a contrast, not proof that Birling is a self-portrait."},
{id:"s23",riddle:"Pick up everything the family holds: ring, glass, hat, photograph, tray, cigar.",how:"props-all",arg:"6",hint:"Tap each character’s object once.",
reveal:"Props in this play carry changing meaning: the ring as prize then test, the photograph as control of recognition, the telephone as an elite check then an outside summons. A prop does not have one permanent meaning regardless of the moment."},
{id:"s24",riddle:"Type what happens to every plan Birling makes once the doorbell rings.",how:"type",arg:"interrupted",hint:"It is the first thing the Inspector does to him.",qid:"q13",
reveal:"Birling’s long sentences about looking after yourself are cut off by the doorbell. Interruption is a method as well as an event: who interrupts whom shows who holds power, and the first interrupter in the play is not a person but a sound."}
];
