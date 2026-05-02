import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X, Phone, Heart, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { cartCount } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Promo Bar */}
      <div className="bg-brand-brown text-brand-gold py-2 px-4 text-center text-xs md:text-sm font-medium tracking-wide">
        PREMIUM DEHYDRATED FRUITS | ARTISANAL QUALITY | FREE SHIPPING ABOVE RS. 10,000
      </div>

      {/* Main Nav */}
      <div className={`transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
          {/* Mobile Menu Toggle */}
          <button 
            id="mobile-menu-btn"
            className="md:hidden p-2 text-brand-brown"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={24} />
          </button>

          {/* Logo */}
          <div className="flex flex-col items-center md:items-start cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <h1 id="brand-logo" className="font-serif text-xl md:text-2xl font-bold tracking-tight text-brand-brown">
              RASHID <span className="text-brand-gold">SHEIKH</span>
            </h1>
            <span className="hidden md:block text-[10px] uppercase font-bold tracking-[0.2em] text-brand-copper">Dehydrated Fruits Specialist</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 text-sm font-semibold uppercase tracking-widest text-brand-brown">
            <a href="#hero" className="hover:text-brand-gold transition-colors">Home</a>
            <a href="#featured" className="hover:text-brand-gold transition-colors">Shop</a>
            <a href="#categories" className="hover:text-brand-gold transition-colors">Categories</a>
            <a href="#wholesale" className="hover:text-brand-gold transition-colors">Wholesale</a>
            <a href="#faq" className="hover:text-brand-gold transition-colors">FAQ</a>
            <a href="#about" className="hover:text-brand-gold transition-colors">About</a>
            <a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-2 md:space-x-5 text-brand-brown">
            <button id="search-btn" className="p-2 hover:text-brand-gold transition-colors">
              <Search size={22} />
            </button>
            <button id="account-btn" className="hidden sm:block p-2 hover:text-brand-gold transition-colors">
              <User size={22} />
            </button>
            <button id="wishlist-btn" className="hidden sm:block p-2 hover:text-brand-gold transition-colors">
              <Heart size={22} />
            </button>
            <button id="cart-btn" className="p-2 relative hover:text-brand-gold transition-colors" onClick={() => document.getElementById('cart-page')?.scrollIntoView({ behavior: 'smooth' })}>
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-gold text-brand-brown text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60] md:hidden"
          >
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-[80%] max-w-sm h-full bg-white shadow-2xl relative p-8"
            >
              <button 
                id="close-menu-btn"
                className="absolute top-6 right-6 text-brand-brown"
                onClick={() => setIsMenuOpen(false)}
              >
                <X size={28} />
              </button>

              <div className="mt-12 space-y-8">
                <nav className="flex flex-col space-y-6 text-lg font-bold text-brand-brown">
                  <a href="#hero" onClick={() => setIsMenuOpen(false)}>Home</a>
                  <a href="#featured" onClick={() => setIsMenuOpen(false)}>Shop</a>
                  <a href="#categories" onClick={() => setIsMenuOpen(false)}>Categories</a>
                  <a href="#wholesale" onClick={() => setIsMenuOpen(false)}>Wholesale</a>
                  <a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a>
                  <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
                  <a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a>
                </nav>

                <div className="pt-8 border-t border-gray-100 flex flex-col space-y-4">
                  <a href="tel:+923000000000" className="flex items-center space-x-3 text-brand-brown">
                    <Phone size={20} className="text-brand-gold" />
                    <span>Contact Support</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
