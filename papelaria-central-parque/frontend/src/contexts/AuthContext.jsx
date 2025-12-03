import { createContext, useContext, useState, useEffect } from 'react';
import { auth } from '../services/api';

const AuthContext = createContext({});

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Carrega usuário do localStorage ao iniciar
        const storedUser = auth.getUser();
        if (storedUser) {
            setUser(storedUser);
        }
        setLoading(false);
    }, []);

    const login = async (email, senha) => {
        const data = await auth.login(email, senha);
        setUser(data.usuario);
        return data;
    };

    const logout = () => {
        auth.logout();
        setUser(null);
    };

    const isAuthenticated = () => {
        return auth.isAuthenticated();
    };

    const isAdmin = () => {
        return auth.isAdmin();
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                login,
                logout,
                isAuthenticated,
                isAdmin
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth deve ser usado dentro de um AuthProvider');
    }
    return context;
}
