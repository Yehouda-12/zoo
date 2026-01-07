export class Animal {
  #energy = 100;
  constructor(name) {
    this.name = name;
    this.#energy = this.#energy;
  }
  getEnergy() {
    return this.#energy;
  }
  eat(amount) {
    if (amount <= 0) {
      throw new Error("Amount must be positive");
    }

    this.#energy = Math.min(100, this.#energy + amount);
  }
  speak() {
    return "...";
  }
}

export class Dog extends Animal {
  speak() {
    return "woof";
  }
}
export class Cat extends Animal {
  speak() {
    return "Miaou";
  }
}

const dog = new Dog("Ori");
const cat = new Cat("YEHIEL");
