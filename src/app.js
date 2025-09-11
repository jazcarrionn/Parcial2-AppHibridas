const express = require("express");
const path = require("path");
const app = express();
const cafeteriaRoutes = require("./routes/cafeteriaRoutes");
const tipoCafeRoutes = require("./routes/tipoCafeRoutes");

// Middlewares
app.use(express.json());

// Rutas principales
app.use("/cafeterias", cafeteriaRoutes);
app.use("/tipos-cafe", tipoCafeRoutes);

// Página principal
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "views", "index.html"));
});

module.exports = app;
