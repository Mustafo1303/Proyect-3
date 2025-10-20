import { ChevronDown } from "lucide-react";
import Img6 from "../assets/d1fe3264721689635b609decbc25c02ee3a7a60f.jpg";

const advantages = [
  { number: "01", title: "НОВЕЙШЕЕ ИТАЛЬЯНСКОЕ ОБОРУДОВАНИЕ DONATON" },
  { number: "02", title: "СОБСТВЕННОЕ ПРОИЗВОДСТВО" },
  { number: "03", title: "ШИРОКИЙ АССОРТИМЕНТ" },
  { number: "04", title: "ИЗДЕЛИЯ ИЗ НАЛИЧИЯ" },
  { number: "05", title: "РАБОТАЕМ ПОД КЛЮЧ" },
  { number: "06", title: "КОНСУЛЬТАЦИИ ПО УХОДУ ЗА ИЗДЕЛИЕМ ИЗ КАМНЯ" },
];

export default function Advantages() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <div className="h-px w-12 bg-gray-300 mx-auto mb-3"></div>
          <h2 className="text-3xl tracking-wider text-gray-800 font-light">
            НАШИ ПРЕИМУЩЕСТВА -
          </h2>
          <p className="text-2xl text-emerald-800 font-light mt-2">
            ВАШ РЕЗУЛЬТАТ
          </p>
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">
          {/* Left side */}
          <div className="space-y-10">
            {advantages.slice(0, 3).map((item) => (
              <div key={item.number} className="flex items-start space-x-4">
                <div className="text-right flex-1">
                  <h3 className="text-gray-700 text-sm font-light leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex justify-end items-center space-x-2 mt-2 text-gray-400">
                    <ChevronDown className="w-4 h-4 text-emerald-700" />
                  </div>
                </div>
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center text-xs font-light">
                  {item.number}
                </div>
              </div>
            ))}
          </div>

          {/* Image center */}
          <div className="flex justify-center">
            <div className="relative border-4 border-emerald-900 overflow-hidden">
              <img
                src={Img6}
                alt="advantages"
                className="w-[400px] h-[600px] object-cover"
              />
            </div>
          </div>

          {/* Right side */}
          <div className="space-y-10">
            {advantages.slice(3).map((item) => (
              <div key={item.number} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-emerald-700 text-white rounded-full flex items-center justify-center text-xs font-light">
                  {item.number}
                </div>
                <div>
                  <h3 className="text-gray-700 text-sm font-light leading-snug">
                    {item.title}
                  </h3>
                  <div className="flex items-center space-x-2 mt-2 text-gray-400">
                    <ChevronDown className="w-4 h-4 text-emerald-700" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
