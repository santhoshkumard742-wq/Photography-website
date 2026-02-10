
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  if (!isLoaded) return null;

  return (
    <div className="min-h-screen bg-neutral-50 selection:bg-neutral-800 selection:text-white">
      <Navbar />
      <main>
        <section id="home">
          <Hero />
        </section>
        
        <section id="about" className="py-20 md:py-32">
          <About />
        </section>

        <section id="services" className="py-20 bg-neutral-900 text-white">
          <Services />
        </section>

        <section id="portfolio" className="py-20">
          <Portfolio />
        </section>

        <section id="why-us" className="py-20 bg-neutral-100">
          <WhyChooseUs />
        </section>

        <section id="testimonials" className="py-20">
          <Testimonials />
        </section>

        <section id="booking" className="py-20 bg-neutral-900 text-white">
          <BookingForm />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
