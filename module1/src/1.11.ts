{
  // ternary operator | optional chaining | nullish coalescing operator

  const age: number = 20;

  //   if (age >= 18) {
  //     console.log("adult");
  //   } else {
  //     console.log("not adult");
  //   }

  // alternative ternary operator
  const isAdult = age >= 18 ? "adult" : "not adult";
  // console.log(isAdult);

  // nullish coalescing operator

  // null / undefined ---> decision making

  const isAuthenticated = null;
  const isAuthenticated2 = undefined;

  const result = isAuthenticated ?? "Guest";

  const result1 = isAuthenticated2 ? isAuthenticated : "Guest";

  //   console.log(result, "|", result1);

  type User = {
    name: string;
    address: {
      city: string;
      road: string;
      presentAddress: string;
      permanentAddress?: string;
    };
  };

  const user: User = {
    name: "abir",
    address: {
      city: "dinajpur",
      road: "jonglipir",
      presentAddress: "Bochagonj",
    },
  };

  const permanentAddress = user?.address?.permanentAddress ?? "No Permanent Address";

  console.log(permanentAddress);
}
