import { ProcessPayment } from "../processPayment.interface";
import { PaypalPayment } from "../payment_types/paypalPayment";

class PaypalPaymentAdapter implements ProcessPayment {
    constructor(private paypalPayment: PaypalPayment) {}

    public processPayment(amount: number): void {
        this.paypalPayment.initiatePayment(amount);
    }
}

export { PaypalPaymentAdapter };
