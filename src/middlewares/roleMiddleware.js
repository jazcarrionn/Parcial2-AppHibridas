module.exports = (rolesPermitidos = []) => {
  return (req, res, next) => {
    try {
     
      const usuario = req.user;

      if (!usuario) {
        return res.status(401).json({ message: "Usuario no autenticado" });
      }

      if (!rolesPermitidos.includes(usuario.rol)) {
        return res.status(403).json({ message: "Acceso denegado: rol no autorizado" });
      }

      next();
    } catch (error) {
      res.status(500).json({ message: "Error en la verificación de rol" });
    }
  };
};
