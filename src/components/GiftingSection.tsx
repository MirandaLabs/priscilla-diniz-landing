import React from 'react';
import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
export function GiftingSection() {
  return (
    <section id="gifting" className="py-24 bg-rose-gold/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center gap-16">
          {/* Image Side */}
          <motion.div
            className="w-full md:w-1/2 relative"
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}>

            <div className="aspect-square rounded-full overflow-hidden border-8 border-white shadow-2xl relative z-10">
              <img
                src="https://images.unsplash.com/photo-1549488352-22668e9f6c32?q=80&w=2070&auto=format&fit=crop"
                alt="Embalagem de Presente"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />

            </div>
            {/* Decorative Circle */}
            <div className="absolute top-10 -left-10 w-full h-full rounded-full border-2 border-rose-gold/30 z-0" />
            <div className="absolute -bottom-10 -right-10 w-2/3 h-2/3 rounded-full bg-millennial-pink/20 z-0 blur-2xl" />
          </motion.div>

          {/* Content Side */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <motion.div
              initial={{
                opacity: 0,
                y: 30
              }}
              whileInView={{
                opacity: 1,
                y: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.8,
                delay: 0.2
              }}>

              <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-md mb-6 text-rose-gold">
                <Gift size={24} />
              </div>
              <h2 className="font-pinyon text-5xl md:text-6xl text-gray-800 mb-6">
                A Arte de Presentear
              </h2>
              <p className="font-cormorant text-xl text-gray-600 mb-8 leading-relaxed">
                Nossas embalagens são um show à parte. Transforme qualquer dia
                comum em uma ocasião especial com caixas que encantam antes
                mesmo de serem abertas.
              </p>
              <button className="bg-rose-gold text-white px-10 py-4 rounded-full font-montserrat font-semibold tracking-wide hover:bg-millennial-pink-dark transition-colors shadow-lg shadow-rose-gold/20">
                VER OPÇÕES DE PRESENTE
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>);

}