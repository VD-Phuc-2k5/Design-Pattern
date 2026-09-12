import { ICartItem } from "./cartItem.interface";

class CartItemGroup implements ICartItem {
    constructor(private items: ICartItem[]) {}

    getPrice(): number {
        return this.items.reduce(
            (total: number, item: ICartItem): number => total + item.getPrice(),
            0,
        );
    }
}

export { CartItemGroup };
