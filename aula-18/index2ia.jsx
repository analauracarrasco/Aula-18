import React, { Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";

import Home from "./pages/Home";
import Filmes from "./pages/Filmes";
import NotFound from "./pages/NotFound";

// Lazy loading do detalhe do filme
const FilmeDetalhe = lazy(() => import("./pages/FilmeDetalhe"));

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem", background: "#eee" }}>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/filmes">Filmes</NavLink>
    </nav>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/filmes" element={<Filmes />} />
      <Route
        path="/filmes/:id"
        element={
          <Suspense fallback={<p>Carregando detalhes do filme...</p>}>
            <FilmeDetalhe />
          </Suspense>
        }
      />
      {/* Rota 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>
);

import { useParams } from "react-router-dom";

export default function FilmeDetalhe() {
  const { id } = useParams();

  const filmes = {
    1: "Filme 1 - Aventura",
    2: "Filme 2 - Drama",
  };

  if (!filmes[id]) {
    return <p>Filme não encontrado 😅</p>;
  }

  return (
    <div>
      <h1>{filmes[id]}</h1>
      <p>Detalhes completos sobre o filme {id}.</p>
    </div>
  );
}

import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div style={{ textAlign: "center", padding: "2rem", background: "#ffe4e1" }}>
      <h1>❌ Página não encontrada</h1>
      <p>Ops! Parece que você se perdeu 😅</p>
      <Link to="/">⬅️ Voltar para Home</Link>
    </div>
  );
}
