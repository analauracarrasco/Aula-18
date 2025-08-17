import React, { useState, Suspense, lazy } from "react";
import ReactDOM from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Outlet,
  useNavigate
} from "react-router-dom";
import "./index.css";

import Home from "./pages/Home";
import Login from "./pages/Login";
import FestivalLayout from "./pages/FestivalLayout";
import Programacao from "./pages/Programacao";
import Vip from "./pages/Vip";
import Festival404 from "./pages/Festival404";

// Lazy loading do detalhe de filme
const Filmes = lazy(() => import("./pages/Filmes"));

// Simulação de autenticação
function useAuth() {
  const [isLogged, setIsLogged] = useState(false);
  return { isLogged, setIsLogged };
}

// Protetor de rota VIP
function PrivateRoute({ children, isLogged }) {
  const navigate = useNavigate();
  if (!isLogged) {
    navigate("/login");
    return null;
  }
  return children;
}

function App() {
  const auth = useAuth();

  return (
    <BrowserRouter>
      <nav className="navbar">
        <NavLink to="/">🏠 Início</NavLink>
        <NavLink to="/festival">🎬 Festival</NavLink>
        <NavLink to="/festival/vip">⭐ Área VIP</NavLink>
        {auth.isLogged ? (
          <button onClick={() => auth.setIsLogged(false)}>Sair</button>
        ) : (
          <NavLink to="/login">🔑 Login</NavLink>
        )}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login auth={auth} />} />

        <Route path="/festival" element={<FestivalLayout />}>
          <Route path="programacao" element={<Programacao />} />
          <Route
            path="filmes/:id"
            element={
              <Suspense fallback={<p>Carregando filme...</p>}>
                <Filmes />
              </Suspense>
            }
          />
          <Route
            path="vip"
            element={
              <PrivateRoute isLogged={auth.isLogged}>
                <Vip />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Festival404 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
src/pages/Home.jsx

export default function Home() {
  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🎥 Bem-vindo ao Festival de Cinema</h1>
      <p>Explore a programação e descubra novos filmes!</p>
    </div>
  );
}
import { useNavigate } from "react-router-dom";

export default function Login({ auth }) {
  const navigate = useNavigate();

  function handleLogin() {
    auth.setIsLogged(true);
    navigate("/festival/vip");
  }

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h1>🔑 Login</h1>
      <p>Entre para acessar a Área VIP!</p>
      <button onClick={handleLogin}>Entrar</button>
    </div>
  );
}

export default function Programacao() {
  return (
    <div>
      <h1>📅 Programação do Festival</h1>
      <ul>
        <li>Filme 1 - 18h</li>
        <li>Filme 2 - 20h</li>
      </ul>
    </div>
  );
}

import { useParams } from "react-router-dom";

export default function Filmes() {
  const { id } = useParams();
  return (
    <div>
      <h1>🎞️ Detalhes do Filme {id}</h1>
      <p>Informações completas sobre o filme {id} exibido no festival.</p>
    </div>
  );
}

export default function Vip() {
  return (
    <div>
      <h1>⭐ Área VIP</h1>
      <p>Parabéns! Você entrou na área exclusiva do festival! 🥂</p>
    </div>
  );
}

import { Link } from "react-router-dom";

export default function Festival404() {
  return (
    <div style={{ textAlign: "center", padding: "2rem", background: "#ffe4e1" }}>
      <h1>❌ Página do Festival não encontrada</h1>
      <p>Você se perdeu entre os rolos de filme 🎞️😅</p>
      <Link to="/festival">⬅️ Voltar ao Festival</Link>
    </div>
  );
}

