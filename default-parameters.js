// old way
function greet(name){
    name = name === undefined ? "guest" : name;
    return `hello ${name}`;
}

// but in modern 
function greet(name = "guest") { // guest is default parameters
    return `hello ${name}`;
}

console.log(greet());
console.log(greet("sadra"));
console.log(greet(undefined)); // its return defaults to

// skeleton
// function name(parameters = default value){};
// const name = (param = default value) => {};

// several defaults
const create_user = (name = "guest", age = 18, role = "user") => ({name, age, role});
console.log(create_user());
console.log(create_user("sadra", 20));

// one defaults
const double = (n = 1) => n * 2;
console.log(double());
console.log(double(5));

// defaults can use earlier parameters

const make_Box = (width = 10, height = width) => ({ width, height });

console.log(make_Box());
console.log(make_Box(5));
console.log(make_Box(5, 8))

// a default can be a function call on every call 

const now = () => Date.now();
const log = (message, time = now()) => ` ${time}: ${message}`;

console.log(log("first"));
console.log(log("second")) // adding settimeout

const addItem = (item, list = []) => {
    list.push(item);
    console.log(list);
    return list;
};
console.log(addItem("a"));
console.log(addItem("b"));

const createButton = ({ label = "click", color = "blue", size = "md"} = {}) => ` ${label} | ${color} | ${size}`;  // if we write = object it means it is default parameters                        
console.log(createButton());
console.log(createButton({label: "save"}));
console.log({color: "red", size: "xl"})

// array parameter with defaults
const point = ([ x= 0, y = 0] = []) => `(${x}, ${y})`;

console.log(point());
console.log(point([3]));
console.log(point([3, 4]));

// traps

// when we want to use default, just undefined can be triggers the default
const trap_1 = (a = 1, b) => [a, b]; // b = undefined
console.log(trap_1(undefined, 5)); // [1, 5] we should put undefined to get the default parameters in the output
console.log(trap_1(5)); // [1, 5]

// const trap_2 = (a = b, b = 2) => [a, b]; reference error
// trap_2();

const a = (x, y) => {};
const b = (x, y = 2) => {}; 
const c = (x = 1, y) => {}; // 0 because of first default parameters
const d = (x=3, y = 4) => {};

console.log(a.length, b.length, c.length, d.length); // 2 1 0 0

const defaults = { theme: "dark"};
const useConfig = (config = defaults) => {
    config.theme = "light";
    return config;
}
useConfig()
console.log(defaults);