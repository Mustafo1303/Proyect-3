import { useState } from 'react';
import Img2 from '../assets/d1fe3264721689635b609decbc25c02ee3a7a60f.jpg'
export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    agreed: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <section className="py-20 bg-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src={Img2}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-light text-white mb-4">ОСТАЛИСЬ ВОПРОСЫ?</h2>
            <p className="text-2xl font-light text-white mb-6">
              СВЯЖИТЕСЬ С НАМИ, МЫ ВАМ ПОМОЖЕМ!
            </p>
            <p className="text-gray-400 text-sm mb-8 max-w-md">
              Заполните форму и мы свяжемся с Вами в ближайшее время
            </p>

            <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
              <input
                type="text"
                placeholder="Ваше имя"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-transparent border border-white/30 text-white placeholder-gray-500 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder="Ваш телефон"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-transparent border border-white/30 text-white placeholder-gray-500 px-4 py-3 text-sm focus:border-emerald-500 focus:outline-none transition-colors"
              />

              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.agreed}
                  onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                  className="mt-1 w-4 h-4 text-emerald-700 border-white/30 rounded focus:ring-emerald-500"
                />
                <span className="text-gray-400 text-xs leading-relaxed">
                  Согласен на обработку персональных данных
                </span>
              </label>

              <button
                type="submit"
                className="bg-white hover:bg-gray-100 text-gray-900 px-8 py-3 text-sm transition-colors font-medium"
              >
                Отправить
              </button>
            </form>
          </div>

          <div className="hidden lg:block">
            <div className="aspect-square bg-gray-800/50 backdrop-blur-sm rounded-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
