{
    // function with generic type
    const createArray = (param) => {
        return [param];
    };
    const result = createArray("Hello");
    const numberResult = createArray(42);
    const booleanResult = createArray(true);
    const objectResult = createArray({ id: 1, name: "John" });
}
{
    const createArrayWithTuple = (param1, param2) => {
        return [param1, param2];
    };
    const result = createArrayWithTuple("Hello", 42);
    const numberResult = createArrayWithTuple(42, true);
    const objectResult = createArrayWithTuple("John", { name: "Doe" });
}
{
    const addCourseToStudent = (student) => {
        const course = "Next Level TypeScript";
        return Object.assign(Object.assign({}, student), { course });
        const student1 = addCourseToStudent({ id: 1, name: "Alice", email: "alice@example.com", devType: "Frontend" });
        const student2 = addCourseToStudent({ id: 2, name: "Bob", email: "bob@example.com", hasWatched: "Apple Watch" });
    };
}
