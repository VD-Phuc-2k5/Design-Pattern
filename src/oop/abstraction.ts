interface PaymentProcessor {
    processPayment(amount: number): void;
}

class PayPalProcessor implements PaymentProcessor {
    processPayment(amount: number): void {
        console.log(`Processing payment of $${amount} through PayPal.`);
    }
}

class StripeProcessor implements PaymentProcessor {
    processPayment(amount: number): void {
        console.log(`Processing payment of $${amount} through Stripe.`);
    }
}

function checkout(paymentProcessor: PaymentProcessor, amount: number): void {
    paymentProcessor.processPayment(amount);
}

export { checkout, PayPalProcessor, StripeProcessor };
export type { PaymentProcessor };
