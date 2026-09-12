import { Weapon } from "./weapon.interface";

abstract class Character {
    constructor(protected weapon: Weapon) {}

    abstract attack(): void;
}

class Warrior extends Character {
    attack(): void {
        console.log("Warrior attacks!");
        this.weapon.attack();
    }
}

class Mage extends Character {
    attack(): void {
        console.log("Mage attacks!");
        this.weapon.attack();
    }
}

export { Character, Warrior, Mage };
