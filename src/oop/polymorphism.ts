import { Animal } from "./inheritance";

class Cat extends Animal {
    sound(): void {
        console.log("Cat meows.");
    }
}

export { Cat };
