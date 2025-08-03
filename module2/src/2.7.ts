{
  // generic constraints with keyof operator

  type Vehicle = {
    bike: string;
    car: string;
    ship: string;
  };

  type Owner = "bike" | "car" | "ship"; // manually defined union type

  type Owner2 = keyof Vehicle; // automatically derived union type

  const person1: Owner = "ship"; // valid
  // alternatively, you can use the keyof operator to derive the union type
  const person2: Owner2 = "ship"; // valid

  // const user = {
  //     name: "John",
  //     age: 30,
  //     address: "123 Main St",
  // }
  // console.log(user["name"]); // valid

  function getProperty<X, Y extends keyof X>(obj: X, key: Y) {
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
