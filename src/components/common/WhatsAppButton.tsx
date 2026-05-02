import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppButton() {
  return (
    <motion.a
      id="whatsapp-fab"
      href="https://wa.me/923000000000"
      target="_blank"
      rel="noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-8 right-8 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl flex items-center justify-center overflow-hidden hover:shadow-[#25D366]/40 transition-all duration-300 group"
    >
      <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors" />
      <MessageCircle size={32} className="relative z-10" />
      
      {/* Tooltip */}
      <div className="absolute right-full mr-4 bg-white text-brand-brown px-4 py-2 rounded-xl text-sm font-bold shadow-xl border border-gray-100 opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap">
        Chat with us! 👋
      </div>
    </motion.a>
  );
}
