import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { produtos as produtosApi } from '../services/api';
import ProdutoCard from '../components/ProdutoCard';
import ServicoCard from '../components/ServicoCard';
import WaveDivider from '../components/WaveDivider';

export default function Home() {
    const [produtos, setProdutos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        carregarProdutos();
    }, []);

    const carregarProdutos = async () => {
        try {
            const data = await produtosApi.listar({ ativo: true });
            setProdutos(data.slice(0, 6)); // Mostra apenas 6 produtos
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
        } finally {
            setLoading(false);
        }
    };

    const servicos = [
        {
            icone: '🖨️',
            titulo: 'Impressão Digital',
            descricao: 'Impressão colorida e preto e branco em diversos tipos de papel e formatos.',
            preco: 'A partir de R$ 0,50'
        },
        {
            icone: '📚',
            titulo: 'Encadernação',
            descricao: 'Encadernação profissional de trabalhos, TCCs, monografias e muito mais.',
            preco: 'A partir de R$ 4,00'
        },
        {
            icone: '🎴',
            titulo: 'Plastificação',
            descricao: 'Proteja seus documentos importantes com nosso serviço de plastificação.',
            preco: 'A partir de R$ 2,00'
        },
        {
            icone: '📄',
            titulo: 'Xerox',
            descricao: 'Cópias rápidas e de qualidade em preto e branco ou coloridas.',
            preco: 'A partir de R$ 0,50'
        },
        {
            icone: '🔖',
            titulo: 'Carimbos Personalizados',
            descricao: 'Faça seu carimbo personalizado com rapidez e qualidade.',
            preco: 'A partir de R$ 25,00'
        },
        {
            icone: '🎨',
            titulo: 'Banner e Adesivos',
            descricao: 'Criação e impressão de banners, adesivos e materiais promocionais.',
            preco: 'Sob consulta'
        }
    ];

    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section id="home" className="bg-gradient-to-b from-primary-dark via-primary to-primary-light text-white py-20 md:py-32 relative">
                <div className="container mx-auto px-4 text-center">
                    <div className="mb-8">
                        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                            <span className="text-primary-dark font-bold text-5xl">P</span>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Papelaria Central Parque
                    </h1>

                    <p className="text-xl md:text-2xl mb-10 text-gray-100">
                        Tudo o que você precisa para estudo, trabalho e criatividade em um só lugar!
                    </p>

                    <Link
                        to="/orcamento"
                        className="inline-block bg-white text-primary-dark px-8 py-4 rounded-full font-bold text-lg hover:bg-secondary transition-all duration-300 shadow-2xl hover:shadow-3xl border-4 border-dashed border-white hover:border-secondary"
                    >
                        ⬇️ Conheça nossos produtos
                    </Link>
                </div>

                <WaveDivider color="white" />
            </section>

            {/* Seção de Produtos */}
            <section id="produtos" className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="section-title text-primary-dark">
                        Nossos Produtos
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>

                    {loading ? (
                        <div className="text-center py-12">
                            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                            <p className="mt-4 text-gray-600">Carregando produtos...</p>
                        </div>
                    ) : produtos.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {produtos.map((produto) => (
                                <ProdutoCard key={produto.id} produto={produto} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <p className="text-gray-600 text-lg">Em breve novos produtos!</p>
                        </div>
                    )}

                    <div className="text-center mt-12">
                        <Link
                            to="/orcamento"
                            className="btn-primary inline-block"
                        >
                            Solicitar Orçamento Personalizado
                        </Link>
                    </div>
                </div>
            </section>

            <WaveDivider color="#6B3FA0" flip={true} />

            {/* Seção de Serviços */}
            <section id="servicos" className="py-16 bg-primary-dark text-white">
                <div className="container mx-auto px-4">
                    <h2 className="section-title text-white">
                        Nossos Serviços
                    </h2>
                    <div className="w-24 h-1 bg-white mx-auto mb-12"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {servicos.map((servico, index) => (
                            <ServicoCard key={index} servico={servico} />
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link
                            to="/orcamento"
                            className="inline-block bg-white text-primary-dark px-8 py-3 rounded-full font-semibold hover:bg-secondary transition-all duration-300 shadow-lg"
                        >
                            Conheça nossos serviços
                        </Link>
                    </div>
                </div>
            </section>

            <WaveDivider color="white" />

            {/* Seção Sobre Nós */}
            <section id="sobre" className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="section-title text-primary-dark">
                        Sobre Nós
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>

                    <div className="max-w-4xl mx-auto">
                        <div className="bg-secondary rounded-2xl p-8 md:p-12 shadow-xl">
                            <p className="text-lg text-gray-800 mb-6 leading-relaxed">
                                A <strong className="text-primary-dark">Papelaria Central Parque</strong> é a papelaria mais tradicional do Bairro e região, 
                                somando à sua existência <strong>25 anos de atendimento ao cliente</strong>, com uma gama enorme de produtos e serviços.
                            </p>

                            <p className="text-lg text-gray-800 mb-6 leading-relaxed">
                                Em 2023, passamos por uma mudança em nossa direção, com novos ares a papelaria mais tradicional aumenta e melhora cada dia mais. 
                                Nessa nova era da Papelaria Central Parque, nós aderimos novo tipo de tratamento com nossos clientes, tudo mais formalizado e dinâmico, 
                                procurando sempre ajudar o máximo possível.
                            </p>

                            <p className="text-lg text-gray-800 mb-6 leading-relaxed">
                                Nossos produtos sempre buscamos a <strong className="text-primary-dark">melhor qualidade e melhores preços</strong>. 
                                Venha nos conhecer e conversar conosco, temos prazer em atendê-los da melhor forma possível.
                            </p>

                            <div className="bg-white rounded-xl p-6 mt-8">
                                <h3 className="text-2xl font-bold text-primary-dark mb-4">Nossa Missão</h3>
                                <p className="text-gray-700 leading-relaxed">
                                    Facilitar a vida das pessoas, fornecendo materiais escolares, de escritório, presentes e serviços gráficos 
                                    com excelência e atendimento personalizado.
                                </p>
                            </div>
                        </div>

                        <div className="text-center mt-12">
                            <h3 className="text-2xl font-bold text-primary-dark mb-4">Visite nossa loja!</h3>
                            <p className="text-gray-600 text-lg">Estamos abertos de segunda a sábado</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Seção de Contato */}
            <section id="contato" className="py-16 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="section-title text-primary-dark">
                        Nossa Localização
                    </h2>
                    <div className="w-24 h-1 bg-primary mx-auto mb-12"></div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        {/* Informações de Contato */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold text-primary-dark mb-6">
                                Informações de Contato
                            </h3>

                            <div className="space-y-4">
                                <div>
                                    <h4 className="font-bold text-primary mb-2">Horário de Funcionamento</h4>
                                    <ul className="text-gray-700 space-y-1">
                                        <li>• Segunda a Sexta: 09:00 - 18:00</li>
                                        <li>• Sábado: 09:00 - 13:00</li>
                                        <li>• Domingo: Fechado</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-primary mb-2">Telefone</h4>
                                    <a
                                        href="tel:+5515997523463"
                                        className="text-gray-700 hover:text-primary transition-colors"
                                    >
                                        (15) 99752-3463
                                    </a>
                                </div>

                                <div>
                                    <h4 className="font-bold text-primary mb-2">E-mail</h4>
                                    <a
                                        href="mailto:sac@papelariacentralparque.com.br"
                                        className="text-gray-700 hover:text-primary transition-colors break-all"
                                    >
                                        sac@papelariacentralparque.com.br
                                    </a>
                                </div>

                                <div>
                                    <h4 className="font-bold text-primary mb-2">Endereço</h4>
                                    <p className="text-gray-700">
                                        Rua José Tótora, 1041<br />
                                        Jardim Vera Cruz, Sorocaba - SP
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Mapa */}
                        <div className="bg-white rounded-2xl p-8 shadow-lg">
                            <h3 className="text-2xl font-bold text-primary-dark mb-6">
                                Como Chegar
                            </h3>
                            <div className="rounded-xl overflow-hidden h-64">
                                <iframe
                                    width="100%"
                                    height="100%"
                                    loading="lazy"
                                    allowFullScreen
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.037265424423!2d-47.50683!3d-23.518504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c58ab7f4ab0d31%3A0x34a2c6254e92ed25!2sR.%20Jos%C3%A9%20T%C3%B3tora%2C%201041%20-%20Jardim%20Vera%20Cruz%2C%20Sorocaba%20-%20SP%2C%2018051-005!5e0!3m2!1spt-BR!2sbr!4v1700000000000"
                                ></iframe>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
