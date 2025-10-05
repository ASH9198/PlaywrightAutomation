/* Arthematic Operators */
let a = 10;
let b = 5;
console.log("a + b =", a + b); // Addition
console.log("a - b =", a - b); // Subtraction
console.log("a * b =", a * b); // Multiplication
console.log("a / b =", a / b); // Division
console.log("a % b =", a % b); // Modulus
console.log("a ** b =", a ** b); // Exponentiation
console.log("++a =", ++a); // Pre-increment
console.log("b-- =", b--); // Post-decrement

/* In Javascript we can use + operator on Strings */
let firstName = "Ashish"
let lastName = "Ageeru"
console.log(firstName +" "+ lastName)

let num1 = 55;
let variable = "Hello";
console.log(num1+variable);

/* Assignment Operators in Javascript */
let x = 20; // Assignment Operator
let y = 10;
x = x + y; // x += y;
console.log(x);
x = x - y; // x -= y;
console.log(x);
x = x * y; // x *= y;
console.log(x);
x = x / y; // x /= y;
console.log(x);
x = x % y; // x %= y;
console.log(x);
x = x ** y; // x **= y;
console.log(x);

/* Javscript Comparison Operators */
let t = 6;

console.log(t == 5);
console.log(t != 5);
console.log(t >= 5);
console.log(t <= 5);
console.log(t > 5);
console.log(t < 5);

/* Javascript Logical Operators */

// And (&&)
console.log(true && "Hello");   // Output: Hello
console.log(false && "Hello");  // Output: false
// OR (||)
console.log(false || "Default"); // Output: Default
console.log("Hi" || "Default");  // Output: Hi
// NOT (!)
console.log(!true);   // Output: false
console.log(!false);  // Output: true

/*  Nullish coalescing assignment operator */

let s = null;
s ??= 10;
console.log(s);


/* Spread Operator */
let text = "12345";

let min = Math.min(...text);
let max = Math.max(...text);

console.log(min);
console.log(max);
