/* STAND: where everyone stands (the picture at the top of People). Six points in the evening. x is how far across the room a person is
   (0 to 100) and f which way they face (1 right, -1 left): the closer two people are, the more they agree about Eva. It is a reading, and the
   page says so; the Seating plan game has who is really in the room. A person left out of p is not in the picture; out:1 is out of the room.
   t: one plain sentence on where that person is by now. q: a line that shows it, when there is one. light: pink before the doorbell, hard after.
   look: the person whose place has changed most, chosen when the picture opens. */
const STAND=[
{id:"toast",act:1,light:"pink",title:"Before the doorbell",look:"eric",say:"They are close together, and nobody argues with Birling. Only Eric stands a little apart.",p:{
 sybil:{x:17,f:1,t:"She tells other people how to behave.",q:"q04"},
 birling:{x:28,f:1,t:"He does most of the talking, and nobody stops him.",q:"q13"},
 sheila:{x:40,f:1,t:"She stands with Gerald and is very happy. She asks one small question about last summer.",q:"q09"},
 gerald:{x:49,f:-1,t:"He agrees with Birling about business, and he is welcome here.",q:"q06"},
 eric:{x:65,f:-1,t:"He laughs at the wrong moment, and nobody finds out why.",q:"q07"},
 edna:{x:86,f:-1,t:"She is working while the others celebrate.",q:"q16"}}},
{id:"one",act:1,light:"hard",title:"By the end of Act 1",look:"sheila",say:"Birling and Sheila have been questioned. She has crossed the room, and he has not moved.",p:{
 birling:{x:19,f:1,t:"He says that he did nothing wrong.",q:"q27"},
 sybil:{x:6,f:1,out:1,t:"She is in another room, and has not been asked anything yet."},
 gerald:{x:41,f:1,t:"A name has shaken him. He asks Sheila to keep it from the Inspector.",q:"q33"},
 eric:{x:54,f:-1,t:"He takes the workers’ side against his father. What he did is still hidden.",q:"q23"},
 sheila:{x:66,f:1,t:"She admits what she did, and warns Gerald not to hide anything.",q:"q38"},
 inspector:{x:77,f:-1,t:"He asks one person at a time, and waits for the answer.",q:"q21"}}},
{id:"two",act:2,light:"hard",title:"By the end of Act 2",look:"sybil",say:"Mrs Birling has blamed the father of the child. Now the front door opens, and Eric comes in.",p:{
 birling:{x:16,f:1,t:"He is worried about what the newspapers will say."},
 sybil:{x:30,f:1,t:"She is sure that she is right, until she begins to see whom she has blamed.",q:"q43"},
 sheila:{x:56,f:-1,t:"She has worked it out, and begs her mother to stop.",q:"q37"},
 inspector:{x:70,f:-1,t:"He lets Mrs Birling say it all in her own words.",q:"q28"},
 eric:{x:88,f:-1,t:"He comes home, and everyone turns to look at him."},
 gerald:{x:6,f:-1,out:1,t:"He has told them about Daisy Renton, and has gone out for a walk.",q:"q35"}}},
{id:"speech",act:3,light:"hard",title:"The Inspector’s last speech",look:"gerald",say:"For a moment the whole family is shaken. The Inspector has stopped asking questions, and speaks to all of them at once.",p:{
 birling:{x:25,f:1,t:"He offers money, and is told that it is too late.",q:"q50"},
 sybil:{x:35,f:1,t:"She has broken down. It does not last."},
 eric:{x:47,f:1,t:"He has told the truth about what he did. He is angry with his parents as well as himself.",q:"q47"},
 sheila:{x:57,f:1,t:"She is crying quietly. She has understood him since Act 1."},
 inspector:{x:76,f:-1,t:"He says what he came to say, and then he leaves.",q:"q54"},
 gerald:{x:6,f:-1,out:1,t:"He is still out, so he never hears this speech.",q:"q55"}}},
{id:"trick",act:3,light:"hard",title:"After Gerald comes back",look:"gerald",say:"Gerald has worked out that the Inspector was not a policeman. Three people are delighted, and two are not.",p:{
 birling:{x:17,f:1,t:"He laughs, and makes fun of his children.",q:"q58"},
 sybil:{x:27,f:1,t:"She is proud that she did not give in to the Inspector.",q:"q42"},
 gerald:{x:38,f:-1,t:"He offers the ring again, as if nothing had happened.",q:"q60"},
 sheila:{x:69,f:-1,t:"She will not take the ring. What they did has not changed.",q:"q59"},
 eric:{x:80,f:-1,t:"He agrees with Sheila, and says so to his parents.",q:"q49"}}},
{id:"call",act:3,light:"hard",title:"The last telephone call",look:"birling",say:"The telephone rings. All five are together again, and this time nobody is laughing.",p:{
 birling:{x:27,f:1,t:"He answers the call, and has to tell the others what he heard.",q:"q61"},
 sybil:{x:38,f:-1,t:"She thought that it was over."},
 gerald:{x:49,f:-1,t:"He thought that he had proved it was a trick."},
 eric:{x:60,f:-1,t:"He had told them that it still mattered.",q:"q49"},
 sheila:{x:71,f:-1,t:"She had told them that it was too soon to forget.",q:"q59"}}}
];
