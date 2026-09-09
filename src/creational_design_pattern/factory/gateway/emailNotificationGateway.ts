import { NotificationGateway } from "../notificationGateway";
import { EmailNotification } from "../notification_types/emailNotificationType";
import { Notification } from "../notification.interface";

class emailNotificationGateway extends NotificationGateway {
    createNotification(): Notification {
        return new EmailNotification();
    }
}

export { emailNotificationGateway };
