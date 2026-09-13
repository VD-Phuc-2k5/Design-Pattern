import { PaymentStrategy } from "./interfaces";

class PaypalPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Processing PayPal payment of $${amount}`);
    }
}

export { PaypalPayment };
