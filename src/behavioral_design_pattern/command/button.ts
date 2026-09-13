import { ICommand } from "./interfaces";

class Button {
    constructor(private command: ICommand) {}
    press(): void {
        this.command.execute();
    }
}

export { Button };
