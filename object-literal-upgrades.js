const createUser = (name, age) => ({ name, age, active: true });
console.log(createUser("Sadra", 20));
// making the object shorter

const counter = {
  count: 0,
  increment() {
    this.count++;
    return this.count;
  }
};

console.log(counter.increment());
console.log(counter.increment());

const key = "email";  // making key out of object
const user = {[key]: "ssagemr.@gmail.com"}; // without [] key become literally key 
console.log(user);

// and using template literals
const field = "title";
const error = {[`${field} error`]: "required" };
console.log(error);

// combining object, key, value with arrow method
const setField = (object, key, value) => ({ ...object, [key]: value });
console.log(setField({name: "sadra"}, "city", "tabriz"));
console.log(setField);

// getter and setter 

// trap : arrow returning an object
const a = () => { id: 33 };
const b = () => ({id : 33});
console.log(a());
console.log(b());

const copy ={ ...person, first: 13};
// console.log(copy.fullname); needs to be defined
// console.log(copy, copy.first); // its not too because of person



