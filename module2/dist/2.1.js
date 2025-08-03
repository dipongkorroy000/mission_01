{
    // type assertion
    let anything;
    anything = "Next Level Web Development";
    // (anything as string).
    anything = 10;
    // (anything as number).
    const kgToGm = (value) => {
        if (typeof value === "string") {
            const convertedValue = parseFloat(value) * 1000;
            return convertedValue;
        }
        if (typeof value === "number") {
            return value * 1000;
        }
    };
    const result = kgToGm(5);
    const result1 = kgToGm("5"); // sensitive type must be sure
    try {
    }
    catch (error) {
        console.log(error.message);
    }
}
