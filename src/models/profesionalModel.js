// Modelo de profesional
const mongoose = require("mongoose");

const ProfesionalSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especialidad: { type: String, required: true },
  zona: { type: String },
  valoracionPromedio: { type: Number, default: 0 },
});

module.exports = mongoose.model("Profesional", ProfesionalSchema, "profesionales");
