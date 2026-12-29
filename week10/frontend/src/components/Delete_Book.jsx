import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import axios from "axios";

// Shows the book first, so it is only deleted when the button is clicked
export default function DeleteBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    axios.get("/api/getbook/" + id)
      .then((response) => {
        setBook(response.data);
        setMessage("");
      })
      .catch(() => setMessage("Book not found"));
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.post("/api/deleteBook/" + id);
      navigate("/DisplayBooksF1");
    } catch (error) {
      console.error(error);
      setMessage("The book could not be deleted");
    }
  };

  return (
    <div>
      <h3>Delete Book</h3>
      {book && (
        <>
          <p>Delete <b>{book.booktitle}</b> by {book.author}?</p>
          <button type="button" className="btn btn-danger me-2" onClick={handleDelete}>Delete</button>
          <Link to="/DisplayBooksF1" className="btn btn-secondary">Cancel</Link>
        </>
      )}
      <p className="mt-3">{message}</p>
    </div>
  );
}
