{
  // utility type
  // Pick

  type Person = {
    name: string;
    age: number;
    email?: string; // optional property
    contactNo: string;
  };

  // pick utility type
  type Name = Pick<Person, "name">;

  type NameAndAge = Pick<Person, "name" | "age">;

  // Pick inverse Omit type
  type OmitContactNo = Omit<Person, "age">;

  // Required utility type
  type PersonRequired = Required<Person>;

  // Partial utility type
  type PersonPartial = Partial<Person>; // makes all properties optional

  // Readonly utility type
  type PersonReadOnly = Readonly<Person>; // makes all properties readonly

  const person: PersonReadOnly = {
    name: "John Doe",
    age: 30,
    email: "john.doe@example.com",
    contactNo: "123-456-7890",
  };

  // person.name = "Amir"; // not allowed
}
{
  // Record utility type
  // type Doc = {
  //   a: string;
  //   b: number;
  // };

  type RecordDoc = Record<string, string>;

  // Record<string, string> creates a type with string keys and string values
  const newDoc: RecordDoc = {
    a: "World",
    b: "100",
    c: "null",
  };
}

{
  const doc: Record<string, unknown> = {};

  doc.a = "Hello";
  doc.b = 42;
  doc.c = true;
}
