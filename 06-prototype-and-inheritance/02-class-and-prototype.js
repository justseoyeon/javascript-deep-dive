class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name}가 소리를 냅니다.`;
  }
}

class Dog extends Animal {
  bark() {
    return `${this.name}: 멍멍!`;
  }
}

const dog = new Dog("초코");

console.log(dog.speak());
console.log(dog.bark());

// class 문법도 내부적으로는 함수이며, 메서드는 prototype 객체에 저장됨
console.log("typeof Dog:", typeof Dog);
console.log("dog 자체에 speak 보유?:", Object.hasOwn(dog, "speak"));
console.log("Animal.prototype에 speak 보유?:", Object.hasOwn(Animal.prototype, "speak"));

// extends는 Dog.prototype의 부모를 Animal.prototype으로 연결함
console.log("dog -> Dog.prototype:", Object.getPrototypeOf(dog) === Dog.prototype);
console.log("Dog.prototype -> Animal.prototype:", Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
console.log("dog instanceof Dog:", dog instanceof Dog);
console.log("dog instanceof Animal:", dog instanceof Animal);
