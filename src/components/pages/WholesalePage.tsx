import { motion } from 'motion/react';
import { Truck, PackagePlus, Layers, Sparkles } from 'lucide-react';

const wholesaleBenefits = [
  {
    icon: <PackagePlus size={28} className="text-brand-brown" />,
    title: 'Customized Bulk Packs',
    description: 'Choose tailored combinations and packaging for corporate gifts, events, and retail shelves.'
  },
  {
    icon: <Truck size={28} className="text-brand-brown" />,
    title: 'Fast Nationwide Dispatch',
    description: 'Same-day pickup from Karachi and premium freight for all major cities across Pakistan.'
  },
  {
    icon: <Layers size={28} className="text-brand-brown" />,
    title: 'Flexible Minimums',
    description: 'Bulk orders start at just 20kg with tiered pricing for restaurants, cafés, and retailers.'
  },
  {
    icon: <Sparkles size={28} className="text-brand-brown" />,
    title: 'Premium Quality Assurance',
    description: 'Every lot undergoes strict quality testing so your customers receive perfect flavor and texture.'
  }
];

export default function WholesalePage() {
  return (
    <div className="py-24 bg-brand-gold/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(212,175,55,0.2),_transparent_35%)] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <span className="text-xs uppercase tracking-[0.4em] text-brand-brown font-bold">Wholesale & Corporate</span>
            <h2 className="font-serif text-5xl md:text-6xl text-brand-brown font-bold italic">Bulk orders built for premium brands.</h2>
            <p className="text-gray-700 max-w-xl text-lg font-medium leading-relaxed">
              Scale your business with hand-crafted dehydrated fruit and snack mixes. From boutique cafés to luxury hospitality brands, our premium wholesale solutions deliver consistency, speed, and unmatched natural flavor.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-10 py-4 bg-brand-brown text-brand-gold rounded-full font-bold uppercase tracking-widest hover:bg-brand-copper transition-all">
                Request a Quote
              </button>
              <button className="px-10 py-4 border-2 border-brand-brown text-brand-brown rounded-full font-bold uppercase tracking-widest hover:bg-brand-brown hover:text-white transition-all">
                View Pricing
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            {wholesaleBenefits.map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-[3rem] p-8 shadow-2xl border border-gray-100"
              >
                <div className="w-16 h-16 bg-brand-gold rounded-3xl flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="font-bold text-2xl text-brand-brown mb-3">{benefit.title}</h3>
                <p className="text-gray-600 font-medium leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
