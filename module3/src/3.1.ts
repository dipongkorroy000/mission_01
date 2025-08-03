// {
//   // oop - class

//   class Animal {
//     name: string;
//     species: string;
//     sound: string;

//     constructor(name: string, species: string, sound: string) {
//       this.name = name;
//       this.species = species;
//       this.sound = sound;
//     }

//     details() {
//       return `${this.name} the ${this.species} says ${this.sound}!`;
//     }
//   }

//   const dog = new Animal("Shepard", "Dog", "Woof");
//   const cat = new Animal("Whiskers", "Cat", "Meow");

//   console.log(dog.details());
//   console.log(cat.details());
// }

{
  // oop - class
  // short way to create a class of public properties

  class Animal {
    constructor(public name: string, public species: string, public sound: string) {}

    details() {
      return `${this.name} the ${this.species} says ${this.sound}!`;
    }
  }

  const dog = new Animal("Shepard", "Dog", "Woof");
  const cat = new Animal("Whiskers", "Cat", "Meow");

  console.log(dog.details());
  console.log(cat.details());
}
