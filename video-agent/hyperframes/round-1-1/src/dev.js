// Development only: draw any film time at any size.
import { Stage } from "./lib.js";
import { makeFilm } from "./film.js";
const film = makeFilm(new Stage(document.getElementById("world"), window.PR || 0.5), { platform: window.PLATFORM });
window.shot = (t, blur) => film.draw(t, blur);
window.ready = 1;
