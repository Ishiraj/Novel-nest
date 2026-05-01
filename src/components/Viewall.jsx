import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import booksData from "../../BooksData";
import "./Viewall.css";  
import { useNavigate } from "react-router-dom";

export default function Viewall() {

  let state = useContext(NoteContext);
  let navigate = useNavigate();

  let filteredBooks = booksData.filter(
    (book) => book.category === state.selectedbook
  );

  return (
    <div className="viewall-page">
     <button className="back-btn" onClick={() => navigate(-1)}>back</button>
      {/* header */}
      <div className="viewall-header">
        <p className="viewall-category-label">Browsing</p>
        <h2 className="viewall-title">{state.selectedbook}</h2>
        <p className="viewall-count">{filteredBooks.length} books found</p>
      </div>

      {/* books grid */}
      <div className="viewall-grid">
        {filteredBooks.map((book) => (
          <div
            key={book.id}
            className="viewall-card"
            onClick={() => navigate(`/book/${book.id}`)}
          >
            <div className="viewall-img-wrap">
              <img src={book.cover} alt={book.title} />
            </div>
            <h4 className="viewall-book-title">{book.title}</h4>
            <p className="viewall-author">{book.author}</p>
            <p className="viewall-price">₹{book.price}</p>
          </div>
        ))}
      </div>

    </div>
  );
}