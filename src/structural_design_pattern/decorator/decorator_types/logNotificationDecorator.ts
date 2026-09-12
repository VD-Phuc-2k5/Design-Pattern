import { NotificationDecorator } from "../notificationDecorator";

class LogNotificationDecorator extends NotificationDecorator {
    send(message: string): void {
        this.log(message);
        this.notification.send(message);
    }

    log(message: string): void {
        console.log(`Logging message: ${message}`);
    }
}

export { LogNotificationDecorator };
