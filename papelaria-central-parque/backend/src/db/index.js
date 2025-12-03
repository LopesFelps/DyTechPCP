require("dotenv").config();
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DATABASE_URL = process.env.DATABASE_URL;
let db = null;

/**
 * Conecta ao banco de dados SQLite e cria as tabelas necessárias
 */
function connect() {
    if (db) {
        console.log("✓ Banco de dados já está conectado.");
        return;
    }

    if (!DATABASE_URL || !DATABASE_URL.startsWith("sqlite:")) {
        console.error("✗ Nenhuma URL de banco de dados SQLite válida fornecida.");
        return;
    }

    const dbPath = DATABASE_URL.substring("sqlite:".length);
    const absoluteDbPath = path.resolve(dbPath);

    console.log("→ Tentando conectar ao banco de dados em:", absoluteDbPath);

    db = new sqlite3.Database(absoluteDbPath, (err) => {
        if (err) {
            console.error("✗ Erro ao conectar ao banco de dados:", err.message);
            db = null;
        } else {
            console.log("✓ Conectado ao banco de dados SQLite com sucesso!");
            createTables();
        }
    });
}

/**
 * Cria todas as tabelas necessárias para o sistema
 */
function createTables() {
    // Tabela de produtos
    db.run(`
        CREATE TABLE IF NOT EXISTS produtos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            descricao TEXT,
            preco REAL NOT NULL,
            quantidade INTEGER NOT NULL DEFAULT 0,
            imagem TEXT,
            categoria TEXT,
            destaque TEXT,
            ativo INTEGER DEFAULT 1,
            data_criacao TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) console.error("✗ Erro ao criar tabela produtos:", err.message);
        else console.log("✓ Tabela 'produtos' verificada/criada");
    });

    // Tabela de pedidos
    db.run(`
        CREATE TABLE IF NOT EXISTS pedidos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            data_pedido TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'PENDENTE',
            total REAL NOT NULL DEFAULT 0.0,
            observacoes TEXT
        )
    `, (err) => {
        if (err) console.error("✗ Erro ao criar tabela pedidos:", err.message);
        else console.log("✓ Tabela 'pedidos' verificada/criada");
    });

    // Tabela de itens do pedido
    db.run(`
        CREATE TABLE IF NOT EXISTS itens_pedido (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            pedido_id INTEGER NOT NULL,
            produto_id INTEGER NOT NULL,
            quantidade INTEGER NOT NULL,
            preco_unitario REAL NOT NULL,
            FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
            FOREIGN KEY (produto_id) REFERENCES produtos(id) ON DELETE RESTRICT
        )
    `, (err) => {
        if (err) console.error("✗ Erro ao criar tabela itens_pedido:", err.message);
        else console.log("✓ Tabela 'itens_pedido' verificada/criada");
    });

    // Tabela de usuários (para autenticação)
    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nome TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE,
            senha_hash TEXT NOT NULL,
            role TEXT NOT NULL DEFAULT 'user',
            ativo INTEGER DEFAULT 1,
            data_criacao TEXT DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) console.error("✗ Erro ao criar tabela usuarios:", err.message);
        else console.log("✓ Tabela 'usuarios' verificada/criada");
    });

    // Tabela de orçamentos
    db.run(`
        CREATE TABLE IF NOT EXISTS orcamentos (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            cliente_nome TEXT NOT NULL,
            cliente_email TEXT NOT NULL,
            cliente_telefone TEXT,
            mensagem TEXT,
            status TEXT NOT NULL DEFAULT 'PENDENTE',
            data_criacao TEXT DEFAULT CURRENT_TIMESTAMP,
            data_resposta TEXT
        )
    `, (err) => {
        if (err) console.error("✗ Erro ao criar tabela orcamentos:", err.message);
        else console.log("✓ Tabela 'orcamentos' verificada/criada");
    });

    // Tabela de itens do orçamento
    db.run(`
        CREATE TABLE IF NOT EXISTS itens_orcamento (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            orcamento_id INTEGER NOT NULL,
            produto_id INTEGER,
            descricao TEXT NOT NULL,
            quantidade INTEGER NOT NULL DEFAULT 1,
            observacoes TEXT,
            FOREIGN KEY (orcamento_id) REFERENCES orcamentos(id) ON DELETE CASCADE,
            FOREIGN KEY (produto_id) REFERENCES produtos(id) ON DELETE SET NULL
        )
    `, (err) => {
        if (err) console.error("✗ Erro ao criar tabela itens_orcamento:", err.message);
        else console.log("✓ Tabela 'itens_orcamento' verificada/criada");
    });
}

/**
 * Executa uma query no banco de dados
 * @param {string} sql - Query SQL
 * @param {Array} params - Parâmetros da query
 * @returns {Promise<Array|Object>}
 */
function query(sql, params = []) {
    return new Promise((resolve, reject) => {
        if (!db) {
            return reject(new Error("Conexão com o banco de dados não estabelecida."));
        }

        if (sql.trim().toUpperCase().startsWith("SELECT")) {
            db.all(sql, params, (err, rows) => {
                if (err) {
                    console.error("✗ Erro ao executar SELECT:", err.message);
                    reject(err);
                } else {
                    resolve(rows);
                }
            });
        } else {
            db.run(sql, params, function (err) {
                if (err) {
                    console.error("✗ Erro ao executar comando:", err.message);
                    reject(err);
                } else {
                    resolve({
                        lastID: this.lastID,
                        changes: this.changes
                    });
                }
            });
        }
    });
}

/**
 * Fecha a conexão com o banco de dados
 */
function close() {
    if (db) {
        db.close((err) => {
            if (err) {
                console.error("✗ Erro ao fechar banco de dados:", err.message);
            } else {
                console.log("✓ Conexão com banco de dados fechada.");
                db = null;
            }
        });
    }
}

module.exports = {
    connect,
    query,
    close
};
