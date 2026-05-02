import { motion } from 'motion/react';
import { Award, Leaf, Zap, ShieldCheck } from 'lucide-react';

export default function AboutPage() {
  const highlights = [
    { icon: <Leaf className="text-brand-green" />, title: "100% Natural", text: "We use zero preservatives, chemicals, or artificial sweeteners. Just the pure fruit." },
    { icon: <Zap className="text-brand-gold" />, title: "Nutrient Dense", text: "Our low-temperature dehydration preserves vital vitamins and minerals." },
    { icon: <ShieldCheck className="text-brand-copper" />, title: "Quality Tested", text: "Every batch is lab-tested for purity and microbial safety." },
    { icon: <Award className="text-brand-brown" />, title: "Artisanal Approach", text: "Hand-selected fruits, sliced by master craftsmen for the perfect bite." }
  ];

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative z-10 border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800" 
                alt="Rashid Sheikh Craftsmanship" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-gold/10 rounded-full blur-3xl -z-10" />
            <div className="absolute top-10 -left-10 w-48 h-48 bg-brand-brown/5 rounded-full blur-2xl -z-10" />
            
            <div className="absolute -bottom-6 -left-6 bg-brand-brown text-brand-gold p-8 rounded-3xl shadow-2xl hidden md:block">
              <div className="text-4xl font-serif font-black italic">25+</div>
              <div className="text-xs font-bold uppercase tracking-widest">Years of Expertise</div>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div className="space-y-6">
              <h4 className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs">Our Heritage</h4>
              <h2 className="font-serif text-4xl md:text-6xl text-brand-brown font-bold italic leading-tight">
                Crafting Nature's <br />Essence Since 1995.
              </h2>
              <p className="text-gray-600 text-lg font-medium leading-relaxed italic">
                "Rashid Sheikh was founded on a simple belief: that fruit is at its best when its natural flavors are allowed to shine. We don't change nature; we just make it last longer."
              </p>
              <p className="text-gray-500 font-medium">
                Our journey started in the heart of Karachi's artisanal markets. Today, we bring the same dedication to quality to homes across Pakistan, specializing in a dehydration process that is as much a science as it is an art.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {highlights.map((item, index) => (
                <div key={index} className="space-y-3">
                  <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <h3 className="font-bold text-brand-brown uppercase tracking-wider text-sm">{item.title}</h3>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
