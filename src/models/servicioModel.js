const mongoose = require("mongoose");

const ServicioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  categoria: { type: String, required: true },
  descripcion: { type: String, required: true },
  precioPromedio: { type: Number, required: true },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Usuario", // referencia al modelo de usuario
    required: true
  }
});

module.exports = mongoose.model("Servicio", ServicioSchema, "servicios");
