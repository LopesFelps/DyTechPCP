import { useEffect, useState } from 'react';
import { orcamentos as orcamentosApi } from '../../services/api';

export default function Orcamentos() {
    const [orcamentos, setOrcamentos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filtroStatus, setFiltroStatus] = useState('');
    const [orcamentoSelecionado, setOrcamentoSelecionado] = useState(null);
    const [modalAberto, setModalAberto] = useState(false);

    useEffect(() => {
        carregarOrcamentos();
    }, []);

    const carregarOrcamentos = async () => {
        try {
            const data = await orcamentosApi.listar();
            setOrcamentos(data);
        } catch (error) {
            console.error('Erro ao carregar orçamentos:', error);
            alert('Erro ao carregar orçamentos');
        } finally {
            setLoading(false);
        }
    };

    const abrirDetalhes = async (id) => {
        try {
            const data = await orcamentosApi.buscar(id);
            setOrcamentoSelecionado(data);
            setModalAberto(true);
        } catch (error) {
            console.error('Erro ao carregar detalhes:', error);
            alert('Erro ao carregar detalhes do orçamento');
        }
    };

    const atualizarStatus = async (id, novoStatus) => {
        try {
            await orcamentosApi.atualizar(id, { status: novoStatus });
            alert('Status atualizado com sucesso!');
            carregarOrcamentos();
            if (orcamentoSelecionado?.id === id) {
                setModalAberto(false);
            }
        } catch (error) {
            console.error('Erro ao atualizar status:', error);
            alert('Erro ao atualizar status');
        }
    };

    const deletarOrcamento = async (id) => {
        if (!confirm('Tem certeza que deseja deletar este orçamento?')) {
            return;
        }

        try {
            await orcamentosApi.deletar(id);
            alert('Orçamento deletado com sucesso!');
            carregarOrcamentos();
            if (orcamentoSelecionado?.id === id) {
                setModalAberto(false);
            }
        } catch (error) {
            console.error('Erro ao deletar orçamento:', error);
            alert('Erro ao deletar orçamento');
        }
    };

    const getStatusColor = (status) => {
        const cores = {
            'PENDENTE': 'bg-yellow-100 text-yellow-800',
            'EM_ANALISE': 'bg-blue-100 text-blue-800',
            'RESPONDIDO': 'bg-green-100 text-green-800',
            'CONCLUIDO': 'bg-gray-100 text-gray-800',
            'CANCELADO': 'bg-red-100 text-red-800'
        };
        return cores[status] || 'bg-gray-100 text-gray-800';
    };

    const getStatusLabel = (status) => {
        const labels = {
            'PENDENTE': 'Pendente',
            'EM_ANALISE': 'Em Análise',
            'RESPONDIDO': 'Respondido',
            'CONCLUIDO': 'Concluído',
            'CANCELADO': 'Cancelado'
        };
        return labels[status] || status;
    };

    const orcamentosFiltrados = filtroStatus
        ? orcamentos.filter(o => o.status === filtroStatus)
        : orcamentos;

    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-3xl font-bold text-primary-dark mb-2">
                    Gestão de Orçamentos
                </h1>
                <p className="text-gray-600">
                    Visualize e gerencie as solicitações de orçamento
                </p>
            </div>

            {/* Filtros */}
            <div className="bg-white rounded-lg shadow p-6">
                <div className="flex flex-wrap gap-2">
                    <button
                        onClick={() => setFiltroStatus('')}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${!filtroStatus ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        Todos ({orcamentos.length})
                    </button>
                    <button
                        onClick={() => setFiltroStatus('PENDENTE')}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${filtroStatus === 'PENDENTE' ? 'bg-yellow-500 text-white' : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'}`}
                    >
                        Pendentes ({orcamentos.filter(o => o.status === 'PENDENTE').length})
                    </button>
                    <button
                        onClick={() => setFiltroStatus('EM_ANALISE')}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${filtroStatus === 'EM_ANALISE' ? 'bg-blue-500 text-white' : 'bg-blue-100 text-blue-800 hover:bg-blue-200'}`}
                    >
                        Em Análise ({orcamentos.filter(o => o.status === 'EM_ANALISE').length})
                    </button>
                    <button
                        onClick={() => setFiltroStatus('RESPONDIDO')}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all ${filtroStatus === 'RESPONDIDO' ? 'bg-green-500 text-white' : 'bg-green-100 text-green-800 hover:bg-green-200'}`}
                    >
                        Respondidos ({orcamentos.filter(o => o.status === 'RESPONDIDO').length})
                    </button>
                </div>
            </div>

            {/* Lista de Orçamentos */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
                {loading ? (
                    <div className="text-center py-12">
                        <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                    </div>
                ) : orcamentosFiltrados.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-600 text-lg">Nenhum orçamento encontrado</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Cliente
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Contato
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Data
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
                                {orcamentosFiltrados.map((orcamento) => (
                                    <tr key={orcamento.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4">
                                            <div className="font-semibold text-gray-900">
                                                {orcamento.cliente_nome}
                                            </div>
                                            <div className="text-sm text-gray-500">
                                                ID: #{orcamento.id}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-sm text-gray-900">
                                                {orcamento.cliente_email}
                                            </div>
                                            {orcamento.cliente_telefone && (
                                                <div className="text-sm text-gray-500">
                                                    {orcamento.cliente_telefone}
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                            {new Date(orcamento.data_criacao).toLocaleString('pt-BR')}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(orcamento.status)}`}>
                                                {getStatusLabel(orcamento.status)}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button
                                                onClick={() => abrirDetalhes(orcamento.id)}
                                                className="text-primary hover:text-primary-dark font-semibold"
                                            >
                                                👁️ Ver Detalhes
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal de Detalhes */}
            {modalAberto && orcamentoSelecionado && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="p-6 border-b sticky top-0 bg-white">
                            <div className="flex items-center justify-between">
                                <h2 className="text-2xl font-bold text-primary-dark">
                                    Orçamento #{orcamentoSelecionado.id}
                                </h2>
                                <button
                                    onClick={() => setModalAberto(false)}
                                    className="text-gray-500 hover:text-gray-700 text-2xl"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            {/* Dados do Cliente */}
                            <div className="bg-secondary rounded-lg p-4">
                                <h3 className="font-bold text-primary-dark mb-3">Dados do Cliente</h3>
                                <div className="space-y-2 text-sm">
                                    <p><strong>Nome:</strong> {orcamentoSelecionado.cliente_nome}</p>
                                    <p><strong>E-mail:</strong> {orcamentoSelecionado.cliente_email}</p>
                                    {orcamentoSelecionado.cliente_telefone && (
                                        <p><strong>Telefone:</strong> {orcamentoSelecionado.cliente_telefone}</p>
                                    )}
                                    <p><strong>Data:</strong> {new Date(orcamentoSelecionado.data_criacao).toLocaleString('pt-BR')}</p>
                                </div>
                            </div>

                            {/* Itens */}
                            <div>
                                <h3 className="font-bold text-primary-dark mb-3">Itens Solicitados</h3>
                                <div className="space-y-2">
                                    {orcamentoSelecionado.itens.map((item, index) => (
                                        <div key={item.id} className="bg-gray-50 rounded-lg p-4">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-semibold">{index + 1}. {item.descricao}</p>
                                                    <p className="text-sm text-gray-600">Quantidade: {item.quantidade}</p>
                                                    {item.observacoes && (
                                                        <p className="text-sm text-gray-600">Obs: {item.observacoes}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mensagem */}
                            {orcamentoSelecionado.mensagem && (
                                <div>
                                    <h3 className="font-bold text-primary-dark mb-3">Mensagem do Cliente</h3>
                                    <div className="bg-gray-50 rounded-lg p-4">
                                        <p className="text-gray-700">{orcamentoSelecionado.mensagem}</p>
                                    </div>
                                </div>
                            )}

                            {/* Ações */}
                            <div>
                                <h3 className="font-bold text-primary-dark mb-3">Atualizar Status</h3>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={() => atualizarStatus(orcamentoSelecionado.id, 'EM_ANALISE')}
                                        className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all"
                                    >
                                        Em Análise
                                    </button>
                                    <button
                                        onClick={() => atualizarStatus(orcamentoSelecionado.id, 'RESPONDIDO')}
                                        className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all"
                                    >
                                        Respondido
                                    </button>
                                    <button
                                        onClick={() => atualizarStatus(orcamentoSelecionado.id, 'CONCLUIDO')}
                                        className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-semibold transition-all"
                                    >
                                        Concluído
                                    </button>
                                    <button
                                        onClick={() => atualizarStatus(orcamentoSelecionado.id, 'CANCELADO')}
                                        className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all"
                                    >
                                        Cancelar
                                    </button>
                                </div>
                            </div>

                            {/* Deletar */}
                            <div className="pt-4 border-t">
                                <button
                                    onClick={() => deletarOrcamento(orcamentoSelecionado.id)}
                                    className="text-red-600 hover:text-red-800 font-semibold"
                                >
                                    🗑️ Deletar Orçamento
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
