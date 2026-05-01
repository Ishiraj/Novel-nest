import { useContext, useState } from "react";
import NoteContext from "../Context/noteContext";
import axios from "axios";
import "./Cartbutton.css";

export default function Cartbutton({ item }) {
  const { addToCart } = useContext(NoteContext);
  const [added, setAdded] = useState(false);

  const handleAddToCart = async (e) => {
    e.stopPropagation();
    e.preventDefault();

    addToCart(item);

    // show "Added!" feedback for 1.5 seconds
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);

    try {
      const response = await axios.post("http://localhost:5000/api/cart", {
        bookId: item.id,
        name: item.name || item.title,
        price: item.price,
        img: item.img || item.cover
      });
      console.log("backend reply:", response.data);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  return (
    <button
      className={`cart-btn ${added ? "cart-btn-added" : ""}`}
      onClick={handleAddToCart}
    >
      {added ? "✓ Added!" : "+ Cart"}
    </button>
  );
}