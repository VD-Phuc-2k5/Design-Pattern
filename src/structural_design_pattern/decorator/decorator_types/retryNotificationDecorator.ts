import { Notification } from "../interfaces";
import { NotificationDecorator } from "../notificationDecorator";

class RetryNotificationDecorator extends NotificationDecorator {
    constructor(
        notification: Notification,
        protected maxRetries: number = 3,
    ) {
        super(notification);
    }
    send(message: string): void {
        let attempts: number = 0;
        const maxAttempts: number = this.maxRetries;
        let success: boolean = false;

        while (!success && attempts < maxAttempts) {
            try {
                this.notification.send(message);
                success = true;
            } catch (error) {
                attempts++;
                console.error(`Attempt ${attempts} failed: ${error}`);
            }
        }

        if (!success) {
            console.log("Failed to send notification after multiple attempts");
        }
    }
}

export { RetryNotificationDecorator };
