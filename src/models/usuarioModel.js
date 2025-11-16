const mongoose = require("mongoose");

const UsuarioSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  telefono: { type: String },
  rol: { 
    type: String, 
    enum: ["admin", "cliente", "profesional"], 
    default: "cliente" 
  },

  // ⭐ AGREGAMOS ESTO – RELACIÓN CON SERVICIOS
  serviciosContratados: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Servicio"
    }
  ]
});

module.exports = mongoose.model("Usuario", UsuarioSchema, "usuarios");
