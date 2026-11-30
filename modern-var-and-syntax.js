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

user = {name: "C"}

console.log("---------------------------------------------------------------------")

let x;
console.log(x);
// const y;  Missing initializer in const declaration

// we use let when we need it truly

// in modern we can write if + let, with const

let label;
if(age >= 18){
    label = "adult";
}else{
    label = "minor";
}

const age_label = age >= 18 ? "adult" : "minor";
                        //  if true

// Case	Style	Example
// متغیر و تابع / variables and functions	camelCase	userName, getTotal
// ثابت‌های واقعی (در زمان نوشتن معلوم) / true constants	UPPER_SNAKE_CASE	MAX_USERS
// کامپوننت و class	PascalCase	ProductCard
// بولین / booleans	شروع با is / has	isLoading, hasError
