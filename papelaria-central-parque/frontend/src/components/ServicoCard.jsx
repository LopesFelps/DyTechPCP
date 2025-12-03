export default function ServicoCard({ servico }) {
    const { icone, titulo, descricao, preco } = servico;

    return (
        <div className="bg-secondary rounded-2xl p-8 hover:shadow-xl transition-all duration-300 text-center">
            {/* Ícone */}
            <div className="text-6xl mb-4">
                {icone}
            </div>

            {/* Título */}
            <h3 className="text-xl font-bold text-primary-dark mb-3">
                {titulo}
            </h3>

            {/* Descrição */}
            <p className="text-gray-700 mb-4 min-h-[60px]">
                {descricao}
            </p>

            {/* Preço */}
            <p className="text-primary font-bold text-lg">
                {preco}
            </p>
        </div>
    );
}
