/* TEST FIXTURE: one secret for every mechanic (the mechanic ids the real content uses, and the older forms the engine still reads). Not site content. */
const EDNA=[
{id:"t1",riddle:"Say it.",how:"type",arg:"unsinkable",hint:"A word.",reveal:"Typed."},
{id:"t2",riddle:"Say two words.",how:"type",arg:"one body",hint:"Two words.",reveal:"Typed with a space."},
{id:"bell",riddle:"Ring.",how:"bell3",arg:"3",hint:"The bell.",reveal:"Rung."},
{id:"ring",riddle:"Return it.",how:"ring-return",arg:"",hint:"A ring.",reveal:"Returned."},
{id:"photo",riddle:"Show it.",how:"photo-each",arg:"5",hint:"A photograph.",reveal:"Shown."},
{id:"corner",riddle:"Wait for her.",how:"edna-corner",arg:"",hint:"A corner.",reveal:"Edna looked in."},
{id:"lamp",riddle:"Tap the lamp.",how:"dim",arg:"",hint:"A lamp.",reveal:"It dimmed."},
{id:"morning",riddle:"Switch it on, then off.",how:"morning",arg:"",hint:"Settings.",reveal:"Morning."},
{id:"hold",riddle:"Hold the frame.",how:"hold-eva",arg:"",hint:"Hold.",reveal:"Held."},
{id:"props",riddle:"Tap the objects.",how:"props-all",arg:"6",hint:"Objects.",reveal:"Tapped them all."},
{id:"tap",riddle:"Tap the port.",how:"tap:prop.birling",reveal:"Tapped."},
{id:"visit",riddle:"Go to the context page.",how:"visit:context",reveal:"Visited."},
{id:"look",riddle:"Look closer at q01.",how:"look:q01",qid:"q01",reveal:"Looked."},
{id:"konami",riddle:"Up, up, down, down.",how:"konami",arg:"",hint:"The keyboard.",reveal:"They bowed."},
{id:"phone",riddle:"Listen.",how:"phone-last",arg:"",hint:"The telephone.",reveal:"The telephone rang."}
];
