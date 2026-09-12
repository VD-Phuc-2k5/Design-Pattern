import { Permission } from "./interfaces";

class User {
    constructor(
        private name: string,
        private permissions: Permission[],
    ) {}
}

export { User };
