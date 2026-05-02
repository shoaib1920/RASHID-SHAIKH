import { ArrowRight, Star, ShieldCheck, Truck, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-gold/5 skew-x-12 transform origin-top-right -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-6 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/20 text-brand-copper font-bold text-xs uppercase tracking-widest"
              >
                <Star size={14} className="fill-brand-gold text-brand-gold" />
                <span>Rashid Sheikh | Artisanal Dehydration</span>
              </motion.div>
              
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-brand-brown font-bold italic lg:-ml-1">
                Pure Essence of Fruit, <br />
                <span className="text-brand-gold italic">Dehydrated.</span>
              </h1>
              
              <p className="text-gray-600 text-lg md:text-xl max-w-xl font-medium leading-relaxed">
                Experience nature's candy. Our artisanal dehydration process preserves 100% of the nutrients and intensifies every flavor. No added sugar, just pure fruit.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <button 
                id="hero-cta-shop" 
                onClick={() => scrollTo('featured')}
                className="w-full sm:w-auto px-10 py-5 bg-brand-brown text-brand-gold rounded-full font-bold text-lg hover:bg-brand-copper hover:text-white transition-all duration-300 shadow-xl shadow-brand-brown/20 flex items-center justify-center space-x-3 group"
              >
                <span>EXPLORE SHOP</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                id="hero-cta-gift" 
                onClick={() => scrollTo('categories')}
                className="w-full sm:w-auto px-10 py-5 border-2 border-brand-brown text-brand-brown rounded-full font-bold text-lg hover:bg-brand-brown hover:text-white transition-all duration-300"
              >
                CATEGORIES
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              <div className="flex items-center space-x-3">
                <Truck className="text-brand-gold" size={24} />
                <span className="text-xs font-bold text-brand-brown uppercase tracking-wider">Fast <br />Nationwide</span>
              </div>
              <div className="flex items-center space-x-3">
                <ShieldCheck className="text-brand-gold" size={24} />
                <span className="text-xs font-bold text-brand-brown uppercase tracking-wider">Lab Tested <br />Purity</span>
              </div>
              <div className="hidden md:flex items-center space-x-3">
                <Clock className="text-brand-gold" size={24} />
                <span className="text-xs font-bold text-brand-brown uppercase tracking-wider">Customer <br />First Care</span>
              </div>
            </div>
          </motion.div>

          {/* Image Showcase */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80" 
                alt="Artisanal Dehydrated Mango" 
                className="w-full h-auto aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 text-white">
                <div className="text-sm font-bold uppercase tracking-widest mb-1 text-brand-gold">Seasonal Special</div>
                <h3 className="font-serif text-3xl font-bold italic">Sindhri Mango Slices</h3>
              </div>
            </div>
            
            {/* Floating Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 z-20 bg-white p-6 rounded-2xl shadow-2xl space-y-4 hidden md:block border border-gray-100"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brand-gold/10 rounded-full flex items-center justify-center">
                  <Star size={24} className="fill-brand-gold text-brand-gold" />
                </div>
                <div>
                  <div className="text-sm font-bold text-brand-brown">Premium Tier</div>
                  <div className="text-xs text-gray-400">Award-winning quality</div>
                </div>
              </div>
              <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                <div className="h-full w-[100%] bg-brand-gold" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
