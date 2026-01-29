import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
const testimonials = [
{
  id: 1,
  text: 'Um doce mais lindo que o outro! Parece que estamos numa casa de boneca.',
  author: 'Beatriz Aguiar',
  role: 'Cliente Verificada'
},
{
  id: 2,
  text: 'A melhor confeitaria que fui na minha vida. Impecável!',
  author: 'Pedro Neto',
  role: 'Cliente Verificado'
},
{
  id: 3,
  text: 'O bolo mais fofinho que já comi. Experiência incrível.',
  author: 'Maria Fernanda Sousa',
  role: 'Cliente Verificada'
}];

export function Testimonials() {
  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-pinyon text-5xl text-rose-gold mb-4">
            Momentos Mágicos
          </h2>
          <p className="font-montserrat text-sm text-gray-500 uppercase tracking-widest">
            O que dizem nossos clientes
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) =>
          <motion.div
            key={testimonial.id}
            className="bg-white p-8 rounded-2xl shadow-sm border border-rose-gold/10 relative"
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
              delay: index * 0.2
            }}
            whileHover={{
              y: -10,
              boxShadow:
              '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
            }}>

              <div className="flex gap-1 text-gold mb-6">
                {[...Array(5)].map((_, i) =>
              <Star key={i} size={16} fill="currentColor" />
              )}
              </div>
              <p className="font-cormorant text-xl text-gray-700 italic mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-millennial-pink flex items-center justify-center font-pinyon text-xl text-rose-gold">
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <h4 className="font-montserrat font-bold text-sm text-gray-800">
                    {testimonial.author}
                  </h4>
                  <span className="text-xs text-gray-500 font-montserrat">
                    {testimonial.role}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}