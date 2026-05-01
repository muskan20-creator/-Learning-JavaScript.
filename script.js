let text1 = "hello world";
console.log(text1.toUpperCase());

let text2 = "HELLO WORLD";
console.log(text2.toLowerCase());

let text3 = "   hello world   ";
console.log(text3.trim());

let text4 = "JavaScript";
console.log(text4.slice(0, 4)); // Java

let text5 = "Programming";
console.log(text5.substring(0, 6)); // Progra

let text6 = "I like cats";
console.log(text6.replace("cats", "dogs"));

let text7 = "I love JavaScript";
console.log(text7.includes("Java")); // true

let text8 = "Hello world";
console.log(text8.indexOf("world")); // 6

let text9 = "apple,banana,mango";
console.log(text9.split(","));

let firstName = "Ali";
let lastName = "Amin";

console.log(firstName.concat(" ", lastName));