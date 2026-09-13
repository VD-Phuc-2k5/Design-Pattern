import { User } from "./user";

interface ChatMediator {
    sendMessage(message: string, user: User): void;
}

export { ChatMediator };
