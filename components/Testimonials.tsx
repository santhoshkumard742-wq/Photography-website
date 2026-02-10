
import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const reviews = [
  {
    name: "Eleanor Vance",
    role: "Bride",
    content: "The way they captured the light during our ceremony was magical. We didn't even notice them there, yet they caught every laugh and tear.",
    avatar: "https://picsum.photos/id/64/100/100"
  },
  {
    name: "Marcus Thorne",
    role: "CEO, TechSphere",
    content: "Impeccable corporate photography. They understood our brand identity perfectly and delivered images that elevated our entire marketing suite.",
    avatar: "https://picsum.photos/id/91/100/100"
  },
  {
    name: "Julianna West",
    role: "Lifestyle Blogger",
    content: "LensCraft has a way of making you feel comfortable instantly. My portraits turned out better than I ever imagined. Truly world-class.",
    avatar: "https://picsum.photos/id/177/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <span className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block">Kind Words</span>
        <h2 className="text-4xl md:text-5xl font-serif mb-6">Client Experiences</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {reviews.map((review, idx) => (
          <motion.div
            key={review.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="relative bg-white p-10 border border-neutral-100 shadow-sm hover:shadow-xl transition-shadow duration-500"
          >
            <Quote className="text-gold/20 absolute top-6 right-8" size={48} />
            <div className="flex items-center gap-4 mb-8">
              <img src={review.avatar} alt={review.name} className="w-14 h-14 rounded-full grayscale" />
              <div>
                <h4 className="font-bold text-neutral-900">{review.name}</h4>
                <p className="text-xs text-neutral-500 uppercase tracking-widest">{review.role}</p>
              </div>
            </div>
            <p className="text-neutral-600 italic leading-relaxed relative z-10">
              "{review.content}"
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
