export const add = (a, b) => a + b;
export const PI = 3.14;

const multiply = (a, b) => a * b;
export default multiply; // our modules is multiply

// import multiply, { add, PI } from "./math.js"; // importing model
//      modules     variables       folder name
// console.log(add(2, 3), PI, multiply(2, 3));
//         parameters var     
// import { add as sum, PI as pi } from "./math.js";
// import * as math from "./math.js";
// import "./setup.js";

// console.log(sum(1, 2), pi);
// console.log(math.add(1, 2), math.default(2, 3));
// import * as math collects all exports into one object. Default lives at math.default. import "./setup.js" only runs the file.

// export { default as Button } from "./Button.jsx";
// export { default as Card } from "./Card.jsx";
// export * from "./helpers.js"; gather all export into helpers.js
