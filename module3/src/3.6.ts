{
  // getter and setter

  class BankAccount {
    public readonly id: number;
    public name: string;
    protected _balance: number;

    constructor(id: number, name: string, balance: number) {
      this.id = id;
      this.name = name;
      this._balance = balance;
    }
    // public addDeposit(amount: number) {
    //   this._balance = this._balance + amount;
    // }

    // alternative setter
    set deposit(amount: number) {
      this._balance = this._balance + amount;
    }

    // public getBalance() {
    //   return this._balance;
    // }

    // alternative getter
    get balance() {
      return this._balance;
    }
  }

  const poorManAccount = new BankAccount(155, "Mr. X", 100);

  
  // poorManAccount.addDeposit(4500); // function call
  poorManAccount.deposit = 100;

  // const balance = poorManAccount.getBalance() // function call
  // console.log(balance);
  const money = poorManAccount.balance;
  console.log("balance", money);
}
