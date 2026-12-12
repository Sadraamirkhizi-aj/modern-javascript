class User {
    constructor(name, age){
        this.name = name; // the object before the dot at the call
        this.age = age;
    }

    greet(){
        return `hi ${this.name}`;
    }
}
const user = new User("sadra", 20);
// new creates an object from a class or constructor function

console.log(user.greet());
console.log(user); // user_1 = user_2
console.log(typeof User);
console.log(user instanceof User); // was this object created by this class
// constructor runs once on new 

// fields are properties of the class
class Counter {
  count = 0;
}

const a = new Counter();
const b = new Counter();

a.count = 5;

console.log(a.count, b.count);
// Every object made with new gets its own copy. Changing a.count does not change b.count.

// private field
// A name starting with # can be used only inside the class. Outside code cannot read it or change it.

class Account {
  #balance = 100;

  deposit(amount) {
    if (amount <= 0) {
      return this.#balance;
    }

    this.#balance += amount;
    return this.#balance;
  }
}

const account = new Account();

console.log(account.deposit(50));
console.log(account.deposit(-999));
// console.log(account.balance); cant read because private field

// getter
// a getter is a method you read like a property, without ()
class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.width * this.height;
  }
}

const rectangle = new Rectangle(3, 4);

console.log(rectangle.area);

rectangle.width = 10;

console.log(rectangle.area);

// static
// static means: this belongs to the class itself, not to the objects made from it.

class User {
  static count = 0; // belongs to the class itself

  constructor(name) {
    this.name = name;
    User.count++;
  }
 
  static create(name) {
    return new User(name);
  }
}

const first = new User("Sadra");
const second = User.create("Ali");

console.log(User.count);
console.log(first.count);
console.log(typeof first.create);

// inheritance 
// extends inherits super()

class Animal {
  constructor(name) {
    this.name = name;
  }

  speak() {
    return `${this.name} makes a sound`;
  }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }

  speak() {
    return `${super.speak()}: woof`;
  }
}

const dog = new Dog("Rex", "Lab");

console.log(dog.speak());
console.log(dog instanceof Dog, dog instanceof Animal);

// structure of class 
class Name extends Parent {
  static count = 0;
  field = 0;
  #privateField = 1;

  constructor(arg) {
    super(); // 1
    this.arg = arg; // 2  
  }

  method() {}

  get value() {
    return this.#privateField;
  }

  set value(newValue) {
    this.#privateField = newValue;
  }

  #privateMethod() {}

  static create() {
    return new Name();
  }
}

