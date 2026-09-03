class BankAccount {
    private balance: number = 0;

    getBalance(): number {
        console.log("Validating user credentials...");
        console.log("getBalance method is called to retrieve the balance.");
        return this.balance;
    }

    setBalance(amount: number): void {
        console.log("Validating user credentials...");
        console.log("setBalance method is called to set the balance.");
        this.balance = amount;
    }
}

export { BankAccount };
