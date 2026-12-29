import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import AddBook from "./components/AddBook";
import BookUpdate from "./components/BookUpdate";
import DeleteBook from "./components/Delete_Book";
import DisplayBooks from "./components/DsplyBk_fncCompt";

export default function App() {
  return (
    <Router>
      <div className="container py-4">
        <h2 className="text-center">Online Book Library using React</h2>
        <nav className="navbar bg-success-subtle justify-content-start px-3 my-3">
          <Link to="/" className="navbar-brand">Add a Book</Link>
          <Link to="/DisplayBooksF1" className="navbar-brand">Display All Books</Link>
        </nav>
        <Routes>
          <Route path="/" element={<AddBook />} />
          <Route path="/edit/:id" element={<BookUpdate />} />
          <Route path="/Delete/:id" element={<DeleteBook />} />
          <Route path="/DisplayBooksF1" element={<DisplayBooks />} />
        </Routes>
      </div>
    </Router>
  );
}
