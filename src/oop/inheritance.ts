class Animal {
    walk(): void {
        console.log("Animal is walking.");
    }

    sound(): void {
        console.log("Animal makes a sound.");
    }

    eat(): void {
        console.log("Animal is eating.");
    }
}

class Dog extends Animal {}

export { Animal, Dog };
