import { Customer } from "./customer";

export class Branch{
    private _name: string
    private _customers: Customer[]
    constructor(name: string){
        this._name=name
        this._customers = []
    }

    
    get name(){
        return this._name
    }
    get customers(){
        return this._customers
    }
    findCustomer(id:string){
        const customer = this._customers.find((c)=>c.id===id)
        if(customer){
            return customer
        }
        return null
    }
    addCustomer(customer:Customer){
        if(this._customers.includes(customer)){
            return false
        }
        this._customers.push(customer)
        return true
    }
    addCustomerTransaction(id: string, amount:number){
        const customer = this.findCustomer(id)
        if(!customer) return false
        customer.addTransaction(amount)
        return true

    }   
}