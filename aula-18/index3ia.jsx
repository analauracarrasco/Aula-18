import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import ListaFilmes from "./pages/ListaFilmes";
import DetalheFilme from "./pages/DetalheFilme";

function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: "1rem", background: "#eee" }}>
        <Link to="/">Home</Link>
      </nav>
      <Routes>
        <Route path="/" element={<ListaFilmes />} />
        <Route path="/filme/:id" element={<DetalheFilme />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);

import { Link } from "react-router-dom";
import filmes from "../data/filmes.json";

export default function ListaFilmes() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>🎬 Lista de Filmes</h1>
      <ul>
        {filmes.map(filme => (
          <li key={filme.id} style={{ marginBottom: "1rem" }}>
            <h2>{filme.titulo}</h2>
            <p>{filme.descricao}</p>
            <Link to={`/filme/${filme.id}`}>Ver detalhes ➡️</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import { useParams, Link } from "react-router-dom";
import filmes from "../data/filmes.json";

export default function DetalheFilme() {
  const { id } = useParams();
  const filme = filmes.find(f => f.id === parseInt(id));

  if (!filme) {
    return (
      <div style={{ padding: "2rem" }}>
        <h1>❌ Filme não encontrado</h1>
        <Link to="/">⬅️ Voltar à lista</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h1>{filme.titulo}</h1>
      <p>{filme.descricao}</p>
      <p><strong>Gênero:</strong> {filme.genero}</p>
      <Link to="/">⬅️ Voltar à lista</Link>
    </div>
  );
}