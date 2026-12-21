import { Bank } from "./bank";
import { Branch } from "./branch";
import { Customer } from "./customer";

const arizonaBank = new Bank("Arizona");
const westBranch = new Branch("West Branch");
const sunBranch = new Branch("Sun Branch");
const sunBranch2 = new Branch("Sun Branch");
const customer1 = new Customer("John");
const customer2 = new Customer("Anna");
const customer3 = new Customer("John");


arizonaBank.addBranch(westBranch);
arizonaBank.addBranch(sunBranch);
arizonaBank.addBranch(sunBranch2);
arizonaBank.addBranch(westBranch);

arizonaBank.findBranchByName("bank");
arizonaBank.findBranchByName("sun");

arizonaBank.addCustomer(westBranch, customer1);
arizonaBank.addCustomer(westBranch, customer3);
arizonaBank.addCustomer(sunBranch, customer1);
arizonaBank.addCustomer(sunBranch, customer2);

arizonaBank.addCustomerTransaction(westBranch, customer1.id, 3000);
arizonaBank.addCustomerTransaction(westBranch, customer1.id, 2000);
arizonaBank.addCustomerTransaction(westBranch, customer2.id, 3000);

customer1.addTransaction(-1000);
customer1.addTransaction(1000);
console.log("customer1: ", customer1.balance);
console.log(arizonaBank.listCustomers(westBranch, true));
console.log(arizonaBank.listCustomers(sunBranch, true));


/*Adding more  code to check*/
console.log("#############################################################################")
const typeScriptBank = new Bank("TypeScriptBank")
const typeScriptBranch1 = new Branch("TypeScriptBranch1")
const typeScriptBranch2 = new Branch("TypeScriptBranch2")
console.log("############################(No Branches)################################")

console.log(typeScriptBank.listCustomers(typeScriptBranch1, true))

typeScriptBank.addBranch(typeScriptBranch1)
typeScriptBank.addBranch(typeScriptBranch2)
console.log("############################(Branches are added, but no customers)################################")
console.log(typeScriptBank.listCustomers(typeScriptBranch1, true))
console.log(typeScriptBank.listCustomers(typeScriptBranch2, true))


const typeScriptCustomer1 = new Customer("Type Script1");
const typeScriptCustomer2 = new Customer("Type Script2");
const typeScriptCustomer3 = new Customer("Type Script3");
const typeScriptCustomer4 = new Customer("Type Script4");
typeScriptBranch1.addCustomer(typeScriptCustomer1)
typeScriptBranch1.addCustomer(typeScriptCustomer4)

typeScriptBranch2.addCustomer(typeScriptCustomer2)
typeScriptBranch2.addCustomer(typeScriptCustomer3)

console.log("############################(Branches are added, customers are also added, but no transctions)################################")
console.log(typeScriptBank.listCustomers(typeScriptBranch1, true))
console.log(typeScriptBank.listCustomers(typeScriptBranch2, true))

typeScriptCustomer1.addTransaction(5000)
typeScriptCustomer1.addTransaction(2000)
typeScriptCustomer2.addTransaction(6000)
typeScriptCustomer2.addTransaction(1000)
typeScriptCustomer3.addTransaction(4000)
typeScriptCustomer3.addTransaction(3000)
typeScriptCustomer4.addTransaction(3500)
typeScriptCustomer4.addTransaction(3500)

console.log("############################(Branches are added, customers are also added, transctions are added)################################")
console.log(typeScriptBank.listCustomers(typeScriptBranch1, true))
console.log(typeScriptBank.listCustomers(typeScriptBranch2, true))


console.log("############################(transaction is added through branch now)################################")
typeScriptBranch1.addCustomerTransaction(typeScriptCustomer1.id, 2700)
console.log(typeScriptBank.listCustomers(typeScriptBranch1, true))
console.log("############################(transaction is added through bank now)################################")
typeScriptBank.addCustomerTransaction(typeScriptBranch1, typeScriptCustomer1.id, 1995)
console.log(typeScriptBank.listCustomers(typeScriptBranch1, true))