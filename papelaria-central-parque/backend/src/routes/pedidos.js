const express = require("express");
const router = express.Router();
const pedidosController = require("../controllers/pedidosController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");

// Todas as rotas de pedidos são protegidas (admin)
router.get("/", authenticateToken, requireAdmin, pedidosController.listarPedidos);
router.get("/:id", authenticateToken, requireAdmin, pedidosController.buscarPedido);
router.post("/", authenticateToken, requireAdmin, pedidosController.criarPedido);
router.put("/:id", authenticateToken, requireAdmin, pedidosController.atualizarPedido);
router.delete("/:id", authenticateToken, requireAdmin, pedidosController.deletarPedido);

module.exports = router;
