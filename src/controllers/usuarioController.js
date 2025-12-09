const Usuario = require("../models/usuarioModel");

// Obtener todos los usuarios
exports.getAll = async (req, res) => {
  try {
    const { nombre, email } = req.query;
    let filtro = {};

    if (nombre) filtro.nombre = new RegExp(nombre, "i");
    if (email) filtro.email = email;

    const usuarios = await Usuario.find(filtro);
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener un usuario por ID
exports.getById = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.params.id)
      .populate("serviciosContratados"); // ⭐ POPULATE IMPORTANTE

    if (!usuario) return res.status(404).json({ message: "No encontrado" });

    res.json(usuario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// Crear usuario
exports.create = async (req, res) => {
  try {
    const usuario = new Usuario(req.body);
    const nuevo = await usuario.save();
    res.status(201).json(nuevo);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Actualizar usuario
exports.update = async (req, res) => {
  try {
    const actualizado = await Usuario.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(actualizado);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Eliminar usuario
exports.remove = async (req, res) => {
  try {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtener perfil del usuario autenticado
exports.getProfile = async (req, res) => {
  try {
    const usuario = await Usuario.findById(req.user.id).select("-password");
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });
    res.json(usuario);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//CONTRATAR SERVICIO
exports.contratarServicio = async (req, res) => {
  try {
    const { userId, servicioId } = req.params;

    const usuario = await Usuario.findById(userId);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });

    if (!usuario.serviciosContratados.includes(servicioId)) {
      usuario.serviciosContratados.push(servicioId);
      await usuario.save();
    }

    res.json({ message: "Servicio contratado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CANCELAR SERVICIO
exports.cancelarServicio = async (req, res) => {
  try {
    const { userId, servicioId } = req.params;

    const usuario = await Usuario.findById(userId);
    if (!usuario) return res.status(404).json({ message: "Usuario no encontrado" });

    usuario.serviciosContratados = usuario.serviciosContratados.filter(
      (id) => id.toString() !== servicioId
    );

    await usuario.save();

    res.json({ message: "Servicio cancelado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// editar perfil
exports.updateProfileMe = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;

    if (!userId) {
      return res.status(400).json({ message: "Usuario no válido" });
    }

    const { nombre, email, telefono } = req.body;

    const usuario = await Usuario.findById(userId);
    if (!usuario) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }

    if (nombre !== undefined) usuario.nombre = nombre;
    if (email !== undefined) usuario.email = email;
    if (telefono !== undefined) usuario.telefono = telefono;

    await usuario.save();

    // devolvemos el usuario sin el password
    const usuarioObj = usuario.toObject();
    delete usuarioObj.password;

    return res.json(usuarioObj);
  } catch (error) {
    console.error("Error al actualizar el perfil:", error);
    return res.status(500).json({ message: "Error al actualizar el perfil" });
  }
};