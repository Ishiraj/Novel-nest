import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const user = JSON.parse(localStorage.getItem("user"));

  // not logged in → go to login
  if (!user) return <Navigate to="/login" />;

  // not admin → go to home
  if (user.role !== "admin") return <Navigate to="/" />;

  return children;
}