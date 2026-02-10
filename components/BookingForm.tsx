
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'wedding',
    date: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold mb-4 block">Connect</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-10">Let's Create Something <span className="italic">Beautiful</span></h2>
          
          <div className="space-y-10">
            <div className="flex items-start gap-6">
              <div className="p-3 bg-neutral-800 text-gold rounded-none">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Our Studio</h4>
                <p className="text-neutral-400">123 Creative Avenue, Arts District<br />New York, NY 10012</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="p-3 bg-neutral-800 text-gold rounded-none">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Phone</h4>
                <p className="text-neutral-400">+1 (555) 012-3456</p>
              </div>
            </div>
            <div className="flex items-start gap-6">
              <div className="p-3 bg-neutral-800 text-gold rounded-none">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="font-bold mb-1">Email</h4>
                <p className="text-neutral-400">hello@lenscraft.studio</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-neutral-800 p-8 md:p-12"
        >
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <div className="w-16 h-16 bg-gold text-neutral-900 rounded-full flex items-center justify-center mb-6">
                <Send size={24} />
              </div>
              <h3 className="text-2xl font-serif mb-2">Message Sent</h3>
              <p className="text-neutral-400">Thank you for reaching out. We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-neutral-700 border-none px-4 py-3 text-white focus:ring-1 focus:ring-gold outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Email Address</label>
                  <input 
                    type="email" 
                    required
                    className="w-full bg-neutral-700 border-none px-4 py-3 text-white focus:ring-1 focus:ring-gold outline-none transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Session Type</label>
                  <select 
                    className="w-full bg-neutral-700 border-none px-4 py-3 text-white focus:ring-1 focus:ring-gold outline-none appearance-none cursor-pointer"
                    value={formData.type}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  >
                    <option value="wedding">Wedding</option>
                    <option value="portrait">Portrait</option>
                    <option value="event">Event</option>
                    <option value="product">Product</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Desired Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-neutral-700 border-none px-4 py-3 text-white focus:ring-1 focus:ring-gold outline-none"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-neutral-500">Tell Us More</label>
                <textarea 
                  rows={4}
                  className="w-full bg-neutral-700 border-none px-4 py-3 text-white focus:ring-1 focus:ring-gold outline-none resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                />
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-gold text-neutral-900 font-bold tracking-[0.2em] uppercase hover:bg-white transition-all duration-300 flex items-center justify-center gap-3"
              >
                REQUEST BOOKING <Send size={18} />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default BookingForm;
