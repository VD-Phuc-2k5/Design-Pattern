import { NotificationGateway } from "../notificationGateway";
import { SmsNotification } from "../notification_types/smsNotificationType";
import { Notification } from "../notification.interface";

class SmsNotificationGateway extends NotificationGateway {
    createNotification(): Notification {
        return new SmsNotification();
    }
}

export { SmsNotificationGateway };
