import React from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const pageStyle = {
    backgroundColor: "#121212",
    minHeight: "100vh",
    color: "#f1f1f1",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  };

  const contentStyle = {
    padding: "40px 20px",
    textAlign: "center",
  };

  return (
    <div style={pageStyle}>
      <Navbar />
      <div style={contentStyle}>
        <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>Welcome to Classroom Portal</h1>
        <p style={{ fontSize: "18px" }}>
          Use the top navigation to access Classes, Assignments, and Submissions.
        </p>
      </div>
    </div>
  );
}
