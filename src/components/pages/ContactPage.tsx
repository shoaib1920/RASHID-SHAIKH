import { Mail, Phone, MapPin, Send, Instagram, Facebook } from 'lucide-react';
import { motion } from 'motion/react';

export default function ContactPage() {
  return (
    <section id="contact" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <h4 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Reach Out</h4>
              <h2 className="font-serif text-4xl md:text-6xl text-brand-brown font-bold italic">Contact Rashid Sheikh.</h2>
              <p className="text-gray-500 font-medium text-lg">
                Have questions about our dehydration process or bulk orders? Our team is here to help you experience the best of nature.
              </p>
            </div>

            <div className="space-y-8">
              {[
                { icon: <Phone size={24} />, title: "Call Us", content: "+92 300 0000000", sub: "Mon-Sat, 9AM-8PM" },
                { icon: <Mail size={24} />, title: "Email", content: "hello@rashidsheikh.com", sub: "Response within 24h" },
                { icon: <MapPin size={24} />, title: "Headquarters", content: "Empress Market, Saddar, Karachi", sub: "Visit our local outlet" }
              ].map((item, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="w-14 h-14 bg-white rounded-2xl shadow-sm flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-brown uppercase tracking-widest text-sm">{item.title}</h3>
                    <p className="text-lg font-serif font-bold text-brand-brown">{item.content}</p>
                    <p className="text-xs text-gray-400 font-medium">{item.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-8 border-t border-gray-200">
              <h3 className="font-bold text-xs uppercase tracking-widest text-gray-400 mb-6">Follow Our Harvest</h3>
              <div className="flex space-x-4">
                <a href="#" className="p-4 bg-white rounded-full text-brand-brown hover:bg-brand-gold hover:text-white transition-all shadow-sm">
                  <Instagram size={24} />
                </a>
                <a href="#" className="p-4 bg-white rounded-full text-brand-brown hover:bg-brand-gold hover:text-white transition-all shadow-sm">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-12 rounded-[3rem] shadow-2xl space-y-8"
          >
            <h3 className="font-serif text-3xl font-bold text-brand-brown">Send a Message</h3>
            
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Full Name</label>
                  <input type="text" placeholder="Rashid Sheikh" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none transition-all font-medium" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
                  <input type="email" placeholder="hello@example.com" className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none transition-all font-medium" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Subject</label>
                <select className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none transition-all font-medium appearance-none">
                  <option>General Inquiry</option>
                  <option>Bulk/Corporate Orders</option>
                  <option>Product Information</option>
                  <option>Feedback</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400 ml-1">Message</label>
                <textarea rows={5} placeholder="Tell us what you're thinking..." className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-brand-gold outline-none transition-all font-medium resize-none" />
              </div>

              <button className="w-full py-5 bg-brand-brown text-brand-gold rounded-2xl font-bold tracking-widest hover:bg-brand-copper hover:text-white transition-all shadow-xl shadow-brand-brown/10 flex items-center justify-center space-x-3">
                <Send size={20} />
                <span>SEND MESSAGE</span>
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
