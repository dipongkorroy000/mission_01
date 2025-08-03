{
    const person1 = "ship"; // valid
    // alternatively, you can use the keyof operator to derive the union type
    const person2 = "ship"; // valid
    // const user = {
    //     name: "John",
    //     age: 30,
    //     address: "123 Main St",
    // }
    // console.log(user["name"]); // valid
    function getProperty(obj, key) {
        return obj[key];
    }
    const user = {
        name: "John",
        age: 30,
        address: "123 Main St",
    };
    const result = getProperty(user, "age");
    console.log(result); // Output: 30
    const car = {
        brand: "Toyota",
        model: "Corolla",
        year: 2020,
    };
    const carBrand = getProperty(car, "model");
    console.log(carBrand); // Output: "Toyota"
}
