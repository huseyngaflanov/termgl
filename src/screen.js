import {Color} from "./color.js";

export class Screen {
    constructor() {
        this.width = process.stdout.columns;
        this.height = process.stdout.rows;

        this.clear();

        process.stdout.on("resize", () => {
            this.width = process.stdout.columns;
            this.height = process.stdout.rows;
            this.clear();
        });


    }

    setPixel(x, y, color) {
        // Your implementation
        this.pixels[x][y] = color;
    }

    clear() {
        this.pixels = Array.from({ length: this.width }, () =>
            Array(this.height).fill(null)
        );
    }

    foreground(r, g, b) {
        return `\x1b[38;2;${r};${g};${b}m`;
    }

    background(r, g, b) {
        return `\x1b[48;2;${r};${g};${b}m`;
    }

    render() {
        let frame = "\x1b[H";

        for (let y = 0; y < this.height; y++) {
            for (let x = 0; x < this.width; x++) {
                const top = this.pixels[y]?.[x] || Color.BLACK;
                const bottom = this.pixels[y + 1]?.[x] || Color.BLACK;

                frame += this.foreground(top.r, top.g, top.b);
                frame += this.background(bottom.r, bottom.g, bottom.b);
                frame += "▀";
            }

            if (y < this.height - 1)
                frame += "\r\n";
        }

        frame += "\x1b[0m";

        process.stdout.write(frame);
    }
}