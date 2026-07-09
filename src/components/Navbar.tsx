import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Buy', href: '#buy' },
    { name: 'Sell', href: '#sell' },
    { name: 'Invest', href: '#invest' },
    { name: 'About Tonji', href: '#about' },
    { name: 'Communities', href: '#communities' },
    { name: 'Resources', href: '#resources' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-bg-base/90 backdrop-blur-xl border-b border-white/5 py-4' 
            : 'bg-transparent border-transparent py-6'
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 border border-primary flex items-center justify-center relative">
              <span className="text-primary font-serif text-lg tracking-wider">TC</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-wide text-white">TONJI <span className="text-primary font-normal italic">COOKE</span></span>
              <span className="text-[9px] tracking-widest text-text-muted uppercase">RICHMOND REALTOR</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`text-sm font-medium transition-colors pb-1 border-b-2 ${link.name === 'Home' ? 'text-white border-primary' : 'text-text-muted hover:text-white border-transparent'}`}
              >
                {link.name}
              </a>
            ))}
          </nav>
          
          <div className="hidden lg:block">
            <button className="bg-primary hover:bg-primary-dark text-bg-base px-6 py-3 rounded-lg font-semibold transition-colors flex items-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              Book Consultation
            </button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-bg-surface/95 backdrop-blur-3xl pt-24 px-6"
          >
            <div className="flex flex-col gap-6 text-center">
               {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl text-white hover:text-primary"
                >
                  {link.name}
                </a>
              ))}
              <div className="h-px bg-border-subtle my-4 w-1/2 mx-auto" />
              <button className="bg-primary text-bg-base py-4 rounded-xl font-medium w-full">
                Client Portal
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
