const express = require("express");
const router = express.Router();
const orcamentosController = require("../controllers/orcamentosController");
const { authenticateToken, requireAdmin } = require("../middleware/auth");

// Rota pública (criar orçamento)
router.post("/", orcamentosController.criarOrcamento);

// Rotas protegidas (admin)
router.get("/", authenticateToken, requireAdmin, orcamentosController.listarOrcamentos);
router.get("/:id", authenticateToken, requireAdmin, orcamentosController.buscarOrcamento);
router.put("/:id", authenticateToken, requireAdmin, orcamentosController.atualizarOrcamento);
router.delete("/:id", authenticateToken, requireAdmin, orcamentosController.deletarOrcamento);

module.exports = router;
