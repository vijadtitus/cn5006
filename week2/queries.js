// Week 2: MongoDB aggregation queries
// Import people.csv from Moodle into PeopleDB > People first (age and salary as Int32).
// Run with:  mongosh "your connection string" week2/queries.js
// Or paste one query at a time into the shell in Compass.

const people = db.getSiblingDB('PeopleDB').People;

const show = (title, cursor) => {
  print('\n' + title);
  printjson(cursor.toArray());
};

// Lab example: people with a Bachelor degree aged 21 or over, grouped by gender
show('Example: Bachelor, 21 or over, by gender', people.aggregate([
  { $match: { education: 'Bachelor', age: { $gte: 21 } } },
  { $group: {
    _id: '$gender',
    avgAge: { $avg: '$age' }, minAge: { $min: '$age' }, maxAge: { $max: '$age' },
    avgSalary: { $avg: '$salary' }, minSalary: { $min: '$salary' }, maxSalary: { $max: '$salary' },
  } },
]));

// Task 1: people with a Master degree, grouped by marital status
show('Task 1: Master, by marital status', people.aggregate([
  { $match: { education: 'Master' } },
  { $group: {
    _id: '$maritalstatus',
    avgAge: { $avg: '$age' }, minAge: { $min: '$age' }, maxAge: { $max: '$age' },
    avgSalary: { $avg: '$salary' }, minSalary: { $min: '$salary' }, maxSalary: { $max: '$salary' },
  } },
]));

// Tasks 2 and 3 are the same query for a different gender
const salaryByAge = (gender) => people.aggregate([
  { $match: { gender: gender } },
  { $group: {
    _id: '$age',
    minSalary: { $min: '$salary' }, maxSalary: { $max: '$salary' }, avgSalary: { $avg: '$salary' },
  } },
  { $sort: { _id: 1 } },
]);
show('Task 2: female salaries by age', salaryByAge('Female'));
show('Task 3: male salaries by age', salaryByAge('Male'));

// Task 4: count each gender and marital status pair
show('Task 4: count by gender and marital status', people.aggregate([
  { $group: { _id: { gender: '$gender', maritalstatus: '$maritalstatus' }, count: { $sum: 1 } } },
  { $sort: { '_id.gender': 1, '_id.maritalstatus': 1 } },
]));
