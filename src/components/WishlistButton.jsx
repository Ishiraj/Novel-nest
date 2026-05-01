import { useState, useEffect } from "react";
import axios from "axios";
import "./WishlistButton.css";

export default function WishlistButton({ book }) {
  const [wishlisted, setWishlisted] = useState(false);
  const [wishlistId, setWishlistId] = useState(null);

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || 1;

  useEffect(() => {
    const checkWishlist = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/wishlist/check/${userId}/${book.id}`
        );
        if (res.data.exists) {
          setWishlisted(true);
          setWishlistId(res.data.item.id);
        }
      } catch (err) {
        console.log("Error:", err);
      }
    };
    checkWishlist();
  }, [book.id]);

  const handleWishlist = async (e) => {
    e.stopPropagation();
    e.preventDefault();

    if (wishlisted) {
      try {
        await axios.delete(
          `http://localhost:5000/api/wishlist/${wishlistId}`
        );
        setWishlisted(false);
        setWishlistId(null);

        window.dispatchEvent(new Event("wishlist-updated"));
      } catch (err) {
        console.log("Error:", err);
      }
    } else {
      try {
        const res = await axios.post(
          "http://localhost:5000/api/wishlist",
          {
            userId,
            bookId: book.id,
            name: book.title || book.name,
            img: book.cover || book.img,
            price: book.price,
            category: book.category
          }
        );

        setWishlisted(true);
        setWishlistId(res.data.id);

        window.dispatchEvent(new Event("wishlist-updated"));
        console.log(res.data.message);
      } catch (err) {
        console.log("Error:", err);
      }
    }
  };

  return (
    <button
      className={`wishlist-btn ${
        wishlisted ? "wishlist-btn-active" : ""
      }`}
      onClick={handleWishlist}
    >
      {wishlisted ? "♥" : "♡"}
    </button>
  );
}