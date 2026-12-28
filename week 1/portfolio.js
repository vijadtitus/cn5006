
const prompt = require('prompt-sync')();

console.log("===== MY CALCULATOR =====");

const num1 = Number(prompt("Enter first number: "));
const num2 = Number(prompt("Enter second number: "));

// Addition
const addition = num1 + num2;

// Subtraction
const subtraction = num1 - num2;

// Multiplication
const multiplication = num1 * num2;

// Division
const division = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";

// Display results
console.log("Addition: " + addition);
console.log("Subtraction: " + subtraction);
console.log("Multiplication: " + multiplication);
console.log("Division: " + division);
