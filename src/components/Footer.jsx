import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="text-white font-light text-2xl tracking-widest border border-white px-4 py-2 inline-block mb-6">
              ANIMA
            </div>
            <p className="text-gray-400 text-sm">КАМЕНЬ С ДУШОЙ</p>
          </div>

          <div>
            <h3 className="text-white text-sm font-light mb-4 tracking-wider">МЕНЮ</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Delivery & returns
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Contacts
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-light mb-4 tracking-wider">КАТАЛОГ</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  New arrivals
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Trending now
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Sales
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Brands
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-sm font-light mb-4 tracking-wider">КОНТАКТЫ ДЛЯ СВЯЗИ</h3>
            <ul className="space-y-2">
              <li>
                <a href="tel:+14255558836" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Телефон: (425) 555-88-36
                </a>
              </li>
              <li>
                <a href="mailto:info@anima.com" className="text-gray-400 text-sm hover:text-white transition-colors">
                  Email: info@anima.com
                </a>
              </li>
            </ul>

            <div className="flex items-center space-x-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            674 Gonzales Drive · Washington, PA 15301
          </p>
        </div>
      </div>
    </footer>
  );
}
