/* SAMPLE CONTENT: game data. Shape: docs/CONTENT-SCHEMA.md. */
const WHOSAID=["q01","q02","q03"];
const ORDER={prompt:"Put Eva Smith’s story in the order it happened.",items:[1,2]};
const LEDGER={intro:"How responsible is each person? Slide, then read two ways of seeing it.",
 rows:[{who:"birling",prompt:"He sacked her for asking for a pay rise."},{who:"sheila",prompt:"She had her sacked from a shop out of jealousy."}],
 readings:[{label:"One reading",text:"Each person did something that counts, so each carries a share."},{label:"Another reading",text:"The Inspector says responsibility cannot be divided up: it belongs to all of us."}]};
const INTERROGATE=[{qid:"q02",ask:"You say a man minds his own business. Whose business is a girl you sack?",model:"Birling’s “mind his own business” shuts out Eva: the Inspector’s question exposes the gap between his creed and its cost."}];
const TRUEFALSE=[{s:"The Inspector is revealed to be a police inspector at the end of Act 3.",a:false,why:"The family finds out that no inspector of that name exists."},{s:"Birling says the Titanic is unsinkable.",a:true,why:"He says it in Act 1, which the audience knows is wrong."}];
