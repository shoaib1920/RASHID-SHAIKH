import { BEST_SELLERS } from '../../constants';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { useCart } from '../../context/CartContext';
import { Product } from '../../types';

export default function FeaturedProducts() {
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <h4 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Small Batch Selection</h4>
            <h2 className="font-serif text-4xl md:text-5xl text-brand-brown font-bold italic">Bestselling Dehydrated Range</h2>
          </div>
          <button className="text-brand-brown font-bold uppercase tracking-widest text-sm border-b-2 border-brand-gold pb-1 hover:text-brand-gold hover:border-brand-brown transition-all">
            VIEW ALL PRODUCTS
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {BEST_SELLERS.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative flex flex-col bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100"
            >
              {/* Product Image */}
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-50">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isBestSeller && (
                    <span className="px-3 py-1 bg-brand-gold text-brand-brown text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">Popular</span>
                  )}
                  {product.isNew && (
                    <span className="px-3 py-1 bg-brand-brown text-brand-gold text-[10px] font-black uppercase tracking-widest rounded-full shadow-lg">New Harvest</span>
                  )}
                </div>

                {/* Quick Actions */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <button className="p-3 bg-white text-brand-brown rounded-full hover:bg-brand-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                    <Eye size={20} />
                  </button>
                  <button className="p-3 bg-white text-brand-brown rounded-full hover:bg-brand-gold hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-75">
                    <Heart size={20} />
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6 space-y-4 flex-grow flex flex-col">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={12} 
                      className={`${i < Math.floor(product.rating) ? 'fill-brand-gold text-brand-gold' : 'text-gray-200'}`} 
                    />
                  ))}
                  <span className="text-[10px] text-gray-400 font-bold ml-1">({product.reviews})</span>
                </div>

                <h3 className="font-display font-semibold text-lg text-brand-brown group-hover:text-brand-gold transition-colors line-clamp-2 min-h-[3.5rem]">
                  {product.name}
                </h3>

                <div className="mt-auto pt-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    {product.originalPrice && (
                      <span className="text-xs text-gray-400 line-through font-medium">Rs. {product.originalPrice}</span>
                    )}
                    <span className="text-xl font-bold text-brand-brown">Rs. {product.price}</span>
                  </div>
                  
                  <button 
                    onClick={() => handleAddToCart(product)}
                    className="p-4 bg-gray-50 text-brand-brown rounded-2xl group-hover:bg-brand-brown group-hover:text-brand-gold transition-all duration-300 transform active:scale-95"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
