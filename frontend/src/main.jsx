// import React from "react";
// import ReactDOM from "react-dom/client";
// import Login from "./pages/Login";

// const App = () => {
//   const handleLogin = (res) => {
//     // store user/token
//     localStorage.setItem("token", res.token);
//     localStorage.setItem("user", JSON.stringify(res.user));

//     // redirect based on role
//     alert(`Logged in as ${res.user.role}`);
//     // e.g., window.location.href = `/dashboard/${res.user.role}`;
//   };

//   return <Login onLogin={handleLogin} />;
// };

// ReactDOM.createRoot(document.getElementById("root")).render(<App />);

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
