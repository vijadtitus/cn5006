const topics = ["Computer Science", "Programming", "Data Science", "AI", "Engineering"];
const formats = ["Hard Copy", "Electronic Copy"];

// The form inputs, shared by the add page and the edit page
export default function BookFields({ book, onChange }) {
  return (
    <>
      <div className="mb-3">
        <label className="form-label" htmlFor="booktitle">Book Title</label>
        <input id="booktitle" name="booktitle" className="form-control"
          value={book.booktitle} onChange={onChange} required />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="author">Book Authors</label>
        <input id="author" name="author" className="form-control"
          value={book.author} onChange={onChange} required />
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="Topic">Pick Book Topic</label>
        <select id="Topic" name="Topic" className="form-select"
          value={book.Topic} onChange={onChange}>
          {topics.map((topic) => <option key={topic}>{topic}</option>)}
        </select>
      </div>
      <div className="mb-3">
        <span className="me-3">Format</span>
        {formats.map((format) => (
          <label key={format} className="me-3">
            <input type="radio" name="formate" value={format}
              checked={book.formate === format} onChange={onChange} /> {format}
          </label>
        ))}
      </div>
      <div className="mb-3">
        <label className="form-label" htmlFor="PubYear">Publication Year: {book.PubYear}</label>
        <input id="PubYear" name="PubYear" type="range" min="1980" max="2026"
          className="form-range" value={book.PubYear} onChange={onChange} />
      </div>
    </>
  );
}
