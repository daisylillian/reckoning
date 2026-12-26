/* Eva's week (games.week): living on a wage of 22s 6d. Engine: src/features/week.js. All money is in old pence (12d = 1s, 20s = £1).
   The prices are rounded from surveys and price returns of 1910 to 1914 (rents and fuel from a study of Lambeth budgets, food from the
   Board of Trade's price lists), so the page calls them about right, never exact.
   fixed: what cannot be cut. pick: one choice each. events: four are drawn each time; a choice may cost now, or cost a day's pay. */
const WEEK={wage:270,rise:300,weeks:4,day:45,
fixed:[["One room, upstairs",48],["Coal, gas and a candle",30],["Soap, soda and washing",6]],
pick:[
 {id:"food",t:"Food",o:[["Bread, margarine, potatoes, tea",54,"It fills you. It does not do much else."],["The same, with bacon, milk and a few eggs",78,"Plain, and just about enough."],["Meat most days, and enough of it",102,"You feel well. Your purse does not."]]},
 {id:"wear",t:"Boots and clothes",o:[["Mend what you have",3,"Thread, a patch and a hope that it stays dry."],["Pay into the boot club",12,"Boots by Christmas, if you never miss a week."],["Boot club and something towards a coat",24,"A shop would look twice at you. In a good way."]]},
 {id:"sick",t:"If you are ill",o:[["Risk it",0,"National Insurance does not begin until July 1912."],["Pay into a doctor’s club",6,"The doctor will come, and will not send a bill."]]},
 {id:"live",t:"Everything else",o:[["Walk to work, stay in",0,"It costs nothing. So does looking at the wall."],["Trams when it rains, and a stamp for a letter",12,"You keep one friend."],["Trams, a newspaper, and the gallery at the Palace on Saturday",24,"An evening of being nobody’s worker."]]}],
events:[
 {t:"Your left boot lets in the rain.",o:[["Have it soled",30,"Dry feet. It hurts to hand the money over."],["Line it with newspaper",0,"It lasts until Thursday. You catch a chill and lose a day’s pay.","day"]],skip:["wear",1,"The boot club pays. You have new soles by Saturday."]},
 {t:"A belt snaps in the machine shop, and everyone is sent home for a day.",o:[["There is nothing to decide",0,"No work, no wage. Nobody asks you whether that is fair.","day"]]},
 {t:"You have had a cough for a week and it is getting worse.",o:[["See the doctor",30,"A bottle of something brown. It helps."],["Wait and see",0,"You wait. You lose a day’s pay in bed.","day"]],skip:["sick",1,"The doctor’s club pays. He comes, and leaves a bottle of something brown."]},
 {t:"The girl in the next room has lost her place. She asks to borrow a shilling.",o:[["Lend it",12,"She says that she will pay it back. You both know how hard that will be."],["Say that you cannot",0,"It is true. It does not feel like an answer."]]},
 {t:"One of the girls on your bench is getting married. The tin comes round.",o:[["Put in sixpence",6,"She cries, in a good way."],["Put in a penny, quickly",1,"You make sure that it clinks."]]},
 {t:"It turns cold. You need another hundredweight of coal.",o:[["Buy it",18,"You are warm, and slightly ashamed of how pleased you are."],["Go to bed at seven",0,"You wear your coat. It is a long night."]]},
 {t:"There is a blouse in the window at Milwards.",o:[["Go in and buy it",59,"It is lovely. It is also most of a week’s food."],["Look, and walk on",0,"Looking is free. The assistant smiles at you."]]},
 {t:"Bread goes up a halfpenny, and so does nearly everything else.",o:[["Pay it",6,"Nobody at the works mentions raising your wage to match."]]}],
/* what the play says happens next */
after:{t:"Then you ask for twenty-five shillings",
 p:["The rise that Eva and the others asked for was half a crown a week. Birling refused it, the strike failed, and she was dismissed.",
    "There was no unemployment pay. In the play she is out of work for two months before Milwards takes her on, and she has no family to go home to."]},
q:["q24","q25","q22"],
use:"The rise Eva asks for is only half a crown a week, so when Birling says that the workers would soon be asking for the earth, Priestley lets us measure his words against the sum.",
push:"Plenty of women earned less than 22s 6d in 1912, and Birling says that he paid the usual rate. Does that help his case? Or does it make Priestley’s point about a whole system, and not one mean employer?"};
