import { BankAccount } from "./BankAccount"

export class CompanyAccount extends BankAccount {
  constructor(name: string, accountNumber: number){
    super(name, accountNumber)
  }

  getLoan = (amount: number): void => {
    this.deposit(amount)
    console.log(`Empréstimo de ${amount} realizado com sucesso!`)
  }
}