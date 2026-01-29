import React, { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Menu, X, ShoppingBag } from 'lucide-react';
export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);
  const navLinks = [
  {
    name: 'Início',
    href: '#'
  },
  {
    name: 'Doces',
    href: '#sweets'
  },
  {
    name: 'Experiência',
    href: '#experience'
  },
  {
    name: 'Presentes',
    href: '#gifting'
  },
  {
    name: 'Contato',
    href: '#footer'
  }];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-6'}`}
      initial={{
        y: -100
      }}
      animate={{
        y: 0
      }}
      transition={{
        duration: 0.5
      }}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <a href="#" className="flex flex-col items-center group">
              <span
                className={`font-pinyon text-2xl md:text-3xl transition-colors ${isScrolled ? 'text-rose-gold' : 'text-rose-gold drop-shadow-md'}`}>

                Priscilla Diniz
              </span>
              <span className="text-[10px] tracking-[0.2em] font-montserrat uppercase text-gray-600">
                Confeitaria
              </span>
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) =>
            <a
              key={link.name}
              href={link.href}
              className="font-montserrat text-sm font-medium text-gray-700 hover:text-rose-gold transition-colors tracking-wide relative group">

                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-gold transition-all duration-300 group-hover:w-full" />
              </a>
            )}
            <button className="bg-rose-gold text-white px-6 py-2 rounded-full font-montserrat text-sm font-medium hover:bg-millennial-pink-dark transition-colors shadow-md flex items-center gap-2">
              <ShoppingBag size={16} />
              <span>Delivery</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-rose-gold transition-colors p-2">

              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <motion.div
        className={`md:hidden fixed inset-0 bg-cream z-40 flex flex-col items-center justify-center space-y-8 ${isMobileMenuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: isMobileMenuOpen ? 1 : 0
        }}
        transition={{
          duration: 0.3
        }}>

        {navLinks.map((link) =>
        <a
          key={link.name}
          href={link.href}
          onClick={() => setIsMobileMenuOpen(false)}
          className="font-pinyon text-4xl text-gray-800 hover:text-rose-gold transition-colors">

            {link.name}
          </a>
        )}
        <button className="mt-8 bg-rose-gold text-white px-8 py-3 rounded-full font-montserrat font-medium shadow-lg">
          Pedir Agora
        </button>
      </motion.div>
    </motion.nav>);

}