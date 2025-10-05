/* Arrays in Javascript */
let arr1 = Array(6);  // This is an empty arry having length equals to 6.

let arr2 = new Array(10,20,30,40,50);  // This is a dynamic arrays created at run time and has 5 values.

let arr3 = [10,20,30,40,50,60];  // Another way of declaring and assigning arrays

console.log(arr1);
console.log(arr2);
console.log(arr3);
console.log(arr3[2]);

/* Arrays Methods */
let num1 = new Array(10,17,15,12,9,50,24,21);
console.log("length of array = "+num1.length);  // length of the array
console.log("ascending order of array = "+num1.sort((a, b) => a - b));  // perform ascending sort of an array
console.log("decending order of an array = "+num1.sort((a, b) => b - a)); // perform descending sort of an array

const fruits = ["Banana", "Orange", "Apple", "Mango"];
let myList = fruits.toString();  // To convert the array into string
console.log(fruits);
console.log(myList);

console.log(fruits.at(2));  // To get the array value at given index

console.log(fruits.join("<=>"));  // To seperate the array values between each of them

console.log(fruits.pop()+" "+fruits);  // Removed the last element in the array

fruits.push("Kiwi");  // To add the element at the end of the array
console.log(fruits);

fruits.shift();  // Removing elements from the 0 index and move remaining elements backward
console.log(fruits);

fruits.unshift("Pears");  // Pushing element at 0th index and moving remaining elements forward
console.log(fruits);

let vegetables = ["Tomato","Brinjal","Carrot","Bitter Ground","Potato"];
let leafyVegetables = ["Spinach","Curry Leafs","Corriander Leafs","Mint Leafs"];
let allVegetables = vegetables.concat(leafyVegetables);
console.log(allVegetables);  // To concatenate two arrays

console.log(vegetables.includes("Tomato"));  // To check whether given element is present in array

console.log(vegetables.slice(0,2));  // To return Sub Array of the given array

/* Arrays Advanced Concepts */

// Reduce function
let marks = [67,89,96,85,96,45];
// Need to sum all the marks present in the array

// Method-01:-
let i=0;
let sum=0;
for(i=0;i<marks.length;i++){
    sum = sum+marks[i];
}
console.log("Total Marks = "+sum+" out of 600");

//Method-02:-
let total = marks.reduce((sum,mark) => sum+mark,0);
console.log("Total Marks = "+sum+" out of 600");

// Filter Function
let scores = [12,13,14,15,16];
let evenScores = scores.filter(score => score%2==0);
console.log(evenScores);
let oddScores = scores.filter(score => score%2==1);
console.log(oddScores);

// Map Function
let newScores = evenScores.map(score => score*3);
console.log(newScores);

// All concepts using in more appropriate
let numbers = [10,11,12,13,14,15];
let totalValue = numbers.filter(num => num%2==0).map(num => num*3).reduce((sum,num) => sum+num,0);
console.log(totalValue);

// Anonymous Functions
let sumOfIntegers = (a,b) => a+b;
console.log(sumOfIntegers(2,3));
