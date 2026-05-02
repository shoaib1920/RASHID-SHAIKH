import { ShieldCheck, Truck, Clock, Award } from 'lucide-react';
import { motion } from 'motion/react';

export default function TrustSection() {
  const items = [
    {
      icon: <Award className="w-10 h-10" />,
      title: "Premium Quality",
      desc: "Hand-picked from the finest sources worldwide."
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Same-Day Delivery",
      desc: "Get your order in Karachi within hours of ordering."
    },
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Money-Back Guarantee",
      desc: "Not satisfied? We'll make it right or refund you."
    },
    {
      icon: <Clock className="w-10 h-10" />,
      title: "24/7 Support",
      desc: "Dedicated support team for all your queries."
    }
  ];

  return (
    <section className="py-24 bg-brand-brown text-white relative overflow-hidden">
      {/* Decorative pattern */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
        backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {items.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center space-y-6 group"
            >
              <div className="p-5 bg-white/5 rounded-3xl text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-brown transition-all duration-300 transform group-hover:-translate-y-2">
                {item.icon}
              </div>
              <div className="space-y-3">
                <h3 className="font-bold text-lg uppercase tracking-widest">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-[200px] mx-auto font-medium">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
