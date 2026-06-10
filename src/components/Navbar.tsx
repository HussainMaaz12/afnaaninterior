import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Process', href: '#process' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'py-4 glass' : 'py-6 bg-transparent'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="flex flex-col z-50">
          <span className={`text-2xl font-display font-bold tracking-widest uppercase ${isScrolled || isOpen ? 'text-brand-dark' : 'text-white'}`}>
            Afnaan
          </span>
          <span className={`text-[0.65rem] tracking-[0.3em] uppercase ${isScrolled || isOpen ? 'text-brand-dark/70' : 'text-white/70'}`}>
            Interiors
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium hover:text-accent transition-colors ${isScrolled ? 'text-brand-dark/80' : 'text-white/90'}`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center space-x-6">
          <div className={`flex items-center text-sm font-medium ${isScrolled ? 'text-brand-dark' : 'text-white'}`}>
            <Phone className="w-4 h-4 mr-2" />
            +91 78189 05281
          </div>
          <a href="#contact" className="px-6 py-2.5 bg-accent hover:bg-accent-dark text-white text-sm font-medium rounded-full transition-all shadow-lg hover:shadow-accent/30 hover:-translate-y-0.5">
            Get Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 z-50 relative"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <X className="text-brand-dark" />
          ) : (
            <Menu className={isScrolled ? 'text-brand-dark' : 'text-white'} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 w-full h-screen bg-white/95 backdrop-blur-xl md:hidden flex flex-col justify-center items-center space-y-8 z-40"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-display font-medium text-brand-dark hover:text-accent transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-8 flex flex-col items-center space-y-6">
              <a href="tel:+917818905281" className="flex items-center text-brand-dark font-medium text-lg">
                <Phone className="w-5 h-5 mr-3 text-accent" />
                +91 78189 05281
              </a>
              <a href="#contact" onClick={() => setIsOpen(false)} className="px-8 py-4 bg-gradient-primary text-white rounded-full font-medium shadow-xl">
                Book Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
