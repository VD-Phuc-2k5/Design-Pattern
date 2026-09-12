import { Permission } from "./interfaces";
import { PermissionImpl } from "./permission";

class PermissionFactory {
    private static permissions: Map<string, Permission> = new Map();

    static getPermission(name: string, description: string): Permission {
        const key = `${name}:${description}`;
        if (!this.permissions.has(key)) {
            const permission = new PermissionImpl(name, description);
            this.permissions.set(key, permission);
        }
        return this.permissions.get(key)!;
    }
}

export { PermissionFactory };
