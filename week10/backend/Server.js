const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const connectDB = require('./MongodbConnect');
const Book = require('./BooksSchema');

const app = express();

app.use(cors());
app.use(bodyParser.json());

connectDB();

app.get('/about', (req, res) => {
    res.send('Online Library API is running');
});

app.get('/books', async (req, res) => {
    try {
        const books = await Book.find();
        res.json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.post('/books', async (req, res) => {
    try {
        const book = new Book(req.body);
        const savedBook = await book.save();

        res.status(201).json(savedBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});