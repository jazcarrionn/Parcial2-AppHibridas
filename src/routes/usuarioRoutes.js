const express = require("express");
const router = express.Router();
const controller = require("../controllers/usuarioController");
const { verifyToken } = require("../middlewares/authMiddleware");

//  PERFIL DEL USUARIO LOGUEADO
router.get("/perfil/me", verifyToken, controller.getProfile);

// EDITAR PERFIL DEL USUARIO LOGUEADO
router.put("/perfil/me", verifyToken, controller.updateProfileMe);

// RUTAS DE ACCIONES 
router.post("/:userId/contratar/:servicioId", verifyToken, controller.contratarServicio);
router.delete("/:userId/contratar/:servicioId", verifyToken, controller.cancelarServicio);

// RUTAS GENERALES
router.get("/", controller.getAll);
router.post("/", controller.create);   

// RUTAS DINÁMICAS
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
