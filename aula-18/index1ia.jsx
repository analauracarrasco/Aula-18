import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./index.css";

import Home from "./pages/Home";
import Recursos from "./pages/Recursos";
import Sobre from "./pages/Sobre";

function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""}>🏠 Início</NavLink>
      <NavLink to="/recursos" className={({ isActive }) => isActive ? "active" : ""}>🛠️ Recursos</NavLink>
      <NavLink to="/sobre" className={({ isActive }) => isActive ? "active" : ""}>ℹ️ Sobre</NavLink>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recursos" element={<Recursos />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

export default function Home() {
  return (
    <section style={{ background: "#4F46E5", color: "white" }}>
      <h1>Bem-vindo ao Produtivo!</h1>
      <p>Transforme seu dia com foco e eficiência.</p>
    </section>
  );
}

export default function Recursos() {
  return (
    <section style={{ background: "#10B981", color: "white" }}>
      <h1>Recursos do App</h1>
      <p>Organize tarefas, acompanhe progresso e alcance suas metas facilmente.</p>
    </section>
  );
}

export default function Sobre() {
  return (
    <section style={{ background: "#F3F4F6", color: "#111827" }}>
      <h1>Sobre Nós</h1>
      <p>Somos apaixonados por tecnologia e produtividade, ajudando você a aproveitar melhor seu tempo.</p>
    </section>
  );
}
