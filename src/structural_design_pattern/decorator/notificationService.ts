import { Notification } from "./interfaces";
import { SmsNotification } from "./notification_types/smsNotification";
import { EmailNotification } from "./notification_types/emailNotification";

class NotificationService {
    constructor(private notification: Notification) {}
    send(message: string): void {
        this.notification.send(message);
    }
}

export { NotificationService };
