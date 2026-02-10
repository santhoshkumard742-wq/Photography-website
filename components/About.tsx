
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative z-10">
            <img 
              src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?q=80&w=1000&auto=format&fit=crop" 
              alt="Photographer at work"
              className="w-full h-[600px] object-cover grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-64 h-64 border-8 border-neutral-100 -z-0 hidden md:block" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border border-gold opacity-30 -z-0 scale-105 pointer-events-none" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4 block">Our Story</span>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-8 leading-tight">
            Crafting Visual Legacies Since <span className="italic">2012</span>
          </h2>
          <p className="text-neutral-600 text-lg leading-relaxed mb-8">
            At LensCraft Studio, we believe that every photograph is a narrative waiting to be told. Founded by a collective of passionate visual artists, we've dedicated over a decade to mastering the art of the perfect frame.
          </p>
          <p className="text-neutral-600 text-lg leading-relaxed mb-12">
            Our approach blends classical techniques with modern aesthetics, ensuring that whether it's a grand wedding or a minimalist portrait, the essence of the moment remains authentic and breathtaking.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            <div className="space-y-1">
              <span className="text-3xl font-serif font-bold text-neutral-900 block">12+</span>
              <span className="text-xs uppercase tracking-wider text-neutral-500">Years Experience</span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-serif font-bold text-neutral-900 block">1.5k</span>
              <span className="text-xs uppercase tracking-wider text-neutral-500">Events Captured</span>
            </div>
            <div className="space-y-1">
              <span className="text-3xl font-serif font-bold text-neutral-900 block">15+</span>
              <span className="text-xs uppercase tracking-wider text-neutral-500">Global Awards</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
