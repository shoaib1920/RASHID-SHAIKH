import { CATEGORIES } from '../../constants';
import { motion } from 'motion/react';

export default function Categories() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h4 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Curated Selection</h4>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-brown font-bold italic">Shop by Category</h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {CATEGORIES.map((category, index) => (
            <motion.a 
              key={category.id}
              href="#shop"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="space-y-4 text-center">
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg border-2 border-white group-hover:border-brand-gold transition-all duration-300">
                  <img 
                    src={category.image} 
                    alt={category.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-black/20 transition-colors" />
                </div>
                <h3 className="font-bold text-sm text-brand-brown uppercase tracking-wider group-hover:text-brand-gold transition-colors leading-tight">
                  {category.name}
                </h3>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
