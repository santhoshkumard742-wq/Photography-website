
import React from 'react';
import { Camera, Instagram, Twitter, Facebook, ArrowUp } from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-white pt-20 pb-10 border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="p-2 bg-white text-neutral-950 rounded-full">
                <Camera size={20} />
              </div>
              <span className="text-xl font-bold tracking-tighter">LENSCRAFT<span className="gold-accent">.</span></span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed mb-6">
              Timeless visual storytelling for those who appreciate the finer details of life's greatest moments.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 border border-neutral-800 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-neutral-800 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-neutral-800 flex items-center justify-center hover:border-gold hover:text-gold transition-all">
                <Facebook size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-8">Navigation</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#about" className="hover:text-white transition-colors">Studio Story</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Our Services</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Latest Work</a></li>
              <li><a href="#booking" className="hover:text-white transition-colors">Booking</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-8">Specialties</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-white transition-colors">Luxury Weddings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">High-Fashion Editorial</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Product Campaigns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Commercial Events</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold tracking-widest text-xs uppercase mb-8">Newsletter</h4>
            <p className="text-sm text-neutral-500 mb-6">Receive exclusive photography tips and seasonal studio updates.</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-neutral-900 border-none px-4 py-3 text-sm focus:ring-1 focus:ring-gold outline-none flex-grow"
              />
              <button className="bg-white text-neutral-950 px-4 flex items-center justify-center">
                <ArrowUp size={16} className="rotate-90" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-10 border-t border-neutral-900 gap-6">
          <p className="text-xs text-neutral-600 tracking-widest uppercase">
            &copy; 2024 LensCraft Studio. All rights reserved.
          </p>
          <div className="flex gap-8 text-xs text-neutral-600 tracking-widest uppercase">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-xs font-bold tracking-widest hover:text-gold transition-colors"
          >
            BACK TO TOP <ArrowUp size={14} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
