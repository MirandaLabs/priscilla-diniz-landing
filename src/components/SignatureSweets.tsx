import React, { useRef } from 'react';
import { motion } from 'framer-motion';
const products = [
{
  id: 1,
  name: 'O Clássico Red Velvet',
  description: 'Camadas perfeitas e sabor inesquecível.',
  image:
  'https://images.unsplash.com/photo-1616541823729-00fe0aacd32c?q=80&w=2014&auto=format&fit=crop',
  price: 'R$ 28,00'
},
{
  id: 2,
  name: 'Bolo Vulcão',
  description: 'Uma explosão de sabor que transborda no prato.',
  image:
  'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?q=80&w=2000&auto=format&fit=crop',
  price: 'R$ 32,00'
},
{
  id: 3,
  name: 'Empadoca & Salgados',
  description: 'O toque salgado perfeito para o seu café.',
  image:
  'https://images.unsplash.com/photo-1626803775151-61d756612fcd?q=80&w=2070&auto=format&fit=crop',
  price: 'R$ 18,00'
},
{
  id: 4,
  name: 'Tortas Finas',
  description: 'Beleza e sabor em cada fatia.',
  image:
  'https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1965&auto=format&fit=crop',
  price: 'R$ 24,00'
}];

export function SignatureSweets() {
  const containerRef = useRef<HTMLDivElement>(null);
  return (
    <section
      id="sweets"
      className="py-24 bg-cream-alt relative overflow-hidden">

      {/* Background Pattern */}
      <div className="absolute inset-0 bg-striped-vertical opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            className="font-pinyon text-5xl md:text-6xl text-rose-gold mb-4"
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}>

            Nossas Assinaturas
          </motion.h2>
          <motion.p
            className="font-cormorant text-xl text-gray-600 max-w-2xl mx-auto"
            initial={{
              opacity: 0
            }}
            whileInView={{
              opacity: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}>

            Os favoritos que conquistaram corações e paladares.
          </motion.p>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          {products.map((product, index) =>
          <motion.div
            key={product.id}
            className="group relative bg-white p-4 rounded-xl shadow-sm hover:shadow-xl transition-all duration-500 ease-out"
            initial={{
              opacity: 0,
              y: 50
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.6,
              delay: index * 0.1
            }}
            whileHover={{
              y: -10,
              rotateY: 5,
              scale: 1.02
            }}>

              <div className="aspect-[4/5] overflow-hidden rounded-lg mb-6 relative">
                <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                  <button className="bg-white text-rose-gold px-6 py-2 rounded-full font-montserrat text-xs font-bold uppercase tracking-wider hover:bg-rose-gold hover:text-white transition-colors">
                    Ver Detalhes
                  </button>
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-cormorant font-bold text-2xl text-gray-800 mb-2 group-hover:text-rose-gold transition-colors">
                  {product.name}
                </h3>
                <p className="font-montserrat text-sm text-gray-500 mb-3 line-clamp-2">
                  {product.description}
                </p>
                <span className="font-pinyon text-2xl text-rose-gold">
                  {product.price}
                </span>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}