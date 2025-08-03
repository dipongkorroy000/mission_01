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

    private getBalance() {
      return this._balance;
    }

    getHiddenMethod() {
      return this.getBalance();
    }
  }

  // protected purpose
  class StudentAccount extends BankAccount {
    test() {
      // protected
      this.getHiddenMethod();g
    }
  }

  const poorManAccount = new BankAccount(111, "Mr. X", 100);
  //   poorManAccount.addDeposit(4500);
  //   console.log(poorManAccount.getBalance());

  //
}
