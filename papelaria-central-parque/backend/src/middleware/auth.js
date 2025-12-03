const jwt = require("jsonwebtoken");

/**
 * Middleware para verificar token JWT
 */
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ 
            message: "Token de autenticação não fornecido" 
        });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ 
                message: "Token inválido ou expirado" 
            });
        }

        req.user = user; // Adiciona informações do usuário à requisição
        next();
    });
}

/**
 * Middleware para verificar se o usuário é admin
 */
function requireAdmin(req, res, next) {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ 
            message: "Acesso negado. Apenas administradores podem acessar este recurso." 
        });
    }
    next();
}

/**
 * Middleware opcional de autenticação (não bloqueia se não houver token)
 */
function optionalAuth(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
            if (!err) {
                req.user = user;
            }
        });
    }
    next();
}

module.exports = {
    authenticateToken,
    requireAdmin,
    optionalAuth
};
