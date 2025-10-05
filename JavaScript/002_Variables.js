/* Variables in JavaScript */

// 1. variable declaration using var
var name = "John Doe";
console.log(name); // Output: John Doe

// 2. variable declaration using let
let age = 30;
console.log(age); // Output: 30

// 3. variable declaration using const
const country = "USA";
console.log(country); // Output: USA

/* in JavaScript, variables are declared without giving data types.
 The data type is determined automatically based on the value assigned to the variable. */
// Example:
let isEmployed = true; // boolean
let height = 5.9; // number
let firstName = "Jane"; // string
let hobbies = ["reading", "traveling", "swimming"]; // array
let address = { city: "New York", zip: "10001" }; // object

console.log(isEmployed); // Output: true
console.log(height); // Output: 5.9
console.log(firstName); // Output: Jane
console.log(hobbies); // Output: [ 'reading', 'traveling', 'swimming' ]
console.log(address); // Output: { city: 'New York', zip: '10001' }
console.log("Hello, World!"); // Output: Hello, World!

/* To check the type of a variable, you can use the typeof operator. */
console.log(typeof isEmployed); // Output: boolean
console.log(typeof height); // Output: number
console.log(typeof firstName); // Output: string
console.log(typeof hobbies); // Output: object
console.log(typeof address); // Output: object
console.log(typeof name); // Output: string
console.log(typeof age); // Output: number
console.log(typeof country); // Output: string

/* Note: We have two more data types in JavaScript: null and undefined. */
let emptyValue = null; // null
let notAssigned; // undefined

console.log(emptyValue); // Output: null
console.log(notAssigned); // Output: undefined
console.log(typeof emptyValue); // Output: object (this is a known quirk in JavaScript)
console.log(typeof notAssigned); // Output: undefined