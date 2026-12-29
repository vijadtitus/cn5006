import { useState } from "react";
import axios from "axios";
import BookFields from "./BookFields";

const emptyBook = {
  booktitle: "",
  author: "",
  formate: "Hard Copy",
  Topic: "Computer Science",
  PubYear: 1990,
};

export default function AddBook() {
  const [book, setBook] = useState(emptyBook);
  const [message, setMessage] = useState("");

  // One handler for every input: the input's name is the field to change
  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("/api/addbooks", book);
      setMessage(response.data.message);
      setBook(emptyBook);
    } catch (error) {
      console.error(error);
      setMessage("The book could not be added");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Book</h3>
      <BookFields book={book} onChange={handleChange} />
      <button type="submit" className="btn btn-primary">Add this book</button>
      <p className="mt-3">{message}</p>
    </form>
  );
}
