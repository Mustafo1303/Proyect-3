import { Phone, Search } from 'lucide-react';
import Img1 from '../assets/c845db1bf5ae598871b58729b212caa3224995ca.png';
import Img2 from '../assets/d1fe3264721689635b609decbc25c02ee3a7a60f.jpg'
export default function Header({ scrolled }) {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-sm shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          <div className="flex items-center space-x-12">
            <div className="flex items-center">
              <img
                src={Img1}
                alt="Logo"
                className="h-12 w-auto object-contain brightness-110 hover:scale-105 transition-transform duration-300"
              />
            </div>

            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#catalog" className="text-white text-sm hover:text-gray-300 transition-colors">
                КАТАЛОГ
              </a>
              <a href="#promotions" className="text-white text-sm hover:text-gray-300 transition-colors">
                АКЦИИ
              </a>
              <a href="#blog" className="text-white text-sm hover:text-gray-300 transition-colors">
                БЛОГ
              </a>
              <a href="#cooperation" className="text-white text-sm hover:text-gray-300 transition-colors">
                СОТРУДНИЧЕСТВО
              </a>
              <a href="#delivery" className="text-white text-sm hover:text-gray-300 transition-colors">
                ОПЛАТА И ДОСТАВКА
              </a>
            </nav>
          </div>

          <div className="flex items-center space-x-6">
            <a
              href="tel:+74992586233"
              className="flex items-center space-x-2 text-white hover:text-gray-300 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="text-sm">+7 (499) 258-626-33</span>
            </a>
            <button className="text-white hover:text-gray-300 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
