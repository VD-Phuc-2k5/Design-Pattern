import { Weapon } from "./weapon.interface";

abstract class Character {
    protected weapon: Weapon | null;

    constructor() {
        this.weapon = null;
    }

    abstract equip(weapon: Weapon): void;
    abstract attack(): void;
}

class Warrior extends Character {
    equip(weapon: Weapon): void {
        console.log("Warrior equips weapon!");
        this.weapon = weapon;
    }

    attack(): void {
        if (!this.weapon) {
            console.log("Warrior attacks with no weapon!");
            return;
        }
        console.log("Warrior attacks!");
        this.weapon.attack();
    }
}

class Mage extends Character {
    equip(weapon: Weapon): void {
        console.log("Mage equips weapon!");
        this.weapon = weapon;
    }

    attack(): void {
        if (!this.weapon) {
            console.log("Mage attacks with no weapon!");
            return;
        }
        console.log("Mage attacks!");
        this.weapon.attack();
    }
}

export { Character, Warrior, Mage };
