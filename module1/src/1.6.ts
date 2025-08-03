{
  function add(num1: number, num2: number = 0): number {
    return num1 + num2;
  }
  add(5, 10); // Returns 15

  const multiplication = (num1: number, num2: number = 1): number => num1 * num2;

  // object > function > method
  const poorUser = {
    name: "John",
    balance: 0,
    addBalance(amount: number = 100): string {
      return `New Balance is : ${(this.balance += amount)}`;
    },
  };

  const array: number[] = [1, 3, 5, 7, 9];

    const newArray: number[] = array.map((num: number) => num * num);
    console.log(newArray); // [1, 9, 25, 49, 81]
}
