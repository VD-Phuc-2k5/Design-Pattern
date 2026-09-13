import { PaymentProcessor } from "./paymentProcessor";

class PaypalPayment extends PaymentProcessor {
    processPayment(amount: number): void {
        this.validate();
        console.log(`Processing PayPal payment of $${amount}`);
    }
}
