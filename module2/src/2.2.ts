{
  // type alias
  type UserType = {
    name: string;
    age: number;
  };

  // type alternative --> interface

  // type can be used to create an interface
  // but interface cannot be used to create a type
  // interface can be extended, type cannot be extended
  // type can be used to create a union type, interface cannot be used to create a union type
  // type can be used to create a tuple, interface cannot be used to create a tuple

  interface UserInterface {
    name: string;
    age: number;
  }

  type UserWithRole = UserType & { role: string };
  const user: UserWithRole = {
    name: "John Doe",
    age: 30,
    role: "Admin",
  };

  interface UserWithRole2 extends UserInterface {
    role: string;
  }
  const user2: UserWithRole2 = {
    name: "Jane Doe",
    age: 30,
    role: "Admin",
  };
}
{
  // js --> object , array --> object, function --> object

  type Roll1 = number[];
  const rollNumber1: Roll1 = [1, 2, 3, 4, 5];

  interface Roll2 {
    [index: number]: number;
  }
  const rollNumber2: Roll2 = [1, 2, 3, 4, 5];
}

{
  type Add = (num1: number, num2: number) => number;
  const add: Add = (num1, num2) => num1 + num2;

  interface Add2 {
    (num1: number, num2: number): number;
  }
  const add2: Add2 = (num1, num2) => num1 + num2;
}
