{
  // type alias
  const student1: {
    name: string;
    age: number;
    gender: string;
    contactNo: string;
    address: string;
  } = {
    name: "san",
    age: 50,
    gender: "female",
    contactNo: "01322222",
    address: "ctg",
  };

  const student2: {
    name: string;
    age: number;
    gender: string;
    address: string;
  } = {
    name: "mir",
    age: 40,
    gender: "male",
    address: "dhk",
  };

  type student = {
    name: string;
    age: number;
    gender: "male" | "female" | "other";
    address: string;
    isMarried: boolean;
    role: "user" | "dev" | "eng";
    id: string;
  };

  const student3: student = {
    name: "abdulladh",
    age: 20,
    gender: "female",
    address: "dinajpur",
    role: "dev",
    id: "name",
    isMarried: false,
  };

  type Add = (num1: number, num2: number) => number;

  const add: Add = (num1, num2) => num1 + num2;

  
}
