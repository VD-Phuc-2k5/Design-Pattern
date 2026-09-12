import { NotificationDecorator } from "../notificationDecorator";

class EncryptNotificationDecorator extends NotificationDecorator {
    send(message: string): void {
        const encryptedMessage: string = this.encrypt(message);
        this.notification.send(encryptedMessage);
    }

    private encrypt(message: string): string {
        return `[Encrypted] ${message}`;
    }
}

export { EncryptNotificationDecorator };
