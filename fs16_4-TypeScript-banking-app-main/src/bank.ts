import { Branch } from "./branch";
import { Customer } from "./customer";

export class Bank{
    private _name: string
    private _branches: Branch[]
    constructor(name:string){
        this._name=name;
        this._branches = [];
    }

    get name(){
        return this._name
    }
    get branches(){
        return this._branches
    }

    findBranchByName(branchName: string){
        const branch = this._branches.find((b)=> b.name===branchName)
        if(branch){
            return branch
        }
        return null
    }
    checkBranch(branch: Branch){
        return this._branches.includes(branch)
    }
    listCustomers(branch:Branch, print:boolean){
        if(this.checkBranch(branch)){
            if(print){
                branch.customers.forEach((c)=>console.log(c))
            }
             return true
        }
        return false
    }
    addBranch(branch: Branch){
        if(this.checkBranch(branch)){
            return false
        }
        this._branches.push(branch)
        return true
    }    
    addCustomer(branch: Branch, customer:Customer){
        if(this.checkBranch(branch)){
            if(!branch.customers.includes(customer)){
                branch.customers.push(customer)
                return true
            }
        }
        return false
    }
    addCustomerTransaction(branch: Branch, id:string, amount:number){
        if(this.checkBranch(branch)){
           const customer = branch.customers.find((c)=> c) 
           if(customer){
            customer.addTransaction(amount)
            return true
           }
        }
        return false
    }
}