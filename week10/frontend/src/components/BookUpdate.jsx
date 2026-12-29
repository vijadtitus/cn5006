import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import BookFields from "./BookFields";

export default function BookUpdate() {
  const { id } = useParams(); // the book id from the URL
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("Loading...");

  // Load the chosen book so the form starts with its current details
  useEffect(() => {
    axios.get("/api/getbook/" + id)
      .then((response) => {
        setBook(response.data);
        setMessage("");
      })
      .catch(() => setMessage("Book not found"));
  }, [id]);

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/updatebook/" + id, book);
      navigate("/DisplayBooksF1");
    } catch (error) {
      console.error(error);
      setMessage("The book could not be updated");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Update Book</h3>
      {book && (
        <>
          <BookFields book={book} onChange={handleChange} />
          <button type="submit" className="btn btn-primary">Update this book</button>
        </>
      )}
      <p className="mt-3">{message}</p>
    </form>
  );
}
