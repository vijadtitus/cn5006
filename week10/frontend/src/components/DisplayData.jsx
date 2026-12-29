import { Link } from "react-router-dom";

// Draws the table. The books arrive as a prop from DsplyBk_fncCompt
export default function DisplayData({ books }) {
  if (books.length === 0) return <p>There are no books yet.</p>;

  return (
    <table className="table table-striped table-hover">
      <thead>
        <tr>
          <th>Book Title</th>
          <th>Year</th>
          <th>Author</th>
          <th>Topic</th>
          <th>Format</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
      </thead>
      <tbody>
        {books.map((book) => (
          <tr key={book._id}>
            <td>{book.booktitle}</td>
            <td>{book.PubYear}</td>
            <td>{book.author}</td>
            <td>{book.Topic}</td>
            <td>{book.formate}</td>
            <td><Link to={"/edit/" + book._id}>Edit</Link></td>
            <td><Link to={"/Delete/" + book._id}>Delete</Link></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
