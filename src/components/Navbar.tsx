import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, MessageCircle } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Courses', href: '#courses' },
    { name: 'Tools', href: '#tools' },
    { name: 'Fees', href: '#fees' },
    { name: 'Trainer', href: '#trainer' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-sky-blue/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <span className="font-montserrat font-black text-2xl tracking-tighter">
              <span className="text-sky-blue">GYANIE</span>
              <span className="text-accent-orange ml-1">AI</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-dark-text font-inter font-bold hover:text-sky-blue transition-colors"
              >
                {link.name}
              </a>
            ))}
            <motion.a
              href="https://wa.me/917999164191?text=Hi%20GYANIE%20AI!%20I'm%20interested%20in%20booking%20a%20seat%20for%20the%20AI%20Summer%20Bootcamp%20in%20Jabalpur.%20Please%20share%20more%20details.%0A%0AChild's%20Name%3A%20%0AAge%3A%20%0ABatch%3A%20"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent-green text-white px-6 py-2.5 rounded-full font-inter font-bold flex items-center gap-2 shadow-lg shadow-accent-green/20"
            >
              Register Now <span className="text-lg">→</span>
            </motion.a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-dark-text p-2"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-sky-blue/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-dark-text font-inter font-bold hover:bg-sky-blue/5 rounded-xl"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://wa.me/917999164191?text=Hi%20GYANIE%20AI!%20I'm%20interested%20in%20booking%20a%20seat%20for%20the%20AI%20Summer%20Bootcamp%20in%20Jabalpur.%20Please%20share%20more%20details.%0A%0AChild's%20Name%3A%20%0AAge%3A%20%0ABatch%3A%20"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-accent-green text-white px-6 py-4 rounded-xl font-inter font-bold text-center mt-4"
              >
                Register Now →
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
