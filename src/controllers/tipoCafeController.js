const TipoCafe = require("../models/tipoCafeModel");

// Obtener todos los tipos de café
exports.getAll = async (req, res) => {
  try {
    const tipos = await TipoCafe.find();
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener un tipo de café por ID
exports.getById = async (req, res) => {
  try {
    const tipo = await TipoCafe.findById(req.params.id);
    if (!tipo) return res.status(404).json({ message: "No encontrado" });
    res.json(tipo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Crear tipo de café
exports.create = async (req, res) => {
  try {
    const tipo = new TipoCafe(req.body);
    const nuevo = await tipo.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar tipo de café
exports.update = async (req, res) => {
  try {
    const actualizado = await TipoCafe.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar tipo de café
exports.remove = async (req, res) => {
  try {
    await TipoCafe.findByIdAndDelete(req.params.id);
    res.json({ message: "Tipo de café eliminado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener tipos de café con filtros y búsqueda
exports.getAll = async (req, res) => {
  try {
    const { origen, nombre } = req.query;
    let filter = {};

    if (origen) filter.origen = origen;
    if (nombre) filter.nombre = { $regex: nombre, $options: "i" };

    const tipos = await TipoCafe.find(filter);
    res.json(tipos);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

