import { useState, useEffect } from "react";
import axios from "axios";
import DisplayData from "./DisplayData";

// Gets every book from the API, then passes them to DisplayData
export default function DisplayBooks() {
  const [books, setBooks] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("/api/allbooks")
      .then((response) => setBooks(response.data))
      .catch(() => setError("Unable to load the books"));
  }, []);

  return (
    <div>
      <h3>Book List</h3>
      {error && <p className="text-danger">{error}</p>}
      {!error && !books && <p>Loading...</p>}
      {books && <DisplayData books={books} />}
    </div>
  );
}
