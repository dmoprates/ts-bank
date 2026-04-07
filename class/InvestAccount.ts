import { BankAccount } from "./BankAccount"

export class InvestAccount extends BankAccount {
constructor(name: string, accountNumber: number) {
    super(name, accountNumber);
  }

  specialDeposit = (amount: number) => {
    this.deposit(amount += 10);
  };
}