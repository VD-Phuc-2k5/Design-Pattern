import { ICartItem } from "./cartItem.interface";

class CartItem implements ICartItem {
    constructor(
        private name: string,
        private price: number,
    ) {}

    getName(): string {
        return this.name;
    }

    getPrice(): number {
        return this.price;
    }
}

export { CartItem };
