
import React from 'react';
import { motion } from 'framer-motion';
import { Camera, ShieldCheck, Clock, Smile } from 'lucide-react';

const reasons = [
  {
    icon: <Camera />,
    title: "Pro Equipment",
    text: "We use top-tier cinema and mirrorless kits to ensure every pixel is crisp and every light ray is captured perfectly."
  },
  {
    icon: <ShieldCheck />,
    title: "Master Editing",
    text: "Our signature color grading and retouching process provides a timeless look that never goes out of style."
  },
  {
    icon: <Clock />,
    title: "On-Time Delivery",
    text: "We value your excitement. Expect sneak peeks within 48 hours and the full gallery delivered on schedule."
  },
  {
    icon: <Smile />,
    title: "Client Satisfaction",
    text: "With a dedicated support team, we ensure your experience is as flawless as your photos from start to finish."
  }
];

const WhyChooseUs: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4 block">Excellence</span>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-8">Why Discerning Clients Choose LensCraft</h2>
          <p className="text-neutral-600 text-lg leading-relaxed mb-10">
            It's more than just a click. It's a commitment to artistic integrity and technical perfection. We treat every session as a high-stakes commission.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-10">
            {reasons.map((reason, idx) => (
              <motion.div 
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15 }}
                className="space-y-3"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-white text-gold rounded-full shadow-sm">
                  {reason.icon}
                </div>
                <h4 className="text-lg font-bold text-neutral-900">{reason.title}</h4>
                <p className="text-sm text-neutral-500 leading-relaxed">{reason.text}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative rounded-sm overflow-hidden shadow-2xl h-[500px] lg:h-[700px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?q=80&w=1000&auto=format&fit=crop" 
            alt="Photography detail" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-neutral-900/10" />
        </motion.div>
      </div>
    </div>
  );
};

export default WhyChooseUs;
