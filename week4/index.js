// Week 4 lab: MongoDB CRUD operations with Mongoose
const path = require('path');
const mongoose = require('mongoose');

// Read MONGO_URI from the .env file in the main folder, if there is one
try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch { /* no .env file */ }
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Employee';

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number,
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// Task 1: insert one document
async function insertOne() {
  const doc1 = new Person({ name: 'Yousuf', age: 44, gender: 'Male', salary: 3456 });
  const savedDoc = await doc1.save();
  console.log('One document inserted');
  console.log(savedDoc);
}

// Task 2: insert many documents
async function insertMany() {
  const manypersons = [
    { name: 'Simon', age: 42, gender: 'Male', salary: 3456 },
    { name: 'Neesha', age: 53, gender: 'Female', salary: 1000 },
    { name: 'Mary', age: 27, gender: 'Female', salary: 5402 },
    { name: 'Mike', age: 40, gender: 'Male', salary: 4519 },
  ];
  const result = await Person.insertMany(manypersons);
  console.log('Many documents inserted');
  console.log(result);
}

// Task 3: show documents, lowest salary first (the lab asks for a limit of 5)
async function findAll() {
  const docs = await Person.find({}).sort({ salary: 1 }).select('name salary age').limit(5);
  console.log('Showing multiple documents');
  docs.forEach((doc) => console.log(doc.age, doc.name, doc.salary));
}

// Task 4: females aged 30 or above
async function findFemalesOver30() {
  const givenAge = 30;
  const docs = await Person.find({ gender: 'Female', age: { $gte: givenAge } })
    .sort({ salary: 1 })
    .select('name salary age')
    .limit(10);
  console.log(`Females aged ${givenAge} or above:`);
  docs.forEach((doc) => console.log(doc.age, doc.name, doc.salary));
}

// Task 5: count every document
async function countDocuments() {
  const count = await Person.countDocuments();
  console.log('Total Documents Count:', count);
}

// Task 6: delete everyone aged 45 or over
async function deleteManyPersons() {
  const result = await Person.deleteMany({ age: { $gte: 45 } });
  console.log('Deleted documents:', result);
}

// Task 7: set every female salary to 5555
async function updateManyPersons() {
  const result = await Person.updateMany({ gender: 'Female' }, { salary: 5555 });
  console.log('Update successful');
  console.log(result);
}

async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    // the address is not printed, because it holds the database password
    console.log('Connected to database: ' + mongoose.connection.name);

    await insertOne();
    await insertMany();
    await findAll();
    await findFemalesOver30();
    await countDocuments();
    await deleteManyPersons();
    await updateManyPersons();
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

main();
