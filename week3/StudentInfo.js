// Exercise 3: a local module that exports functions and a variable
const dateofBirth = "12/12/1980"; // example value from the lab sheet

const getStudentName = () => {
  return "Vijad Titus Titus Jesuthasan";
};

const getCampusName = () => {
  return "UEL Campus";
};

exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateofBirth;

// The lab version gave an A to anyone on 50 or below, so the ranges are separated here
exports.Studentgrade = (marks) => {
  if (marks >= 70) return "A grade";
  if (marks > 50) return "B grade";
  return "Below B grade";
};
