# 🏪 Papelaria Central Parque - Sistema Completo

Sistema web completo para a Papelaria Central Parque, incluindo site institucional, formulário de orçamento e painel administrativo.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Pré-requisitos](#pré-requisitos)
- [Instalação](#instalação)
- [Configuração](#configuração)
- [Uso](#uso)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [API Endpoints](#api-endpoints)
- [Credenciais Padrão](#credenciais-padrão)

## 🎯 Sobre o Projeto

Sistema desenvolvido para modernizar e digitalizar os processos da Papelaria Central Parque, permitindo:

- Apresentação profissional dos produtos e serviços
- Solicitação de orçamentos online
- Gestão administrativa completa
- Controle de estoque e pedidos

## ✨ Funcionalidades

### Site Institucional (Público)

- ✅ Home page moderna e responsiva
- ✅ Catálogo de produtos com filtros
- ✅ Seção de serviços oferecidos
- ✅ Informações sobre a empresa
- ✅ Formulário de contato e localização
- ✅ Formulário de orçamento personalizado

### Painel Administrativo (Protegido)

- ✅ Autenticação com JWT
- ✅ Dashboard com estatísticas
- ✅ **CRUD completo de Produtos**
  - Criar, listar, editar e deletar
  - Upload de imagens
  - Controle de estoque
  - Categorização
  - Produtos em destaque
- ✅ **Gestão de Orçamentos**
  - Visualizar solicitações
  - Atualizar status
  - Ver detalhes e itens
  - Filtros por status
- ✅ **Gestão de Pedidos**
  - Listar pedidos
  - Atualizar status
  - Controle de estoque automático
- ✅ Integração com e-mail (envio automático)

## 🛠️ Tecnologias Utilizadas

### Frontend

- **React 18** - Biblioteca JavaScript
- **React Router DOM** - Roteamento
- **Axios** - Cliente HTTP
- **TailwindCSS** - Framework CSS
- **Vite** - Build tool

### Backend

- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **SQLite** - Banco de dados
- **JWT** - Autenticação
- **bcrypt** - Criptografia de senhas
- **Nodemailer** - Envio de e-mails

## 📦 Pré-requisitos

- Node.js 18+ instalado
- npm ou pnpm instalado

## 🚀 Instalação

### 1. Clone ou extraia o projeto

```bash
cd papelaria-central-parque
```

### 2. Instale as dependências do Backend

```bash
cd backend
npm install
```

### 3. Instale as dependências do Frontend

```bash
cd ../frontend
npm install
```

## ⚙️ Configuração

### Backend

Edite o arquivo `backend/.env`:

```env
# Porta do servidor
PORT=3000

# JWT Secret (ALTERE para produção!)
JWT_SECRET=sua_chave_secreta_super_segura_aqui

# CORS (domínio do frontend)
CORS_ORIGIN=http://localhost:5173

# Configuração de E-mail (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu_email@gmail.com
EMAIL_PASS=sua_senha_de_app
EMAIL_FROM=Papelaria Central Parque <seu_email@gmail.com>
EMAIL_TO=sac@papelariacentralparque.com.br

# Ambiente
NODE_ENV=development
```

**⚠️ Importante:**
- Para usar Gmail, você precisa gerar uma "Senha de App" nas configurações de segurança do Google
- Nunca compartilhe suas credenciais reais

### Frontend

Edite o arquivo `frontend/.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## 🎮 Uso

### Iniciar o Backend

```bash
cd backend
npm start
```

O servidor estará rodando em `http://localhost:3000`

### Iniciar o Frontend

Em outro terminal:

```bash
cd frontend
npm run dev
```

O site estará disponível em `http://localhost:5173`

### Acessar o Sistema

- **Site público:** http://localhost:5173
- **Painel admin:** http://localhost:5173/admin/login
- **API:** http://localhost:3000

## 🔑 Credenciais Padrão

### Usuário Administrador

```
E-mail: admin@papelariacentralparque.com.br
Senha: admin123
```

**⚠️ IMPORTANTE:** Altere essas credenciais após o primeiro acesso!

### Como criar um novo administrador

Use a rota de registro da API:

```bash
POST http://localhost:3000/api/auth/register
Content-Type: application/json

{
  "nome": "Seu Nome",
  "email": "seu@email.com",
  "senha": "sua_senha_segura",
  "role": "admin"
}
```

## 📁 Estrutura do Projeto

```
papelaria-central-parque/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Lógica de negócio
│   │   ├── routes/           # Rotas da API
│   │   ├── middleware/       # Middlewares (auth, etc)
│   │   ├── utils/            # Utilitários (email, etc)
│   │   ├── db/               # Configuração do banco
│   │   └── index.js          # Entrada do servidor
│   ├── database.db           # Banco SQLite (gerado automaticamente)
│   ├── .env                  # Variáveis de ambiente
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/       # Componentes reutilizáveis
│   │   ├── pages/            # Páginas do site
│   │   │   ├── admin/        # Páginas do painel admin
│   │   │   ├── Home.jsx
│   │   │   └── Orcamento.jsx
│   │   ├── contexts/         # Context API (Auth)
│   │   ├── services/         # Serviços (API)
│   │   ├── App.jsx           # Componente raiz
│   │   └── main.jsx          # Entrada do React
│   ├── .env                  # Variáveis de ambiente
│   ├── tailwind.config.js    # Configuração Tailwind
│   └── package.json
│
└── README.md                 # Este arquivo
```

## 🌐 API Endpoints

### Autenticação

- `POST /api/auth/register` - Registrar usuário
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Dados do usuário autenticado

### Produtos

- `GET /api/produtos` - Listar produtos (público)
- `GET /api/produtos/:id` - Buscar produto (público)
- `POST /api/produtos` - Criar produto (admin)
- `PUT /api/produtos/:id` - Atualizar produto (admin)
- `DELETE /api/produtos/:id` - Deletar produto (admin)

### Orçamentos

- `POST /api/orcamentos` - Criar orçamento (público)
- `GET /api/orcamentos` - Listar orçamentos (admin)
- `GET /api/orcamentos/:id` - Buscar orçamento (admin)
- `PUT /api/orcamentos/:id` - Atualizar status (admin)
- `DELETE /api/orcamentos/:id` - Deletar orçamento (admin)

### Pedidos

- `GET /api/pedidos` - Listar pedidos (admin)
- `GET /api/pedidos/:id` - Buscar pedido (admin)
- `POST /api/pedidos` - Criar pedido (admin)
- `PUT /api/pedidos/:id` - Atualizar status (admin)
- `DELETE /api/pedidos/:id` - Deletar pedido (admin)

## 🎨 Identidade Visual

### Cores Principais

- **Roxo Primário:** `#6B3FA0`
- **Roxo Escuro:** `#4A2870`
- **Roxo Claro:** `#9B7BB8`
- **Amarelo Secundário:** `#FFD700`

### Fontes

- **Principal:** Inter (Google Fonts)

## 📝 Notas de Desenvolvimento

### Banco de Dados

O banco SQLite é criado automaticamente na primeira execução do backend. As tabelas incluem:

- `usuarios` - Usuários do sistema
- `produtos` - Catálogo de produtos
- `orcamentos` - Solicitações de orçamento
- `itens_orcamento` - Itens dos orçamentos
- `pedidos` - Pedidos realizados
- `itens_pedido` - Itens dos pedidos

### Segurança

- ✅ Senhas criptografadas com bcrypt
- ✅ Autenticação JWT
- ✅ Rotas protegidas no backend
- ✅ Validação de dados
- ✅ CORS configurado
- ✅ Middleware de autenticação

### Melhorias Futuras

- [ ] Upload de imagens local (atualmente via URL)
- [ ] Relatórios em PDF
- [ ] Notificações em tempo real
- [ ] Integração com WhatsApp
- [ ] Sistema de cupons/promoções
- [ ] Carrinho de compras
- [ ] Pagamento online

## 👥 Equipe

Desenvolvido por **DyTech PCP**

## 📄 Licença

Este projeto é propriedade da Papelaria Central Parque.

---

**Papelaria Central Parque** - Há mais de 25 anos servindo a comunidade! 🎉
