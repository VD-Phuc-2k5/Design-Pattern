interface PaymentStrategy {
    pay(amount: number): void;
}

export { PaymentStrategy };
