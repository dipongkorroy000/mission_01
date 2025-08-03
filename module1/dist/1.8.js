{
    // destructuring
    const user = {
        id: 345,
        name: {
            firstName: "Hamid",
            middleName: "abdul",
            lastName: "Parsian",
        },
        contactNo: "017415455",
        address: "Uganda",
    };
    const { contactNo: phoneNum, name: { lastName: midName }, } = user;
    // array destructuring
    const myFriends = ["chandler", "joey", "ross", "rachel", "san"];
    const [a, b, bestFriend, ...allFriends] = myFriends;
    console.log(allFriends);
}
