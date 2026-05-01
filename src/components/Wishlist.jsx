import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Wishlist.css";

export default function Wishlist() {
  const [wishlistItems, setWishlistItems] = useState([]);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || 1;

  const fetchWishlist = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/wishlist/${userId}`);
      setWishlistItems(res.data);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  useEffect(() => {
    fetchWishlist();

    const handleUpdate = () => fetchWishlist();

    window.addEventListener("wishlist-updated", handleUpdate);

    return () =>
      window.removeEventListener("wishlist-updated", handleUpdate);
  }, []);

  const handleRemove = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/wishlist/${id}`);
      setWishlistItems(wishlistItems.filter((item) => item.id !== id));
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <div className="wishlist-page">

      <div className="wishlist-header">
        <p className="wishlist-label">Your</p>
        <h1 className="wishlist-title">Wishlist</h1>
        <p className="wishlist-count">
          {wishlistItems.length === 0
            ? "No items saved"
            : `${wishlistItems.length} item${wishlistItems.length > 1 ? "s" : ""} saved`}
        </p>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="wishlist-empty">
          <p className="wishlist-empty-icon">♡</p>
          <h3>Your wishlist is empty</h3>
          <p>Click the heart on any book to save it!</p>
          <button
            className="wishlist-browse-btn"
            onClick={() => navigate("/")}
          >
            Browse Books
          </button>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div
              key={item.id}
              className="wishlist-card"
              onClick={() => navigate(`/book/${item.bookId}`)}
            >
              <div className="wishlist-img-wrap">
                <img src={item.img} alt={item.name} />
                <span className="wishlist-badge">{item.category}</span>
              </div>

              <h3 className="wishlist-item-name">{item.name}</h3>
              <p className="wishlist-item-price">₹{item.price}</p>

              <div className="wishlist-actions">
                <button
                  className="wishlist-remove-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(item.id);
                  }}
                >
                  ♡ Remove
                </button>

                <button
                  className="wishlist-cart-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/book/${item.bookId}`);
                  }}
                >
                  View Book
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}