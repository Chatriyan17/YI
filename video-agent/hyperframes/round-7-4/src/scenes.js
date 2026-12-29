// The running order. The things of this round stand in one world (places.js) and are drawn by bridge, rider and so on for the whole film; the camera's
// way through them is in camera.js. The doors, the titles, the scoreboard and the button are the same in every round.
import { bridge } from "./a-bridge.js";
import { rider } from "./b-rider.js";
import { behind } from "./d-city.js";
import { wedding } from "./e-wedding.js";
import { under } from "./f-road.js";
import { ending } from "./g-hat.js";
import { hookEye, cityEye, lateEye } from "./camera.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { verdict } from "./y-verdict.js";
import { button } from "./z-button.js";
import { BOARD, BUTTON } from "./places.js";
import * as O from "./objects.js";
import * as P from "./props.js";

export const SCENES = [
  bridge, rider, behind, wedding, under, ending,
  hookEye, intro, titles, cityEye,
  verdict({ won: [O.pin, P.weddingKeyboard], lost: [O.robot], before: [12, 12], after: [13, 12], x: BOARD[0], z: BOARD[2] }),
  lateEye, button([P.weddingKeyboard, O.pin, O.claude, O.robot, O.chatgpt], { x: BUTTON }),
];
