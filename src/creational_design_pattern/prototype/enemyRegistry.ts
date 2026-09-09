import { Enemy } from "./enemy";

class EnemyRegistry {
    private static instance: EnemyRegistry;
    private enemyPrototypes: Map<string, Enemy>;

    private constructor() {
        this.enemyPrototypes = new Map<string, Enemy>();
    }

    public static getInstance(): EnemyRegistry {
        if (!EnemyRegistry.instance) {
            EnemyRegistry.instance = new EnemyRegistry();
        }
        return EnemyRegistry.instance;
    }

    public registerEnemy(type: string, enemy: Enemy): void {
        this.enemyPrototypes.set(type, enemy);
    }

    public createEnemy(type: string): Enemy | undefined {
        const prototype: Enemy | undefined = this.enemyPrototypes.get(type);
        if (prototype) {
            return prototype.clone();
        }
        return undefined;
    }
}

export { EnemyRegistry };
