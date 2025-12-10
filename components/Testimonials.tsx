'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const testimonials = [
  {
    name: 'Emma Richardson',
    role: 'Fashion Editor',
    quote: 'Every piece in their collection tells a story. The curation is impeccable—I\'ve never found a single item that doesn\'t align with my aesthetic.',
    avatar: 'https://i.pravatar.cc/150?img=1',
  },
  {
    name: 'Marcus Chen',
    role: 'Style Consultant',
    quote: 'I recommend Curated Fashion Boutique to all my clients. The quality is exceptional and the selection is truly one-of-a-kind.',
    avatar: 'https://i.pravatar.cc/150?img=2',
  },
  {
    name: 'Sophia Delgado',
    role: 'Creative Director',
    quote: 'Shopping here feels like discovering treasure. Their eye for design is unmatched—I always leave with pieces I couldn\'t find anywhere else.',
    avatar: 'https://i.pravatar.cc/150?img=3',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.2] text-slate-900 mb-4">
            Loved by fashion lovers everywhere
          </h2>
          <p className="text-slate-600 text-lg md:text-xl max-w-2xl mx-auto">
            Discover why discerning customers trust us for curated pieces that elevate their wardrobe
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="relative w-14 h-14 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
              <div className="mb-4">
                <svg
                  className="w-5 h-5 text-violet-600 mb-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.25-2.25-7-2s-6.75 1-6.75 7v10c0 1 0 7 7 7z" />
                  <path d="M15 21c3 0 7-1 7-8V5c0-1.25-4.25-2.25-7-2s-6.75 1-6.75 7v10c0 1 0 7 7 7z" />
                </svg>
              </div>
              <p className="text-slate-700 leading-relaxed">
                {testimonial.quote}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}