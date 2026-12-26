/* One girl or five? (games.photo): the case that Gerald makes in Act 3, taken apart. Engine: src/features/photo.js.
   PHOTO.links: one for each of the five, in the order they are questioned. how: "photo" (was shown the photograph), "name" (heard a name) or
   "told" (was only told her story); name: what is written under the photograph when there are five; why: what happens on stage. PHOTO.proof: what the family can and cannot be sure of just before the last
   telephone call; sure: true or false. PHOTO.views: the two ways of looking at it, each with a line from the bank. */
const PHOTO={
ways:{photo:["He or she was shown the photograph","photograph"],name:["He or she heard a name","a name"],told:["He or she was only told her story","her story"]},
links:[
 {who:"birling",how:"photo",name:"at the works",why:"The Inspector shows him the photograph, and he remembers sacking Eva Smith. Gerald and Eric ask to look, and are not allowed to."},
 {who:"sheila",how:"photo",name:"at Milwards",why:"She looks at the photograph and runs out. Nobody else in the room sees which photograph it was."},
 {who:"gerald",how:"name",name:"Daisy Renton",why:"He gives himself away when he hears the name Daisy Renton. He is never shown a photograph."},
 {who:"sybil",how:"photo",name:"at the committee",why:"She says that she does not recognise the photograph. Later she admits that the young woman came to her committee and called herself Mrs Birling."},
 {who:"eric",how:"told",name:"in Eric’s story",why:"He comes in to find that they already know. He is not shown a photograph, and he does not ask for one."}],
proof:[
 {t:"There is no Inspector Goole on the Brumley force.",sure:true,why:"Gerald asks a police sergeant, and Birling telephones the Chief Constable."},
 {t:"All five of them met the same young woman.",sure:false,why:"Three of them were shown a photograph, one at a time. It might have been the same one each time, and it might not."},
 {t:"She kept a diary.",sure:false,why:"The Inspector says so. Nobody else in the house sees it."},
 {t:"Each of them did what they have admitted to.",sure:true,why:"They said so themselves. No telephone call can change that."},
 {t:"No young woman has died in the infirmary that day.",sure:true,why:"Gerald telephones and asks. A few minutes later the telephone rings again."},
 {t:"The whole evening was a trick.",sure:false,why:"Birling and Gerald decide that it was. The play never says who the Inspector is, or how he knew."}],
views:[
 {k:"five",label:"Five girls",who:"gerald",q:"q60",text:"Gerald takes the story apart. If there were five girls, then perhaps nobody died, and each of them did only one small thing. He sounds like a good detective.",so:"One reading: he has solved the wrong case. He proves that they might not have shared a victim, and stops asking what he did to Daisy Renton."},
 {k:"one",label:"It makes no difference",who:"eric",q:"q49",text:"Eric and Sheila do not argue about the photograph. They are talking about what they did, and that has not changed.",so:"One reading: Priestley leaves the puzzle open so that we have to choose what to care about. The Inspector has already said that there are «millions» like her."}],
ask:"Does it matter whether there was one girl? Answer with a line from Act 3.",
start:"It matters less than Gerald thinks, because …",
push:"The audience could leave arguing about who the Inspector was. How does the last telephone call pull them back to the family?",
use:"In an essay: Gerald looks for a mistake in the evidence, whereas Sheila looks at what the evidence shows about them. Priestley uses the difference to test who has really changed."
};
