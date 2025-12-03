import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { produtos as produtosApi } from '../../services/api';

export default function ProdutoForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = !!id;

    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        nome: '',
        descricao: '',
        preco: '',
        quantidade: 0,
        imagem: '',
        categoria: '',
        destaque: '',
        ativo: 1
    });

    useEffect(() => {
        if (isEditing) {
            carregarProduto();
        }
    }, [id]);

    const carregarProduto = async () => {
        try {
            const data = await produtosApi.buscar(id);
            setFormData(data);
        } catch (error) {
            console.error('Erro ao carregar produto:', error);
            alert('Erro ao carregar produto');
            navigate('/admin/produtos');
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? (checked ? 1 : 0) : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Converte preço e quantidade para números
            const dados = {
                ...formData,
                preco: parseFloat(formData.preco),
                quantidade: parseInt(formData.quantidade)
            };

            if (isEditing) {
                await produtosApi.atualizar(id, dados);
                alert('Produto atualizado com sucesso!');
            } else {
                await produtosApi.criar(dados);
                alert('Produto criado com sucesso!');
            }

            navigate('/admin/produtos');
        } catch (error) {
            console.error('Erro ao salvar produto:', error);
            alert('Erro ao salvar produto');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Cabeçalho */}
            <div className="bg-white rounded-lg shadow p-6">
                <h1 className="text-3xl font-bold text-primary-dark mb-2">
                    {isEditing ? 'Editar Produto' : 'Novo Produto'}
                </h1>
                <p className="text-gray-600">
                    {isEditing ? 'Atualize as informações do produto' : 'Preencha os dados do novo produto'}
                </p>
            </div>

            {/* Formulário */}
            <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Nome */}
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-2">
                            Nome do Produto *
                        </label>
                        <input
                            type="text"
                            name="nome"
                            value={formData.nome}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                            placeholder="Ex: Caneta Azul BIC"
                        />
                    </div>

                    {/* Descrição */}
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-2">
                            Descrição
                        </label>
                        <textarea
                            name="descricao"
                            value={formData.descricao}
                            onChange={handleChange}
                            rows="3"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all resize-none"
                            placeholder="Descrição detalhada do produto"
                        ></textarea>
                    </div>

                    {/* Preço */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Preço (R$) *
                        </label>
                        <input
                            type="number"
                            step="0.01"
                            name="preco"
                            value={formData.preco}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                            placeholder="0.00"
                        />
                    </div>

                    {/* Quantidade */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Quantidade em Estoque
                        </label>
                        <input
                            type="number"
                            name="quantidade"
                            value={formData.quantidade}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                            placeholder="0"
                        />
                    </div>

                    {/* Categoria */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Categoria
                        </label>
                        <input
                            type="text"
                            name="categoria"
                            value={formData.categoria}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                            placeholder="Ex: Material Escolar, Brinquedos, etc."
                        />
                    </div>

                    {/* Destaque */}
                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            Destaque
                        </label>
                        <select
                            name="destaque"
                            value={formData.destaque}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                        >
                            <option value="">Nenhum</option>
                            <option value="NOVO">Novo</option>
                            <option value="MAIS_VENDIDO">Mais Vendido</option>
                            <option value="PROMOCAO">Promoção</option>
                        </select>
                    </div>

                    {/* URL da Imagem */}
                    <div className="md:col-span-2">
                        <label className="block text-gray-700 font-semibold mb-2">
                            URL da Imagem
                        </label>
                        <input
                            type="url"
                            name="imagem"
                            value={formData.imagem}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary-light outline-none transition-all"
                            placeholder="https://exemplo.com/imagem.jpg"
                        />
                        {formData.imagem && (
                            <div className="mt-3">
                                <img
                                    src={formData.imagem}
                                    alt="Preview"
                                    className="w-32 h-32 object-cover rounded-lg border"
                                    onError={(e) => e.target.style.display = 'none'}
                                />
                            </div>
                        )}
                    </div>

                    {/* Ativo */}
                    <div className="md:col-span-2">
                        <label className="flex items-center space-x-3 cursor-pointer">
                            <input
                                type="checkbox"
                                name="ativo"
                                checked={formData.ativo === 1}
                                onChange={handleChange}
                                className="w-5 h-5 text-primary border-gray-300 rounded focus:ring-primary"
                            />
                            <span className="text-gray-700 font-semibold">
                                Produto ativo (visível no site)
                            </span>
                        </label>
                    </div>
                </div>

                {/* Botões */}
                <div className="flex flex-col sm:flex-row gap-4 justify-end mt-8 pt-6 border-t">
                    <button
                        type="button"
                        onClick={() => navigate('/admin/produtos')}
                        className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all"
                    >
                        Cancelar
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="px-6 py-3 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Salvando...' : (isEditing ? '💾 Salvar Alterações' : '➕ Criar Produto')}
                    </button>
                </div>
            </form>
        </div>
    );
}
