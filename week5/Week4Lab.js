// The Week 4 functions, changed to return their results so the API routes can use them
const mongoose = require('mongoose');

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number,
  city: String,
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

const insertOne = (name, age, gender, salary) => Person.create({ name, age, gender, salary });
const insertMany = (persons) => Person.insertMany(persons);
const findAll = () => Person.find({}).sort({ salary: 1 });
const findFemalesOver30 = () =>
  Person.find({ gender: 'Female', age: { $gte: 30 } }).sort({ salary: 1 });
const countDocuments = () => Person.countDocuments();
const updateManyPersons = (gender, salary) =>
  Person.updateMany({ gender: gender }, { salary: salary }, { runValidators: true });
const deleteManyPersons = (minAge) => Person.deleteMany({ age: { $gte: minAge } });

module.exports = {
  insertOne,
  insertMany,
  findAll,
  findFemalesOver30,
  countDocuments,
  updateManyPersons,
  deleteManyPersons,
};
