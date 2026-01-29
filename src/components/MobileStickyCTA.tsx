import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
export function MobileStickyCTA() {
  return (
    <motion.div
      className="fixed bottom-4 left-4 right-4 z-40 md:hidden"
      initial={{
        y: 100,
        opacity: 0
      }}
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        delay: 1,
        duration: 0.5
      }}>

      <a
        href="#"
        className="flex items-center justify-center w-full bg-gradient-to-r from-rose-gold to-millennial-pink-dark text-white py-4 rounded-full shadow-lg shadow-rose-gold/30 font-montserrat font-bold text-sm tracking-wide">

        <ShoppingBag className="mr-2 h-5 w-5" />
        PEDIR NO DELIVERY
      </a>
    </motion.div>);

}