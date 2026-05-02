import { useState } from 'react';
import { BEST_SELLERS, CATEGORIES } from '../../constants';
import { ShoppingCart, Star, Filter, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../../context/CartContext';
import { Product } from '../../types';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const { addToCart } = useCart();

  const filteredProducts = selectedCategory === 'all' 
    ? BEST_SELLERS 
    : BEST_SELLERS.filter(p => p.category === selectedCategory);

  return (
    <div id="shop" className="py-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h1 className="font-serif text-4xl md:text-5xl text-brand-brown font-bold italic">The Artisanal Shop</h1>
            <p className="text-gray-500 font-medium tracking-wide">Explore our curated collection of nature's finest dehydrated fruits.</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 bg-gray-50 p-1 rounded-full border border-gray-100">
              <button 
                onClick={() => setSelectedCategory('all')}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === 'all' ? 'bg-brand-brown text-brand-gold shadow-md' : 'text-gray-400 hover:text-brand-brown'}`}
              >
                All
              </button>
              {CATEGORIES.slice(0, 3).map((cat) => (
                <button 
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${selectedCategory === cat.slug ? 'bg-brand-brown text-brand-gold shadow-md' : 'text-gray-400 hover:text-brand-brown'}`}
                >
                  {cat.name.split(' ')[1] || cat.name}
                </button>
              ))}
            </div>
            
            <button 
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center space-x-2 px-6 py-3 bg-brand-gold/10 text-brand-copper rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-gold/20 transition-all border border-brand-gold/20"
            >
              <Filter size={16} />
              <span>Filter</span>
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
          <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Showing <span className="text-brand-brown">{filteredProducts.length}</span> individual items
          </div>
          <div className="flex items-center space-x-2 text-xs font-bold text-brand-brown uppercase tracking-widest cursor-pointer group">
            <span>Sort By: Popularity</span>
            <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => (
              <motion.div 
                key={product.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/5] relative overflow-hidden bg-gray-50">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <button 
                    onClick={() => addToCart(product)}
                    className="absolute bottom-4 right-4 p-4 bg-white text-brand-brown rounded-2xl shadow-xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-brown hover:text-brand-gold"
                  >
                    <ShoppingCart size={20} />
                  </button>
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={10} className={`${i < Math.floor(product.rating) ? 'fill-brand-gold text-brand-gold' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <h3 className="font-bold text-brand-brown group-hover:text-brand-gold transition-colors">{product.name}</h3>
                  <p className="text-lg font-black text-brand-brown">Rs. {product.price}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-gray-400 font-medium italic">No products found for this category.</p>
          </div>
        )}
      </div>

      {/* Filter Sidebar Drawer */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-black/40 z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[101] shadow-2xl p-10 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-12">
                <h3 className="font-serif text-3xl font-bold text-brand-brown">Filters</h3>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-10">
                <div className="space-y-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">By Category</h4>
                  <div className="flex flex-col space-y-3">
                    <button 
                      onClick={() => { setSelectedCategory('all'); setIsFilterOpen(false); }}
                      className={`text-left font-bold transition-colors ${selectedCategory === 'all' ? 'text-brand-brown' : 'text-gray-400 hover:text-brand-brown'}`}
                    >
                      All Collections
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button 
                        key={cat.id}
                        onClick={() => { setSelectedCategory(cat.slug); setIsFilterOpen(false); }}
                        className={`text-left font-bold transition-colors ${selectedCategory === cat.slug ? 'text-brand-brown' : 'text-gray-400 hover:text-brand-brown'}`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Price Range</h4>
                  <div className="space-y-4">
                    <input type="range" className="w-full accent-brand-gold" />
                    <div className="flex justify-between text-xs font-bold text-gray-400 uppercase">
                      <span>Rs. 0</span>
                      <span>Rs. 5,000+</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full py-5 bg-brand-brown text-brand-gold rounded-full font-bold tracking-widest shadow-xl shadow-brand-brown/10 hover:bg-brand-copper transition-all"
                >
                  APPLY FILTERS
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
