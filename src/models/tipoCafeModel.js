// Modelo de tipos de café
const mongoose = require("mongoose");

const TipoCafeSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  origen: { type: String },
  descripcion: { type: String }
});

module.exports = mongoose.model("TipoCafe", TipoCafeSchema);
