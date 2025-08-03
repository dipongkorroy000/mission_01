{
  // function with generic type
  const createArray = <T>(param: T): T[] => {
    return [param];
  };

  const result = createArray("Hello");
  const numberResult = createArray<number>(42);
  const booleanResult = createArray<boolean>(true);

  type User = {
    id: number;
    name: string;
  };
  const objectResult = createArray<User>({ id: 1, name: "John" });
}

{
  const createArrayWithTuple = <T, Q>(param1: T, param2: Q): [T, Q] => {
    return [param1, param2];
  };

  const result = createArrayWithTuple("Hello", 42);
  const numberResult = createArrayWithTuple<number, boolean>(42, true);
  const objectResult = createArrayWithTuple<string, object>("John", { name: "Doe" });
}

{
    const addCourseToStudent = <T> (student: T) => {
      const course = "Next Level TypeScript";
      
      return {
        ...student,
        course,
      }

      const student1 = addCourseToStudent({ id: 1, name: "Alice", email: "alice@example.com", devType: "Frontend" });

      const student2 = addCourseToStudent({ id: 2, name: "Bob", email: "bob@example.com", hasWatched: "Apple Watch" });

}
}
 