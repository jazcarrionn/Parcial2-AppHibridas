const express = require("express");
const path = require("path");
const app = express();
const cafeteriaRoutes = require("./routes/cafeteriaRoutes");
const tipoCafeRoutes = require("./routes/tipoCafeRoutes");
const usuarioRoutes = require("./routes/usuarioRoutes");


// Middlewares
app.use(express.json());

// Servir archivos estáticos (css, imágenes, js)
app.use(express.static(path.join(__dirname, "css")));

// Rutas principales
app.use("/cafeterias", cafeteriaRoutes);
app.use("/tipos-cafe", tipoCafeRoutes);
app.use("/usuarios", usuarioRoutes);

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

module.exports = app;