require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db");

// Importa rotas
const authRoutes = require("./routes/auth");
const produtosRoutes = require("./routes/produtos");
const orcamentosRoutes = require("./routes/orcamentos");
const pedidosRoutes = require("./routes/pedidos");

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globais
app.use(cors({
    origin: process.env.CORS_ORIGIN || "*",
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log de requisições (desenvolvimento)
if (process.env.NODE_ENV === 'development') {
    app.use((req, res, next) => {
        console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
        next();
    });
}

// Rota raiz
app.get("/", (req, res) => {
    res.json({
        message: "API da Papelaria Central Parque",
        version: "1.0.0",
        status: "online",
        endpoints: {
            auth: "/api/auth",
            produtos: "/api/produtos",
            orcamentos: "/api/orcamentos",
            pedidos: "/api/pedidos"
        }
    });
});

// Rotas da API
app.use("/api/auth", authRoutes);
app.use("/api/produtos", produtosRoutes);
app.use("/api/orcamentos", orcamentosRoutes);
app.use("/api/pedidos", pedidosRoutes);

// Middleware de erro global
app.use((err, req, res, next) => {
    console.error("Erro não tratado:", err);
    res.status(500).json({
        message: "Erro interno do servidor",
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// Rota 404
app.use((req, res) => {
    res.status(404).json({
        message: "Rota não encontrada"
    });
});

// Conecta ao banco de dados e inicia servidor
db.connect();

app.listen(PORT, () => {
    console.log("╔════════════════════════════════════════════════════════╗");
    console.log("║                                                        ║");
    console.log("║   🏪  Papelaria Central Parque - API Backend          ║");
    console.log("║                                                        ║");
    console.log("╚════════════════════════════════════════════════════════╝");
    console.log("");
    console.log(`✓ Servidor rodando na porta ${PORT}`);
    console.log(`✓ Ambiente: ${process.env.NODE_ENV || 'development'}`);
    console.log(`✓ URL: http://localhost:${PORT}`);
    console.log("");
    console.log("Endpoints disponíveis:");
    console.log(`  → GET  http://localhost:${PORT}/`);
    console.log(`  → POST http://localhost:${PORT}/api/auth/register`);
    console.log(`  → POST http://localhost:${PORT}/api/auth/login`);
    console.log(`  → GET  http://localhost:${PORT}/api/produtos`);
    console.log(`  → POST http://localhost:${PORT}/api/orcamentos`);
    console.log("");
});

// Tratamento de encerramento gracioso
process.on('SIGINT', () => {
    console.log("\n\n✓ Encerrando servidor...");
    db.close();
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log("\n\n✓ Encerrando servidor...");
    db.close();
    process.exit(0);
});
