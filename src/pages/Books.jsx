import booksData from "../../BooksData";
import "./Books.css";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import axios from "axios";

export default function Books() {
  let navigate = useNavigate();
  let { addToCart } = useContext(NoteContext);

  const handleAddToCart = async (e, book) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(book);
    try {
      await axios.post("http://localhost:5000/api/cart", {
        bookId: book.id,
        name: book.title,
        price: book.price,
        img: book.cover
      });
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div className="books-page">

            <button className="back-btn11" onClick={() => navigate(-1)}>back</button>
      {/* ===== HEADER ===== */}
      <div className="books-header">
        <p className="books-label">Our Collection</p>
        <h1 className="books-title">All Books</h1>
        <p className="books-count">{booksData.length} books available</p>
      </div>

      {/* ===== GRID ===== */}
      <div className="books-grid">
        {booksData.map((book) => (
          <div
            key={book.id}
            className="book-card"
            onClick={() => navigate(`/book/${book.id}`)}
          >
            {/* image */}
            <div className="book-img-wrap">
              <img src={book.cover} alt={book.title} />
              <span className="book-category-badge">{book.category}</span>
            </div>

            {/* info */}
            <div className="book-info">
              <h3>{book.title}</h3>
              <p>{book.author}</p>
            </div>

            {/* footer */}
            <div className="book-footer">
              <span>₹{book.price}</span>
              <button
                className="book-cart-btn"
                onClick={(e) => handleAddToCart(e, book)}
              >
                + Cart
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}