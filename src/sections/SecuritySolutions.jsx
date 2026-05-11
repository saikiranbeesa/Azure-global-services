import React from 'react';
import { motion } from 'framer-motion';

const solutions = [
  { step: "01", title: "Threat Monitoring", desc: "Real-time visibility into your network to detect and stop threats before they escalate." },
  { step: "02", title: "Data Encryption", desc: "Military-grade encryption protocols to ensure your sensitive data remains unreadable to unauthorized users." },
  { step: "03", title: "Secure Infrastructure", desc: "Hardening your IT environment from the ground up to withstand sophisticated attacks." },
  { step: "04", title: "Compliance Audits", desc: "Comprehensive reviews to ensure adherence to GDPR, HIPAA, PCI-DSS, and other frameworks." },
  { step: "05", title: "Risk Management", desc: "Identifying vulnerabilities and implementing strategic controls to mitigate potential business impact." },
  { step: "06", title: "Cloud Defense", desc: "Securing cloud-native applications and infrastructure across AWS, Azure, and GCP." }
];

const SecuritySolutions = () => {
  return (
    <section id="solutions" className="py-20 relative bg-secondary-background/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-primary font-semibold tracking-wider uppercase text-sm mb-2">Advanced Protection</h2>
          <h3 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-4">Targeted Security Solutions</h3>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">We deploy specialized solutions tailored to address specific vulnerabilities within your operational framework.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="hidden md:block text-5xl font-bold text-white/5 absolute -top-6 -left-4 font-poppins z-0 pointer-events-none">
                {item.step}
              </div>
              <div className="relative z-10 glass-card p-6 border-l-2 border-l-primary hover:border-l-accent transition-colors duration-300 h-full">
                <div className="md:hidden text-primary font-bold mb-2">{item.step}</div>
                <h4 className="text-xl font-semibold text-white mb-3">{item.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecuritySolutions;
