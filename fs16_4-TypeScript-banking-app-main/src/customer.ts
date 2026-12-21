import { Bank } from "./bank";
import { Branch } from "./branch";
import { Transaction } from "./interfaces";

export class Customer{
    private _id: string
    private _name: string
    private _transactions: Transaction[]
    
    makeId(length: number) {
        let result = '';
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        const charactersLength = characters.length;
        let counter = 0;
        while (counter < length) {
          result += characters.charAt(Math.floor(Math.random() * charactersLength));
          counter += 1;
        }
        return result;
    }

    constructor(name: string){
        this._name= name
        this._id = this.makeId(20)
        this._transactions = []
    }

    get id(){
        return this._id
    }
    get transactions(){
        return this._transactions
    }
    get name(){
        return this._name
    }
    get balance(){
        let total = 0;
		this._transactions.forEach((t) => (total += t.amount));
		return total;
    }

    addTransaction(amount: number){
     if(this.balance-amount<0){
        return false
     }
     const transaction: Transaction = {amount, date:new Date()};
     this._transactions.push(transaction)
     return true
    }
}