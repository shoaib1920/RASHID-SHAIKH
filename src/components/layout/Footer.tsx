import { Instagram, Facebook, Youtube, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <h2 className="font-serif text-2xl font-bold tracking-tight">
              RASHID <span className="text-brand-gold">SHEIKH</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Crafting premium dehydrated fruits since 1995. We bring you the concentrated essence of nature's finest harvests, processed with artisanal care.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-brand-gold transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-brand-gold uppercase tracking-wider">Explore</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-medium">
              <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#featured" className="hover:text-white transition-colors">Artisanal Shop</a></li>
              <li><a href="#categories" className="hover:text-white transition-colors">Fruit Index</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Bulk Inquiries</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Quality Standards</a></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-brand-gold uppercase tracking-wider">Marketplace</h3>
            <ul className="space-y-4 text-sm text-gray-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Dehydrated Mango</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Tropical Rings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Citrus Chips</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Berry Infusions</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artisanal Gifts</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg mb-6 text-brand-gold uppercase tracking-wider">The Store</h3>
            <ul className="space-y-5 text-sm text-gray-400 font-medium">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-brand-gold flex-shrink-0" />
                <span>Shop #4, Empress Market, Saddar, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-brand-gold flex-shrink-0" />
                <span>+92 300 0000000</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-brand-gold flex-shrink-0" />
                <span>hello@rashidsheikh.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs text-gray-500 font-medium">
            © 2025 Rashid Sheikh Artisanal Specialties. Purely Dehydrated.
          </p>
          <div className="flex items-center space-x-6">
            <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" className="h-6 grayscale opacity-50" />
            <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" className="h-6 grayscale opacity-50" />
            <img src="https://img.icons8.com/color/48/000000/amex.png" alt="Amex" className="h-6 grayscale opacity-50" />
          </div>
        </div>
      </div>
    </footer>
  );
}
