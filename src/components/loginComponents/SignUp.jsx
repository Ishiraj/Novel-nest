import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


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

  // handle change
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value
    });
  };

  // validation
  const validate = () => {
    let newErrors = {};

    if (!data.name.trim()) newErrors.name = "Name is required";
    if (!data.email.trim()) newErrors.email = "Email is required";
    if (!data.contact.trim()) newErrors.contact = "Contact is required";
    if (!data.address.trim()) newErrors.address = "Address is required";
    if (!data.password.trim()) newErrors.password = "Password is required";

    return newErrors;
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setLoading(true);
      setErrors({});

      const res = await axios.post(
        "http://localhost:5000/api/users",
        data
      );

      if (res.data.success) {
  alert("Signup successful! Please login.");
  navigate("/login");  // ✅ goes to login after signup
}
    } catch (err) {
      console.log(err);
      alert("Signup failed ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contact-container">

       <button
  onClick={() => navigate("/")}
  style={{
    marginBottom: "15px",
    padding: "8px 14px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#c8b6a6",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
    transition: "all 0.3s ease",
    display: "inline-block"
  }}
  onMouseEnter={(e) => (e.target.style.backgroundColor = "#b39b85")}
  onMouseLeave={(e) => (e.target.style.backgroundColor = "#c8b6a6")}
>
  ← Back to Home
</button>

      <form className="contact-form" onSubmit={handleSubmit}>
        <h2>Sign Up</h2>

        <input
          type="text"
          name="name"
          placeholder="Username"
          value={data.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="text"
          name="contact"
          placeholder="Contact Number"
          value={data.contact}
          onChange={handleChange}
        />
        {errors.contact && <p className="error">{errors.contact}</p>}

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={data.address}
          onChange={handleChange}
        />
        {errors.address && <p className="error">{errors.address}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={data.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Signing Up..." : "Sign Up"}
        </button>
      </form>
    </div>
  );
}