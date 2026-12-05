export class Scene {
    constructor() {
        this.objects = [];
    }

    add(object) {
        this.objects.push(object);
    }

    remove(object) {
        this.objects = this.objects.filter(
            obj => obj !== object
        );
    }

    clear() {
        this.objects = [];
    }
}