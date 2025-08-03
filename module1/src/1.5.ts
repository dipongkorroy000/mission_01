// Reference Type --> Object

const user: {
  firstName: string;
  middleName?: string; // Optional property
  lastName: string;
  age: number;
  readonly isEmployed: boolean;
  company: "Programming Hero"; // Literal type
} = {
  firstName: "Sarah",
  lastName: "Doe",
  age: 30,
  isEmployed: true,
  company: "Programming Hero",
};

user.isEmployed; // Error: Cannot assign to 'isEmployed' because it is a read-only property


