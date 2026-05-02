import { useCart } from '../../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-6">
        <div className="p-8 bg-gray-50 rounded-full text-gray-300">
          <ShoppingBag size={80} />
        </div>
        <div className="space-y-2">
          <h2 className="font-serif text-3xl font-bold text-brand-brown">Your cart is empty</h2>
          <p className="text-gray-500 font-medium">Looks like you haven't added any dehydrated delicacies yet.</p>
        </div>
        <button 
          onClick={() => document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' })}
          className="px-10 py-4 bg-brand-brown text-brand-gold rounded-full font-bold tracking-widest hover:bg-brand-copper transition-colors"
        >
          START SHOPPING
        </button>
      </div>
    );
  }

  return (
    <div id="cart-page" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="flex-grow space-y-8">
            <div className="flex items-center justify-between border-b border-gray-100 pb-6">
              <h2 className="font-serif text-3xl font-bold text-brand-brown">Shopping Cart ({cart.length})</h2>
              <button onClick={clearCart} className="text-sm font-bold text-red-500 hover:text-red-700 uppercase tracking-widest">Clear All</button>
            </div>

            <div className="divide-y divide-gray-100">
              {cart.map((item) => (
                <div key={item.id} className="py-6 flex gap-6 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 rounded-2xl overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between py-1">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-bold text-lg text-brand-brown">{item.name}</h3>
                        <p className="text-xs font-bold text-brand-gold uppercase tracking-widest">{item.category}</p>
                      </div>
                      <p className="font-bold text-brand-brown">Rs. {item.price * item.quantity}</p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-gray-200 rounded-xl px-2 py-1 space-x-4">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:text-brand-gold transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:text-brand-gold transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:w-96 space-y-8">
            <div className="bg-gray-50 p-8 rounded-[2.5rem] space-y-6">
              <h3 className="font-bold text-xl text-brand-brown uppercase tracking-widest">Order Summary</h3>
              
              <div className="space-y-4 pt-4">
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="text-brand-brown">Rs. {cartTotal}</span>
                </div>
                <div className="flex justify-between text-sm font-medium">
                  <span className="text-gray-500">Shipping</span>
                  <span className="text-brand-green font-bold">{cartTotal > 10000 ? 'FREE' : 'Rs. 250'}</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between items-end">
                  <span className="font-bold text-brand-brown uppercase tracking-widest">Total</span>
                  <div className="text-right">
                    <p className="text-2xl font-black text-brand-brown">Rs. {cartTotal > 10000 ? cartTotal : cartTotal + 250}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">VAT Included</p>
                  </div>
                </div>
              </div>

              <button className="w-full py-5 bg-brand-brown text-brand-gold rounded-full font-bold text-lg flex items-center justify-center space-x-3 hover:bg-brand-copper hover:text-white transition-all shadow-xl shadow-brand-brown/10">
                <span>CHECKOUT NOW</span>
                <ArrowRight size={20} />
              </button>

              <div className="pt-4 flex items-center justify-center space-x-2">
                <div className="h-2 w-2 bg-brand-green rounded-full animate-pulse" />
                <span className="text-xs font-bold text-brand-green uppercase tracking-widest">Secure SSL Encryption</span>
              </div>
            </div>

            <div className="flex items-center justify-center space-x-6 opacity-30 grayscale">
              <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" className="h-6" />
              <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" className="h-6" />
              <img src="https://img.icons8.com/color/48/000000/amex.png" alt="Amex" className="h-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
