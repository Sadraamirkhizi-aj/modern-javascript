// json : is text that describe data. used to send between front and backend

const user = { name: "Sadra", age: 20, tags: ["js", "react"] };

const text = JSON.stringify(user); // object --> JSON text

console.log(text);
console.log(typeof text); // string

const back = JSON.parse(text); // JSON text -->  object

console.log(back.tags[0]);

console.log(JSON.stringify(user, null, 2)); // double quotes only, no comments, no trailing commas, no undefined, no function
// console.log(JSON.stringify(value, replacer, space)); // replacer: function or array, space: number or string
console.log(JSON.stringify(user, null, 4));
console.log(JSON.stringify(user, null, "--"));

const data = {
  a: undefined,
  b: () => 1,
  c: new Date(0),
  d: NaN,
  e: new Set([1, 2]),
  f: new Map([["x", 1]])
};

console.log(JSON.stringify(data)); // {"c":"1970-01-01T00:00:00.000Z","d":null,"e":{},"f":{}}
// undefined and function are dropped
// data becomes string
// NaN become null
// set and Map become {}

// bad JSON throws
try{
    JSON.parse("{name: 'sadra'}");
} catch(error) {
    console.log(error.name);
}
// right JSON
try {
  const user = JSON.parse('{"name": "Sadra"}');

  console.log(user.name);
} catch (error) {
  console.log(error.name);
}

// fetch basics
const loadPost = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1");

  console.log(response.ok); // true for status 200 to 299
  console.log(response.status); // 200, 404, 500

  const post = await response.json(); // parse body as a JSON 
//                   response.text()     body as text
  console.log(post.title);
};

loadPost();

// methods, headers, body
// const params  = new URLSearchParams({ page: 2, search: " react js " });
// const response = await fetch (` /api/posts?${params} `);

// post 
const response = await fetch(" /api/posts ",{
    method: "post", // create
    headers:{ "Content-Type": "application/json" },
    body: JSON.stringify({ title: "hello", content: "First post"})
});
const created = await response.json();

// PATCH, PUT, DELETE
await fetch(" /api/poster/1", {
  method: "PATCH", // change some fields
  headers: { "content-type": "application/json"},
  body: JSON.stringify({ title: "updated title"})
});
// put: replace whole item
// delete: remove item