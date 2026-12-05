export class Color {
    r;
    g;
    b;
    constructor(r, g, b) {
        this.r = r;
        this.g = g;
        this.b = b;
    }

    static RED = new Color(255, 0, 0);
    static GREEN = new Color(0, 255, 0);
    static BLUE = new Color(0, 0, 255);
    static BLACK = new Color(0, 0, 0);
    static WHITE = new Color(255, 255, 255);
    static ORANGE = new Color(255, 165, 0);
}