import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import useUser from "../hooks/useUser";

function Login() {
  const { login, statusMessage, setStatusMessage } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  // Borrar mensaje global (por ejemplo "Sesión cerrada correctamente") a los 3s
  useEffect(() => {
    if (!statusMessage) return;
    const timer = setTimeout(() => setStatusMessage(""), 3000);
    return () => clearTimeout(timer);
  }, [statusMessage, setStatusMessage]);

  // Borrar error de credenciales a los 3s
  useEffect(() => {
    if (!error) return;
    const timer = setTimeout(() => setError(""), 3000);
    return () => clearTimeout(timer);
  }, [error]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/auth/login", form);
      if (res.data?.user && res.data?.token) {
        login({ user: res.data.user, token: res.data.token });
        navigate("/perfil");
      } else {
        setError("Respuesta inválida del servidor");
      }
    } catch {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Iniciar sesión</h2>
        <p>Accedé para gestionar tus servicios.</p>

        {/* Mensaje global (ej: sesión cerrada correctamente) */}
        {statusMessage && (
          <div className="message success">{statusMessage}</div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="password"
            type="password"
            placeholder="Contraseña"
            onChange={handleChange}
            required
          />
          <button className="primary">Entrar</button>
        </form>

        {/* Error de credenciales */}
        {error && <p className="message error">{error}</p>}

        <p className="redirect">
          ¿No tenés cuenta? <Link to="/register">Registrate</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
