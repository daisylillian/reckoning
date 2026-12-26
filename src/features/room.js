/* ================= THE ROOM ANSWERS THE PAGE =================
   The drawing room at the top of every page puts one thing on the dinner table for the page you are on: the ring for Sheila, a paper for the
   Exam room. The picture moves in on it: on
   the table, on the doorway for the Inspector and for Edna, on the telephone at the end of the play. html[data-room] names the thing; the drawings
   are TB in src/art/30-prints.js, the light and the movement zz-99a-room.css. It is a
   picture for the eye only: nothing on the page depends on it, and a tap on the thing says what it is. */
const ROOM_WHO={sheila:"ring",birling:"cigar",sybil:"minutes",eric:"whisky",gerald:"keys",inspector:"man",eva:"diary",edna:"edna"};
const ROOM_VIEW={kind:"phone",exam:"paper",pastq:"paper",decode:"paper",models:"paper",day:"paper",write:"paper",steps:"paper",games:"cards",context:"news",quotes:"glass",trace:"glass",classroom:"bell",edna:"edna"};
const ROOM_SAY={
 ring:"Sheila’s engagement ring. She gives it back in Act 2 and will not take it again in Act 3.",
 cigar:"A cigar. Mr Birling hands them round after dinner, while he explains the world.",
 minutes:"A minute book, as Mrs Birling’s committee would have kept. They turned Eva away two weeks before this evening.",
 whisky:"Whisky. In Act 3 the Inspector tells Mr Birling to let Eric have one.",
 keys:"The keys to Charlie Brunswick’s rooms, where Gerald let Daisy stay.",
 diary:"A diary. The Inspector says Eva kept one, but nobody else in the room sees it.",
 paper:"An exam paper and a pen. There is no copy of the play beside them.",
 cards:"A pack of cards. Choose a game below.",
 news:"The evening paper. Everything in it matters more to the audience than to the Birlings.",
 glass:"A magnifying glass. Tap any line on the page to look closer.",
 bell:"A handbell, for getting a class’s attention."};
function roomOf(r){return r.v==="person"?ROOM_WHO[r.a]:r.v==="act"&&r.a==="end"?"phone":r.v==="trace"&&r.a==="person"&&ROOM_WHO[r.b]?ROOM_WHO[r.b]:ROOM_VIEW[r.v]}
function roomSet(r){const k=roomOf(r)||"";if((R.dataset.room||"")===k)return;if(k)R.dataset.room=k;else delete R.dataset.room}
ACT.roomSay=()=>{const t=ROOM_SAY[R.dataset.room];if(t)toast(t)};
