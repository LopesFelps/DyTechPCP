import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { produtos as produtosApi } from '../../services/api';

export default function Produtos() {
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtro, setFiltro] = useState('');

    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        try {
            const data = await produtosApi.listar();
            setProdutos(data);
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
            alert('Erro ao carregar produtos');
        } finally {
            setLoading(false);
        }
    };

    const handleDeletar = async (id, nome) => {
        if (!confirm(`Tem certeza que deseja deletar o produto "${nome}"?`)) {
            return;
        }

        try {
            await produtosApi.deletar(id);
            alert('Produto deletado com sucesso!');
            carregarProdutos();
        } catch (error) {
            console.error('Erro ao deletar produto:', error);
            alert('Erro ao deletar produto');
        }
    };

    const produtosFiltrados = produtos.filter(produto =>
        produto.nome.toLowerCase().includes(filtro.toLowerCase()) ||
        produto.descricao?.toLowerCase().includes(filtro.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-primary-dark mb-2">
                            Gestão de Produtos
                        </h1>
                        <p className="text-gray-600">
                            Gerencie o catálogo de produtos da papelaria
                        </p>
                    </div>

                    <Link
                        to="/admin/produtos/novo"
                        className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-md hover:shadow-lg inline-flex items-center justify-center space-x-2"
                    >
                        <span>➕</span>
                        <span>Novo Produto</span>
                    </Link>
                </div>
            </div>

            {/* Filtro */}
            <div className="bg-white rounded-lg shadow p-6">
                <input
                    type="text"
                    placeholder="🔍 Buscar produtos..."
                    value={filtro}
                    onChange={(e) => setFiltro(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                />
            </div>

            {/* Lista de Produtos */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : produtosFiltrados.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">
                            {filtro ? 'Nenhum produto encontrado' : 'Nenhum produto cadastrado'}
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Produto
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Preço
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Estoque
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Ações
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {produtosFiltrados.map((produto) => (
                                    <tr key={produto.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center overflow-hidden">
                                                    {produto.imagem ? (
                                                        <img
                                                            src={produto.imagem}
                                                            alt={produto.nome}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    ) : (
                                                        <span className="text-2xl">📦</span>
                                                    )}
                                                </div>
                                                <div>
                                                    <div className="font-semibold text-gray-900">
                                                        {produto.nome}
                                                    </div>
                                                    {produto.categoria && (
                                                        <div className="text-sm text-gray-500">
                                                            {produto.categoria}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className="text-lg font-semibold text-primary">
                                                R$ {parseFloat(produto.preco).toFixed(2).replace('.', ',')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`font-semibold ${produto.quantidade > 10 ? 'text-green-600' : produto.quantidade > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                                                {produto.quantidade} un.
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${produto.ativo ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                                                {produto.ativo ? 'Ativo' : 'Inativo'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <div className="flex items-center justify-end space-x-2">
                                                <Link
                                                    to={`/admin/produtos/editar/${produto.id}`}
                                                    className="text-blue-600 hover:text-blue-900 font-semibold"
                                                >
                                                    ✏️ Editar
                                                </Link>
                                                <button
                                                    onClick={() => handleDeletar(produto.id, produto.nome)}
                                                    className="text-red-600 hover:text-red-900 font-semibold"
                                                >
                                                    🗑️ Deletar
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Resumo */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div>
                        <p className="text-gray-600 text-sm">Total de Produtos</p>
                        <p className="text-3xl font-bold text-primary-dark">{produtos.length}</p>
                    </div>
                    <div>
                        <p className="text-gray-600 text-sm">Produtos Ativos</p>
                        <p className="text-3xl font-bold text-green-600">
                            {produtos.filter(p => p.ativo).length}
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-600 text-sm">Produtos Inativos</p>
                        <p className="text-3xl font-bold text-gray-600">
                            {produtos.filter(p => !p.ativo).length}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
