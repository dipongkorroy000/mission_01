{
  // oop - inheritance

  // Person class basic data 
  class Person {
    name: string;
    age: number;
    address: string;

    constructor(name: string, age: number, address: string) {
      this.name = name;
      this.age = age;
      this.address = address;
    }
    getSleep(numberOfHours: number) {
      return `${this.name} person age ${this.age} sleep for ${numberOfHours} hours.`;
    }
  }

  // Base class Student
  class Student extends Person {
    constructor(name: string, age: number, address: string) {
      super(name, age, address);
    }
  }
  const student1 = new Student("Alice", 20, "123 Main St");
  const student2 = new Student("Bob", 22, "456 Elm St");

  // Teacher class inherits from Student class
  class Teacher extends Person {
    designation: string;

    constructor(name: string, age: number, address: string, designation: string) {
      super(name, age, address);
      this.designation = designation;
    }

    takeClass(numberOfClasses: number) {
      console.log(`${this.name} is taking ${numberOfClasses} classes.`);
    }
  }

  const teacher1 = new Teacher("Mr. Smith", 40, "Uganda", "Math Teacher");
  const teacher2 = new Teacher("Ms. Johnson", 35, "Dhaka", "Science Teacher");
}
