import { Renderer, Color } from "termgl";

const renderer = new Renderer();


renderer.render();

setTimeout(() => { screen.setPixel(10, 10, Color.BLUE); screen.end();}, 5000);
