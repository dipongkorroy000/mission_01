{ // Basic Data Types
    // String
    let myName = "John Doe";
    // Number
    let myAge;
    myAge = 30; // not initialized
    // myAge = 'string'; // Error: Type 'string' is not assignable to type 'number'
    // Boolean
    let isEmployed = true;
    // undefined
    let myAddress = undefined;
    // null
    let myPhoneNumber = null;
    // any
    let randomValue = "Could be anything";
    // Array
    let hobbies = ["Reading", "Traveling", "Cooking"];
    let numbers = [1, 2, 3, 4, 5];
    // or using Array generic type
    let scores = [90, 85, 88];
    // Tuple
    let user = [1, 2];
    let address = ["123 Main St", 101, true];
    let coordinates = [40.7128, "New York"];
    coordinates[0] = 20; // Update latitude
    // Object
    let person = {
        name: "Jane Doe",
        age: 25,
    };
}
