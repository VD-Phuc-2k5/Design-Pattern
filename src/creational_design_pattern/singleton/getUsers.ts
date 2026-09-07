import { DBConnection } from "./dbConnection";

class GetUsers<T extends DBConnection> {
    constructor(private dbInstance: T) {
        console.log(this.dbInstance.getConnectionInfo());
    }

    public fetchUsers(): void {
        console.log(`Using ${this.dbInstance.getDBClient()} to fetch users...`);
    }
}

export { GetUsers };
