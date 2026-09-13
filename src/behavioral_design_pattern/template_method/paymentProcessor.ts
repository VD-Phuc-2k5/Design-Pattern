abstract class PaymentProcessor {
    protected validate(): void {
        console.log("Validating payment details...");
    }
    abstract processPayment(amount: number): void;
}

export { PaymentProcessor };
