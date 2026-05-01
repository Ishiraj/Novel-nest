import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./AdminPanel.css";

export default function AdminPanel() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("dashboard");

  // all data states
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [books, setBooks] = useState([]);

  // check if admin
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) { navigate("/login"); return; }
    if (user.role !== "admin") { navigate("/"); return; }

    // fetch all data
    fetchAll();
  }, []);

  const fetchAll = async () => {
    try {
      const [ordersRes, usersRes, messagesRes] = await Promise.all([
        axios.get("http://localhost:5000/api/admin/orders"),
        axios.get("http://localhost:5000/api/admin/users"),
        axios.get("http://localhost:5000/api/admin/messages"),
      ]);
      setOrders(ordersRes.data);
      setUsers(usersRes.data);
      setMessages(messagesRes.data);
    } catch (err) {
      console.log("Error:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/admin/users/${id}`);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.log("Error:", err);
    }
  };

  const totalRevenue = orders.reduce((sum, o) => sum + o.amount, 0);

  return (
    <div className="admin-layout">

      {/* ===== SIDEBAR ===== */}
      <div className="admin-sidebar">
        <div className="admin-logo">
          <h2>Novel Nest</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="admin-nav">
          {[
            { id: "dashboard", icon: "📊", label: "Dashboard" },
            { id: "orders",    icon: "📦", label: "Orders" },
            { id: "users",     icon: "👥", label: "Users" },
            { id: "books",     icon: "📚", label: "Books" },
            { id: "messages",  icon: "✉️",  label: "Messages" },
          ].map((item) => (
            <button
              key={item.id}
              className={`admin-nav-btn ${activeTab === item.id ? "admin-nav-active" : ""}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="admin-logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <div className="admin-main">

        {/* ===== DASHBOARD ===== */}
        {activeTab === "dashboard" && (
          <div className="admin-section">
            <h2 className="admin-section-title">Dashboard</h2>

            {/* stats cards */}
            <div className="admin-stats">
              <div className="stat-card">
                <p className="stat-icon">📦</p>
                <h3 className="stat-number">{orders.length}</h3>
                <p className="stat-label">Total Orders</p>
              </div>
              <div className="stat-card">
                <p className="stat-icon">👥</p>
                <h3 className="stat-number">{users.length}</h3>
                <p className="stat-label">Total Users</p>
              </div>
              <div className="stat-card">
                <p className="stat-icon">💰</p>
                <h3 className="stat-number">₹{totalRevenue}</h3>
                <p className="stat-label">Total Revenue</p>
              </div>
              <div className="stat-card">
                <p className="stat-icon">✉️</p>
                <h3 className="stat-number">{messages.length}</h3>
                <p className="stat-label">Messages</p>
              </div>
            </div>

            {/* recent orders */}
            <h3 className="admin-sub-title">Recent Orders</h3>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Payment ID</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id}>
                      <td>{order.orderId}</td>
                      <td>{order.paymentId}</td>
                      <td>₹{order.amount}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== ORDERS ===== */}
        {activeTab === "orders" && (
          <div className="admin-section">
            <h2 className="admin-section-title">All Orders</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Order ID</th>
                    <th>Payment ID</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order, index) => (
                    <tr key={order.id}>
                      <td>{index + 1}</td>
                      <td>{order.orderId}</td>
                      <td>{order.paymentId}</td>
                      <td>₹{order.amount}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== USERS ===== */}
        {activeTab === "users" && (
          <div className="admin-section">
            <h2 className="admin-section-title">All Users</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Role</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.id}>
                      <td>{index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone}</td>
                      <td>
                        <span className={`role-badge ${user.role === "admin" ? "role-admin" : "role-user"}`}>
                          {user.role}
                        </span>
                      </td>
                      <td>
                        {user.role !== "admin" && (
                          <button
                            className="admin-delete-btn"
                            onClick={() => handleDeleteUser(user.id)}
                          >
                            🗑 Delete
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ===== BOOKS ===== */}
        {activeTab === "books" && (
          <div className="admin-section">
            <h2 className="admin-section-title">Books</h2>
            <p className="admin-info-text">
              📌 Books are managed in your <code>BooksData.js</code> file directly.
              To add/edit/delete books update that file.
            </p>
            <div className="admin-books-grid">
              {books.length === 0 ? (
                <p style={{ color: "#9A8575" }}>Books are in BooksData.js file</p>
              ) : (
                books.map((book) => (
                  <div key={book.id} className="admin-book-card">
                    <img src={book.cover} alt={book.title} />
                    <p>{book.title}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* ===== MESSAGES ===== */}
        {activeTab === "messages" && (
          <div className="admin-section">
            <h2 className="admin-section-title">Messages</h2>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Message</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg, index) => (
                    <tr key={msg.id}>
                      <td>{index + 1}</td>
                      <td>{msg.name}</td>
                      <td>{msg.email}</td>
                      <td>{msg.message}</td>
                      <td>{new Date(msg.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}