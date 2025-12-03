const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

/**
 * Registra um novo usuário
 */
async function register(req, res) {
    try {
        const { nome, email, senha, role = 'user' } = req.body;

        // Validação básica
        if (!nome || !email || !senha) {
            return res.status(400).json({ 
                message: "Nome, e-mail e senha são obrigatórios" 
            });
        }

        // Verifica se e-mail já existe
        const usuarioExistente = await db.query(
            "SELECT id FROM usuarios WHERE email = ?",
            [email]
        );

        if (usuarioExistente.length > 0) {
            return res.status(400).json({ 
                message: "E-mail já cadastrado" 
            });
        }

        // Hash da senha
        const senhaHash = await bcrypt.hash(senha, 10);

        // Insere usuário
        const result = await db.query(
            "INSERT INTO usuarios (nome, email, senha_hash, role) VALUES (?, ?, ?, ?)",
            [nome, email, senhaHash, role]
        );

        res.status(201).json({
            message: "Usuário registrado com sucesso",
            usuario: {
                id: result.lastID,
                nome,
                email,
                role
            }
        });
    } catch (error) {
        console.error("Erro ao registrar usuário:", error);
        res.status(500).json({ message: "Erro ao registrar usuário" });
    }
}

/**
 * Realiza login do usuário
 */
async function login(req, res) {
    try {
        const { email, senha } = req.body;

        // Validação básica
        if (!email || !senha) {
            return res.status(400).json({ 
                message: "E-mail e senha são obrigatórios" 
            });
        }

        // Busca usuário
        const usuarios = await db.query(
            "SELECT * FROM usuarios WHERE email = ? AND ativo = 1",
            [email]
        );

        if (usuarios.length === 0) {
            return res.status(401).json({ 
                message: "E-mail ou senha incorretos" 
            });
        }

        const usuario = usuarios[0];

        // Verifica senha
        const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);

        if (!senhaValida) {
            return res.status(401).json({ 
                message: "E-mail ou senha incorretos" 
            });
        }

        // Gera token JWT
        const token = jwt.sign(
            { 
                id: usuario.id, 
                email: usuario.email, 
                role: usuario.role 
            },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        res.json({
            message: "Login realizado com sucesso",
            token,
            usuario: {
                id: usuario.id,
                nome: usuario.nome,
                email: usuario.email,
                role: usuario.role
            }
        });
    } catch (error) {
        console.error("Erro ao fazer login:", error);
        res.status(500).json({ message: "Erro ao fazer login" });
    }
}

/**
 * Retorna informações do usuário autenticado
 */
async function me(req, res) {
    try {
        const usuarios = await db.query(
            "SELECT id, nome, email, role, data_criacao FROM usuarios WHERE id = ?",
            [req.user.id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        res.json(usuarios[0]);
    } catch (error) {
        console.error("Erro ao buscar usuário:", error);
        res.status(500).json({ message: "Erro ao buscar usuário" });
    }
}

module.exports = {
    register,
    login,
    me
};
