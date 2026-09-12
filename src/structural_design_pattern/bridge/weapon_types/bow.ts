import { Weapon } from "../weapon.interface";

class Bow implements Weapon {
    attack(): void {
        console.log("Bow attacks!");
    }
}

export { Bow };
