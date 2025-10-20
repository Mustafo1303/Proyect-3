import { ChevronLeft, ChevronRight } from 'lucide-react';

const inspirationImages = [
  {
    image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80',
    size: 'large',
  },
  {
    image: 'https://images.unsplash.com/photo-1600489000022-c2086d79f9d4?w=600&q=80',
    size: 'medium',
  },
  {
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=600&q=80',
    size: 'medium',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
    size: 'small',
  },
  {
    image: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=600&q=80',
    size: 'small',
  },
  {
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=600&q=80',
    size: 'small',
  },
];

export default function Inspiration() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-light text-gray-900 mb-2">ИДЕИ ДЛЯ</h2>
            <p className="text-2xl font-light text-gray-600">ВДОХНОВЕНИЯ</p>
          </div>

          <div className="flex items-center space-x-4">
            <button className="w-10 h-10 border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-emerald-700 hover:text-white hover:border-emerald-700 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="w-10 h-10 border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-emerald-700 hover:text-white hover:border-emerald-700 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-4 mb-8">
          <div className="col-span-12 md:col-span-5 row-span-2">
            <div className="relative aspect-[3/4] overflow-hidden group cursor-pointer bg-gray-900">
              <img
                src={inspirationImages[0].image}
                alt="Inspiration"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          </div>

          <div className="col-span-12 md:col-span-7 grid grid-cols-2 gap-4">
            {inspirationImages.slice(1, 3).map((item, index) => (
              <div key={index} className="relative aspect-[4/3] overflow-hidden group cursor-pointer bg-gray-900">
                <img
                  src={item.image}
                  alt="Inspiration"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
            ))}

            {inspirationImages.slice(3).map((item, index) => (
              <div key={index} className="relative aspect-[4/3] overflow-hidden group cursor-pointer bg-gray-900">
                <img
                  src={item.image}
                  alt="Inspiration"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2 mb-8">
          {[0, 1, 2, 3].map((index) => (
            <button
              key={index}
              className={`h-1 transition-all ${index === 0 ? 'w-12 bg-gray-900' : 'w-8 bg-gray-300'}`}
            />
          ))}
        </div>

        <div className="flex justify-end">
          <button className="bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-3 text-sm transition-colors flex items-center space-x-2">
            <span>Смотреть еще больше фотографий</span>
            <div className="w-8 h-px bg-white" />
          </button>
        </div>
      </div>
    </section>
  );
}
