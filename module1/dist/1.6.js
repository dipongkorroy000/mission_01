{
    function add(num1, num2 = 0) {
        return num1 + num2;
    }
    add(5, 10); // Returns 15
    const multiplication = (num1, num2 = 1) => num1 * num2;
    // object > function > method
    const poorUser = {
        name: "John",
        balance: 0,
        addBalance(amount = 100) {
            return `New Balance is : ${(this.balance += amount)}`;
        },
    };
    const array = [1, 3, 5, 7, 9];
    const newArray = array.map((num) => num * num);
    console.log(newArray); // [1, 9, 25, 49, 81]
}
