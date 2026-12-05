// destructuring: pulls variable out of an object 
// old way
// const name = user.name;
// const age = user.age;

// new way 
// const {key1, key2} = object;


const user = { name: "sadra", age: 20, city: "tabriz" };

const {name,age} = user; // same name and value is match 
const {name: userName, age: userAge} = user; // renaming
const {role = "front-end" } = user // adding new key and value
const { role: userRole = "guest" } = {name: "sadra sa"}; // rename and default together

// when we change things it doesnt effect to main object if we want to see changes we should call the new keys

console.log( Object.keys(user) );

console.log(name);
console.log(age);
console.log(role);
console.log(userRole);

// nested destructuring
const person = {
    name: "username",
    address: {
        city: "person's city ",
        street: " person's street "
    },
    password: "secret"
}
const {address, address: {city, street}} = person;
console.log(city, street);
console.log(address, street);

const {password, ...safeUser} = user;
console.log(safeUser);

const showUser = ({name, age = 20}) => ` ${name} and ${age} `
console.log(showUser({ name: "sadra", age: 20 }));
console.log(showUser({name: "sadra sa"}))

// assigning to existing variable
let son;
let dad;
({ son, dad} = {son: "sadra", dad: "reza"}); // be careful about the parentheses 
console.log(son, dad);

// if we miss a define value, it gives value error
const {email} = {name: "sadra"};
console.log(email);

// renaming direction
const {check: username} = {check: "sadra" };
console.log(check); // reference error
console.log(username);
// its  with {name: username} = .........

