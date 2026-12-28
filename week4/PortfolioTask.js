// Week 4 portfolio: add a city field, insert records with a city, query by city
const path = require('path');
const mongoose = require('mongoose');

try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch { /* no .env file */ }
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Employee';

// 1. Extended schema
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number,
  city: String, // new field
});

const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// 2. Insert records that have a city
async function insertWithCity() {
  const result = await Person.insertMany([
    { name: 'Asha', age: 29, gender: 'Female', salary: 3100, city: 'London' },
    { name: 'Daniel', age: 35, gender: 'Male', salary: 2800, city: 'Yeovil' },
    { name: 'Priya', age: 41, gender: 'Female', salary: 4200, city: 'London' },
    { name: 'Tom', age: 24, gender: 'Male', salary: 2300, city: 'Birmingham' },
  ]);
  console.log(result.length + ' records with a city inserted');
}

// 3. Show only the people from one city
async function findByCity(city) {
  const docs = await Person.find({ city: city }).sort({ name: 1 });
  console.log(`People from ${city}: ${docs.length}`);
  docs.forEach((doc) => console.log(doc.name, doc.age, doc.gender, doc.salary, doc.city));
}

async function main() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to database: ' + mongoose.connection.name);
    await insertWithCity();
    // a different city can be given:  node week4/PortfolioTask.js Yeovil
    await findByCity(process.argv[2] || 'London');
  } catch (err) {
    console.error('Error:', err.message);
  } finally {
    await mongoose.connection.close();
    console.log('Connection closed');
  }
}

main();
