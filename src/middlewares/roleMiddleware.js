// src/middlewares/roleMiddleware.js

// Middleware para verificar el rol del usuario
module.exports = (rolesPermitidos = []) => {
  return (req, res, next) => {
    try {
      // El middleware authMiddleware debe haberse ejecutado antes
      const usuario = req.user;

      if (!usuario) {
        return res.status(401).json({ message: "Usuario no autenticado" });
      }

      // Verifica si el rol del usuario está en los permitidos
      if (!rolesPermitidos.includes(usuario.rol)) {
        return res.status(403).json({ message: "Acceso denegado: rol no autorizado" });
      }

      next(); // ✅ Todo bien, sigue
    } catch (error) {
      res.status(500).json({ message: "Error en la verificación de rol" });
    }
  };
};
