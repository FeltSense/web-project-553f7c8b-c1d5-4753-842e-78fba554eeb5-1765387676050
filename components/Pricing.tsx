'use client';

import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const features = [
  'Access to exclusive designer collections',
  'Personal styling consultation included',
  'Early access to seasonal drops',
  'VIP member priority shipping',
  'Complimentary alterations & tailoring',
  'Year-round style guidance',
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] text-slate-900 mb-6">
            Join Our Exclusive Circle
          </h2>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
            Unlock curated luxury fashion, personalized styling, and VIP member benefits. Pre-order your membership today.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-slate-100 p-8 md:p-12"
        >
          <div className="text-center mb-10">
            <div className="inline-flex items-baseline gap-2 mb-4">
              <span className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900">$29</span>
              <span className="text-lg text-emerald-400 font-semibold">Early Bird</span>
            </div>
            <p className="text-slate-500 text-sm">Limited-time pre-order price</p>
          </div>
          
          <ul className="space-y-4 mb-10">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium">{feature}</span>
              </li>
            ))}
          </ul>

          <button
            onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00'}
            className="w-full bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl px-8 py-4 transition-all duration-300 shadow-sm hover:shadow-md"
          >
            Pre-Order Now - $29
          </button>

          <p className="text-center text-xs text-slate-400 mt-6">
            Membership activates upon full launch. Limited spots available.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
