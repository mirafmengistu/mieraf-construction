import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Construction } from 'lucide-react';
import { navLinks } from '../../constants/navigation';
import type { Page } from '../../types';

interface NavbarProps {
  activePage: Page;
  setPage: (p: Page) => void;
}

export const Navbar = ({ activePage, setPage }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const go = (page: Page) => { 
    setPage(page); 
    setIsMobileMenuOpen(false); 
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };
  
  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => go('home')} className="flex items-center gap-2">
          <div className="w-10 h-10 bg-orange flex items-center justify-center rounded-sm">
            <Construction className="text-navy w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-extrabold tracking-tighter text-white">ASIAM<span className="text-orange">.</span></span>
        </button>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button key={link.name} onClick={() => go(link.page)}
              className={`relative text-sm font-medium transition-colors group ${activePage === link.page ? 'text-orange' : 'text-white/80 hover:text-orange'}`}>
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-0.5 bg-orange transition-all duration-300 ${activePage === link.page ? 'w-full' : 'w-0 group-hover:w-full'}`} />
            </button>
          ))}
          <button onClick={() => go('contact')} className="bg-orange hover:bg-orange/90 text-navy font-bold py-2.5 px-6 rounded-sm transition-all transform hover:scale-105 text-sm">
            Request a Quote
          </button>
        </div>
        
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>
      
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-navy border-t border-white/10 p-6 flex flex-col gap-4 md:hidden">
            {navLinks.map((link) => (
              <button key={link.name} onClick={() => go(link.page)} 
                className={`text-lg font-medium text-left ${activePage === link.page ? 'text-orange' : 'text-white hover:text-orange'}`}>
                {link.name}
              </button>
            ))}
            <button onClick={() => go('contact')} className="bg-orange text-navy font-bold py-3 px-6 rounded-sm mt-2">
              Request a Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};