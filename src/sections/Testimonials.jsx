import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    text: "Azure Global Services completely transformed our security posture. Their team identified vulnerabilities we didn't even know existed and implemented robust defenses without disrupting our operations.",
    author: "Sarah Jenkins",
    role: "CTO, TechCorp Financial"
  },
  {
    text: "The level of expertise and responsiveness from Bhavani and her team is unmatched. Their proactive monitoring has saved us from several potentially devastating phishing attacks.",
    author: "Michael Chang",
    role: "Operations Director, HealthPlus"
  },
  {
    text: "Working with Azure Global Services gave us the confidence to migrate our critical systems to the cloud securely. Their compliance knowledge is exceptional.",
    author: "Emma Robertson",
    role: "CEO, RetailInnovate"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    const timer = setInterval(next, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">Client Success</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Trusted by Enterprises</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="relative glass-card p-8 md:p-12 text-center">
          <Quote className="absolute top-6 left-6 text-primary/20 w-16 h-16" />
          
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <p className="text-lg md:text-xl text-gray-300 italic mb-8 leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
            
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-secondary-background border border-primary/30 flex items-center justify-center">
                <span className="text-primary font-bold text-lg">
                  {testimonials[currentIndex].author.charAt(0)}
                </span>
              </div>
              <div className="text-left">
                <h4 className="text-white font-semibold">{testimonials[currentIndex].author}</h4>
                <p className="text-sm text-gray-400">{testimonials[currentIndex].role}</p>
              </div>
            </div>
          </motion.div>

          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 flex justify-between px-2 md:-mx-6 pointer-events-none">
            <button onClick={prev} className="pointer-events-auto p-2 bg-background/50 hover:bg-primary text-white rounded-full transition-colors backdrop-blur-sm border border-white/10">
              <ChevronLeft size={20} />
            </button>
            <button onClick={next} className="pointer-events-auto p-2 bg-background/50 hover:bg-primary text-white rounded-full transition-colors backdrop-blur-sm border border-white/10">
              <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${idx === currentIndex ? 'bg-primary w-6' : 'bg-gray-600'}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
