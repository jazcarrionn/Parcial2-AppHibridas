const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();

// Importar rutas
const authRoutes = require("./routes/authRoutes");
const servicioRoutes = require("./routes/servicioRoutes");
const profesionalRoutes = require("./routes/profesionalRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "css")));

// Usar rutas
app.use("/auth", authRoutes);
app.use("/servicios", servicioRoutes);
app.use("/profesionales", profesionalRoutes);
app.use("/usuarios", usuarioRoutes);

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

module.exports = app;
