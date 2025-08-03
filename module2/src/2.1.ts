{
  // type assertion

  let anything: any;

  anything = "Next Level Web Development";

  // (anything as string).

  anything = 10;

  // (anything as number).

  const kgToGm = (value: string | number): string | number | undefined => {
    if (typeof value === "string") {
      const convertedValue = parseFloat(value) * 1000;
      return convertedValue;
    }

    if (typeof value === "number") {
      return value * 1000;
    }
  };

  const result = kgToGm(5) as number;
  const result1 = kgToGm("5") as number; // sensitive type must be sure

  // console.log(typeof result1);

  type CustomError = {
    message: string;
  };

  try {
  } catch (error) {
    console.log((error as CustomError).message);
  }
}
