import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navbarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    backgroundColor: "#1e1e1e",
    boxShadow: "0 4px 8px rgba(0,0,0,0.6)",
    color: "#f1f1f1",
  };

  const linkStyle = {
    marginRight: "20px",
    color: "#f1f1f1",
    textDecoration: "none",
    fontWeight: "500",
    cursor: "pointer",
    transition: "color 0.2s ease",
  };

  const linkHover = (e) => (e.target.style.color = "#00bfff");
  const linkLeave = (e) => (e.target.style.color = "#f1f1f1");

  const userInfoStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const userBadgeStyle = {
    backgroundColor: "#333",
    padding: "6px 12px",
    borderRadius: "8px",
    fontWeight: "500",
    color: "#fff",
    boxShadow: "0 2px 4px rgba(0,0,0,0.4)",
  };

  return (
    <div style={navbarStyle}>
      <div>
        <Link to="/classes" style={linkStyle} onMouseEnter={linkHover} onMouseLeave={linkLeave}>
          Classes
        </Link>
        <Link to="/assignments" style={linkStyle} onMouseEnter={linkHover} onMouseLeave={linkLeave}>
          Assignments
        </Link>
        <Link to="/submissions" style={linkStyle} onMouseEnter={linkHover} onMouseLeave={linkLeave}>
          Submissions
        </Link>
      </div>

      <div style={userInfoStyle}>
        {user && (
          <div style={userBadgeStyle}>
            {user.name} ({user.role})
          </div>
        )}
        <button
          onClick={handleLogout}
          style={{
            backgroundColor: "#ff4d4d",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            padding: "8px 16px",
            cursor: "pointer",
            fontWeight: "600",
            transition: "background 0.3s ease",
          }}
          onMouseEnter={(e) => (e.target.style.backgroundColor = "#cc0000")}
          onMouseLeave={(e) => (e.target.style.backgroundColor = "#ff4d4d")}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
