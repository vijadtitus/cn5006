// Week 3 portfolio task
const prompt = require('prompt-sync')();

// 1. Accept the details
const fullName = prompt('Full name: ');
const studentId = prompt('Student ID: ');
const labGroup = prompt('Lab group: ');
const language = prompt('Favourite programming language: ');

console.log('\nStudent Name: ' + fullName);
console.log('Student ID: ' + studentId);
console.log('Lab Group: ' + labGroup);

// 2. Current date and time
console.log('\nCurrent Date and Time:');
console.log(new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' }));

// 3. Arrow function for the favourite language
const showLanguage = (name) => console.log('\nFavourite Programming Language: ' + name);
showLanguage(language);

// 4. Add the last four digits of the student ID
const lastFour = studentId.replace(/\D/g, '').slice(-4);
const verification = [...lastFour].reduce((total, digit) => total + Number(digit), 0);
console.log('\nVerification Number: ' + verification);
