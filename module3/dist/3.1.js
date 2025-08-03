{
    // oop - class
    class Animal {
        constructor(name, species, sound) {
            this.name = name;
            this.species = species;
            this.sound = sound;
        }
        details() {
            return `${this.name} the ${this.species} says ${this.sound}!`;
        }
    }
    const dog = new Animal("Shepard", "Dog", "Woof");
    const cat = new Animal("Whiskers", "Cat", "Meow");
    console.log(dog.details());
    console.log(cat.details());
}
