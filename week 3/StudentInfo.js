
const dateofBirth = "DD/MM/YYYY";

const getStudentName = () => {
    return "VIJAD TITUS";
};

const getCampusName = () => {
    return "UEL Campus";
};

// Export functions and variables
exports.getName = getStudentName;
exports.Location = getCampusName;
exports.dob = dateofBirth;

// Export a function with a parameter
exports.Studentgrade = (marks) => {
    if (marks > 50 && marks < 70) {
        return "B grade";
    } else {
        return "A grade";
    }
};
