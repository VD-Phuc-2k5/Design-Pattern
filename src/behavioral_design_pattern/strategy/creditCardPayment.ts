import { PaymentStrategy } from "./interfaces";

class CreditCardPayment implements PaymentStrategy {
    pay(amount: number): void {
        console.log(`Processing credit card payment of $${amount}`);
    }
}

export { CreditCardPayment };
