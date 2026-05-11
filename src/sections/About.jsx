import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Award, Target, UserCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">About Us</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Securing Your Digital Future</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Company Overview */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-2xl font-semibold mb-4 text-white">Who We Are</h4>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Azure Global Services is a premier cyber security consulting firm dedicated to protecting enterprises from evolving digital threats. We specialize in providing comprehensive security solutions, risk assessments, and proactive defense strategies.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Our mission is to empower businesses with state-of-the-art security measures, ensuring their data, infrastructure, and reputation remain uncompromised in a complex threat landscape.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                "Enterprise Security Architecture",
                "Advanced Threat Intelligence",
                "Regulatory Compliance",
                "Proactive Incident Response"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-primary w-5 h-5 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Director Profile Card */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="glass-card p-8 relative w-full max-w-md border-t-4 border-t-primary">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Shield className="w-24 h-24" />
              </div>
              
              <div className="flex items-center gap-6 mb-6 relative z-10">
                <div className="w-20 h-20 rounded-full bg-secondary-background border-2 border-primary/50 flex items-center justify-center overflow-hidden">
                  <UserCircle2 className="w-16 h-16 text-gray-400" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white font-poppins">Bhavani Pulgam</h4>
                  <p className="text-primary text-sm font-medium">Director</p>
                </div>
              </div>
              
              <div className="space-y-4 relative z-10">
                <p className="text-gray-400 text-sm italic">
                  "In today's interconnected world, security is not just an IT issue; it's a fundamental business imperative. At Azure Global Services, we build resilient defenses that let our clients focus on growth."
                </p>
                <div className="pt-4 border-t border-white/10 flex gap-4">
                  <div className="flex flex-col">
                    <span className="text-xs text-gray-500 uppercase">Phone</span>
                    <a href="tel:+61470699985" className="text-sm text-gray-300 hover:text-primary transition-colors">+61 470 699 985</a>
                  </div>
                  <div className="flex flex-col ml-auto">
                    <span className="text-xs text-gray-500 uppercase">Location</span>
                    <span className="text-sm text-gray-300">Girraween, NSW</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

// Extracted simple Shield icon for background use
const Shield = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
  </svg>
);

export default About;
