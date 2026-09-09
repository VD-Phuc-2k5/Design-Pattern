import { Notification } from "./notification.interface";

abstract class NotificationGateway {
    abstract createNotification(): Notification;
    sendNotification(message: string): void {
        const notification = this.createNotification();
        notification.send(message);
    }
}

export { NotificationGateway };
