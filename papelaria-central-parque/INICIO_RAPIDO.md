# 🚀 Guia de Início Rápido

## Passo 1: Instalar Dependências

### Backend
```bash
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

## Passo 2: Configurar Variáveis de Ambiente

### Backend (`backend/.env`)
```env
PORT=3000
JWT_SECRET=sua_chave_secreta_super_segura_aqui
CORS_ORIGIN=http://localhost:5173
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=seu_email@gmail.com
EMAIL_PASS=sua_senha_de_app
EMAIL_FROM=Papelaria Central Parque <seu_email@gmail.com>
EMAIL_TO=sac@papelariacentralparque.com.br
NODE_ENV=development
```

### Frontend (`frontend/.env`)
```env
VITE_API_URL=http://localhost:3000/api
```

## Passo 3: Iniciar os Servidores

### Terminal 1 - Backend
```bash
cd backend
npm start
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

## Passo 4: Acessar o Sistema

- **Site:** http://localhost:5173
- **Admin:** http://localhost:5173/admin/login
- **API:** http://localhost:3000

## Credenciais Padrão

```
E-mail: admin@papelariacentralparque.com.br
Senha: admin123
```

**⚠️ Altere após o primeiro acesso!**

## Estrutura de Comandos

### Backend
```bash
npm start          # Inicia o servidor
npm run dev        # Modo desenvolvimento (com nodemon)
```

### Frontend
```bash
npm run dev        # Servidor de desenvolvimento
npm run build      # Build para produção
npm run preview    # Preview do build
```

## Solução de Problemas

### Erro de porta em uso
```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Banco de dados não cria
- Verifique permissões da pasta `backend/`
- O arquivo `papelaria.db` será criado automaticamente

### Erro de CORS
- Verifique se `CORS_ORIGIN` no backend aponta para o frontend
- Padrão: `http://localhost:5173`

## Próximos Passos

1. ✅ Criar produtos no painel admin
2. ✅ Testar formulário de orçamento
3. ✅ Configurar e-mail para produção
4. ✅ Personalizar cores e logo
5. ✅ Deploy em produção

---

**Dúvidas?** Consulte o README.md completo!
