import { Weapon } from "../weapon.interface";

class Sword implements Weapon {
    attack(): void {
        console.log("Sword attacks!");
    }
}

export { Sword };
