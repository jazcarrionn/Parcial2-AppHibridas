// Modelo de cafetería
const mongoose = require("mongoose");

const CafeteriaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  direccion: { type: String, required: true },
  barrio: { type: String, required: true },
  tipoCafe: { type: String },
  horario: { type: String }
});

module.exports = mongoose.model("Cafeteria", CafeteriaSchema, "cafeterias");
