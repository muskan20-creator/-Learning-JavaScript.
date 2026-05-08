// JavaScript Number Method 1: toString()
// Short Explanation

// toString() converts a number into a string (text).

// Simple Example
let price = 500;
let result = price.toString();

console.log(result);      // "500"
console.log(typeof result); // string
// Your Question

If:

let num = 75;
let result = num.toString();

// What will typeof result be?  string

// JavaScript Number Method 2: toFixed()
// Short Explanation

// toFixed() keeps a number with a fixed number of decimal places.

// Simple Example
let price = 99.456;

console.log(price.toFixed(2));

Output:

99.46
// Your Question

// What will be the output?

let num = 12.897;

console.log(num.toFixed(1)); // 12.9


// JavaScript Number Method 3: toPrecision()
// Short Explanation

// toPrecision() formats a number to a specified total length (digits).

// Simple Example
let num = 123.456;

console.log(num.toPrecision(4));

Output:

123.5
// Your Question

// What will be the output?

let num = 45.6789;

console.log(num.toPrecision(3)); // 45.7

// JavaScript Number Method 4: Number()
// Short Explanation

// Number() converts a value into a number.

// Simple Example
let price = "250";

let result = Number(price);

console.log(result);
console.log(typeof result);

Output:

250
number
// Your Question

// What will be the output?

let value = "99";

console.log(Number(value)); // 99


// JavaScript Number Method 5: parseInt()
// Short Explanation

// parseInt() converts a value into a whole number (integer).

// Simple Example
let price = "45.99";

console.log(parseInt(price));

Output:

45
// Your Question

// What will be the output?

console.log(parseInt("120px")); // 120


// JavaScript Number Method 6: parseFloat()
// Short Explanation

// parseFloat() converts a value into a decimal number.

// Simple Example
let weight = "72.5kg";

console.log(parseFloat(weight));

Output:

72.5
// Your Question

// What will be the output?

console.log(parseFloat("19.99$")); // 19.99


// JavaScript Number Method 7: isNaN()
// Short Explanation

// isNaN() checks if a value is Not a Number.

// Simple Example
console.log(isNaN("hello"));

Output:

true
// Your Question

// What will be the output?

console.log(isNaN(500)); // false


// JavaScript Number Method 8: isFinite()
// Short Explanation

// isFinite() checks if a number is a real finite number.

// Simple Example
console.log(isFinite(100));

Output:

true
// Your Question

// What will be the output?

console.log(isFinite(Infinity)); // false


// JavaScript Number Method 9: Number.isInteger()
// Short Explanation

// Number.isInteger() checks if a value is a whole number.

// Simple Example
console.log(Number.isInteger(25));

Output:

true
// Your Question

// What will be the output?

console.log(Number.isInteger(12.5)); // false

// JavaScript Number Method 10: Number.isNaN()
// Short Explanation

// Number.isNaN() checks strictly if a value is NaN (Not a Number).

// Simple Example

console.log(Number.isNaN("hello" * 2));

Output:

true

// Your Question

// What will be the output?

console.log(Number.isNaN("100")); // false



// 🔥 Combined Example 1 (Multiple Methods Together)
let price = "99.99px";

let num = parseFloat(price);   // 99.99
let fixed = num.toFixed(1);    // "100.0"
let isInt = Number.isInteger(num); // false

console.log(num);
console.log(fixed);
console.log(isInt);


// 🔥 Combined Example 2
let value = "45.5";

let num = Number(value);        // 45.5
let check = isNaN(num);         // false
let intCheck = Number.isInteger(num); // false

console.log(num, check, intCheck);


// 🧩 Final Challenge (Your Turn)

// A shop has this price:

let price = "120.75rs";

// Task:
// Convert it into a number
// Make it 1 decimal place
// Check if it is a valid number
// Check if it is an integer

let num = parseFloat(price);        // 120.75
let fixed = num.toFixed(1);         // "120.8"
let isValid = !isNaN(num);          // true
let isInt = Number.isInteger(num);  // false