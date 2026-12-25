/* SCENES: a line under each lit picture (src/art/46-scenes.js), by person id or theme letter: where we are, and one thing to
   notice. Shown on People and Themes pages. No quotations here, so nothing to check against the bank. */
const SCENES={
birling:"His office at the works. The strike is outside the window and the money is on the desk. Which one is he looking at?",
sybil:"The charity committee, sitting. One chair faces them, and it is empty. Who has the power in this room, and how can you tell?",
sheila:"Milwards. Sheila looks in the glass; the shop assistant is only an outline. Who does Sheila see?",
gerald:"The bar at the Palace. Two glasses, one of them hers. He tells it as a rescue: what else could it be called?",
eric:"His father’s office after dark. The money he takes is meant to help. Does that change what he has done?",
inspector:"He has not come in yet, and the light has already changed. Notice who stands together, and who stands alone.",
eva:"A lodging room with nobody in it. We never meet her. What do her things tell you, and why does Priestley leave us only those?",
edna:"Below stairs. A bell rings and she goes up. The family hardly speak to her: how much do you think she hears?",
R:"One thread runs through every hand and ends at an empty chair. Take any one person away: does the line still hold?",
C:"One house, three floors, and the light runs out on the way down. Who is holding up whom?",
W:"Three windows of one shop, each with a ticket. Who decides what each woman is worth?",
Y:"Two on the stairs, going up to the light. Two who have turned back to the fire. Which of them has to live in 1945?",
H:"From the street it is a handsome house. From the side it is paint and props, and somebody has to hold the rope."};
/* the act that gives a scene away: hidden until then while First reading is on */
const SCENE_ACT={gerald:2,sybil:2,eric:3};
