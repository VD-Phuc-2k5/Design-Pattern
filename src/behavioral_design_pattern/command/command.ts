import { IBulb, ICommand } from "./interfaces";

class TurnOnCommand implements ICommand {
    constructor(private bulb: IBulb) {}
    execute(): void {
        this.bulb.onLight();
    }
}

class TurnOffCommand implements ICommand {
    constructor(private bulb: IBulb) {}
    execute(): void {
        this.bulb.offLight();
    }
}

export { TurnOnCommand, TurnOffCommand };
