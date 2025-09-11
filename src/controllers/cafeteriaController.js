const Cafeteria = require("../models/cafeteriaModel");

// Obtener todas las cafeterías
exports.getAll = async (req, res) => {
  try {
    const cafeterias = await Cafeteria.find();
    res.json(cafeterias);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener una cafetería por ID
exports.getById = async (req, res) => {
  try {
    const cafeteria = await Cafeteria.findById(req.params.id);
    if (!cafeteria) return res.status(404).json({ message: "No encontrada" });
    res.json(cafeteria);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear cafetería
exports.create = async (req, res) => {
  try {
    const cafeteria = new Cafeteria(req.body);
    const nueva = await cafeteria.save();
    res.status(201).json(nueva);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar cafetería
exports.update = async (req, res) => {
  try {
    const actualizada = await Cafeteria.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizada);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar cafetería
exports.remove = async (req, res) => {
  try {
    await Cafeteria.findByIdAndDelete(req.params.id);
    res.json({ message: "Cafetería eliminada" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener cafeterías con filtros y búsqueda
exports.getAll = async (req, res) => {
  try {
    const { barrio, nombre } = req.query; 
    let filter = {};

    if (barrio) filter.barrio = barrio;
    if (nombre) filter.nombre = { $regex: nombre, $options: "i" }; // búsqueda insensible a mayúsculas

    const cafeterias = await Cafeteria.find(filter);
    res.json(cafeterias);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

