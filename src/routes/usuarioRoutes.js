const express = require("express");
const router = express.Router();
const controller = require("../controllers/usuarioController");
const { verifyToken } = require("../middlewares/authMiddleware");

// 1️⃣ RUTA FIJA → va primero SIEMPRE
router.get("/perfil/me", verifyToken, controller.getProfile);

// 2️⃣ RUTAS DE ACCIONES → segundas
router.post("/:userId/contratar/:servicioId", verifyToken, controller.contratarServicio);
router.delete("/:userId/contratar/:servicioId", verifyToken, controller.cancelarServicio);

// 3️⃣ RUTAS GENERALES
router.get("/", controller.getAll);
router.post("/", controller.create);   // 🔥 LA SUBIMOS ANTES DE /:id

// 4️⃣ ÚLTIMO SIEMPRE → RUTAS DINÁMICAS
router.get("/:id", controller.getById);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
