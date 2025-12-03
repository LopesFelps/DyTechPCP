const db = require("../db");

/**
 * Lista todos os produtos (com filtro opcional)
 */
async function listarProdutos(req, res) {
    try {
        const { categoria, destaque, ativo } = req.query;
        
        let sql = "SELECT * FROM produtos WHERE 1=1";
        let params = [];

        // Filtros opcionais
        if (categoria) {
            sql += " AND categoria = ?";
            params.push(categoria);
        }

        if (destaque) {
            sql += " AND destaque = ?";
            params.push(destaque);
        }

        if (ativo !== undefined) {
            sql += " AND ativo = ?";
            params.push(ativo === 'true' ? 1 : 0);
        }

        sql += " ORDER BY data_criacao DESC";

        const produtos = await db.query(sql, params);
        res.json(produtos);
    } catch (error) {
        console.error("Erro ao listar produtos:", error);
        res.status(500).json({ message: "Erro ao listar produtos" });
    }
}

/**
 * Busca um produto por ID
 */
async function buscarProduto(req, res) {
    try {
        const { id } = req.params;
        
        const produtos = await db.query(
            "SELECT * FROM produtos WHERE id = ?",
            [id]
        );

        if (produtos.length === 0) {
            return res.status(404).json({ message: "Produto não encontrado" });
        }

        res.json(produtos[0]);
    } catch (error) {
        console.error("Erro ao buscar produto:", error);
        res.status(500).json({ message: "Erro ao buscar produto" });
    }
}

/**
 * Cria um novo produto
 */
async function criarProduto(req, res) {
    try {
        const { 
            nome, 
            descricao, 
            preco, 
            quantidade = 0, 
            imagem, 
            categoria, 
            destaque,
            ativo = 1
        } = req.body;

        // Validação
        if (!nome || !preco) {
            return res.status(400).json({ 
                message: "Nome e preço são obrigatórios" 
            });
        }

        const result = await db.query(
            `INSERT INTO produtos 
            (nome, descricao, preco, quantidade, imagem, categoria, destaque, ativo) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
            [nome, descricao, preco, quantidade, imagem, categoria, destaque, ativo]
        );

        res.status(201).json({
            message: "Produto criado com sucesso",
            produto: {
                id: result.lastID,
                nome,
                descricao,
                preco,
                quantidade,
                imagem,
                categoria,
                destaque,
                ativo
            }
        });
    } catch (error) {
        console.error("Erro ao criar produto:", error);
        res.status(500).json({ message: "Erro ao criar produto" });
    }
}

/**
 * Atualiza um produto existente
 */
async function atualizarProduto(req, res) {
    try {
        const { id } = req.params;
        const { 
            nome, 
            descricao, 
            preco, 
            quantidade, 
            imagem, 
            categoria, 
            destaque,
            ativo
        } = req.body;

        // Monta query dinâmica
        let setClauses = [];
        let params = [];

        if (nome !== undefined) {
            setClauses.push("nome = ?");
            params.push(nome);
        }
        if (descricao !== undefined) {
            setClauses.push("descricao = ?");
            params.push(descricao);
        }
        if (preco !== undefined) {
            setClauses.push("preco = ?");
            params.push(preco);
        }
        if (quantidade !== undefined) {
            setClauses.push("quantidade = ?");
            params.push(quantidade);
        }
        if (imagem !== undefined) {
            setClauses.push("imagem = ?");
            params.push(imagem);
        }
        if (categoria !== undefined) {
            setClauses.push("categoria = ?");
            params.push(categoria);
        }
        if (destaque !== undefined) {
            setClauses.push("destaque = ?");
            params.push(destaque);
        }
        if (ativo !== undefined) {
            setClauses.push("ativo = ?");
            params.push(ativo);
        }

        if (setClauses.length === 0) {
            return res.status(400).json({ 
                message: "Nenhum campo para atualizar" 
            });
        }

        params.push(id);

        const result = await db.query(
            `UPDATE produtos SET ${setClauses.join(", ")} WHERE id = ?`,
            params
        );

        if (result.changes === 0) {
            return res.status(404).json({ 
                message: "Produto não encontrado" 
            });
        }

        res.json({ message: "Produto atualizado com sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar produto:", error);
        res.status(500).json({ message: "Erro ao atualizar produto" });
    }
}

/**
 * Deleta um produto
 */
async function deletarProduto(req, res) {
    try {
        const { id } = req.params;

        const result = await db.query(
            "DELETE FROM produtos WHERE id = ?",
            [id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ 
                message: "Produto não encontrado" 
            });
        }

        res.status(204).send();
    } catch (error) {
        console.error("Erro ao deletar produto:", error);
        res.status(500).json({ message: "Erro ao deletar produto" });
    }
}

module.exports = {
    listarProdutos,
    buscarProduto,
    criarProduto,
    atualizarProduto,
    deletarProduto
};
