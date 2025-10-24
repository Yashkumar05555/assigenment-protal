import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Classes from "../pages/Classes";
import Assignments from "../pages/Assignments";
import Submissions from "../pages/Submissions";

const AppRoutes = () => {
  const token = localStorage.getItem("token");

  return (
    <Routes>
      <Route path="/" element={token ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
      <Route path="/classes" element={token ? <Classes /> : <Navigate to="/login" />} />
      <Route path="/assignments" element={token ? <Assignments /> : <Navigate to="/login" />} />
      <Route path="/submissions" element={token ? <Submissions /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
