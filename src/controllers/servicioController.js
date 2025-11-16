const Servicio = require("../models/servicioModel");

// ✅ GET /servicios
exports.getAll = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const servicios = await Servicio.find(filter);
    res.json(servicios);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener servicios" });
  }
};


// ✅ GET /servicios/:id
exports.getById = async (req, res) => {
  try {
    const servicio = await Servicio.findById(req.params.id);
    if (!servicio) return res.status(404).json({ message: "No encontrado" });
    res.json(servicio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ POST /servicios
exports.create = async (req, res) => {
  try {
    const { nombre, categoria, descripcion, precioPromedio, userId } = req.body;
    console.log("📩 Datos recibidos:", req.body);

    if (!userId) {
      return res.status(400).json({ message: "Falta el ID del usuario" });
    }

    const nuevoServicio = new Servicio({
      nombre,
      categoria,
      descripcion,
      precioPromedio,
      userId,
    });

    await nuevoServicio.save();
    res.status(201).json(nuevoServicio);
  } catch (error) {
    console.error("❌ Error al crear servicio:", error);
    res.status(500).json({ message: "Error al crear servicio", error });
  }
};


// ✅ PUT /servicios/:id
exports.update = async (req, res) => {
  try {
    const actualizado = await Servicio.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ✅ DELETE /servicios/:id
exports.remove = async (req, res) => {
  try {
    await Servicio.findByIdAndDelete(req.params.id);
    res.json({ message: "Servicio eliminado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
