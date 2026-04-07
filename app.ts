import { CompanyAccount } from './class/CompanyAccount'
import { PeopleAccount } from './class/PeopleAccount'
import { InvestAccount } from './class/InvestAccount'

const specialAccount: InvestAccount = new InvestAccount('Diego', 99)
specialAccount.specialDeposit(99)
specialAccount.withdraw(50)
console.log("====================================")
const peopleAccount: PeopleAccount = new PeopleAccount(1, 'Diego', 10)
peopleAccount.deposit(100)
peopleAccount.withdraw(50)
console.log("====================================")
const companyAccount: CompanyAccount = new CompanyAccount('Ation', 20)
companyAccount.deposit(100)
companyAccount.withdraw(50)
companyAccount.getLoan(100)