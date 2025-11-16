// src/routes/servicioRoutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/servicioController");
const { verifyToken } = require("../middlewares/authMiddleware");

// 🔹 Rutas públicas
router.get("/", controller.getAll);
router.get("/:id", controller.getById);

// 🔹 Rutas protegidas
router.post("/", verifyToken, controller.create);
router.put("/:id", verifyToken, controller.update);
router.delete("/:id", verifyToken, controller.remove);

module.exports = router;
