import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Cart.css";

export default function Cart() {

  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [paymentDone, setPaymentDone] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:5000/api/cart")
      .then((res) => setCartItems(res.data))
      .catch((err) => console.log("Error:", err));
  }, []);

  const handleRemove = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:5000/api/cart/${id}`);
      console.log(res.data.message);
      setCartItems(cartItems.filter((item) => item.id !== id));
    } catch (err) {
      console.log("Error:", err);
    }
  };

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  // Razorpay checkout handler
  const handleCheckout = async () => {
    try {
      // Step 1 — create order on backend
      const { data } = await axios.post("http://localhost:5000/api/payment/order", {
        amount: total
      });

      // Step 2 — open Razorpay popup
      const options = {
        key: "rzp_test_SjfmnGfjMnkaIR",  // ← your key id
        amount: total * 100,
        currency: "INR",
        name: "Novel Nest",
        description: "Book Purchase",
        order_id: data.order.id,

        // Step 3 — after payment success
        handler: async (response) => {
          const verifyRes = await axios.post("http://localhost:5000/api/payment/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            amount: total
          });

          if (verifyRes.data.success) {
            setPaymentDone(true);
            setCartItems([]); // clear cart
            alert("🎉 Payment Successful! Order placed!");
          }
        },

        prefill: {
          name: "Customer Name",
          email: "customer@gmail.com"
        },

        theme: {
          color: "#C4A882"  // your brand color
        }
      };

      // Step 4 — open Razorpay
      const razor = new window.Razorpay(options);
      razor.open();

    } catch (err) {
      console.log("Payment Error:", err);
      alert("Payment failed!");
    }
  };

  return (
    <div className="cart-page">

      <button className="back-btn" onClick={() => navigate(-1)}>back</button>

      <div className="cart-header">
        <p className="cart-label">Your</p>
        <h1 className="cart-title">Shopping Cart</h1>
        <p className="cart-count">
          {cartItems.length === 0 ? "No items" : `${cartItems.length} item${cartItems.length > 1 ? "s" : ""}`}
        </p>
      </div>

      {/* Payment success message */}
      {paymentDone && (
        <div style={{ textAlign: "center", padding: "2rem", color: "green" }}>
          <h2>🎉 Order Placed Successfully!</h2>
          <p>Thank you for shopping at Novel Nest!</p>
        </div>
      )}

      {cartItems.length === 0 && !paymentDone ? (
        <div className="cart-empty">
          <p className="cart-empty-icon">🛒</p>
          <h3 className="cart-empty-text">Your cart is empty</h3>
          <p className="cart-empty-sub">Add some books or merch to get started!</p>
        </div>
      ) : (
        <>
          <div className="cart-grid">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-card">
                <div className="cart-img-wrap">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="cart-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-price">₹{item.price}</p>
                </div>
                <button className="cart-remove-btn" onClick={() => handleRemove(item.id)}>
                  🗑 Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total-wrap">
            <div className="cart-total-box">
              <div className="cart-total-row">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{total}</span>
              </div>
              <div className="cart-total-row">
                <span>Delivery</span>
                <span className="cart-free">Free</span>
              </div>
              <div className="cart-total-divider" />
              <div className="cart-total-row cart-total-final">
                <span>Total</span>
                <span>₹{total}</span>
              </div>

              {/* Checkout button */}
              <button
                className="cart-checkout-btn"
                onClick={handleCheckout}
              >
                Proceed to Checkout →
              </button>

            </div>
          </div>
        </>
      )}
    </div>
  );
}