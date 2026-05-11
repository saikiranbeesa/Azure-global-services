import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cloud, AlertTriangle, Network, Search, Laptop, FileCheck, Siren } from 'lucide-react';

const services = [
  {
    icon: <ShieldCheck size={32} />,
    title: "Cyber Security Consulting",
    description: "Strategic guidance to build robust security postures and align IT security with business objectives."
  },
  {
    icon: <Cloud size={32} />,
    title: "Cloud Security",
    description: "Comprehensive protection for your cloud infrastructure, applications, and sensitive data."
  },
  {
    icon: <AlertTriangle size={32} />,
    title: "Risk Assessment",
    description: "Thorough evaluation of your digital assets to identify and mitigate potential security risks."
  },
  {
    icon: <Network size={32} />,
    title: "Network Security",
    description: "Advanced defense mechanisms to protect your internal networks from external unauthorized access."
  },
  {
    icon: <Search size={32} />,
    title: "Vulnerability Assessment",
    description: "Continuous scanning and testing to discover and patch weaknesses before they are exploited."
  },
  {
    icon: <Laptop size={32} />,
    title: "Endpoint Protection",
    description: "Securing end-user devices against malware, ransomware, and zero-day threats."
  },
  {
    icon: <FileCheck size={32} />,
    title: "Compliance Management",
    description: "Ensuring your organization meets industry security standards and regulatory requirements."
  },
  {
    icon: <Siren size={32} />,
    title: "Incident Response",
    description: "Rapid mobilization to contain, investigate, and recover from security breaches."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 relative bg-secondary-background/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Comprehensive Security Solutions</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">We offer a full spectrum of cyber security services designed to protect your organization at every layer.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-6 rounded-2xl hover:bg-white/[0.03] transition-all duration-300 group box-glow-hover cursor-pointer"
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:text-accent transition-all duration-300">
                {service.icon}
              </div>
              <h4 className="text-lg font-semibold text-white mb-3 font-poppins">{service.title}</h4>
              <p className="text-sm text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
