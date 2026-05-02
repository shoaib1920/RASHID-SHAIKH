/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/home/Hero';
import Categories from './components/home/Categories';
import FeaturedProducts from './components/home/FeaturedProducts';
import TrustSection from './components/home/TrustSection';
import Testimonials from './components/home/Testimonials';
import WhatsAppButton from './components/common/WhatsAppButton';
import ShopPage from './components/pages/ShopPage';
import CartPage from './components/pages/CartPage';
import AboutPage from './components/pages/AboutPage';
import ContactPage from './components/pages/ContactPage';
import WholesalePage from './components/pages/WholesalePage';
import FAQPage from './components/pages/FAQPage';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-brand-gold selection:text-brand-brown scroll-smooth">
      <Navbar />
      
      <main>
        {/* Newsletter Promo Banner */}
        <section className="bg-brand-brown pt-32 pb-4 text-center md:hidden">
          <p className="text-white text-xs font-bold tracking-widest uppercase px-4">
            New here? Use code <span className="text-brand-gold">RASHID10</span> for 10% OFF! 🎁
          </p>
        </section>

        <section id="hero">
          <Hero />
        </section>

        {/* Global Stats */}
        <section className="py-12 bg-white border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-24">
            <div className="text-center">
              <div className="text-3xl font-serif font-black text-brand-brown italic">25k+</div>
              <div className="text-[10px] font-black uppercase text-brand-gold tracking-widest">Happy Customers</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-black text-brand-brown italic">500+</div>
              <div className="text-[10px] font-black uppercase text-brand-gold tracking-widest">Premium Batches</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-black text-brand-brown italic">24h</div>
              <div className="text-[10px] font-black uppercase text-brand-gold tracking-widest">Average Delivery</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-serif font-black text-brand-brown italic">0%</div>
              <div className="text-[10px] font-black uppercase text-brand-gold tracking-widest">Added Sugar</div>
            </div>
          </div>
        </section>

        <section id="categories">
          <Categories />
        </section>

        <section id="featured">
          <FeaturedProducts />
        </section>

        <section id="wholesale">
          <WholesalePage />
        </section>

        {/* Mid-Banner */}
        <section className="py-20 premium-gradient text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="space-y-6 text-center md:text-left basis-1/2">
              <h2 className="font-serif text-4xl md:text-6xl font-bold italic">Healthy Snacking, <br /><span className="text-brand-gold">Redefined.</span></h2>
              <p className="text-lg text-gray-300 font-medium">Looking for a nutritious alternative to candy? Our dehydrated fruits are the perfect nature-made snack for every occasion.</p>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-10 py-4 bg-brand-gold text-brand-brown rounded-full font-bold text-sm tracking-widest hover:bg-white transition-colors"
              >
                BULK ENQUIRIES
              </button>
            </div>
            <div className="basis-1/2 flex justify-center">
              <motion.div 
                whileHover={{ rotate: -5 }}
                className="relative w-full max-w-sm aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10"
              >
                <img src="https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=1200&q=80" alt="Bulk Orders" className="w-full h-full object-cover" />
              </motion.div>
            </div>
          </div>
        </section>

        <section id="shop">
          <ShopPage />
        </section>

        <section id="about">
          <AboutPage />
        </section>

        <TrustSection />

        <section id="testimonials">
          <Testimonials />
        </section>

        <section id="faq">
          <FAQPage />
        </section>

        <section id="cart-page">
          <CartPage />
        </section>

        <section id="contact">
          <ContactPage />
        </section>

        {/* Newsletter Signup */}
        <section className="py-24 bg-gray-50">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-10">
            <div className="space-y-4">
              <h2 className="font-serif text-4xl md:text-5xl text-brand-brown font-bold italic">Join Rashid's Harvest</h2>
              <p className="text-gray-500 font-medium text-lg italic">Get first access to rare fruit dehydration batches and wellness tips.</p>
            </div>
            <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your best email..." 
                className="flex-grow px-8 py-5 bg-white border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all font-medium"
              />
              <button className="px-10 py-5 bg-brand-brown text-brand-gold rounded-full font-bold tracking-widest hover:bg-brand-copper hover:text-white transition-all shadow-xl shadow-brand-brown/10">
                SUBSCRIBE
              </button>
            </form>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">NATURE'S PROMISE: NO SPAM, JUST QUALITY.</p>
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppButton />
    </div>
  );
}
