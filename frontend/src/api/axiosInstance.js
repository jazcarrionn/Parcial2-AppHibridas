import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  headers: { "Content-Type": "application/json" },
});

// ✅ Interceptor: agrega token solo si existe y no es ruta de auth
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("token");
    const isAuthRoute =
      config.url.includes("/auth/login") || config.url.includes("/auth/register");

    if (token && !isAuthRoute) {
      config.headers.Authorization = `Bearer ${token.trim()}`;
    }
  } catch {
    // si algo falla, no agregamos nada
  }
  return config;
});

export default api;
