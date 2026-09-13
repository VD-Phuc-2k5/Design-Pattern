import { ChatMediator } from "./interfaces";

class User {
    constructor(
        private name: string,
        private mediator: ChatMediator,
    ) {}

    public send(message: string): void {
        this.mediator.sendMessage(message, this);
    }

    public receive(message: string): void {
        console.log(`${this.name} received: ${message}`);
    }

    public getName(): string {
        return this.name;
    }
}

export { User };
