interface LogEntry {
    level: "debug" | "info" | "warn" | "error";
    message: string;
    timestamp?: string;
    traceId?: string;
    userId?: string;
    metadata: Record<string, any>;
}

export { LogEntry };
