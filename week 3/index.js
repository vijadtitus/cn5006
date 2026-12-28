

function EmployeeInfo(name, Salary)
{
    console.log("Welcome " + name + " Your monthly Salary is " + Salary);
}

// Display current date and time
const currentDateTime = new Date();

console.log("This is my first program");
console.log("Programe run on : " + currentDateTime.toLocaleString());

var EmpName = "John";
var EmpSalary = 50000;

// Calling the function
EmployeeInfo(EmpName, EmpSalary);

// Add this for Second Exercise
const EmpSkills = (skills, Name, LabGrp) => {
    console.log(" u3042902 " + Name + " Expert in " + skills);
    console.log("Lab Group 09 ", LabGrp);
};

// Calling the arrow function
EmpSkills("java", "u3042902", "lab group 09");
