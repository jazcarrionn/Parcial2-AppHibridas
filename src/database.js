const mongoose = require("mongoose");
require("dotenv").config(); // carga las variables del .env

async function connectDB() {
  try {
    await mongoose.connect(process.env.URI_DB, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ Conectado a la base de datos Atlas");
  } catch (error) {
    console.error("❌ Error al conectar a la base de datos:", error);
  }
}

module.exports = connectDB;
