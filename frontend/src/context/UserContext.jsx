// src/context/UserContext.jsx
import { createContext, useEffect, useState } from "react";
import api from "../api/axiosInstance";

export const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const [statusMessage, setStatusMessage] = useState("");

  // Cargar sesión guardada al iniciar la app
  useEffect(() => {
    try {
      const stored = localStorage.getItem("user");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.email) setUser(parsed);
      } else {
        localStorage.removeItem("token");
      }
    } catch {
      localStorage.clear();
    } finally {
      setLoadingUser(false);
    }
  }, []);

  // ✅ Iniciar sesión
  const login = ({ user: u, token }) => {
    if (!token || !u) return;
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(u));
    setUser(u);
    window.location.href = "/perfil"; // reemplazamos navigate para evitar bug
  };

  // ✅ Cerrar sesión
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setStatusMessage("Sesión cerrada correctamente");
    window.location.href = "/login";
  };

  const refreshProfile = async () => {
    try {
      const { data } = await api.get("/usuarios/perfil/me");
      localStorage.setItem("user", JSON.stringify(data));
      setUser(data);
    } catch {
      // si falla, no romper
    }
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        loadingUser,
        login,
        logout,
        refreshProfile,
        statusMessage,
        setStatusMessage,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}
