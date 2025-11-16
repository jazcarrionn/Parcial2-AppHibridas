// src/auth/ProtectedRoute.js
import React from "react";
import { Navigate } from "react-router-dom";
import useUser from "../hooks/useUser";

/**
 * Componente de protección de rutas
 * Si el usuario no está logueado, lo redirige al login.
 * Usa el Context global (UserContext)
 */
function ProtectedRoute({ children }) {
  const { user, loadingUser } = useUser();

  // mientras carga el contexto
  if (loadingUser) return <p className="loading-text">Cargando...</p>;

  // si no hay sesión, lo manda al login
  if (!user) return <Navigate to="/login" />;

  // si hay sesión, renderiza el contenido protegido
  return children;
}

export default ProtectedRoute;
