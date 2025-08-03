class Product {
  constructor(name, price) {
    this.name = "Default Product";
    this.price = 0;
  }

  getDetails() {
    return `Product: ${this.name}, Price: $${this.price}`;
  }
}

const product1 = new Product("Laptop", 999.99);
const product2 = new Product("Smartphone", 499.99);
const product3 = new Product("Tablet", 299.99);

// console.log(product1.getDetails());
// console.log(product2.getDetails());
// console.log(product3.getDetails());

class Electronics {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  getDetails() {
    return `Electronics: ${this.name}, Price: $${this.price}`;
  }

  calculateDiscount(discountPercentage) {
    const total = this.price - (this.price * discountPercentage) / 100;
    return `${this.name} after ${discountPercentage}% discount: $${total.toFixed(2)}`;
  }
}

const laptop = new Electronics("Laptop", 999.99);
const smartphone = new Electronics("Smartphone", 499.99);

console.log(laptop.getDetails(), laptop.calculateDiscount(10)); // 899.99
console.log(smartphone.getDetails(), smartphone.calculateDiscount(15)); // 424.99
