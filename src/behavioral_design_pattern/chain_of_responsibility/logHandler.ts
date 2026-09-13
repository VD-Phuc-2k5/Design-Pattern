import { LogEntry } from "./interfaces";

abstract class LogHandler {
    protected nextHandler: LogHandler | null = null;

    public setNext(handler: LogHandler): LogHandler {
        this.nextHandler = handler;
        return handler;
    }

    public handle(entry: LogEntry): void {
        if (this.nextHandler) {
            this.nextHandler.handle(entry);
        }
    }
}

class MetadataEnricher extends LogHandler {
    handle(entry: LogEntry): void {
        entry.timestamp = new Date().toISOString();
        entry.traceId = `Trace-${Math.random().toString(36).substr(2, 9)}`;
        entry.userId = `User-${Math.floor(Math.random() * 1000)}`;
        super.handle(entry);
    }
}

class LogLevelFilter extends LogHandler {
    private levelPriority: Record<string, number> = {
        debug: 1,
        info: 2,
        warn: 3,
        error: 4,
    };

    constructor(
        private minLevel: keyof typeof LogLevelFilter.prototype.levelPriority,
    ) {
        super();
    }

    handle(entry: LogEntry): void {
        if (
            this.levelPriority[entry.level] >= this.levelPriority[this.minLevel]
        ) {
            super.handle(entry);
        }
    }
}

class LocalStorageLogger extends LogHandler {
    handle(entry: LogEntry): void {
        console.log(
            `[LocalStorage] ${entry.timestamp} [${entry.level.toUpperCase()}] ${entry.message}`,
        );
        super.handle(entry);
    }
}

class RemoteLogger extends LogHandler {
    handle(entry: LogEntry): void {
        console.log(
            `[Remote] Dispatching log to remote server: ${JSON.stringify({
                level: entry.level,
                message: entry.message,
                timestamp: entry.timestamp,
                traceId: entry.traceId,
                metadata: entry.metadata,
            })}`,
        );
        super.handle(entry);
    }
}

class SecurityLogger extends LogHandler {
    handle(entry: LogEntry): void {
        const action: any = entry.metadata?.action;
        if (action === "login" || action === "privilegedAccess") {
            console.log(
                `[Audit] Critical action logged: ${entry.userId} performed ${action} at ${entry.timestamp}`,
            );
        }
        super.handle(entry);
    }
}

export {
    LogHandler,
    MetadataEnricher,
    LogLevelFilter,
    LocalStorageLogger,
    RemoteLogger,
    SecurityLogger,
};
