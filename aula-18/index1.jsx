
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./index.css";

import Home from "./pages/Home";
import Obras from "./pages/Obras";
import Sobre from "./pages/Sobre";

// Navbar
function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
        🏠 Início
      </NavLink>
      <NavLink to="/obras" className={({ isActive }) => isActive ? "active" : ""}>
        🖼️ Obras
      </NavLink>
      <NavLink to="/sobre" className={({ isActive }) => isActive ? "active" : ""}>
        ℹ️ Sobre
      </NavLink>
    </nav>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/obras" element={<Obras />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);




