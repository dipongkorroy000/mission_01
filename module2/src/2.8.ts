{
  // promise

  type ToDo = {
    userId: number;
    id: number;
    title: string;
    completed: boolean;
  };

  const getToDo = async (): Promise<ToDo> => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    const data = await res.json();
    return data;
  };

  getToDo().then((data) => {
    console.log(data);
  });

  type Something = {
    name: string;
    age: number;
  };

  // simulate a promise
  const createPromise = (): Promise<Something> => {
    return new Promise((resolve, reject) => {
      const data: Something = { name: "John", age: 30 };
      if (data) {
        resolve(data);
      } else {
        reject("failed to fetch data");
      }
    });
  };

  // calling create promise function

  const showData = async (): Promise<Something> => {
    const data: Something = await createPromise();
    return data;
  };

  showData()
    .then((data) => console.log(data))
    .catch((error) => console.error(error));
}
