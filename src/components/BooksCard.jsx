import "./BooksCard.css";
import booksData from "../../BooksData";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import NoteContext from "../Context/noteContext";
import axios from "axios";

export default function BooksCard({ category }) {

  let filteredBooks = booksData.filter(
    (book) => book.category === category
  );

  let navigate = useNavigate();
  let { addToCart } = useContext(NoteContext);

  const handleAddToCart = async (e, book) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(book);
    try {
      const response = await axios.post("http://localhost:5000/api/cart", {
        bookId: book.id,
        name: book.title,
        price: book.price,
        img: book.cover
      });
      console.log("backend:", response.data.message);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div className="books-grid-1">
      {filteredBooks.map((book) => (
        <div
          key={book.id}
          className="book-card-1"
          onClick={() => navigate(`/book/${book.id}`)}
        >
          {/* image wrapper for zoom effect */}
          <div className="book-img-wrap">
            <img src={book.cover} alt={book.title} />
            <span className="book-badge">{book.category}</span>
          </div>

          <h3>{book.title}</h3>
          <p>{book.author}</p>

          <div className="book-footer">
            <span>₹{book.price}</span>
            <button
              className="add-cart-btn"
              onClick={(e) => handleAddToCart(e, book)}
            >
              + Cart
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}