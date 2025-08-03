{
    // nullable types | unknown types
    const searchName = (value) => {
        if (value) {
            console.log("searching");
        }
        else {
            console.log("there is nothing to search");
        }
    };
    // searchName(null);
    // unknown types
    const getSpeedInMeterPerSecond = (value) => {
        if (typeof value === "number") {
            const convertedSpeed = (value * 1000) / 3600;
            console.log(`The speed is ${convertedSpeed} ms^-1`);
        }
        else if (typeof value === "string") {
            const [num, unit] = value.split(" ");
            const convertedSpeed = (parseFloat(num) * 1000) / 3600;
            console.log(`The speed is ${convertedSpeed} ms^-1`);
        }
        else {
            console.log("wrong input");
        }
    };
    //   getSpeedInMeterPerSecond(null);
    // never
    function throwError(msg) {
        throw new Error(msg);
    }
    throwError("error done");
}
