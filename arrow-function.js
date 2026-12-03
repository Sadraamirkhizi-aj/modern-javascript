const add = (a,b) => a + b;
const double = n => n * 2;

const hi = () => "hi";

const sum = (a, b, c) => {
    const s = a + b + c;
    return s
};
console.log (add(2,3), double(4), hi(), sum(1, 2, 3));

// rule of arrow function
// 1. for one parameter no () needed but zero or more than one parameters need
// 2. if we don't write {} value after returns by itself , but if we write it it needs to write return inside {}

// trap 1:
// if we want to write object with => we should put {} inside ()
const wrong = () => {name: "sadra"};
const right = () => ({name: "a"});
console.log(` ${wrong()}\n${right()}`)
console.log(wrong(), right());

// trap 2:
// writing map without return ()
console.log([1, 2, 3, 4].map(n => n + 10));
console.log([1, 2, 3, 4].map(n => {n + 10} )); // because of {}

// what does not map have
// own this ---> take this from outside 
// own args ---> use rest: (... args)
// new      ---> new( () => {}) () gives type error
// hoisting ---> lives in const so tdz

const timer = {
    second: 0,
    start() {
        [1, 2, 3, 4, 5].forEach( () => {
            this.second++;
        })
    }
};
timer.start()
console.log(timer.second);


// other modern map tools
const show = ({name, age = 17}) => `is: ${name}\nage is: ${age}`;   // template literal
const make_user = (name, age) => ({ name, age, adult: age >= 18});
const sum_of = a => b => a + b;

console.log(show({ name: "sadra"}));
console.log(make_user("reza", 55));
console.log(sum_of(10)(345));