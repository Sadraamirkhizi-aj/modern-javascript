// f"" in java script

const name = "sadra";
const age = 20;
const a = 33;
const b = 35;

console.log(` my name is ${name}, and im ${age} years old `);

console.log(`sum: ${b + a}`);

console.log(`max: ${Math.max(a, b)}`); // calling Math library

console.log(` adult: ${age >= 18 ? "yes" : "no"}`)

console.log(` upper case: ${name.toUpperCase()} `);


console.log(` doubled: ${[1, 2, 3, 4, 5].map(n => n *10).join(", ")} `);

const user = {name: "Ali", admin: true};
console.log(`user: ${user,name} ${user.admin ? `(admin)` : ""}`);

// multi line string ""
console.log("sadra\namirkhizi")

// special characters
console.log(`she said \"hi\" `); // when need someone's quote

console.log(`price: \${5}`); // ${5}

console.log(`line_1\nline_2`); // go to new line

console.log(`tab:\tEnd`); // jumps one tab

console.log(`Backslash: \\`); // back slash

console.log(String.raw`C:\new\table`); // regex, its good for windows path

console.log(`${null} ${undefined} ${true} ${[1, 2]} ${{}} ${() => 1}`); // null undefined true 1,2 [object Object] () => 1
// all of data types changes to string 

// we can fix the object and array problem

const name_tags ={
    name: "sadra", tags: ["a", "b"]
};
console.log(`names: ${name}`);
console.log(`names: ${JSON.stringify(name_tags)}`);
// JSON.stringify turns a string to object or array
console.log(`tags: ${name_tags.tags.join( " | " )}`);

// the template literal doesn't sum the numbers like python
const number_1 = 23;
const number_2 = 45;
console.log(` ${number_1}${number_2} `);
console.log(` ${ number_1 + number_2 } `);
console.log(`${a} + ${b}`)

// Building lists and HTML with map

// const html = `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
// console.log(html) // item is not defined

// const wrong = `<ul>${items.map(i => `<li>${i}</li>`)}</ul>`;
// console.log(wrong); 

// formatting number and text inside templates

const price = 3324.5;

console.log(`Total: $${price.toFixed(2)}`); // amount of after . 

console.log(`ID: ${String(5).padStart(3, "0")}`); // fill with 3 zero and add 5 at the end

console.log(`Big: ${new Intl.NumberFormat("fa-IR").format(1234345737)}`);
console.log(`Big: ${new Intl.NumberFormat("en-UK").format(1234345737)}`); // formatting the format like banks 1,000,000

console.log(`Percent: ${Math.round(0.456 * 100)}%`); // calculate percent

// query string
const id = 7;
const page = 2;
const query = " a&b "

console.log(`/api/users/${id}?page=${page}`);
console.log(`/search?q=${query}`);
console.log(`/search?q=${encodeURIComponent(query)}`); // we put encodeURIComponent for user value always


