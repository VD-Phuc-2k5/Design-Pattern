import { ChatMediator } from "./interfaces";
import { User } from "./user";

class ChatRoom implements ChatMediator {
    private users: User[] = [];

    public addUser(user: User): void {
        this.users.push(user);
    }

    public sendMessage(message: string, user: User): void {
        for (const u of this.users) {
            if (u !== user) {
                u.receive(message);
            }
        }
    }
}

export { ChatRoom };
