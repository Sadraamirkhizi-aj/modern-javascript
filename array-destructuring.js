// object destructuring picks values by key name however, array destructuring picks values by position.

const colors = ["red", "green", "blue", "pink"];
const [ first, second ] = colors;
console.log(first, second); 

// skip item 
const [, , third] = colors;
console.log(third);

// rest
const [x = 1, y = 2] = [10];
const [head, ...tail] = [ 1, 2, 3, 4 ];
console.log(x, y);
console.log(head, tail);

// swapping two variable
let a = 1;
let b = 2;
[a, b] = [b, a];
console.log(a, b);

// function that returning an array
const getRange = numbers => [Math.min(...numbers), Math.max(...numbers)];
const [min, max] = getRange([44, 9, 2, 7]);
console.log(min, max);

// object inside array
const users = [
    {id: 1, name: "sadra"},
    {id: 2, name: "ardes"}
];
const [{ name: firstname}, {name: secondname}] = users;
console.log(firstname, secondname);

// array inside object
const post = {title: "hello", tags: ["js,django, react"] };
const { tags: [maintag, ...othertags] } = post;

console.log(maintag, othertags);

// in loop and callbacks
const prices = {laptop: 1500, phone: 400};
for(const [name, price] of Object.entries(prices)) {
    console.log(`${name}: ${price}`);
}
const labels = Object.entries(prices).map(([name, price]) => `${name} --> $${price}`);
console.log(labels);

// in parameters with defaults 
const describe = ({title = "untitled", tags: [maintag = "none"] = [] } = {}) => `${title} (${maintag})`;
console.log(describe({ title: "hello", tags: ["js"] }));
console.log(describe({title: "hello"}))
console.log(describe()); // it cant find the key and value

const [bb, aa] = ["1", "2"];
console.log(aa, bb);

const [xx] = [10, 20] // but if we put {} looking for key but there is no key
console.log(xx);
