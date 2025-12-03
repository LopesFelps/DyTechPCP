import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { produtos, orcamentos, pedidos } from '../../services/api';

export default function Dashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState({
        totalProdutos: 0,
        totalOrcamentos: 0,
        totalPedidos: 0,
        orcamentosPendentes: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        carregarEstatisticas();
    }, []);

    const carregarEstatisticas = async () => {
        try {
            const [produtosData, orcamentosData, pedidosData] = await Promise.all([
                produtos.listar(),
                orcamentos.listar(),
                pedidos.listar()
            ]);

            const orcamentosPendentes = orcamentosData.filter(
                o => o.status === 'PENDENTE'
            ).length;

            setStats({
                totalProdutos: produtosData.length,
                totalOrcamentos: orcamentosData.length,
                totalPedidos: pedidosData.length,
                orcamentosPendentes
            });
        } catch (error) {
            console.error('Erro ao carregar estatísticas:', error);
        } finally {
            setLoading(false);
        }
    };

    const cards = [
        {
            titulo: 'Produtos',
            valor: stats.totalProdutos,
            icone: '📦',
            cor: 'bg-blue-500',
            link: '/admin/produtos'
        },
        {
            titulo: 'Orçamentos',
            valor: stats.totalOrcamentos,
            icone: '📋',
            cor: 'bg-green-500',
            link: '/admin/orcamentos',
            badge: stats.orcamentosPendentes > 0 ? `${stats.orcamentosPendentes} pendentes` : null
        },
        {
            titulo: 'Pedidos',
            valor: stats.totalPedidos,
            icone: '🛒',
            cor: 'bg-purple-500',
            link: '/admin/pedidos'
        }
    ];

    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-3xl font-bold text-primary-dark mb-2">
                    Bem-vindo, {user?.nome}!
                </h1>
                <p className="text-gray-600">
                    Painel de controle da Papelaria Central Parque
                </p>
            </div>

            {/* Estatísticas */}
            {loading ? (
                <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {cards.map((card, index) => (
                        <Link
                            key={index}
                            to={card.link}
                            className="bg-white rounded-lg shadow hover:shadow-xl transition-all p-6 relative overflow-hidden group"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 ${card.cor} opacity-10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform`}></div>
                            
                            <div className="relative">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-4xl">{card.icone}</span>
                                    {card.badge && (
                                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                                            {card.badge}
                                        </span>
                                    )}
                                </div>
                                
                                <h3 className="text-gray-600 text-sm font-semibold mb-1">
                                    {card.titulo}
                                </h3>
                                
                                <p className="text-4xl font-bold text-primary-dark">
                                    {card.valor}
                                </p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}

            {/* Ações Rápidas */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold text-primary-dark mb-4">
                    Ações Rápidas
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <Link
                        to="/admin/produtos/novo"
                        className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                        <span className="text-2xl">➕</span>
                        <span className="font-semibold text-blue-700">Novo Produto</span>
                    </Link>

                    <Link
                        to="/admin/orcamentos"
                        className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                    >
                        <span className="text-2xl">📋</span>
                        <span className="font-semibold text-green-700">Ver Orçamentos</span>
                    </Link>

                    <Link
                        to="/admin/pedidos"
                        className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors"
                    >
                        <span className="text-2xl">🛒</span>
                        <span className="font-semibold text-purple-700">Ver Pedidos</span>
                    </Link>

                    <Link
                        to="/"
                        className="flex items-center space-x-3 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <span className="text-2xl">🌐</span>
                        <span className="font-semibold text-gray-700">Ver Site</span>
                    </Link>
                </div>
            </div>

            {/* Informações do Sistema */}
            <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold text-primary-dark mb-4">
                    Informações do Sistema
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-700">Versão:</span>
                        <span className="text-gray-600">1.0.0</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-700">Usuário:</span>
                        <span className="text-gray-600">{user?.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-700">Tipo:</span>
                        <span className="text-gray-600 uppercase">{user?.role}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-700">Status:</span>
                        <span className="text-green-600 font-semibold">● Online</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
