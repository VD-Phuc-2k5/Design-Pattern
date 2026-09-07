interface DBConnection {
    getConnectionInfo(): string;
    getDBClient(): string;
}

class MySQLConnection implements DBConnection {
    private static instance: MySQLConnection;
    private connectionInfo: string;

    private constructor() {
        this.connectionInfo = `Connected to Database at ${new Date().toISOString()}`;
    }

    static getInstance(): MySQLConnection {
        if (!MySQLConnection.instance) {
            MySQLConnection.instance = new MySQLConnection();
        }
        return MySQLConnection.instance;
    }

    public getConnectionInfo(): string {
        return this.connectionInfo;
    }

    public getDBClient(): string {
        return "MySQL Client";
    }
}

class MongoDBConnection implements DBConnection {
    private static instance: MongoDBConnection;
    private connectionInfo: string;

    private constructor() {
        this.connectionInfo = `Connected to Database at ${new Date().toISOString()}`;
    }

    static getInstance(): MongoDBConnection {
        if (!MongoDBConnection.instance) {
            MongoDBConnection.instance = new MongoDBConnection();
        }
        return MongoDBConnection.instance;
    }

    public getConnectionInfo(): string {
        return this.connectionInfo;
    }

    public getDBClient(): string {
        return "MongoDB Client";
    }
}

export { DBConnection, MySQLConnection, MongoDBConnection };
