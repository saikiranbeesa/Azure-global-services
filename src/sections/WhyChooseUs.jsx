import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Users, Crosshair } from 'lucide-react';

const AnimatedCounter = ({ end, label, icon: Icon, suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="glass p-6 rounded-2xl flex flex-col items-center justify-center text-center">
      <Icon className="text-primary w-10 h-10 mb-4 opacity-80" />
      <h4 className="text-4xl font-bold text-white font-poppins mb-2">
        {count}{suffix}
      </h4>
      <p className="text-sm text-gray-400 font-medium uppercase tracking-wider">{label}</p>
    </div>
  );
};

const WhyChooseUs = () => {
  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">Why Choose Us</h2>
            <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-6">Proven Expertise in Cyber Defense</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Choosing the right security partner is critical. We combine industry-leading technology with deep expertise to deliver unmatched protection for your organization.
            </p>
            <ul className="space-y-4">
              {[
                "Tailored security strategies aligned with your business goals",
                "Certified professionals with decades of combined experience",
                "State-of-the-art threat detection and response capabilities",
                "Continuous commitment to staying ahead of emerging threats"
              ].map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="mt-1 w-2 h-2 rounded-full bg-primary box-glow flex-shrink-0"></div>
                  <span className="text-gray-300">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            <AnimatedCounter end={24} suffix="/7" label="Security Monitoring" icon={Clock} />
            <AnimatedCounter end={100} suffix="%" label="Enterprise Protection" icon={ShieldCheck} />
            <AnimatedCounter end={50} suffix="+" label="Trusted Experts" icon={Users} />
            <AnimatedCounter end={99} suffix="%" label="Threat Detection" icon={Crosshair} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
