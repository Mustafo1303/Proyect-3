import { ChevronLeft, ChevronRight } from 'lucide-react';

const products = [
  {
    title: 'СТОЛЕШНИЦЫ',
    image: 'https://images.unsplash.com/photo-1556912173-46c336c7fd55?w=800&q=80',
  },
  {
    title: 'ПОДОКОННИКИ',
    image: 'https://images.unsplash.com/photo-1556912998-c57cc6b63cd7?w=800&q=80',
  },
  {
    title: 'РАКОВИНЫ',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80',
  },
  {
    title: 'ПАННО',
    image: 'https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80',
  },
];

export default function Products() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-light text-gray-900 mb-2">ИЗДЕЛИЯ</h2>
            <p className="text-2xl font-light text-gray-600">ИЗ НАТУРАЛЬНОГО КАМНЯ</p>
          </div>

          <button className="text-gray-900 text-sm flex items-center space-x-2 hover:text-emerald-700 transition-colors group">
            <span>СМОТРЕТЬ ВСЕ</span>
            <div className="w-12 h-px bg-gray-900 group-hover:bg-emerald-700 transition-colors" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((product, index) => (
            <div
              key={index}
              className="relative aspect-[16/10] group overflow-hidden bg-gray-900 cursor-pointer"
            >
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="text-white text-2xl font-light tracking-wide">{product.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center space-x-4 mt-12">
          <button className="w-10 h-10 border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-emerald-700 hover:text-white hover:border-emerald-700 transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button className="w-10 h-10 border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-emerald-700 hover:text-white hover:border-emerald-700 transition-colors">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
