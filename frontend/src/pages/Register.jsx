import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axiosInstance";
import useUser from "../hooks/useUser";

function Register() {
  const { login } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    password: "",
    telefono: "",
    rol: "cliente",
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/register", form);
      if (res.data?.user && res.data?.token) {
        login({ user: res.data.user, token: res.data.token });
        navigate("/perfil");
      } else {
        setError("Error al registrarse");
      }
    } catch (err) {
      console.error("❌ Error en registro:", err);
      setError("No se pudo registrar el usuario. Revisá los datos.");
    }

  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2>Crear cuenta</h2>
        <p>Registrate para contratar o publicar servicios fácilmente.</p>
        <form onSubmit={handleSubmit}>
          <input
            name="nombre"
            placeholder="Nombre completo"
            onChange={handleChange}
            required
          />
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
          <input
            name="telefono"
            placeholder="Teléfono (opcional)"
            onChange={handleChange}
          />
          <select
            name="rol"
            value={form.rol}
            onChange={handleChange}
            required
          >
            <option value="cliente">Cliente</option>
            <option value="profesional">Prestador</option>
          </select>
          <button className="primary">Registrarme</button>
        </form>
        {error && <p className="message error">{error}</p>}
        <p className="redirect">
          ¿Ya tenés cuenta? <Link to="/login">Iniciá sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
