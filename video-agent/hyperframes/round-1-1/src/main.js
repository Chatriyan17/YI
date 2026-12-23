// Draws the film onto #world for whatever second the renderer asks for. No clock of its own.
import { Stage } from "./lib.js";
import { makeFilm } from "./film.js";
import { toScript } from "./script.js";
const film = makeFilm(new Stage(document.getElementById("world"), 1), true);
const renderAt = (t) => film.draw(toScript(t));
window.addEventListener("hf-seek", (e) => renderAt(e.detail.time));
renderAt(0);
