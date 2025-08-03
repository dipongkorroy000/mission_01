{
  // constraint for module2/src/2.6.ts

  const addCourseToStudent = <T extends { id: number; name: string; email: string }>(student: T) => {
    const course = "Next Level TypeScript";

    return {
      ...student,
      course,
    };
  };

  const student1 = addCourseToStudent<{ id: number; name: string; email: string; devType: string }>({
    id: 155,
    name: "Alice",
    email: "alice@example.com",
    devType: "Frontend",
  });

  const student2 = addCourseToStudent<{ id: number; name: string; email: string; hasWatched: string }>({
    id: 255,
    name: "Bob",
    email: "bob@example.com",
    hasWatched: "Apple Watch",
  });

  const student3 = addCourseToStudent<{ id: number; name: string; email: string }>({
    id: 355,
    name: "Charlie",
    email: "charlie@example.com",
  });
}
