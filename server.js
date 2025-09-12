require("dotenv").config();
console.log("URI_DB =", process.env.URI_DB);
const app = require("./src/app");
const connectDB = require("./src/database");

const PORT = process.env.PORT || 3000;

connectDB();
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

const Cafeteria = require("./src/models/cafeteriaModel");

Cafeteria.find()
  .then(docs => console.log("Documentos encontrados:", docs))
  .catch(err => console.error("Error al buscar:", err));
