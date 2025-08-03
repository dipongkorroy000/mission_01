{
    // constraint for module2/src/2.6.ts
    const addCourseToStudent = (student) => {
        const course = "Next Level TypeScript";
        return Object.assign(Object.assign({}, student), { course });
    };
    const student1 = addCourseToStudent({
        id: 155,
        name: "Alice",
        email: "alice@example.com",
        devType: "Frontend",
    });
    const student2 = addCourseToStudent({
        id: 255,
        name: "Bob",
        email: "bob@example.com",
        hasWatched: "Apple Watch",
    });
    const student3 = addCourseToStudent({
        id: 355,
        name: "Charlie",
        email: "charlie@example.com",
    });
}
