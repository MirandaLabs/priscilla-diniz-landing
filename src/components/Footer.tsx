import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
export function Footer() {
  return (
    <footer
      id="footer"
      className="bg-millennial-pink-light pt-20 pb-10 border-t border-rose-gold/20">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="text-center md:text-left">
            <h2 className="font-pinyon text-4xl text-rose-gold mb-4">
              Priscilla Diniz
            </h2>
            <p className="font-cormorant text-lg text-gray-600 mb-6">
              Sua dose diária de felicidade. Transformando açúcar em arte e
              momentos em memórias.
            </p>
            <div className="flex justify-center md:justify-start gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-rose-gold hover:bg-rose-gold hover:text-white transition-colors shadow-sm">

                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Locations */}
          <div>
            <h3 className="font-montserrat font-bold text-sm uppercase tracking-widest text-gray-800 mb-6">
              Nossas Lojas
            </h3>
            <ul className="space-y-6">
              <li className="flex gap-3">
                <MapPin
                  className="text-rose-gold flex-shrink-0 mt-1"
                  size={18} />

                <div>
                  <strong className="block font-cormorant text-lg text-gray-800">
                    Pituba
                  </strong>
                  <span className="text-sm text-gray-600 font-montserrat">
                    Rua das Rosas, 123
                    <br />
                    Salvador - BA
                  </span>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin
                  className="text-rose-gold flex-shrink-0 mt-1"
                  size={18} />

                <div>
                  <strong className="block font-cormorant text-lg text-gray-800">
                    Shopping da Bahia
                  </strong>
                  <span className="text-sm text-gray-600 font-montserrat">
                    2º Piso, Ala Sul
                    <br />
                    Salvador - BA
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-montserrat font-bold text-sm uppercase tracking-widest text-gray-800 mb-6">
              Contato
            </h3>
            <div className="space-y-4">
              <button className="w-full bg-[#25D366] text-white px-6 py-3 rounded-full font-montserrat font-bold text-sm hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2 shadow-md">
                <Phone size={18} />
                Encomendas via WhatsApp
              </button>
              <button className="w-full bg-white border border-rose-gold text-rose-gold px-6 py-3 rounded-full font-montserrat font-bold text-sm hover:bg-rose-gold hover:text-white transition-colors flex items-center justify-center gap-2">
                <MapPin size={18} />
                Localização e Estacionamento
              </button>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h3 className="font-montserrat font-bold text-sm uppercase tracking-widest text-gray-800 mb-6">
              Horário de Funcionamento
            </h3>
            <ul className="space-y-2 font-cormorant text-lg text-gray-600">
              <li className="flex justify-between">
                <span>Segunda - Sexta</span>
                <span>09:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span>09:00 - 19:00</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span>10:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-rose-gold/10 pt-8 text-center">
          <p className="font-montserrat text-xs text-gray-500">
            © {new Date().getFullYear()} Confeitaria Priscilla Diniz. Todos os
            direitos reservados.
          </p>
        </div>
      </div>
    </footer>);

}