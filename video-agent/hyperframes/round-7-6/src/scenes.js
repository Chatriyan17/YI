// The running order. The doors, the titles, the button are the same in every round; everything else is this round's own.
import { room } from "./room.js";
import { hook } from "./a-hook.js";
import { intro } from "./b-doors.js";
import { titles } from "./c-titles.js";
import { keys } from "./d-keys.js";
import { one } from "./e-clock.js";
import { ideas } from "./f-ideas.js";
import { crash } from "./g-crash.js";

export const SCENES = [room, hook, intro, titles, keys, one, ideas, crash];
