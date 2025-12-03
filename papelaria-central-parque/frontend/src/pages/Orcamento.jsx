import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orcamentos } from '../services/api';

export default function Orcamento() {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [sucesso, setSucesso] = useState(false);

    const [formData, setFormData] = useState({
        cliente_nome: '',
        cliente_email: '',
        cliente_telefone: '',
        mensagem: ''
    });

    const [itens, setItens] = useState([
        { descricao: '', quantidade: 1, observacoes: '' }
    ]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleItemChange = (index, field, value) => {
        const novosItens = [...itens];
        novosItens[index][field] = value;
        setItens(novosItens);
    };

    const adicionarItem = () => {
        setItens([...itens, { descricao: '', quantidade: 1, observacoes: '' }]);
    };

    const removerItem = (index) => {
        if (itens.length > 1) {
            const novosItens = itens.filter((_, i) => i !== index);
            setItens(novosItens);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Filtra itens vazios
            const itensValidos = itens.filter(item => item.descricao.trim() !== '');

            if (itensValidos.length === 0) {
                alert('Por favor, adicione pelo menos um item ao orçamento.');
                setLoading(false);
                return;
            }

            const dados = {
                ...formData,
                itens: itensValidos
            };

            await orcamentos.criar(dados);
            setSucesso(true);

            // Redireciona após 3 segundos
            setTimeout(() => {
                navigate('/');
            }, 3000);
        } catch (error) {
            console.error('Erro ao enviar orçamento:', error);
            alert('Erro ao enviar orçamento. Por favor, tente novamente.');
        } finally {
            setLoading(false);
        }
    };

    if (sucesso) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-primary-light to-white flex items-center justify-center px-4">
                <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-2xl text-center">
                    <div className="text-6xl mb-6">✅</div>
                    <h2 className="text-3xl font-bold text-primary-dark mb-4">
                        Orçamento Enviado com Sucesso!
                    </h2>
                    <p className="text-gray-700 text-lg mb-6">
                        Recebemos sua solicitação e em breve entraremos em contato.
                    </p>
                    <p className="text-gray-600">
                        Você será redirecionado para a página inicial em instantes...
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-primary-light to-white py-12 px-4">
            <div className="container mx-auto max-w-4xl">
                <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
                    {/* Cabeçalho */}
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-primary-dark mb-4">
                            Solicitar Orçamento
                        </h1>
                        <p className="text-gray-600 text-lg">
                            Preencha o formulário abaixo e entraremos em contato com você em breve!
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Dados do Cliente */}
                        <div className="bg-secondary rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-primary-dark mb-4">
                                Seus Dados
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-gray-700 font-semibold mb-2">
                                        Nome Completo *
                                    </label>
                                    <input
                                        type="text"
                                        name="cliente_nome"
                                        value={formData.cliente_nome}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                                        placeholder="Digite seu nome completo"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            E-mail *
                                        </label>
                                        <input
                                            type="email"
                                            name="cliente_email"
                                            value={formData.cliente_email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                                            placeholder="seu@email.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-gray-700 font-semibold mb-2">
                                            Telefone
                                        </label>
                                        <input
                                            type="tel"
                                            name="cliente_telefone"
                                            value={formData.cliente_telefone}
                                            onChange={handleChange}
                                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                                            placeholder="(15) 99999-9999"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Itens do Orçamento */}
                        <div className="bg-secondary rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-primary-dark mb-4">
                                Itens do Orçamento
                            </h2>

                            <div className="space-y-4">
                                {itens.map((item, index) => (
                                    <div key={index} className="bg-white rounded-lg p-4 relative">
                                        <div className="flex justify-between items-center mb-3">
                                            <h3 className="font-semibold text-primary">
                                                Item {index + 1}
                                            </h3>
                                            {itens.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removerItem(index)}
                                                    className="text-red-600 hover:text-red-800 font-semibold"
                                                >
                                                    ✕ Remover
                                                </button>
                                            )}
                                        </div>

                                        <div className="space-y-3">
                                            <div>
                                                <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                                    Descrição do Produto/Serviço *
                                                </label>
                                                <input
                                                    type="text"
                                                    value={item.descricao}
                                                    onChange={(e) => handleItemChange(index, 'descricao', e.target.value)}
                                                    className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                                                    placeholder="Ex: Caneta azul, Impressão colorida A4, etc."
                                                />
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                <div>
                                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                                        Quantidade
                                                    </label>
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        value={item.quantidade}
                                                        onChange={(e) => handleItemChange(index, 'quantidade', parseInt(e.target.value) || 1)}
                                                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                                                    />
                                                </div>

                                                <div>
                                                    <label className="block text-gray-700 font-semibold mb-2 text-sm">
                                                        Observações
                                                    </label>
                                                    <input
                                                        type="text"
                                                        value={item.observacoes}
                                                        onChange={(e) => handleItemChange(index, 'observacoes', e.target.value)}
                                                        className="w-full px-3 py-2 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                                                        placeholder="Cor, tamanho, etc."
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}

                                <button
                                    type="button"
                                    onClick={adicionarItem}
                                    className="w-full py-3 border-2 border-dashed border-primary text-primary font-semibold rounded-lg hover:bg-primary-light hover:text-white transition-all"
                                >
                                    + Adicionar Mais um Item
                                </button>
                            </div>
                        </div>

                        {/* Mensagem Adicional */}
                        <div className="bg-secondary rounded-xl p-6">
                            <h2 className="text-2xl font-bold text-primary-dark mb-4">
                                Mensagem Adicional
                            </h2>

                            <textarea
                                name="mensagem"
                                value={formData.mensagem}
                                onChange={handleChange}
                                rows="4"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all resize-none"
                                placeholder="Alguma informação adicional que gostaria de compartilhar?"
                            ></textarea>
                        </div>

                        {/* Botões */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="px-8 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-white transition-all"
                            >
                                Cancelar
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="px-8 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? 'Enviando...' : '📧 Enviar Orçamento'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
