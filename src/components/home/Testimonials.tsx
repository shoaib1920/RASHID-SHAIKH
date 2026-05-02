import { TESTIMONIALS } from '../../constants';
import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';

export default function Testimonials() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-20">
          <h4 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Testimonials</h4>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-brown font-bold italic">The Bombay Experience</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div 
              key={testimonial.id}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-10 rounded-[3rem] shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-50 flex flex-col items-center text-center space-y-6 relative"
            >
              <div className="absolute top-8 left-8 text-brand-gold/10">
                <Quote size={80} />
              </div>
              
              <div className="flex gap-1 relative z-10">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-gold text-brand-gold" />
                ))}
              </div>
              
              <p className="text-gray-600 font-medium leading-relaxed italic relative z-10">
                "{testimonial.content}"
              </p>
              
              <div className="pt-6 border-t border-gray-100 w-full relative z-10">
                <h4 className="text-brand-brown font-bold text-lg uppercase tracking-wider">{testimonial.name}</h4>
                <p className="text-brand-copper font-bold text-[10px] uppercase tracking-widest">{testimonial.location}</p>
                <div className="mt-2 text-[10px] text-gray-400 font-medium px-3 py-1 bg-gray-50 rounded-full inline-block">
                  Verified Order: {testimonial.product}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
