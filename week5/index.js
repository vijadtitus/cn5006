// Week 5: REST API with Express, JSON files and MongoDB
const path = require('path');
const fs = require('fs');
const express = require('express');
const mongoose = require('mongoose');
const {
  insertOne, insertMany, findAll, findFemalesOver30,
  countDocuments, updateManyPersons, deleteManyPersons,
} = require('./Week4Lab');

try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch { /* no .env file */ }
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/Employee';

const app = express();
app.use(express.urlencoded({ extended: true })); // HTML form data
app.use(express.json()); // JSON data

// Exercise 1 and 2: basic routes
app.get('/', (req, res) => res.send('Hello! This is my first Express application.'));
app.get('/about', (req, res) => res.send('This is a basic Express application'));
app.get('/users/:userId/books/:bookId', (req, res) => res.send(req.params));

// Exercise 3: read a JSON file
const studentsFile = path.join(__dirname, 'Students.json');

app.get('/GetStudents', (req, res) => {
  fs.readFile(studentsFile, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, statusCode: 500, message: 'Error reading Students.json' });
    }
    res.status(200).json({
      status: true,
      statusCode: 200,
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl,
      requestMethod: req.method,
      studentData: JSON.parse(data),
    });
  });
});

app.get('/GetStudent/:id', (req, res) => {
  fs.readFile(studentsFile, 'utf8', (err, data) => {
    if (err) {
      return res.status(500).json({ status: false, statusCode: 500, message: 'Error reading Students.json' });
    }
    const student = JSON.parse(data)['Student' + req.params.id];
    if (student) return res.status(200).json(student);
    res.status(404).json({
      status: false,
      statusCode: 404,
      message: 'Student Not Found',
      requestedAt: new Date().toISOString(),
      requestUrl: req.originalUrl,
      requestMethod: req.method,
    });
  });
});

// HTML form and POST
app.get('/studentinfo', (req, res) => res.sendFile('StudentInfo.html', { root: __dirname }));
app.post('/submit-data', (req, res) => {
  res.send({
    status: true,
    message: 'Form Details',
    data: {
      name: req.body.firstName + ' ' + req.body.lastName,
      age: req.body.myAge,
      gender: 'Gender: ' + req.body.gender,
      qualification: 'Qualification: ' + req.body.Qual,
    },
  });
});

// Lab MongoDB routes
app.get('/Showform', (req, res) => res.sendFile('PersonForm.html', { root: __dirname }));

app.post('/insertOne', async (req, res) => {
  try {
    const { name, age, gender, salary } = req.body;
    const result = await insertOne(name, age, gender, salary);
    res.status(201).json({ status: true, message: 'Person inserted successfully', data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/persons', async (req, res) => {
  try {
    res.json(await findAll());
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// ---------- Portfolio routes ----------

// Insert several people: send a JSON array in the request body
app.post('/insertMany', async (req, res) => {
  if (!Array.isArray(req.body) || req.body.length === 0) {
    return res.status(400).json({ status: false, message: 'Send a list of people' });
  }
  try {
    const result = await insertMany(req.body);
    res.status(201).json({ status: true, inserted: result.length, data: result });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/femalesOver30', async (req, res) => {
  try {
    res.json(await findFemalesOver30());
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

app.get('/count', async (req, res) => {
  try {
    res.json({ totalDocuments: await countDocuments() });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// Set one salary for a gender, for example { "gender": "Female", "salary": 5555 }
app.put('/updateMany', async (req, res) => {
  const { gender, salary } = req.body || {};
  if (!gender || salary === undefined) {
    return res.status(400).json({ status: false, message: 'Send gender and salary' });
  }
  try {
    const result = await updateManyPersons(gender, salary);
    res.json({ status: true, matched: result.matchedCount, modified: result.modifiedCount });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

// Delete everyone at or above an age, for example DELETE /deleteMany/45
app.delete('/deleteMany/:minAge', async (req, res) => {
  const minAge = Number(req.params.minAge);
  if (Number.isNaN(minAge)) {
    return res.status(400).json({ status: false, message: 'The age must be a number' });
  }
  try {
    const result = await deleteManyPersons(minAge);
    res.json({ status: true, deleted: result.deletedCount });
  } catch (err) {
    res.status(500).json({ status: false, message: err.message });
  }
});

mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch((err) => console.log('MongoDB error:', err.message));

const PORT = 5000;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
