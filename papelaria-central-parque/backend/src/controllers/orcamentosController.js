const db = require("../db");
const { enviarEmailOrcamento } = require("../utils/email");

/**
 * Lista todos os orçamentos (admin)
 */
async function listarOrcamentos(req, res) {
    try {
        const { status } = req.query;
        
        let sql = "SELECT * FROM orcamentos WHERE 1=1";
        let params = [];

        if (status) {
            sql += " AND status = ?";
            params.push(status);
        }

        sql += " ORDER BY data_criacao DESC";

        const orcamentos = await db.query(sql, params);
        res.json(orcamentos);
    } catch (error) {
        console.error("Erro ao listar orçamentos:", error);
        res.status(500).json({ message: "Erro ao listar orçamentos" });
    }
}

/**
 * Busca um orçamento por ID com seus itens
 */
async function buscarOrcamento(req, res) {
    try {
        const { id } = req.params;

        // Busca orçamento
        const orcamentos = await db.query(
            "SELECT * FROM orcamentos WHERE id = ?",
            [id]
        );

        if (orcamentos.length === 0) {
            return res.status(404).json({ message: "Orçamento não encontrado" });
        }

        const orcamento = orcamentos[0];

        // Busca itens do orçamento
        const itens = await db.query(
            `SELECT io.*, p.nome as produto_nome, p.preco as produto_preco
             FROM itens_orcamento io
             LEFT JOIN produtos p ON io.produto_id = p.id
             WHERE io.orcamento_id = ?`,
            [id]
        );

        res.json({
            ...orcamento,
            itens
        });
    } catch (error) {
        console.error("Erro ao buscar orçamento:", error);
        res.status(500).json({ message: "Erro ao buscar orçamento" });
    }
}

/**
 * Cria um novo orçamento (público)
 */
async function criarOrcamento(req, res) {
    try {
        const { 
            cliente_nome, 
            cliente_email, 
            cliente_telefone, 
            mensagem,
            itens 
        } = req.body;

        // Validação
        if (!cliente_nome || !cliente_email) {
            return res.status(400).json({ 
                message: "Nome e e-mail do cliente são obrigatórios" 
            });
        }

        if (!itens || !Array.isArray(itens) || itens.length === 0) {
            return res.status(400).json({ 
                message: "O orçamento deve conter pelo menos um item" 
            });
        }

        // Insere orçamento
        const result = await db.query(
            `INSERT INTO orcamentos 
            (cliente_nome, cliente_email, cliente_telefone, mensagem, status) 
            VALUES (?, ?, ?, ?, 'PENDENTE')`,
            [cliente_nome, cliente_email, cliente_telefone, mensagem]
        );

        const orcamentoId = result.lastID;

        // Insere itens do orçamento
        for (const item of itens) {
            const { produto_id, descricao, quantidade = 1, observacoes } = item;

            if (!descricao) {
                continue; // Pula itens sem descrição
            }

            await db.query(
                `INSERT INTO itens_orcamento 
                (orcamento_id, produto_id, descricao, quantidade, observacoes) 
                VALUES (?, ?, ?, ?, ?)`,
                [orcamentoId, produto_id || null, descricao, quantidade, observacoes]
            );
        }

        // Busca orçamento completo para enviar por e-mail
        const orcamentoCompleto = {
            id: orcamentoId,
            cliente_nome,
            cliente_email,
            cliente_telefone,
            mensagem,
            data_criacao: new Date().toISOString()
        };

        // Envia e-mail (não bloqueia se falhar)
        enviarEmailOrcamento(orcamentoCompleto, itens).catch(err => {
            console.error("Erro ao enviar e-mail de orçamento:", err);
        });

        res.status(201).json({
            message: "Orçamento criado com sucesso! Em breve entraremos em contato.",
            orcamento: {
                id: orcamentoId,
                cliente_nome,
                cliente_email,
                status: 'PENDENTE'
            }
        });
    } catch (error) {
        console.error("Erro ao criar orçamento:", error);
        res.status(500).json({ message: "Erro ao criar orçamento" });
    }
}

/**
 * Atualiza status de um orçamento (admin)
 */
async function atualizarOrcamento(req, res) {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ 
                message: "Status é obrigatório" 
            });
        }

        const statusValidos = ['PENDENTE', 'EM_ANALISE', 'RESPONDIDO', 'CONCLUIDO', 'CANCELADO'];
        
        if (!statusValidos.includes(status)) {
            return res.status(400).json({ 
                message: "Status inválido" 
            });
        }

        const result = await db.query(
            "UPDATE orcamentos SET status = ?, data_resposta = CURRENT_TIMESTAMP WHERE id = ?",
            [status, id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ 
                message: "Orçamento não encontrado" 
            });
        }

        res.json({ message: "Orçamento atualizado com sucesso" });
    } catch (error) {
        console.error("Erro ao atualizar orçamento:", error);
        res.status(500).json({ message: "Erro ao atualizar orçamento" });
    }
}

/**
 * Deleta um orçamento (admin)
 */
async function deletarOrcamento(req, res) {
    try {
        const { id } = req.params;

        const result = await db.query(
            "DELETE FROM orcamentos WHERE id = ?",
            [id]
        );

        if (result.changes === 0) {
            return res.status(404).json({ 
                message: "Orçamento não encontrado" 
            });
        }

        res.status(204).send();
    } catch (error) {
        console.error("Erro ao deletar orçamento:", error);
        res.status(500).json({ message: "Erro ao deletar orçamento" });
    }
}

module.exports = {
    listarOrcamentos,
    buscarOrcamento,
    criarOrcamento,
    atualizarOrcamento,
    deletarOrcamento
};
