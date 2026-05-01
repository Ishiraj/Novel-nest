import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

export default function SignUp() {
  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null); // ✅ toast state

  // show toast function
  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000); // hides after 3 seconds
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const validate = () => {
    let newErrors = {};
    if (!data.name.trim()) newErrors.name = "Name is required";
    if (!data.email.trim()) newErrors.email = "Email is required";
    if (!data.contact.trim()) newErrors.contact = "Contact is required";
    if (!data.address.trim()) newErrors.address = "Address is required";
    if (!data.password.trim()) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast("Please fill all fields correctly!", "error"); // ✅ error toast
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const res = await axios.post("http://localhost:5000/api/users", data);

      if (res.data.success) {
        showToast("Account created! Redirecting to login...", "success"); // ✅ success toast
        setTimeout(() => navigate("/login"), 2000); // redirect after 2s
      }
    } catch (err) {
      console.log(err);
      showToast("Signup failed. Try again!", "error"); // ✅ error toast
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">

      {/* ✅ TOAST NOTIFICATION */}
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          <span className="toast-icon">
            {toast.type === "success" ? "✓" : "✕"}
          </span>
          <span className="toast-message">{toast.message}</span>
          <button className="toast-close" onClick={() => setToast(null)}>×</button>
        </div>
      )}

      <div className="signup-box">

        <button className="signup-back-btn" onClick={() => navigate("/")}>
          ← Back to Home
        </button>

        <form className="signup-form" onSubmit={handleSubmit}>

          <div className="signup-form-header">
            <p className="signup-label">Join Us</p>
            <h2 className="signup-title">Create Account</h2>
          </div>

          <div className="signup-field">
            <label>Username</label>
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={data.name}
              onChange={handleChange}
            />
            {errors.name && <p className="signup-error">{errors.name}</p>}
          </div>

          <div className="signup-field">
            <label>Email</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={data.email}
              onChange={handleChange}
            />
            {errors.email && <p className="signup-error">{errors.email}</p>}
          </div>

          <div className="signup-field">
            <label>Contact Number</label>
            <input
              type="text"
              name="contact"
              placeholder="Your phone number"
              value={data.contact}
              onChange={handleChange}
            />
            {errors.contact && <p className="signup-error">{errors.contact}</p>}
          </div>

          <div className="signup-field">
            <label>Address</label>
            <input
              type="text"
              name="address"
              placeholder="Your address"
              value={data.address}
              onChange={handleChange}
            />
            {errors.address && <p className="signup-error">{errors.address}</p>}
          </div>

          <div className="signup-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create password"
              value={data.password}
              onChange={handleChange}
            />
            {errors.password && <p className="signup-error">{errors.password}</p>}
          </div>

          <button type="submit" className="signup-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Sign Up →"}
          </button>

          <p className="signup-login-link">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>Login</span>
          </p>

        </form>
      </div>
    </div>
  );
}