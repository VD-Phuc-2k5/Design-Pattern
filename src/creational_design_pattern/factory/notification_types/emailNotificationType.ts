import { Notification } from "../notification.interface";

class EmailNotification implements Notification {
    send(message: string): void {
        console.log(`Sending Email notification with message: ${message}`);
    }
}

export { EmailNotification };
