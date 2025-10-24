import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Protects children routes: redirect to /login if no token.
 */
export default function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
}
