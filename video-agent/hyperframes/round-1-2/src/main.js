// Draws the film onto #world for whatever second the renderer asks for. No clock of its own.
import { Stage } from "./lib.js";
import { makeFilm } from "./film.js";
const film = makeFilm(new Stage(document.getElementById("world"), 1), { platform: document.documentElement.dataset.platform || "youtube" });
window.addEventListener("hf-seek", (e) => film.draw(e.detail.time));
film.draw(0);
