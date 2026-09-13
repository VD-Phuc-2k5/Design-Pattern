import { IBulb } from "./interfaces";

class Bulb implements IBulb {
    onLight(): void {
        console.log("Bulb is turned ON");
    }

    offLight(): void {
        console.log("Bulb is turned OFF");
    }
}

export { Bulb };
