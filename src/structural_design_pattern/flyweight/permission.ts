import { Permission } from "./interfaces";

class PermissionImpl implements Permission {
    constructor(
        public name: string,
        public description: string,
    ) {}
}

export { PermissionImpl };
