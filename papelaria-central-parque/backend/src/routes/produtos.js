const express = require("express");
const router = express.Router();
const produtosController = require("../controllers/produtosController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");

// Rotas públicas
router.get("/", produtosController.listarProdutos);
router.get("/:id", produtosController.buscarProduto);

// Rotas protegidas (admin)
router.post("/", authenticateToken, requireAdmin, produtosController.criarProduto);
router.put("/:id", authenticateToken, requireAdmin, produtosController.atualizarProduto);
router.delete("/:id", authenticateToken, requireAdmin, produtosController.deletarProduto);

module.exports = router;
