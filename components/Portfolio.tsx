
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2 } from 'lucide-react';

const portfolioItems = [
  { id: 1, category: 'wedding', title: 'The Tuscan Wedding', url: 'https://images.unsplash.com/photo-1519225495810-751783d9a7a9?q=80&w=800&auto=format&fit=crop' },
  { id: 2, category: 'portrait', title: 'Serene Profiles', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop' },
  { id: 3, category: 'event', title: 'Met Gala After', url: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?q=80&w=800&auto=format&fit=crop' },
  { id: 4, category: 'product', title: 'Pure Fragrance', url: 'https://images.unsplash.com/photo-1541643600914-78b084683601?q=80&w=800&auto=format&fit=crop' },
  { id: 5, category: 'wedding', title: 'Castle I Do', url: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop' },
  { id: 6, category: 'portrait', title: 'Abstract Soul', url: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=800&auto=format&fit=crop' },
  { id: 7, category: 'event', title: 'Grand Launch', url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=800&auto=format&fit=crop' },
  { id: 8, category: 'product', title: 'Watch Essence', url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop' },
];

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = filter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  // Animation variants for entering/exiting grid items
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, filter: 'blur(10px)' },
    visible: { 
      opacity: 1, 
      scale: 1, 
      filter: 'blur(0px)',
      transition: { 
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] 
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9, 
      filter: 'blur(10px)',
      transition: { duration: 0.4 }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-2 block">Our Work</span>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900">Portfolio Gallery</h2>
        </motion.div>
        
        <div className="flex flex-wrap gap-4 md:gap-8">
          {['all', 'wedding', 'portrait', 'event', 'product'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs font-bold tracking-widest uppercase pb-1 transition-all border-b-2 relative group ${
                filter === cat ? 'border-gold text-neutral-900' : 'border-transparent text-neutral-400 hover:text-neutral-600'
              }`}
            >
              {cat}
              {filter === cat && (
                <motion.div 
                  layoutId="activeFilter"
                  className="absolute -bottom-[2px] left-0 right-0 h-[2px] bg-gold"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-h-[600px]"
      >
        <AnimatePresence mode="popLayout">
          {filteredItems.map((item) => (
            <motion.div
              key={item.id}
              layout
              variants={itemVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              whileHover={{ 
                zIndex: 10,
                scale: 1.02,
                transition: { duration: 0.4, ease: "easeOut" }
              }}
              transition={{
                layout: { 
                  type: 'spring', 
                  stiffness: 250, 
                  damping: 28,
                  mass: 1 
                }
              }}
              className="relative aspect-square group cursor-pointer bg-neutral-100 shadow-none hover:shadow-2xl transition-shadow duration-500 overflow-hidden"
              onClick={() => setSelectedImage(item.url)}
            >
              <div className="w-full h-full overflow-hidden relative">
                <motion.img 
                  layoutId={`img-${item.id}`}
                  src={item.url} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
              </div>
              
              <motion.div 
                className="absolute inset-0 bg-neutral-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-6 text-center backdrop-blur-[1px]"
              >
                <Maximize2 className="text-white mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500" size={24} />
                <h3 className="text-white font-serif text-xl mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{item.title}</h3>
                <span className="text-gold text-[10px] uppercase tracking-widest transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">{item.category}</span>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-neutral-950/95 flex items-center justify-center p-4 md:p-12 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute top-8 right-8 text-white hover:text-gold transition-colors z-[101]"
            >
              <X size={32} />
            </motion.button>
            <motion.div
              className="relative w-full h-full flex items-center justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage} 
                className="max-w-full max-h-full object-contain shadow-2xl rounded-sm"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Portfolio;
