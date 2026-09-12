import { Notification } from "../interfaces";

class SmsNotification implements Notification {
    send(message: string): void {
        console.log(`Sending SMS notification: ${message}`);
    }
}

export { SmsNotification };
