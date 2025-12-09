const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

const allowedOrigins = [
  "http://localhost:3001",           
  "http://localhost:3000",           
  "https://TU-FRONT.netlify.app",     
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.warn("Origen no permitido por CORS:", origin);
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.static(path.join(__dirname, "css")));

// ===============================
// Importar rutas
// ===============================
const authRoutes = require("./routes/authRoutes");
const servicioRoutes = require("./routes/servicioRoutes");
const profesionalRoutes = require("./routes/profesionalRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

// ===============================
// Usar rutas de API
// ===============================
app.use("/auth", authRoutes);
app.use("/servicios", servicioRoutes);
app.use("/profesionales", profesionalRoutes);
app.use("/usuarios", usuarioRoutes);

// ===============================
// Página principal
// ===============================
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

module.exports = app;
