// we remember in fundamental we have 3 variable var, let, const

// in same scope we can just declare var
// var hoisting is undefined and let, const is tdz (temporal dead zone)

if (true){
    let a = 1;
    const b = 2;
    var c = 3;
}
console.log(c);
console.log(typeof a);
console.log(typeof b);
console.log(typeof c);
console.log("---------------------------------------------------------------------")

// nesting and lookup

const outer = "0";

if (true) {
    const inner = "1";
    console.log(outer, inner); // the inner block sees outward, but the outside cant see in
}
console.log(outer);
console.log(typeof inner);

const user = { name: "A"};

user.name = "B";
// console.log(user); type error

// user = {name: "C"} error to reassigning const

console.log("---------------------------------------------------------------------")

let x;
console.log(x);
// const y;  Missing initializer in const declaration

// we use let when we need it truly

// in modern we can write if + let, with const

let age = 20;
if(age >= 18){
    label = "adult";
}else{
    label = "minor";
}

const age_label = age >= 18 ? "adult" : "minor";
//                          if true

// loop with const ( a new variable each time)

// let
for (let i = 0; i<3; i++){
    console.log( typeof i);
}
// console.log( typeof i); // undefined

// 
// for( const i = 0; i<3; i++){
//     console.log(i);
// }

// but we can write loop with const

for( const n of [1, 2, 3, 4]){
    console.log(n * 3 );
}

for (const key in { a: 1, b: 2 }){
    console.log(key)
}

// we write normal loop and while with let
// we write const -- of and const -- in with const
const fns = [];
for (let i = 0; i<3; i++ ){
    fns.push(() => i); 
}
console.log(fns.map(f => f()));


// writing switch with const
switch (1){
    case 1:{
        const msg = "one";
        console.log(msg);
        break;
    }
    case 2: {
        const msg = "two";
        console.log(msg);
        break;
    }
}

// Case	                                        Style	                Example
//  variables and functions	                camelCase	                userName, getTotal
// true constants	                      UPPER_SNAKE_CASE	            MAX_USERS
// class	                               PascalCase	                ProductCard
//  booleans	                           is / has	                    isLoading, hasError


