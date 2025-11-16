const Profesional = require("../models/profesionalModel");

// Obtener todos los profesionales
exports.getAll = async (req, res) => {
  try {
    const { especialidad, nombre } = req.query;
    let filtro = {};

    if (especialidad) filtro.especialidad = especialidad;
    if (nombre) filtro.nombre = new RegExp(nombre, "i");

    const profesionales = await Profesional.find(filtro);
    res.json(profesionales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener un profesional por ID
exports.getById = async (req, res) => {
  try {
    const profesional = await Profesional.findById(req.params.id);
    if (!profesional) return res.status(404).json({ message: "No encontrado" });
    res.json(profesional);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear profesional
exports.create = async (req, res) => {
  try {
    const profesional = new Profesional(req.body);
    const nuevo = await profesional.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar profesional
exports.update = async (req, res) => {
  try {
    const actualizado = await Profesional.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar profesional
exports.remove = async (req, res) => {
  try {
    await Profesional.findByIdAndDelete(req.params.id);
    res.json({ message: "Profesional eliminado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
