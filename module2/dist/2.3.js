{
    // generic type
    // const rollNumbers: number[] = [3, 6, 8];
    // alternative to generic type
    const rollNumbers = [3, 6, 8];
    // const mentors: string[] = ["John", "Jane", "Doe"];
    const mentors = ["John", "Jane", "Doe"];
    // const boolArray: boolean[] = [true, false, true];
    const boolArray = [true, false, true];
}
{
    const rollNumbers = [3, 6, 8];
}
{
    const rollNumbers = [3, 6, 8];
    const mentors = ["John", "Jane", "Doe"];
    const boolArray = [true, false, true];
}
{
    const user = [
        {
            name: "John Doe",
            age: 30,
        },
        {
            name: "Jane Doe",
            age: 25,
        },
    ];
}
{
    const user = ["John Doe", 30];
    const userWithId = [
        1234,
        { name: "Jane Doe", email: "" },
    ];
    console.log(userWithId); // Output: [1234, { name: 'Jane Doe', email: '' }]
}
{
    const user = [1234, { name: "Jane Doe", email: "user@example.com" }];
}
