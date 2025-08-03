{
  // spread operator
  // rest operator
  // destructuring

  // spread operator
  const bros1: string[] = ["John", "Doe", "sabbir"];
  const bros2: string[] = ["Sarah", "Smith", ...bros1];
  // alternatively
  bros1.push(...bros2);

  const mentors1 = {
    typescript: "Mezba",
    redux: "Mir",
    dbms: "Mizan",
  };

  const mentors2 = {
    prisma: "Firoz",
    next: "Tanmoy",
    cloud: "Nahid",
  };

  const mentors = {
    ...mentors1,
    ...mentors2,
  };

  const greetFriends = (friend1: string, friend2: string, friend3: string) => {
    console.log(`Hello ${friend1}, ${friend2}, and ${friend3}`);
  };

  console.log(greetFriends("Alice", "Bob", "Charlie"), "line 33");

  const allFriends = (...friends: string[]) => {
    friends.forEach((friend: string) => {
      `Hi ${friend}`;
    });
  };

  console.log(allFriends("Alice", "Bob", "Charlie", "Dave", "Eve"), "line 41");
}
