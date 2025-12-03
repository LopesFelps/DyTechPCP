const db = require("../db");

/**
 * Lista todos os pedidos
 */
async function listarPedidos(req, res) {
    try {
        const { status } = req.query;
        
        let sql = "SELECT * FROM pedidos WHERE 1=1";
        let params = [];

        if (status) {
            sql += " AND status = ?";
            params.push(status);
        }

        sql += " ORDER BY data_pedido DESC";

        const pedidos = await db.query(sql, params);
        res.json(pedidos);
    } catch (error) {
        console.error("Erro ao listar pedidos:", error);
        res.status(500).json({ message: "Erro ao listar pedidos" });
    }
}

/**
 * Busca um pedido por ID com seus itens
 */
async function buscarPedido(req, res) {
    try {
        const { id } = req.params;

        // Busca pedido
        const pedidos = await db.query(
            "SELECT * FROM pedidos WHERE id = ?",
            [id]
        );

        if (pedidos.length === 0) {
            return res.status(404).json({ message: "Pedido não encontrado" });
        }

        const pedido = pedidos[0];

        // Busca itens do pedido
        const itens = await db.query(
            `SELECT ip.*, p.nome as produto_nome 
             FROM itens_pedido ip
             JOIN produtos p ON ip.produto_id = p.id
             WHERE ip.pedido_id = ?`,
            [id]
        );

        res.json({
            ...pedido,
            itens
        });
    } catch (error) {
        console.error("Erro ao buscar pedido:", error);
        res.status(500).json({ message: "Erro ao buscar pedido" });
    }
}

/**
 * Cria um novo pedido
 */
async function criarPedido(req, res) {
    try {
        const { itens, observacoes } = req.body;

        // Validação
        if (!itens || !Array.isArray(itens) || itens.length === 0) {
            return res.status(400).json({ 
                message: "O pedido deve conter pelo menos um item" 
            });
        }

        // Valida itens
        for (const item of itens) {
            if (!item.produto_id || !item.quantidade || item.quantidade <= 0) {
                return res.status(400).json({ 
                    message: "Cada item deve ter produto_id e quantidade válida" 
                });
            }
        }

        // Insere pedido
        const dataPedido = new Date().toISOString();
        const resultPedido = await db.query(
            "INSERT INTO pedidos (data_pedido, status, observacoes) VALUES (?, 'PENDENTE', ?)",
            [dataPedido, observacoes]
        );

        const pedidoId = resultPedido.lastID;
        let totalPedido = 0;

        // Insere itens e calcula total
        for (const item of itens) {
            const { produto_id, quantidade } = item;

            // Busca produto
            const produtos = await db.query(
                "SELECT * FROM produtos WHERE id = ?",
                [produto_id]
            );

            if (produtos.length === 0) {
                throw new Error(`Produto com ID ${produto_id} não encontrado`);
            }

            const produto = produtos[0];

            // Verifica estoque
            if (produto.quantidade < quantidade) {
                throw new Error(
                    `Estoque insuficiente para ${produto.nome}. ` +
                    `Disponível: ${produto.quantidade}, Solicitado: ${quantidade}`
                );
            }

            const precoUnitario = produto.preco;
            totalPedido += precoUnitario * quantidade;

            // Insere item do pedido
            await db.query(
                `INSERT INTO itens_pedido 
                (pedido_id, produto_id, quantidade, preco_unitario) 
                VALUES (?, ?, ?, ?)`,
                [pedidoId, produto_id, quantidade, precoUnitario]
            );

            // Debita estoque
            await db.query(
                "UPDATE produtos SET quantidade = quantidade - ? WHERE id = ?",
                [quantidade, produto_id]
            );
        }

        // Atualiza total do pedido
        await db.query(
            "UPDATE pedidos SET total = ? WHERE id = ?",
            [totalPedido, pedidoId]
        );

        res.status(201).json({
            message: "Pedido criado com sucesso",
            pedido: {
                id: pedidoId,
                data_pedido: dataPedido,
                status: 'PENDENTE',
                total: totalPedido
            }
        });
    } catch (error) {
        console.error("Erro ao criar pedido:", error);
        
        if (error.message.includes("Estoque insuficiente") || 
            error.message.includes("não encontrado")) {
            return res.status(400).json({ message: error.message });
        }
        
        res.status(500).json({ message: "Erro ao criar pedido" });
    }
}

/**
 * Atualiza status de um pedido
 */
async function atualizarPedido(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ 
                message: "Status é obrigatório" 
            });
        }

        const statusValidos = ['PENDENTE', 'PROCESSANDO', 'CONCLUIDO', 'CANCELADO'];
        
        if (!statusValidos.includes(status)) {
            return res.status(400).json({ 
                message: "Status inválido" 
            });
        }

        const result = await db.query(
            "UPDATE pedidos SET status = ? WHERE id = ?",
            [status, id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ 
                message: "Pedido não encontrado" 
            });
        }

        res.json({ message: "Pedido atualizado com sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar pedido:", error);
        res.status(500).json({ message: "Erro ao atualizar pedido" });
    }
}

/**
 * Deleta um pedido (devolve estoque)
 */
async function deletarPedido(req, res) {
    try {
        const { id } = req.params;

        // Busca itens do pedido para devolver estoque
        const itens = await db.query(
            "SELECT produto_id, quantidade FROM itens_pedido WHERE pedido_id = ?",
            [id]
        );

        // Devolve estoque
        for (const item of itens) {
            await db.query(
                "UPDATE produtos SET quantidade = quantidade + ? WHERE id = ?",
                [item.quantidade, item.produto_id]
            );
        }

        // Deleta pedido (itens são deletados por CASCADE)
        const result = await db.query(
            "DELETE FROM pedidos WHERE id = ?",
            [id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ 
                message: "Pedido não encontrado" 
            });
        }

        res.status(204).send();
    } catch (error) {
        console.error("Erro ao deletar pedido:", error);
        res.status(500).json({ message: "Erro ao deletar pedido" });
    }
}

module.exports = {
    listarPedidos,
    buscarPedido,
    criarPedido,
    atualizarPedido,
    deletarPedido
};
