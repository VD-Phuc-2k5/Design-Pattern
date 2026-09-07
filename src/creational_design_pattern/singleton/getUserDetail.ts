import { DBConnection } from "./dbConnection";

class GetUserDetail<T extends DBConnection> {
    constructor(private dbConnection: T) {
        console.log(this.dbConnection.getConnectionInfo());
    }

    public fetchUserDetails(): void {
        console.log(
            `Using ${this.dbConnection.getDBClient()} to fetch user details...`,
        );
    }
}

export { GetUserDetail };
