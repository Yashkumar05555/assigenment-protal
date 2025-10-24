import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { apiRegister } from "../services/mockApi";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await apiRegister({ name, email: email.trim(), password, role });
      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Register failed");
    }
  };

  // ---------- Internal Styles ----------
  const pageCenter = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#121212",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const cardStyle = {
    backgroundColor: "#1e1e1e",
    padding: "35px 30px",
    borderRadius: "12px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.7)",
    width: "360px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
  };

  const cardHover = {
    transform: "translateY(-5px)",
    boxShadow: "0 12px 30px rgba(0,0,0,0.8)",
  };

  const titleStyle = {
    color: "#f1f1f1",
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "25px",
    textAlign: "center",
  };

  const labelStyle = {
    color: "#ccc",
    fontSize: "14px",
    marginBottom: "6px",
    display: "block",
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "20px",
    borderRadius: "6px",
    border: "1px solid #333",
    backgroundColor: "#2c2c2c",
    color: "#f1f1f1",
    fontSize: "14px",
    outline: "none",
  };

  const btnPrimary = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#28a745",
    color: "#fff",
    fontWeight: "600",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "16px",
    transition: "background 0.3s ease, transform 0.2s ease",
  };

  const errorStyle = {
    color: "#ff4d4d",
    marginBottom: "15px",
    fontSize: "14px",
    textAlign: "center",
  };

  const linkStyle = {
    color: "#00bfff",
    textDecoration: "none",
    fontWeight: "500",
    cursor: "pointer",
  };

  return (
    <div style={pageCenter}>
      <div
        style={cardStyle}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = cardHover.transform;
          e.currentTarget.style.boxShadow = cardHover.boxShadow;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "none";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.7)";
        }}
      >
        <h2 style={titleStyle}>Register</h2>
        <form onSubmit={handleSubmit}>
          <label style={labelStyle}>Full Name</label>
          <input
            style={inputStyle}
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label style={labelStyle}>Email</label>
          <input
            style={inputStyle}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label style={labelStyle}>Password</label>
          <input
            style={inputStyle}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label style={labelStyle}>Role</label>
          <select
            style={{ ...inputStyle, cursor: "pointer" }}
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>
          </select>

          {error && <div style={errorStyle}>{error}</div>}

          <button
            type="submit"
            style={btnPrimary}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#1e7e34")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#28a745")}
          >
            Register
          </button>
        </form>

        <div style={{ marginTop: 12, textAlign: "center" }}>
          <span style={{ color: "#ccc" }}>Already have an account? </span>
          <Link to="/login" style={linkStyle}>
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
