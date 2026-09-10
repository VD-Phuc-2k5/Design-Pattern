import { ProcessPayment } from "../processPayment.interface";
import { CreditPayment } from "../payment_types/creditPayment";

class CreditPaymentAdapter implements ProcessPayment {
    constructor(private creditPayment: CreditPayment) {}

    public processPayment(amount: number): void {
        this.creditPayment.makePayment(amount);
    }
}

export { CreditPaymentAdapter };
