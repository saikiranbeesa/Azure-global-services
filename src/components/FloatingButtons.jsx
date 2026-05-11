import React, { useState, useEffect } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { animateScroll as scroll } from 'react-scroll';

const FloatingButtons = () => {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowTopBtn(true);
      } else {
        setShowTopBtn(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    scroll.scrollToTop({ duration: 800, smooth: 'easeInOutQuint' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      {/* WhatsApp Button */}
      <a 
        href="https://wa.me/61470699985" 
        target="_blank" 
        rel="noreferrer"
        className="bg-green-500 hover:bg-green-400 text-white p-3 rounded-full shadow-lg shadow-green-500/30 transition-all hover:scale-110 flex items-center justify-center"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
      
      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`bg-primary/80 hover:bg-primary backdrop-blur-sm text-white p-3 rounded-full shadow-lg shadow-primary/30 transition-all duration-300 hover:scale-110 flex items-center justify-center ${showTopBtn ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </div>
  );
};

export default FloatingButtons;
