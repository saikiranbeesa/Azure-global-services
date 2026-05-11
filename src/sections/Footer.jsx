import React from 'react';
import { Link } from 'react-scroll';
import { Shield, Linkedin, Twitter, Github } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#020617] border-t border-white/5 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand Info */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-white p-1.5 rounded inline-block">
                <img src="https://res.cloudinary.com/dqrtznrtf/image/upload/v1778157400/WhatsApp_Image_2026-05-07_at_17.58.11_hnaw1w.jpg" alt="Azure Global Services" className="h-10 w-auto object-contain" />
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Empowering enterprises with next-generation cyber security consulting, advanced threat protection, and robust compliance strategies.
            </p>

          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Why Choose Us', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item === 'Home' ? 'hero' : item.toLowerCase().replace(/\s+/g, '')}
                    spy={true} smooth={true} offset={-70} duration={500}
                    className="text-sm text-gray-400 hover:text-primary transition-colors cursor-pointer"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              {['Security Consulting', 'Cloud Security', 'Risk Assessment', 'Network Defense', 'Incident Response'].map((item) => (
                <li key={item}>
                  <Link
                    to="services" spy={true} smooth={true} offset={-70} duration={500}
                    className="text-sm text-gray-400 hover:text-primary transition-colors cursor-pointer"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Legal */}
          <div>
            <h4 className="text-white font-semibold mb-6">Stay Secure</h4>
            <p className="text-sm text-gray-400 mb-4">Subscribe to our security bulletin for the latest threat updates.</p>
            <div className="flex mb-6">
              <input
                type="email"
                placeholder="Email address"
                className="bg-secondary-background border border-white/10 rounded-l-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary w-full"
              />
              <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-r-lg transition-colors text-sm font-semibold">
                Subscribe
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Azure Global Services. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-500 hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
