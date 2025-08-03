{
    // spread operator
    // rest operator
    // destructuring
    // spread operator
    const bros1 = ["John", "Doe", "sabbir"];
    const bros2 = ["Sarah", "Smith", ...bros1];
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
    const mentors = Object.assign(Object.assign({}, mentors1), mentors2);
    const greetFriends = (friend1, friend2, friend3) => {
        console.log(`Hello ${friend1}, ${friend2}, and ${friend3}`);
    };
    console.log(greetFriends("Alice", "Bob", "Charlie"), "line 33");
    const allFriends = (...friends) => {
        friends.forEach((friend) => {
            `Hi ${friend}`;
        });
    };
    console.log(allFriends("Alice", "Bob", "Charlie", "Dave", "Eve"), "line 41");
}
