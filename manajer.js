import { Animal, Cat, Dog } from "./animal.js";
import { test, describe } from "node:test";
import assert from "node:assert";

class Zoo {
  #animals = [];

  addAnimal(animal) {
    if (!(animal instanceof Animal)) {
      throw new Error("Invalid animal type");
    }
    this.#animals.push(animal);
  }
  makeAllSpeak() {
    return [...this.#animals].map((animal) => animal.speak());
  }
}
// const zoo = new Zoo()
// const dog = new Dog('Ori')
// const cat = new Cat('YEHIEL')
// zoo.addAnimal(dog)
// zoo.addAnimal(cat)
// console.log(zoo.makeAllSpeak());
describe("class Zoo", () => {
  test("addAnimal method should add valid animals", () => {
    const zoo = new Zoo();
    const dog = new Dog("Ori");
    const cat = new Cat("YEHIEL");
    zoo.addAnimal(dog);
    zoo.addAnimal(cat);
    assert.deepStrictEqual(zoo.makeAllSpeak(), ["woof", "Miaou"]);
  });

  test("Animal.eat() increases energy and never goes above 100", () => {
    const dog = new Dog("Ori");
    dog.eat(30);
    assert.strictEqual(dog.getEnergy(), 100);
  });
  test("Zoo.addAnimal() throws an Error when adding something that is not an Animal", () => {
    const zoo = new Zoo();
    assert.throws(() => {
        zoo.addAnimal({});
    }, {
        name: "Error",
        message : "Invalid animal type"})
  });
});
