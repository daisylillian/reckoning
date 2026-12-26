/* Arcs and the map. ARCS: how far each person accepts responsibility at five points in the evening (0 to 10), as a reading and not a measurement.
   RELATIONS: who is tied to whom, and how. Quotations in « » must be exact bank fragments. */
const ARC_STOPS=["The start of the play","The end of Act 1","The end of Act 2","After the Inspector leaves","The last telephone call"];
const ARCS=[
{who:"sheila",label:"Sheila",pts:[
 {v:1,why:"She is «very pleased with life and rather excited». Nothing has asked anything of her yet."},
 {v:5,why:"She protests that the girls are people, then learns her own part, and runs out of the room."},
 {v:7,why:"She returns the ring and warns the others about what the Inspector knows."},
 {v:9,why:"She and Eric stand against their parents, and she says «It frightens me the way you talk.»"},
 {v:9,why:"Her «No, not yet. It’s too soon. I must think.» keeps the change open: she has not forgotten."}]},
{who:"eric",label:"Eric",pts:[
 {v:1,why:"He is «not quite at ease, half shy, half assertive». He argues with his father, but not about himself."},
 {v:1,why:"He is uneasy, and he asks to go to bed. He says nothing about his own part."},
 {v:2,why:"He walks in distressed at the end of the act, and his part is about to be told."},
 {v:8,why:"He gives his own account and says «the girl’s dead and we all helped to kill her – and that’s what matters»."},
 {v:8,why:"He stands with Sheila against the family’s relief."}]},
{who:"gerald",label:"Gerald",pts:[
 {v:1,why:"He is «the easy well-bred young man-about-town»: charming, and sure of his place."},
 {v:2,why:"He admits to Sheila that he knew Daisy Renton, but asks her to hide it from the Inspector."},
 {v:5,why:"He tells his story and is visibly moved, but he casts himself as the rescuer."},
 {v:2,why:"He returns with news that no Inspector Goole exists, and he is first to want it all to be over."},
 {v:2,why:"He is ready to say «Everything’s all right now, Sheila.»"}]},
{who:"birling",label:"Mr Birling",pts:[
 {v:0,why:"He explains that «a man has to mind his own business and look after himself and his own»."},
 {v:1,why:"He is rattled that his sacking of Eva is a subject, and says «I can’t accept any responsibility.»"},
 {v:1,why:"He worries about the scandal and what it might cost him."},
 {v:0,why:"He is relieved. He says the family has been tricked."},
 {v:1,why:"The last call frightens him, but the play does not show him changing."}]},
{who:"sybil",label:"Mrs Birling",pts:[
 {v:0,why:"She is «a rather cold woman and her husband’s social superior»."},
 {v:0,why:"She is sure of her own good judgement."},
 {v:1,why:"She tells the Inspector «I accept no blame for it at all.» and condemns the father of the child before she knows it is Eric."},
 {v:0,why:"She recovers her certainty as soon as the Inspector is doubted."},
 {v:1,why:"The last call shakes her, but the play does not show her changing."}]}
];
const RELATIONS=[
{a:"birling",b:"sybil",kind:"family",label:"Husband and wife",note:"She is «her husband’s social superior». The marriage is part of how the family sees its own status."},
{a:"birling",b:"sheila",kind:"family",label:"Father and daughter",note:"He is proud of her engagement, because it joins his firm to the Crofts."},
{a:"birling",b:"eric",kind:"family",label:"Father and son",note:"Eric says «you’re not the kind of father a chap could go to when he’s in trouble»."},
{a:"sybil",b:"sheila",kind:"family",label:"Mother and daughter",note:"They are foils: the mother holds to her certainty, the daughter learns to question."},
{a:"sybil",b:"eric",kind:"family",label:"Mother and son",note:"Sybil condemns the father of the child before she knows it is her own son."},
{a:"sheila",b:"eric",kind:"family",label:"Sister and brother",note:"They stand together against their parents in Act 3."},
{a:"sheila",b:"gerald",kind:"romance",label:"Engaged",note:"The engagement is what the dinner celebrates. Sheila returns the ring in Act 2."},
{a:"gerald",b:"birling",kind:"power",label:"Two firms, one marriage",note:"The engagement ties the larger Crofts firm to Birling and Co."},
{a:"birling",b:"eva",kind:"harm",label:"Sacked her",note:"September 1910: she helped to lead a strike for higher pay and was dismissed."},
{a:"sheila",b:"eva",kind:"harm",label:"Had her dismissed",note:"January 1911: Sheila’s jealous complaint at Milwards cost Eva her second job."},
{a:"gerald",b:"eva",kind:"harm",label:"Kept her, then left",note:"As Daisy Renton she was rescued by Gerald, who ended the affair and left on business."},
{a:"eric",b:"eva",kind:"harm",label:"The father of her child",note:"Eric’s part comes out in Act 3: she asked the charity for help while pregnant with his child."},
{a:"sybil",b:"eva",kind:"harm",label:"Refused her help",note:"Spring 1912: Sybil used her influence on the charity committee to turn her away."},
{a:"inspector",b:"birling",kind:"inquiry",label:"Questions him first",note:"One person at a time: Birling is the first link in the chain."},
{a:"inspector",b:"sheila",kind:"inquiry",label:"Questions her second",note:"He lets her tell her own part."},
{a:"inspector",b:"gerald",kind:"inquiry",label:"Questions him third",note:"Sheila presses Gerald, and the Inspector lets him tell his own story."},
{a:"inspector",b:"sybil",kind:"inquiry",label:"Questions her fourth",note:"He waits, and lets her condemn herself."},
{a:"inspector",b:"eric",kind:"inquiry",label:"Questions him last",note:"Eric arrives at the end of Act 2 and tells his part in Act 3."},
{a:"edna",b:"sybil",kind:"service",label:"Serves",note:"Edna clears the glasses and announces the Inspector: «Please, sir, an inspector’s called.»"},
{a:"edna",b:"inspector",kind:"service",label:"Announces him",note:"The first outsider the family meets is through the person they do not see."}
];
