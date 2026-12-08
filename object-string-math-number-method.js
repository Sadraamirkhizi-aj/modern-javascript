const prices = {laptop: 1500, phone: 800};

console.log(Object.keys(prices));
console.log(Object.values(prices));
console.log(Object.entries(prices));

// because its object and i cant use map for object we should convert it
const doubled = Object.fromEntries(
    Object.entries(prices).map(([name, price]) => [name, price * 2])
);
console.log(doubled);

console.log("toString" in {}); // sees inherited keys
console.log(Object.hasOwn({}, "toString")); // sees only own keys
console.log(Object.hasOwn({ a: 1 }, "a"));

// merge and deep copy

const a = { x: 1};
const b = { y:2 };

console.log(Object.assign({}, a, b));
console.log(Object.assign(a, b));
console.log(a);

const user = {name: "sadra", address: { city: "tabriz" } };
const deep = structuredClone(user); // clone the user to deep
deep.address.city = "tbz";

console.log(user.address.city);
console.log(deep.address.city);

// string methods

const text = "  Hello sadra  ";

console.log(text.trim());
console.log("Hello World".includes("Wo"));
console.log("Hello World".startsWith("he"));
console.log("Hello World".endsWith("d"));
console.log("hello".slice(4, 6 + 1));
console.log("hello".slice(-2));
console.log("a-b-c".split("-")); // remove - and return array
console.log(["a", "b"].join("+")); // add + between items
console.log("a-b-c".replace("-", "+")); // a + b -c: means replace first - with +
console.log("a-b-c".replaceAll("-", "+")); // replace all - with +
console.log("5".padStart(3, "0")); // make length 3 and add 0 before 3
console.log("ab".repeat(3)); // repeats 3 times 

// sort string correctly

const words = ["c", "f", "a", "G"];

console.log(words.toSorted());
console.log(words.toSorted((x, y) => x.localeCompare(y)));

// math methods 
console.log(Number("42"));
console.log(Number(""));
console.log(Number("12px"));
console.log(parseInt("12px"));
console.log(parseFloat("3.14abc"));
console.log(Number.isInteger(5.5));
console.log(Number.isNaN("abc"));
console.log(isNaN("abc"));

console.log(Math.round(2.5), Math.round(-2.5));
console.log(Math.floor(-2.5), Math.ceil(2.1), Math.trunc(-2.9));
console.log(Math.max(1, 5, 3), Math.min(1, 5, 3));
console.log(Math.floor(Math.random() * 10));

// format
console.log((1234.543).toFixed(2));
console.log(typeof (1234.234).toFixed(2));
console.log(new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"}).format(1500));

