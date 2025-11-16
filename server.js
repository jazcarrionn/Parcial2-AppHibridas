require("dotenv").config();
console.log("URI_DB =", process.env.URI_DB);

const app = require("./src/app");
const connectDB = require("./src/database");

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

// Importa modelos (opcional)
const Servicio = require("./src/models/servicioModel");
const Profesional = require("./src/models/profesionalModel");
const Usuario = require("./src/models/usuarioModel");
