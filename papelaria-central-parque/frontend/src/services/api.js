import axios from 'axios';

// Configuração base da API
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor para adicionar token JWT em todas as requisições
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para tratar erros de autenticação
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token inválido ou expirado
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/admin/login';
        }
        return Promise.reject(error);
    }
);

// ========== AUTENTICAÇÃO ==========

export const auth = {
    login: async (email, senha) => {
        const response = await api.post('/auth/login', { email, senha });
        if (response.data.token) {
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.usuario));
        }
        return response.data;
    },

    register: async (nome, email, senha, role = 'user') => {
        const response = await api.post('/auth/register', { nome, email, senha, role });
        return response.data;
    },

    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/';
    },

    getUser: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('token');
    },

    isAdmin: () => {
        const user = auth.getUser();
        return user?.role === 'admin';
    }
};

// ========== PRODUTOS ==========

export const produtos = {
    listar: async (filtros = {}) => {
        const response = await api.get('/produtos', { params: filtros });
        return response.data;
    },

    buscar: async (id) => {
        const response = await api.get(`/produtos/${id}`);
        return response.data;
    },

    criar: async (produto) => {
        const response = await api.post('/produtos', produto);
        return response.data;
    },

    atualizar: async (id, produto) => {
        const response = await api.put(`/produtos/${id}`, produto);
        return response.data;
    },

    deletar: async (id) => {
        const response = await api.delete(`/produtos/${id}`);
        return response.data;
    }
};

// ========== ORÇAMENTOS ==========

export const orcamentos = {
    listar: async (filtros = {}) => {
        const response = await api.get('/orcamentos', { params: filtros });
        return response.data;
    },

    buscar: async (id) => {
        const response = await api.get(`/orcamentos/${id}`);
        return response.data;
    },

    criar: async (orcamento) => {
        const response = await api.post('/orcamentos', orcamento);
        return response.data;
    },

    atualizar: async (id, dados) => {
        const response = await api.put(`/orcamentos/${id}`, dados);
        return response.data;
    },

    deletar: async (id) => {
        const response = await api.delete(`/orcamentos/${id}`);
        return response.data;
    }
};

// ========== PEDIDOS ==========

export const pedidos = {
    listar: async (filtros = {}) => {
        const response = await api.get('/pedidos', { params: filtros });
        return response.data;
    },

    buscar: async (id) => {
        const response = await api.get(`/pedidos/${id}`);
        return response.data;
    },

    criar: async (pedido) => {
        const response = await api.post('/pedidos', pedido);
        return response.data;
    },

    atualizar: async (id, dados) => {
        const response = await api.put(`/pedidos/${id}`, dados);
        return response.data;
    },

    deletar: async (id) => {
        const response = await api.delete(`/pedidos/${id}`);
        return response.data;
    }
};

export default api;
