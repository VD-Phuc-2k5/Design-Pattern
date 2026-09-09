import { Notification } from "../notification.interface";

class SmsNotification implements Notification {
    send(message: string): void {
        console.log(`Sending SMS notification with message: ${message}`);
    }
}

export { SmsNotification };
