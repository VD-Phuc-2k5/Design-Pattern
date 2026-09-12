class Inventory {
    checkStock(productId: string): void {
        console.log("Checking stock...");
    }
}

class Payment {
    processPayment(amount: number): void {
        console.log("Processing payment...");
    }
}

class Shipping {
    createShipment(productId: string): void {
        console.log("Creating shipment...");
    }
}

class OrderFacade {
    private inventory = new Inventory();
    private payment = new Payment();
    private shipping = new Shipping();

    placeOrder(productId: string, amount: number) {
        this.inventory.checkStock(productId);
        this.payment.processPayment(amount);
        this.shipping.createShipment(productId);
    }
}
