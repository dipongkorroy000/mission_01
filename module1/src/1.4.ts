{// Basic Data Types

// String

let myName: string = "John Doe";

// Number
let myAge: number;
myAge = 30; // not initialized
// myAge = 'string'; // Error: Type 'string' is not assignable to type 'number'

// Boolean
let isEmployed: boolean = true;

// undefined
let myAddress: undefined = undefined;

// null
let myPhoneNumber: null = null;

// any
let randomValue: any = "Could be anything";

// Array
let hobbies: string[] = ["Reading", "Traveling", "Cooking"];
let numbers: number[] = [1, 2, 3, 4, 5];
// or using Array generic type
let scores: Array<number> = [90, 85, 88];

// Tuple
let user: [number, number] = [1, 2];
let address: [string, number, boolean] = ["123 Main St", 101, true];

let coordinates: [number, string] = [40.7128, "New York"];

coordinates[0] = 20; // Update latitude

// Object
let person: { name: string; age: number } = {
  name: "Jane Doe",
  age: 25,
};}
