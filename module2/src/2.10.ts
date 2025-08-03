{
  // mapped types

  const arrayOfNumbers: number[] = [1, 2, 3];

  // const arrayOfStrings: Array<string> = ['1', '2', '3'];

  const arrayOfStrings: string[] = arrayOfNumbers.map((num) => num.toString());

  // console.log(arrayOfStrings); // ['1', '2', '3']
}

{
  type AreaNumber = {
    height: number;
    width: number;
  };

  //   type AreaString = {
  //     height: string;
  //     width: string;
  //     };

  type Height = AreaNumber["height"]; // look up type

  type AreaString = {
    [Key in keyof AreaNumber]: string;
  };

  const area: AreaString = {
    height: "100",
    width: "200",
  };

  console.log(area); // { height: '100', width: '200' }
}

{
  // Mapped type to convert AreaNumber to AreaString
  type AreaString<T> = {
    [Key in keyof T]: T[Key];
  };

  const area: AreaString<{ height: string; width: number }> = {
    height: "100",
    width: 100,
  };

  console.log(area); // { height: '100', width: 100 }
}
