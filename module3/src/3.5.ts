// {
//   // Access modifier

//   class BankAccount {
//     public readonly id: number;
//     public name: string;
//     private _balance: number;

//     constructor(id: number, name: string, balance: number) {
//       this.id = id;
//       this.name = name;
//       this._balance = balance;
//     }
//     public addDeposit(amount: number) {
//       this._balance = this._balance + amount;
//     }

//     public getBalance() {
//       return this._balance;
//     }
//     }

//   const poorManAccount = new BankAccount(111, "Mr. X", 100);
//   poorManAccount.addDeposit(4500);

//   console.log(poorManAccount.getBalance());

//   //
// }

{
  // Access modifier

  class BankAccount {
    public readonly id: number;
    public name: string;
    protected _balance: number;

    constructor(id: number, name: string, balance: number) {
      this.id = id;
      this.name = name;
      this._balance = balance;
    }
    public addDeposit(amount: number) {
      this._balance = this._balance + amount;
    }

    public getBalance() {
      return this._balance;
    }
  }

  // protected purpose
  class StudentAccount extends BankAccount {
    test() {
      // protected
      this._balance;
    }
  }

  const poorManAccount = new BankAccount(111, "Mr. X", 100);
  poorManAccount.addDeposit(4500);

  console.log(poorManAccount.getBalance());

  //
}
