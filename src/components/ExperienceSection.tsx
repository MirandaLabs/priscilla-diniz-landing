import React from 'react';
import { motion } from 'framer-motion';
export function ExperienceSection() {
  return (
    <section id="experience" className="py-0 bg-white overflow-hidden">
      <div className="flex flex-col lg:flex-row min-h-[80vh]">
        {/* Left Content */}
        <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center relative bg-striped">
          <motion.div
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

            <span className="text-rose-gold font-montserrat text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
              O Ambiente
            </span>
            <h2 className="font-pinyon text-5xl md:text-7xl text-gray-800 mb-8 leading-tight">
              Mais que uma Confeitaria, uma{' '}
              <span className="text-rose-gold">Casa de Bonecas</span>.
            </h2>
            <p className="font-cormorant text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
              Um refúgio visualmente deslumbrante na Pituba e Shopping da Bahia.
              O cenário perfeito para celebrar a vida, reunir amigas ou
              simplesmente tomar um café inesquecível.
            </p>
            <div className="flex gap-4">
              <button className="text-rose-gold border-b border-rose-gold pb-1 font-montserrat text-sm font-medium hover:text-millennial-pink-dark transition-colors">
                CONHECER A LOJA PITUBA
              </button>
              <button className="text-rose-gold border-b border-rose-gold pb-1 font-montserrat text-sm font-medium hover:text-millennial-pink-dark transition-colors">
                CONHECER O SHOPPING
              </button>
            </div>
          </motion.div>
        </div>

        {/* Right Images */}
        <div className="lg:w-1/2 relative min-h-[50vh] lg:min-h-auto">
          <div className="absolute inset-0 grid grid-cols-2">
            <motion.div
              className="h-full bg-cover bg-center"
              style={{
                backgroundImage:
                'url("https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1947&auto=format&fit=crop")'
              }}
              initial={{
                opacity: 0,
                scale: 1.1
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 1.2
              }} />

            <motion.div
              className="h-full bg-cover bg-center mt-12 lg:mt-24"
              style={{
                backgroundImage:
                'url("https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop")'
              }}
              initial={{
                opacity: 0,
                scale: 1.1
              }}
              whileInView={{
                opacity: 1,
                scale: 1
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 1.2,
                delay: 0.2
              }} />

          </div>

          {/* Decorative Overlay */}
          <div className="absolute inset-0 pointer-events-none border-[20px] border-white/50 z-10" />
        </div>
      </div>
    </section>);

}