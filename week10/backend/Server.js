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

// ---------- Routes used by the React app ----------

// Display all books
app.get('/allbooks', async (req, res) => {
    try {
        res.json(await Book.find());
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get one book by its id
app.get('/getbook/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) return res.status(404).json({ message: 'Book not found' });
        res.json(book);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Add a book
app.post('/addbooks', async (req, res) => {
    try {
        await new Book(req.body).save();
        res.status(200).json({ message: 'Book added successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Update a book by its id
app.post('/updatebook/:id', async (req, res) => {
    try {
        const { booktitle, author, PubYear, Topic, formate } = req.body;
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            { $set: { booktitle, author, PubYear, Topic, formate } },
            // return the new version, and check it against the schema
            { returnDocument: 'after', runValidators: true }
        );
        if (!updatedBook) return res.status(404).json({ message: 'Book not found' });
        res.json({ message: 'Book updated successfully', book: updatedBook });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete a book by its id
app.post('/deleteBook/:id', async (req, res) => {
    try {
        const deletedBook = await Book.findByIdAndDelete(req.params.id);
        if (!deletedBook) return res.status(404).json({ message: 'Book not found' });
        res.json({ message: 'Book deleted' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
