{
  // generic type

  // const rollNumbers: number[] = [3, 6, 8];
  // alternative to generic type
  const rollNumbers: Array<number> = [3, 6, 8];

  // const mentors: string[] = ["John", "Jane", "Doe"];
  const mentors: Array<string> = ["John", "Jane", "Doe"];

  // const boolArray: boolean[] = [true, false, true];
  const boolArray: Array<boolean> = [true, false, true];
}

{
  // generic array
  type GenericArray = Array<number>;
  const rollNumbers: GenericArray = [3, 6, 8];
}

{
  // generic type with union, tuple, and object
  type GenericType<T> = Array<T>;
  const rollNumbers: GenericType<number> = [3, 6, 8];
  const mentors: GenericType<string> = ["John", "Jane", "Doe"];
  const boolArray: GenericType<boolean> = [true, false, true];
}

{
  // generic type with object
  type GenericArray<T> = Array<T>;

  const user: GenericArray<{ name: string; age: number }> = [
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
  // generic type with tuple
  type GenericTuple<T, U> = [T, U];
    const user: GenericTuple<string, number> = ["John Doe", 30];

    const userWithId: GenericTuple<number, { name: string; email: string }> = [
      1234,
      { name: "Jane Doe", email: "" },
    ];

  console.log(userWithId); // Output: [1234, { name: 'Jane Doe', email: '' }]
}


{
    // generic type with union
    type GenericUnion<T, U> = [T, U] 

    type User = { name: string; email: string };

    const user: GenericUnion<number, User> = [1234, { name: "Jane Doe", email: "user@example.com" }];
}