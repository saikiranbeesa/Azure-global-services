import React from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Shield, ArrowRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-scroll';

const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col lg:flex-row items-center gap-12">
        
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-medium mb-6"
          >
            <ShieldAlert size={16} />
            <span>Enterprise-Grade Security Solutions</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-5xl lg:text-6xl font-poppins font-bold leading-tight mb-6"
          >
            Protecting Businesses From <br className="hidden lg:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent text-glow">Modern Cyber Threats</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0 font-light"
          >
            Azure Global Services provides enterprise-grade cyber security consulting, cloud protection, risk assessment, and advanced security solutions tailored for your business.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <Link
              to="contact"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="w-full sm:w-auto px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-full font-semibold transition-all box-glow flex items-center justify-center gap-2 cursor-pointer"
            >
              Book Consultation <ArrowRight size={18} />
            </Link>
            <Link
              to="services"
              spy={true}
              smooth={true}
              offset={-70}
              duration={500}
              className="w-full sm:w-auto px-8 py-3.5 glass hover:bg-white/5 text-white rounded-full font-semibold transition-all flex items-center justify-center cursor-pointer border border-white/10"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>

        {/* Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex-1 w-full max-w-lg lg:max-w-none relative"
        >
          <div className="relative w-full aspect-square rounded-full flex items-center justify-center">
            {/* Animated rings */}
            <div className="absolute inset-4 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
            <div className="absolute inset-12 border border-accent/20 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="absolute inset-20 border border-primary/10 rounded-full animate-[spin_20s_linear_infinite]"></div>
            
            {/* Center Shield Container */}
            <div className="relative w-48 h-48 flex items-center justify-center glass-card rounded-full z-10 box-glow animate-float">
              <Shield className="w-24 h-24 text-primary" strokeWidth={1.5} />
            </div>
            
            {/* Floating Elements */}
            <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-primary rounded-full animate-ping"></div>
            <div className="absolute bottom-1/3 left-1/4 w-2 h-2 bg-accent rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-500 cursor-pointer"
      >
        <Link to="about" spy={true} smooth={true} offset={-70} duration={500}>
          <span className="text-xs tracking-widest uppercase mb-2">Scroll Down</span>
          <ChevronDown className="animate-bounce" size={20} />
        </Link>
      </motion.div>
    </section>
  );
};

export default Hero;
