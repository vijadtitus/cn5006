const prompt = require('prompt-sync')();
const EmployeeInfo = require('./Employeeinfo');
const student = require('./StudentInfo');
const Person = require('./Person');

// Exercise 1
const currentDateTime = new Date();
console.log("This is my first program");
console.log("Program run on: " + currentDateTime.toLocaleString());
EmployeeInfo("John", 50000);
EmployeeInfo("Mary", 42000);

// Exercise 2: arrow function
const EmpSkills = (skills, studentId, LabGrp) => {
  console.log("Student ID " + studentId + " Expert in " + skills);
  console.log("Lab Group Name " + LabGrp);
};
EmpSkills("java", "u3042902", prompt("Enter your lab group: "));

// Exercise 3: use the two local modules
console.log("Student Name: " + student.getName()); // a function, so it needs ()
console.log(student.Location());
console.log(student.dob); // a variable, so no ()
console.log("Grade is " + student.Studentgrade(55));
const person1 = new Person("Jim", 30, "myemail@gmail.com");
console.log("Using Person module", person1.getPersonInfo());
console.log("Program ended");
