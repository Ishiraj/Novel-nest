const express = require("express");
const cors = require("cors");
const db = require("./db");
const Razorpay = require("razorpay"); //  add this
const crypto = require("crypto");      //  add this

const app = express();
app.use(cors());
app.use(express.json());

//  Razorpay instance
const razorpay = new Razorpay({
  key_id: "rzp_test_SjfmnGfjMnkaIR",         // our razorpay key id
  key_secret: "D7mTIYY8yaV9bVTBbzZNZRnc"           // our razorpay key secret
});

// ADD TO CART
app.post("/api/cart", (req, res) => {
  const { bookId, name, price, img } = req.body;
  const sql = "INSERT INTO cart (bookId, name, price, img) VALUES (?, ?, ?, ?)";
  db.query(sql, [bookId, name, price, img], (err, result) => {
    if (err) {
      res.status(500).json({ error: "Failed to add to cart" });
    } else {
      res.json({ success: true, message: "Added to cart" });
    }
  });
});

// GET CART ITEMS
app.get("/api/cart", (req, res) => {
  const sql = "SELECT * FROM cart";
  db.query(sql, (err, results) => {
    if (err) res.status(500).json({ error: "Failed to get cart" });
    else res.json(results);
  });
});

// DELETE FROM CART
app.delete("/api/cart/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM cart WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) res.status(500).json({ error: "Failed to delete" });
    else res.json({ success: true, message: "Removed from cart" });
  });
});

// FORM DATA
app.post("/api/formdata", (req, res) => {
  const { name, email, message } = req.body;
  const sql = "INSERT INTO formdata (name, email, message) VALUES (?, ?, ?)";
  db.query(sql, [name, email, message], (err, result) => {
    if (err) res.status(500).json({ error: "Failed to submit data" });
    else res.json({ success: true, message: "Data submitted successfully" });
  });
});

// SIGNUP
app.post("/api/users", (req, res) => {
  const { name, email, password } = req.body;
  const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
  db.query(sql, [name, email, password], (err, result) => {
    if (err) res.status(500).json({ error: "Failed to sign up" });
    else res.json({ success: true, message: "Sign up successful" });
  });
});

// CREATE RAZORPAY ORDER
app.post("/api/payment/order", async (req, res) => {
  const { amount } = req.body;

  try {
    const order = await razorpay.orders.create({
      amount: amount * 100,  // Razorpay needs amount in paise (₹1 = 100 paise)
      currency: "INR",
      receipt: `order_${Date.now()}`
    });
    res.json({ success: true, order });
  } catch (err) {
    console.log("Error:", err);
    res.status(500).json({ error: "Failed to create order" });
  }
});

// VERIFY PAYMENT
app.post("/api/payment/verify", (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  // verify signature
  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSign = crypto
    .createHmac("sha256", "D7mTIYY8yaV9bVTBbzZNZRnc")  // ← same key secret
    .update(sign)
    .digest("hex");

  if (razorpay_signature === expectedSign) {
    //  payment is real — save to database
    const sql = "INSERT INTO orders (orderId, paymentId, amount) VALUES (?, ?, ?)";
    db.query(sql, [razorpay_order_id, razorpay_payment_id, req.body.amount], (err) => {
      if (err) console.log("DB Error:", err);
    });
    res.json({ success: true, message: "Payment verified " });
  } else {
    res.status(400).json({ error: "Invalid payment signature " });
  }
});

// LOGIN API
app.post("/api/login", (req, res) => {
  const email = req.body.email.trim();
  const password = req.body.password.trim();

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Server error" });
    }

    if (results.length === 0) {
      return res.json({ success: false, message: "Wrong email or password " });
    }

    const user = results[0];

    // check role
    if (user.role === "admin") {
      res.json({
        success: true,
        role: "admin",
        name: user.name,
        email: user.email
      });
    } else {
      res.json({
        success: true,
        role: "user",
        name: user.name,
        email: user.email
      });
    }
  });
});

// ===== ADMIN ROUTES =====

// GET ALL ORDERS
app.get("/api/admin/orders", (req, res) => {
  db.query("SELECT * FROM orders ORDER BY createdAt DESC", (err, results) => {
    if (err) {
      console.log("Error:", err);
      res.status(500).json({ error: "Failed to get orders" });
    } else {
      res.json(results);
    }
  });
});

// GET ALL USERS
app.get("/api/admin/users", (req, res) => {
  db.query("SELECT * FROM users ORDER BY id DESC", (err, results) => {
    if (err) {
      console.log("Error:", err);
      res.status(500).json({ error: "Failed to get users" });
    } else {
      res.json(results);
    }
  });
});

// GET ALL MESSAGES
app.get("/api/admin/messages", (req, res) => {
  db.query("SELECT * FROM formdata ORDER BY id DESC", (err, results) => {
    if (err) {
      console.log("Error:", err);
      res.status(500).json({ error: "Failed to get messages" });
    } else {
      res.json(results);
    }
  });
}); 


// DELETE USER
app.delete("/api/admin/users/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM users WHERE id = ?", [id], (err) => {
    if (err) {
      console.log("Error:", err);
      res.status(500).json({ error: "Failed to delete user" });
    } else {
      res.json({ success: true, message: "User deleted " });
    }
  });
});

// Wishlist 

//get api for wishlist 


app.post("/api/wishlist", (req, res) => {
  const { userId, bookId, name, img, price, category } = req.body; // userID → userId
  const sql = "INSERT INTO wishlist (userId, bookId, name, img, price, category) VALUES (?,?,?,?,?,?)";
  db.query(sql, [userId, bookId, name, img, price, category], (err, result) => {
    if (err) {
      console.log("Error", err);
      res.status(500).json({ Error: "Failed add to wishlist" });
    } else {
      res.json({ success: true, message: "Added to the wishlist", id: result.insertId });
    }
  });
});

// get  wishlist 
app.get("/api/wishlist/:userId", (req, res) => {
  const { userId } = req.params;
  db.query("SELECT * FROM wishlist WHERE userId = ?", [userId], (err, results) => {
    if (err) res.status(500).json({ error: "Failed" });
    else res.json(results);
  });
});

// remove
app.delete("/api/wishlist/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM wishlist WHERE id = ?", [id], (err) => {
    if (err) res.status(500).json({ error: "Failed" });
    else res.json({ success: true, message: "Removed ✅" });
  });
});

// check wishlist 

app.get("/api/wishlist/check/:userId/:bookId", (req, res) => {
  const { userId, bookId } = req.params;
  db.query(
    "SELECT * FROM wishlist WHERE userId = ? AND bookId = ?",
    [userId, bookId],
    (err, results) => {
      if (err) res.status(500).json({ error: "Failed" });
      else res.json({ exists: results.length > 0, item: results[0] });
    }
  );
});


app.listen(5000, () => {
  console.log("Server is running on port 5000");
});