import { Notification } from "./interfaces";

abstract class NotificationDecorator implements Notification {
    constructor(protected notification: Notification) {}
    abstract send(message: string): void;
}

export { NotificationDecorator };
