import { Prototype } from "./prototype.interface";

class Enemy implements Prototype<Enemy> {
    constructor(
        protected name: string,
        protected health: number,
        protected attackPower: number,
    ) {}

    clone(): Enemy {
        return new Enemy(this.name, this.health, this.attackPower);
    }
}

export { Enemy };
