import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Services from './sections/Services';
import WhyChooseUs from './sections/WhyChooseUs';
import SecuritySolutions from './sections/SecuritySolutions';
import Testimonials from './sections/Testimonials';
import Contact from './sections/Contact';
import Footer from './sections/Footer';
import FloatingButtons from './components/FloatingButtons';
import CyberBackground from './components/CyberBackground';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for premium feel
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          <h2 className="mt-4 text-primary font-poppins font-semibold text-glow tracking-wider">INITIALIZING SECURITY...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background font-inter overflow-hidden">
      <CyberBackground />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Services />
          <WhyChooseUs />
          <SecuritySolutions />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <FloatingButtons />
      </div>
    </div>
  );
}

export default App;
