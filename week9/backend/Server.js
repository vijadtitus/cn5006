// Week 9 backend: employee REST API
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

try { process.loadEnvFile(path.join(__dirname, "..", "..", ".env")); } catch { /* no .env file */ }
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/Employee";
const PORT = 5000;

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("MongoDB error:", err.message));

const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  gender: String,
  salary: Number,
});

const Person = mongoose.model("modelname", PersonSchema, "personCollection");

// Insert one
app.post("/api/persons", async (req, res) => {
  try {
    const { name, age, gender, salary } = req.body;
    const savedPerson = await Person.create({ name, age, gender, salary });
    res.status(201).json(savedPerson);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Find all
app.get("/api/persons", async (req, res) => {
  try {
    const persons = await Person.find({}).sort({ salary: 1 }).select("name age salary gender");
    res.status(200).json(persons);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Count documents: used by EmpCount.jsx
app.get("/api/persons/count", async (req, res) => {
  try {
    const count = await Person.countDocuments();
    res.status(200).json({ totalDocuments: count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update the salary of everyone of one gender
app.put("/api/persons/update-salary", async (req, res) => {
  try {
    const result = await Person.updateMany(
      { gender: req.body.gender },
      { salary: req.body.salary }
    );
    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
