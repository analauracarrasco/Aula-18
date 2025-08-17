import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./index.css";

import Home from "./pages/Home";
import Pista from "./pages/Pista";
import NotFound from "./pages/NotFound";

// Navbar simples
function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>
        🏠 Início
      </NavLink>
      <NavLink to="/pista/sol">☀️ Pista Sol</NavLink>
      <NavLink to="/pista/lua">🌙 Pista Lua</NavLink>
      <NavLink to="/pista/estrela">⭐ Pista Estrela</NavLink>
    </nav>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pista/:codigo" element={<Pista />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);