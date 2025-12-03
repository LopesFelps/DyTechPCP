export default function ProdutoCard({ produto }) {
    const { nome, descricao, preco, imagem, destaque } = produto;

    // Badge de destaque
    const getBadge = () => {
        if (!destaque) return null;

        const badges = {
            'NOVO': { text: 'NOVO', color: 'bg-purple-600' },
            'MAIS_VENDIDO': { text: 'MAIS VENDIDO', color: 'bg-pink-600' },
            'PROMOCAO': { text: 'PROMOÇÃO', color: 'bg-red-600' }
        };

        const badge = badges[destaque];
        if (!badge) return null;

        return (
            <span className={`absolute top-3 right-3 ${badge.color} text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10`}>
                {badge.text}
            </span>
        );
    };

    return (
        <div className="card group relative">
            {getBadge()}

            {/* Imagem do Produto */}
            <div className="relative h-48 bg-gray-100 overflow-hidden">
                {imagem ? (
                    <img
                        src={imagem}
                        alt={nome}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <span className="text-6xl">📦</span>
                    </div>
                )}
            </div>

            {/* Conteúdo */}
            <div className="p-5">
                <h3 className="text-xl font-bold text-primary-dark mb-2 line-clamp-2">
                    {nome}
                </h3>

                {descricao && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {descricao}
                    </p>
                )}

                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                        R$ {parseFloat(preco).toFixed(2).replace('.', ',')}
                    </span>

                    <button className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-full flex items-center space-x-2 transition-all duration-300 shadow-md hover:shadow-lg">
                        <span>🛒</span>
                        <span className="font-semibold">Ver</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
