import { Screen } from "./screen.js";

export class Renderer {
    constructor() {
        this.screen = new Screen();
        this.startF = () => {};
        this.updateF = () => {};
    }

    start(func) {
        this.startF = func;
    }

    update(func){
        this.updateF = func;
    }

    render(fps) {
        this.screen.clear();

        this.startF();

        setTimeout(() => {
            this.updateF();
            this.screen.render();
        }, 1000 / fps);
    }
}