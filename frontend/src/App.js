import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { UserProvider } from "./context/UserContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Perfil from "./pages/Perfil";
import Servicios from "./pages/Servicios";
import Welcome from "./pages/Welcome";
import ProtectedRoute from "./auth/ProtectedRoute";
import "./styles.css";

function App() {
  return (
    <BrowserRouter>
      <UserProvider>
        {/* HEADER */}
        <header className="main-header">
          <div className="header-container">
            <div className="logo-area">
              <img src="/assets/logo.png" alt="Logo Orby" className="logo" />
            </div>

            <nav className="nav-links">
              <a href="/welcome">Inicio</a>
              <a href="/servicios">Servicios</a>
              <a href="/perfil">Perfil</a>
              <a href="/login">Iniciar Sesión</a>
            </nav>
          </div>
        </header>

        {/* CONTENIDO */}
        <main>
          <Routes>
            <Route path="/" element={<Navigate to="/welcome" />} />
            <Route path="/welcome" element={<Welcome />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route
              path="/perfil"
              element={
                <ProtectedRoute>
                  <Perfil />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* FOOTER */}
        <footer className="main-footer">
          © 2025 Orby App · Todos los derechos reservados - Iribarren & Carrión
        </footer>
      </UserProvider>
    </BrowserRouter>
  );
}

export default App;
