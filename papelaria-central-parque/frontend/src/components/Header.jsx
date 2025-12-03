import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setMenuOpen(false);
        }
    };

    return (
        <header className="bg-primary-dark text-white sticky top-0 z-50 shadow-lg">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between py-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <img
                            src="/src/assets/images/logopcp.png"
                            alt="Logo Papelaria Central Parque"
                            className="w-10 h-10 object-contain"
                        />
                        <span className="text-xl font-bold hidden sm:inline">
                            Papelaria Central Parque
                        </span>
                    </Link>

                    {/* Menu Desktop */}
                    <nav className="hidden md:flex items-center space-x-6">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="hover:text-secondary transition-colors flex items-center space-x-1"
                        >
                            <span>🏠</span>
                            <span>Home</span>
                        </button>
                        <button
                            onClick={() => scrollToSection('produtos')}
                            className="hover:text-secondary transition-colors flex items-center space-x-1"
                        >
                            <span>🛍️</span>
                            <span>Produtos</span>
                        </button>
                        <button
                            onClick={() => scrollToSection('servicos')}
                            className="hover:text-secondary transition-colors flex items-center space-x-1"
                        >
                            <span>🔧</span>
                            <span>Serviços</span>
                        </button>
                        <button
                            onClick={() => scrollToSection('sobre')}
                            className="hover:text-secondary transition-colors flex items-center space-x-1"
                        >
                            <span>📖</span>
                            <span>Sobre Nós</span>
                        </button>
                        <button
                            onClick={() => scrollToSection('contato')}
                            className="hover:text-secondary transition-colors flex items-center space-x-1"
                        >
                            <span>✉️</span>
                            <span>Contato</span>
                        </button>
                        <Link
                            to="/orcamento"
                            className="bg-white text-primary-dark px-4 py-2 rounded-full font-semibold hover:bg-secondary transition-all"
                        >
                            Solicitar Orçamento
                        </Link>
                    </nav>

                    {/* Botão Menu Mobile */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden p-2 hover:bg-primary transition-colors rounded"
                    >
                        <svg
                            className="w-6 h-6"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            {menuOpen ? (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            ) : (
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4 6h16M4 12h16M4 18h16"
                                />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Menu Mobile */}
                {menuOpen && (
                    <nav className="md:hidden pb-4 space-y-2">
                        <button
                            onClick={() => scrollToSection('home')}
                            className="block w-full text-left px-4 py-2 hover:bg-primary rounded transition-colors"
                        >
                            🏠 Home
                        </button>
                        <button
                            onClick={() => scrollToSection('produtos')}
                            className="block w-full text-left px-4 py-2 hover:bg-primary rounded transition-colors"
                        >
                            🛍️ Produtos
                        </button>
                        <button
                            onClick={() => scrollToSection('servicos')}
                            className="block w-full text-left px-4 py-2 hover:bg-primary rounded transition-colors"
                        >
                            🔧 Serviços
                        </button>
                        <button
                            onClick={() => scrollToSection('sobre')}
                            className="block w-full text-left px-4 py-2 hover:bg-primary rounded transition-colors"
                        >
                            📖 Sobre Nós
                        </button>
                        <button
                            onClick={() => scrollToSection('contato')}
                            className="block w-full text-left px-4 py-2 hover:bg-primary rounded transition-colors"
                        >
                            ✉️ Contato
                        </button>
                        <Link
                            to="/orcamento"
                            className="block w-full text-center bg-white text-primary-dark px-4 py-2 rounded-full font-semibold hover:bg-secondary transition-all"
                            onClick={() => setMenuOpen(false)}
                        >
                            Solicitar Orçamento
                        </Link>
                    </nav>
                )}
            </div>
        </header>
    );
}
