import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./BooksDetails.css";
import booksData from "../../BooksData";
import NoteContext from "../Context/noteContext";
import axios from "axios";

export default function ButtonDetails() {

  let { id } = useParams();
  let navigate = useNavigate();
  let { addToCart } = useContext(NoteContext);

  const handleAddToCart = async (e, book) => {
    e.stopPropagation();
    e.preventDefault();

    // 1 — save in context
    addToCart(book);

    // 2 — save in backend
    try {
      const response = await axios.post("http://localhost:5000/api/cart", {
        bookId: book.id,
        name: book.title,
        price: book.price,
        img: book.cover
      });
      console.log("backend:", response.data.message);

      // 3 — go to cart page ✅
      navigate("/cart");

    } catch (err) {
      console.log("Error:", err);
    }
  };

  let item = booksData.find((item) => item.id === Number(id));

  if (!item) return <h2 style={{ padding: "40px" }}>Item not found!</h2>;

  return (
    <div className="details-page">

      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="details-layout">

        {/* LEFT — image */}
        <div className="details-img-wrap">
          <img src={item.cover} alt={item.title} />
        </div>

        {/* RIGHT — info */}
        <div className="details-info">
          <span className="details-badge">{item.category}</span>
          <h1 className="details-title">{item.title}</h1>
          <p className="details-desc">
            {item.description || "A beautiful handcrafted item for book lovers."}
          </p>
          <div className="details-footer">
            {item.price && <span className="details-price">₹{item.price}</span>}

            <button
              className="details-cart-btn"
              onClick={(e) => handleAddToCart(e, item)}
            >
              🛒 Add to Cart
            </button>

            {/* ✅ separate View Cart button */}
            <button
              className="details-view-cart-btn"
              onClick={() => navigate("/cart")}
            >
              View Cart →
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}