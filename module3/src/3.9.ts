{
  // abstraction : 1. interface 2. abstract

  interface Vehicle {
    name: string;
    model: number;
  }

  const vehicle: Vehicle = {
    name: "Toyota",
    model: 2000,
  };

  // idea
  interface Vehicle1 {
    startEngine(): void;
    stopEngine(): void;
    move(): void;
  }

  // real implementation
  class Car implements Vehicle1 {
    startEngine(): void {
      console.log(`I am starting the car engine`);
    }
    stopEngine(): void {
      console.log(`I am stopping the car engine`);
    }
    move(): void {
      console.log(`I am stopping the car`);
    }

    test() {
      console.log(`I am just testing`);
    }
  }

  const toyotaCar = new Car();
  toyotaCar.startEngine();

  //
}

{
  // abstract class

  // idea
  abstract class Car2 {
    abstract startEngine(): void;
    abstract stopEngine(): void;
    abstract move(): void;

    test() {
      console.log(`I am just testing`);
    }
  }

  class ToyotaCar extends Car2 {
    startEngine(): void {
      console.log("I am starting the car engine");
    }
    stopEngine(): void {
      console.log("I am stopping the car engine"); 
    }
    move(): void {
      console.log("I am moving the car engine");
    }
  }

  const toyota = new ToyotaCar();
  toyota.startEngine();

  //
}
