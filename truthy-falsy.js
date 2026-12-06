const falsyValues = [false, 0, -0, 0n, "", null, undefined, NaN];
falsyValues.forEach( value => console.log(Boolean(value)));
// all of them is falsy

// truthy surprises
console.log(Boolean("0"));
console.log(Boolean("false"));
console.log(Boolean([]));
console.log(Boolean({}));
console.log(Boolean(-1));
console.log(Boolean(function () {}));

// convert to boolean
console.log(!!"sadra");
console.log(!!0);
// (!!) it is short of boolean(value)

// || and &&
console.log("Sadra" || "Guest"); // if "sadra" true print it, if not print "guest"
console.log("" || "Guest");
console.log(null || undefined || 0 || "last");
console.log("Sadra" && "Welcome"); // if "sadra" falsy print it, if it is not return "welcome"
console.log(0 && "Welcome");
console.log(1 && 2 && 3);
console.log(1 && 0 && 3);

const user = { name: "Sadra" };
const isLoggedIn = true;
isLoggedIn && console.log("Welcome");
!isLoggedIn || console.log("Logged in"); // (!) flips true into false
const city = user.city || "Unknown";
const upperName = user && user.name.toUpperCase();
console.log(city);
console.log(upperName);

