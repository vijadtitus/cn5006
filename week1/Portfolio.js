// Week 1 portfolio: add, subtract, multiply and divide two or more numbers
const prompt = require('prompt-sync')();

const add = (numbers) => numbers.reduce((total, n) => total + n);
const subtract = (numbers) => numbers.reduce((total, n) => total - n);
const multiply = (numbers) => numbers.reduce((total, n) => total * n);
const divide = (numbers) => {
  // every number after the first is a divisor, so none of them can be 0
  if (numbers.slice(1).includes(0)) return 'cannot divide by zero';
  return numbers.reduce((total, n) => total / n);
};

const input = prompt('Enter two or more numbers separated by spaces: ') || '';
const numbers = input.trim().split(/\s+/).map(Number);

if (numbers.length < 2 || numbers.some(Number.isNaN)) {
  console.log('Please enter at least two valid numbers.');
} else {
  console.log('Numbers:        ' + numbers.join(', '));
  console.log('Addition:       ' + add(numbers));
  console.log('Subtraction:    ' + subtract(numbers));
  console.log('Multiplication: ' + multiply(numbers));
  console.log('Division:       ' + divide(numbers));
}
