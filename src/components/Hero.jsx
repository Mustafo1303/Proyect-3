import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import Img3 from '../assets/d1fe3264721689635b609decbc25c02ee3a7a60f.jpg'
export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <section className="relative h-screen bg-black">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-10" />
        <img
          src={Img3}
          alt="Luxury bathroom"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
        <div className="max-w-2xl">
          <p className="text-gray-400 text-sm mb-4 tracking-wider">КАМЕНЬ С ДУШОЙ</p>
          <h1 className="text-white text-5xl lg:text-6xl font-light mb-4">
            КАМЕННЫЕ ИЗДЕЛИЯ
          </h1>
          <p className="text-gray-400 text-2xl lg:text-3xl font-light mb-8">
            ДЛЯ ВАШЕГО ДОМА
          </p>

          <div className="flex items-center space-x-4">
            <button className="bg-emerald-700 hover:bg-emerald-600 text-white px-8 py-3 text-sm transition-colors">
              РАССЧИТАТЬ СТОИМОСТЬ
            </button>
            <button className="text-white border border-white px-8 py-3 text-sm hover:bg-white hover:text-black transition-colors">
              СВЯЗАТЬСЯ С НАМИ
            </button>
          </div>

          <div className="flex items-center space-x-6 mt-12">
            <button
              onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
              className="w-10 h-10 border border-white/50 flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentSlide(currentSlide + 1)}
              className="w-10 h-10 bg-emerald-700 flex items-center justify-center text-white hover:bg-emerald-600 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center space-x-2 mt-6">
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-0.5 transition-all ${
                  index === currentSlide ? 'w-12 bg-white' : 'w-8 bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
