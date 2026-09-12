interface Image {
    load(): void;
    display(): void;
}

class RealImage implements Image {
    constructor(private filename: string) {
        this.load();
    }

    load(): void {
        console.log(`Loading image: ${this.filename}`);
    }

    display(): void {
        console.log(`Displaying image: ${this.filename}`);
    }
}

class ProxyImage implements Image {
    private realImage: RealImage | null = null;
    constructor(private filename: string) {
        this.load();
    }

    load(): void {
        if (!this.realImage) {
            this.realImage = new RealImage(this.filename);
        }
    }

    display(): void {
        this.load();
        this.realImage!.display();
    }
}

export { Image, RealImage, ProxyImage };
