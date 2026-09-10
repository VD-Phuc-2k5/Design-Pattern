class PaypalPayment {
    public initiatePayment(amount: number): void {
        console.log(`Initiating PayPal payment of $${amount}`);
    }
}
export { PaypalPayment };
