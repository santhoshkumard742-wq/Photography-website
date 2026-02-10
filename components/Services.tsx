
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, User, Calendar, Box, ArrowRight } from 'lucide-react';

const services = [
  {
    icon: <Heart size={32} />,
    title: "Wedding Photography",
    description: "Capturing the romance and raw emotion of your most beautiful day with a cinematic, documentary style.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: <User size={32} />,
    title: "Editorial Portraits",
    description: "Personalized studio or on-location sessions that highlight your unique personality and professional brand.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: <Calendar size={32} />,
    title: "Corporate Events",
    description: "High-end coverage for galas, conferences, and launches, focusing on key moments and professional atmosphere.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=800&auto=format&fit=crop"
  },
  {
    icon: <Box size={32} />,
    title: "Product & Commercial",
    description: "Sleek, detailed imagery for brands that want to showcase their products in the most appealing light.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
  }
];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-20">
        <motion.span 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-4 block"
        >
          Expertise
        </motion.span>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-serif mb-6"
        >
          Specialized Services
        </motion.h2>
        <div className="w-20 h-px bg-gold mx-auto opacity-50" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative bg-neutral-800 p-8 h-[450px] flex flex-col justify-end overflow-hidden cursor-pointer"
          >
            <div 
              className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500 grayscale group-hover:grayscale-0"
              style={{ backgroundImage: `url(${service.image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            />
            
            <div className="relative z-10">
              <div className="text-gold mb-6 transition-transform duration-500 group-hover:-translate-y-2">
                {service.icon}
              </div>
              <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6 transform transition-all duration-500 opacity-80 group-hover:opacity-100">
                {service.description}
              </p>
              <button className="flex items-center gap-2 text-xs font-bold tracking-widest text-white group-hover:text-gold transition-colors">
                LEARN MORE <ArrowRight size={14} />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-1 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
