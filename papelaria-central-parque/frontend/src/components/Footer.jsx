import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-primary-dark text-white">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sobre */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Papelaria Central Parque</h3>
                        <p className="text-gray-300 mb-4">
                            Há mais de 25 anos servindo a comunidade com os melhores produtos
                            e serviços para estudo, trabalho e criatividade.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="https://www.facebook.com/papelariacentralparque/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-secondary transition-colors"
                            >
                                📘 Facebook
                            </a>
                            <a
                                href="https://www.instagram.com/papelariacentralparque/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-secondary transition-colors"
                            >
                                📷 Instagram
                            </a>
                            <a
                                href="https://api.whatsapp.com/send?phone=5515997523463"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-secondary transition-colors"
                            >
                                💬 WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Links Rápidos */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Links Rápidos</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link to="/" className="text-gray-300 hover:text-secondary transition-colors">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link to="/orcamento" className="text-gray-300 hover:text-secondary transition-colors">
                                    Solicitar Orçamento
                                </Link>
                            </li>
                            <li>
                                <Link to="/admin/login" className="text-gray-300 hover:text-secondary transition-colors">
                                    Área Administrativa
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contato */}
                    <div>
                        <h3 className="text-xl font-bold mb-4">Contato</h3>
                        <ul className="space-y-2 text-gray-300">
                            <li className="flex items-start space-x-2">
                                <span>📍</span>
                                <span>Rua José Tótora, 1041<br />Jardim Vera Cruz, Sorocaba - SP</span>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span>📞</span>
                                <a href="tel:+5515997523463" className="hover:text-secondary transition-colors">
                                    (15) 99752-3463
                                </a>
                            </li>
                            <li className="flex items-center space-x-2">
                                <span>✉️</span>
                                <a
                                    href="mailto:sac@papelariacentralparque.com.br"
                                    className="hover:text-secondary transition-colors"
                                >
                                    sac@papelariacentralparque.com.br
                                </a>
                            </li>
                            <li className="flex items-start space-x-2">
                                <span>🕒</span>
                                <span>
                                    Seg-Sex: 09:00 - 18:00<br />
                                    Sábado: 09:00 - 13:00
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-300">
                    <p>© {new Date().getFullYear()} Papelaria Central Parque. Todos os direitos reservados.</p>
                    <p className="mt-2 text-sm">Desenvolvido por DyTech PCP</p>
                </div>
            </div>
        </footer>
    );
}
