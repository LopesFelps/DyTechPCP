import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useState } from 'react';

export default function AdminLayout({ children }) {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const menuItems = [
        { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
        { path: '/admin/produtos', icon: '📦', label: 'Produtos' },
        { path: '/admin/orcamentos', icon: '📋', label: 'Orçamentos' },
        { path: '/admin/pedidos', icon: '🛒', label: 'Pedidos' }
    ];

    const handleLogout = () => {
        if (confirm('Tem certeza que deseja sair?')) {
            logout();
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Header */}
            <header className="bg-primary-dark text-white shadow-lg sticky top-0 z-40">
                <div className="flex items-center justify-between px-4 py-4">
                    <div className="flex items-center space-x-4">
                        {/* Botão Menu Mobile */}
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="lg:hidden p-2 hover:bg-primary rounded"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        </button>

                        {/* Logo */}
                        <Link to="/admin/dashboard" className="flex items-center space-x-2">
                            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                                <span className="text-primary-dark font-bold text-xl">P</span>
                            </div>
                            <span className="font-bold text-lg hidden sm:inline">
                                Admin - Papelaria Central Parque
                            </span>
                        </Link>
                    </div>

                    {/* User Menu */}
                    <div className="flex items-center space-x-4">
                        <Link
                            to="/"
                            className="hidden md:flex items-center space-x-2 px-4 py-2 bg-primary hover:bg-primary-light rounded-lg transition-all"
                        >
                            <span>🌐</span>
                            <span>Ver Site</span>
                        </Link>

                        <div className="flex items-center space-x-3">
                            <div className="hidden sm:block text-right">
                                <p className="font-semibold">{user?.nome}</p>
                                <p className="text-xs text-gray-300">{user?.email}</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="p-2 hover:bg-primary rounded-lg transition-all"
                                title="Sair"
                            >
                                <span className="text-xl">🚪</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex">
                {/* Sidebar Desktop */}
                <aside className="hidden lg:block w-64 bg-white shadow-lg min-h-[calc(100vh-72px)] sticky top-[72px]">
                    <nav className="p-4 space-y-2">
                        {menuItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                                    location.pathname === item.path
                                        ? 'bg-primary text-white'
                                        : 'text-gray-700 hover:bg-gray-100'
                                }`}
                            >
                                <span className="text-xl">{item.icon}</span>
                                <span className="font-semibold">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </aside>

                {/* Sidebar Mobile */}
                {sidebarOpen && (
                    <div
                        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <aside
                            className="w-64 bg-white h-full shadow-lg"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <nav className="p-4 space-y-2">
                                {menuItems.map((item) => (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                                            location.pathname === item.path
                                                ? 'bg-primary text-white'
                                                : 'text-gray-700 hover:bg-gray-100'
                                        }`}
                                    >
                                        <span className="text-xl">{item.icon}</span>
                                        <span className="font-semibold">{item.label}</span>
                                    </Link>
                                ))}
                            </nav>
                        </aside>
                    </div>
                )}

                {/* Conteúdo Principal */}
                <main className="flex-1 p-4 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
