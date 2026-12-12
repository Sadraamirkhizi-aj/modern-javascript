// async  basics were covered in the last answer
// promise in full, chaining, error handling

// promise states
// promise is a box for future value

// pending   : waiting
// fulfilled : finished with a value
// rejected  : failed with an error

// ^^^^ once fulfilled or rejected, it never changes again

const wait = (ms, value) =>
    new Promise(resolve => setTimeout(() => resolve(value), ms));

const fail = message =>
    new Promise((_, reject) => reject(message));

// .then, .catch, .finally 

wait(100, "a") // wait 100 ms
  .then(value => {  // runs on success. it return value goes to the next
    console.log(value);
    return value + "b";
  })
  .then(value => console.log(value));

fail("boom")
  .then(() => console.log("never"))
  .catch(error => console.log(error.message)) // runs on any error above it in the chain
  .finally(() => console.log("done")); // always runs. no value passed

  // every method returns a new promise

// execution order 
console.log(1);

Promise.resolve().then(() => console.log(2));
console.log(3)
// ordering is 1 3 2
// 2 wait until the the current code finishes (microtask queue)

// async/await : easier syntax
// structure of async:

// async function name(parameters){   // marks the function. it will always return promise
//   try{
//     const result = await somePromise  // pause this function until the Promise settles. gives the value, or error

//     return result;  
//   } catch (error){
//     return fallbackValue
//   } finally {
//     cleanup()
//   }
// }

// every way to write async:

// async function declaration() {}  // normal named function

// const expression = async function () {}; // run once right now

// const arrow = async () => {};    // most common: callback, react

// const object = {
//   async method() {}
// };

// class Api {
  // async load() {}                // method in object
// }

// (async () => {
//   await Promise.resolve();
// })();



// every way to write await forms:

// const post = await api.get("/post/");  // for talking to the server
// const handleSubmit = async event => {
//   event.preventDefault();
// await api.post("/posts/", {title)
// };

// const [c, d] = await Promise.all([p1, p2]);
// const e = (await response.json()).title;
// await somePromise;



const run = async () => {
  try {
    const first = await wait(100, "a");
    const second = await wait(100, first + "b");

    return second;
  } catch (error) {
    console.log(error.message);
    return "fallback";
  } finally {
    console.log("finished");
  }
};

run().then(console.log);

const load = async () => {
  try {
    await fail("network down");
  } catch (error) {
    console.log(error.message);
  }
};

load();






