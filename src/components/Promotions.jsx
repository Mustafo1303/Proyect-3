const promotionProducts = [
  {
    brand: 'Krakki',
    name: 'Каменная топка Krakki ZUZIA LPT',
    oldPrice: '18 490',
    newPrice: '16 490',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&q=80',
    tag: 'Акция',
  },
  {
    brand: 'Krakki',
    name: 'Каменная топка Krakki ZUZIA LPT',
    oldPrice: '18 490',
    newPrice: '16 490',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&q=80',
    tag: 'Акция',
  },
  {
    brand: 'Krakki',
    name: 'Каменная топка Krakki ZUZIA LPT',
    oldPrice: '18 490',
    newPrice: '16 490',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&q=80',
    tag: 'Акция',
  },
  {
    brand: 'Krakki',
    name: 'Каменная топка Krakki ZUZIA LPT',
    oldPrice: '18 490',
    newPrice: '16 490',
    image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&q=80',
    tag: 'Акция',
  },
];

export default function Promotions() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <img
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-light text-white mb-4">АКТУАЛЬНЫЕ АКЦИИ</h2>
            <p className="text-2xl font-light mb-6">
              НА <span className="text-emerald-500">НАШУ ПРОДУКЦИЮ</span>
            </p>
            <p className="text-gray-400 text-sm mb-8 max-w-md leading-relaxed">
              Уникальные ключевые сценарии поведения, обучения кадров влечет за собой процесс внедрения и модернизации распределения
            </p>
            <button className="bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-3 text-sm transition-colors">
              ОТКРЫТЬ КАТАЛОГ
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {promotionProducts.map((product, index) => (
              <div key={index} className="bg-white rounded-sm overflow-hidden group hover:shadow-2xl transition-shadow">
                <div className="relative aspect-square overflow-hidden">
                  <span className="absolute top-3 right-3 bg-emerald-700 text-white px-3 py-1 text-xs z-10">
                    {product.tag}
                  </span>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <p className="text-gray-500 text-xs mb-2">{product.brand}</p>
                  <h3 className="text-gray-900 text-sm mb-3 leading-tight">{product.name}</h3>
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-gray-400 text-sm line-through">{product.oldPrice} ₽</span>
                    <span className="text-gray-900 text-lg font-medium">{product.newPrice} ₽</span>
                  </div>
                  <button className="w-full bg-emerald-700 hover:bg-emerald-600 text-white py-2 text-sm transition-colors">
                    Подробнее
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-8 space-x-2">
          {[0, 1, 2, 3].map((index) => (
            <button
              key={index}
              className={`h-1 transition-all ${index === 0 ? 'w-12 bg-white' : 'w-8 bg-white/30'}`}
            />
          ))}
        </div>

        <div className="text-right mt-8">
          <button className="text-white text-sm flex items-center space-x-2 hover:text-emerald-500 transition-colors group ml-auto">
            <span>СМОТРЕТЬ ВСЕ</span>
            <div className="w-12 h-px bg-white group-hover:bg-emerald-500 transition-colors" />
          </button>
        </div>
      </div>
    </section>
  );
}
