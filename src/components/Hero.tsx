import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-cream">
      {/* Background Image/Video Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-cream/30 via-transparent to-cream/90 z-10" />
        <img
          src="https://images.unsplash.com/photo-1550617931-e17a7b70dce2?q=80&w=2070&auto=format&fit=crop"
          alt="Confeitaria Interior"
          className="w-full h-full object-cover object-center opacity-90" />

      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 1,
            delay: 0.2
          }}>

          <span className="inline-block py-1 px-3 rounded-full bg-white/80 backdrop-blur-sm border border-rose-gold/30 text-rose-gold font-montserrat text-xs font-bold tracking-widest uppercase mb-6">
            Desde 2012
          </span>
        </motion.div>

        <motion.h1
          className="font-pinyon text-6xl md:text-8xl lg:text-9xl text-gray-800 mb-6 drop-shadow-sm"
          initial={{
            opacity: 0,
            scale: 0.9
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          transition={{
            duration: 1.2,
            ease: 'easeOut'
          }}>

          Um Mundo de <br className="hidden md:block" />
          <span className="text-rose-gold">Doçura</span> e Delicadeza
        </motion.h1>

        <motion.p
          className="font-cormorant text-xl md:text-2xl text-gray-700 max-w-2xl mb-10 leading-relaxed"
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 1,
            delay: 0.6
          }}>

          Permita-se viver a magia. Doces que encantam os olhos e derretem na
          boca, em um ambiente que parece um sonho.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.8
          }}>

          <button className="px-8 py-4 bg-gradient-to-r from-rose-gold to-millennial-pink-dark text-white rounded-full font-montserrat font-semibold tracking-wide shadow-lg shadow-rose-gold/30 hover:shadow-xl hover:scale-105 transition-all duration-300 bg-[length:10px_10px] bg-repeat">
            PEDIR NO DELIVERY
          </button>
          <button className="px-8 py-4 bg-transparent border-2 border-rose-gold text-rose-gold rounded-full font-montserrat font-semibold tracking-wide hover:bg-rose-gold hover:text-white transition-all duration-300">
            RESERVAR MESA
          </button>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-rose-gold"
        animate={{
          y: [0, 10, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity
        }}>

        <ChevronDown size={32} />
      </motion.div>

      {/* Decorative floating elements */}
      <motion.div
        className="absolute top-1/4 left-[10%] w-16 h-16 rounded-full bg-millennial-pink/20 blur-xl z-10"
        animate={{
          y: [0, -20, 0],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{
          duration: 5,
          repeat: Infinity
        }} />

      <motion.div
        className="absolute bottom-1/3 right-[15%] w-24 h-24 rounded-full bg-gold/10 blur-xl z-10"
        animate={{
          y: [0, 30, 0],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 7,
          repeat: Infinity
        }} />

    </section>);

}