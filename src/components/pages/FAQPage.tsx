import { motion } from 'motion/react';
import { HelpCircle, ShieldCheck, Truck, Gift, Leaf } from 'lucide-react';

const faqs = [
  {
    question: 'Do you offer custom gift packaging for corporate clients?',
    answer: 'Yes. We provide branded gift boxes, bulk sample packs, and custom label options for all wholesale clients.'
  },
  {
    question: 'What is the delivery timeline for bulk orders?',
    answer: 'Orders processed before 2PM are dispatched the same day from Karachi, and delivery reaches major cities within 1-2 business days.'
  },
  {
    question: 'Are there any preservatives or additives in your products?',
    answer: 'No. Our selection is 100% natural with zero added sugar, zero preservatives, and no artificial flavors.'
  },
  {
    question: 'Can I request a bespoke fruit mix or recipe?',
    answer: 'Absolutely. We can create tailored blends for hotels, cafes, airlines, and premium retailers on request.'
  }
];

export default function FAQPage() {
  return (
    <div className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.4em] text-brand-gold font-bold">Need to know</span>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-brown font-bold italic">Frequently Asked Questions</h2>
          <p className="text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
            Everything you need to know about our dehydration techniques, wholesale programs, and delivery experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.question}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-xl text-brand-brown">{faq.question}</h3>
                <HelpCircle size={24} className="text-brand-gold" />
              </div>
              <p className="text-gray-600 font-medium leading-relaxed">{faq.answer}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
