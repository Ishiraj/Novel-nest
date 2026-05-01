import "./SearchResults.css";
import { useNavigate } from "react-router-dom";

export default function SearchResults({ results, searchTerm, onSelect }) {

  let navigate = useNavigate();

  if (results.length === 0) {
    return (
      <div className="search-dropdown">
        <p className="no-results">No books found for "{searchTerm}"</p>
      </div>
    );
  }

  return (
    <div className="search-dropdown">
      {results.map((book) => (
        <div
          key={book.id}
          className="book-card search-book-card"
          onClick={() => {       // ✅ opening {
            navigate(`/book/${book.id}`);
            onSelect();
          }}                     // ✅ closing }}
        >
          <img src={book.cover} alt={book.title} />
          <h3>{book.title}</h3>
          <p>{book.author}</p>
          <span>₹{book.price}</span>
        </div>
      ))}
    </div>
  );
}