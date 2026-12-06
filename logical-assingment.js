// (?.) 
// a?.b reads b only if a is not null or undefined

const user = { name: "Sadra", address: { city: "Tehran" } };
const guest = {};

console.log(user.address?.city);
console.log(guest.address?.city);
console.log(guest.address.city)


const data = { list: [10, 20], greet() { return "hi"; } };

console.log(data.list?.[0]);
console.log(data.greet?.());
console.log(data.missing?.());
console.log(data.missing?.[0]);
// obj?.key  use property
// obj?.[index] use index or dynamic key
// fn?.() call a function that may not exist

const settings = { theme: "", volume: 0, lang: null, user: "Sadra" };
settings.theme ||= "dark"; // false
settings.volume ??= 50; // was 0
settings.lang ??= "en"; // is null
settings.user &&= settings.user.toUpperCase(); // truth
console.log(settings);