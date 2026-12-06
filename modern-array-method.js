// at() is made for ordered items like array and string
const item = ["a", "b", "c", "d"];

console.log(item.at(0));
console.log(item.at(-1));
console.log("hello".at(-1)); // o
console.log(item.at(4)); // undefined

// if we want to ask for number.at
// we should convert it to string

const number = 1234;

console.log(String(number).at(-1));
console.log(number.toString().at(1));

// flat(), flatMap()
const nested = [1, 2, 4, [2,3,5], [2, [3]]];
console.log(nested.flat());
console.log(nested.flat(Infinity)); // infinity export all [] to one

const post = [
    { id: 1, tags: ["js", "react"]},
    { id: 2, tags: ["django"]}
];
console.log(post.flatMap(post => post.tags)) // convert all array to one and do action

// Array.form() Array.form(source, callback)
console.log(Array.from("abc"));
console.log(Array.from( new Set([1, 2, 1,3]))); // Set require new Set
console.log(Array.from({ length: 3}, (_, index) => index * 3));

// findLast (), findLastIndex()
const numbers = [1, 2, 3, 7, 4, 8];

console.log(numbers.findLast( n => n % 2 ===0));
console.log(numbers.findLastIndex( n => n % 2 === 0));
console.log( numbers.findLast(n => n > 10));  // because none of them higher than 10 it return undefined

// non-mutating copies
const nums = [3, 1, 2];

console.log(nums.toSorted());
console.log(nums.toSorted((a, b) => b - a));
console.log(nums.toReversed());
console.log(nums.toSpliced(1, 1)); // (start, deleteCount, item1, item2) it find index 1 and delete index 1
console.log(nums.with(1, 99)); // add 99 to index 1
console.log(nums); 

// grouping 
const products = [
  { name: "Laptop", type: "tech" },
  { name: "Phone", type: "tech" },
  { name: "Shirt", type: "clothes" }
];

const grouped = Object.groupBy(products, product => product.type);

console.log(grouped.tech)
console.log(Object.keys(grouped));



