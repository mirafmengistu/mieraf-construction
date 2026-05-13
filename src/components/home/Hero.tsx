import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { IMGS } from '../../constants/image';
import type { Page } from '../../types';

interface HeroProps {
  setPage: (p: Page) => void;
}

export const Hero = ({ setPage }: HeroProps) => (
  <section className="relative h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img src={IMGS.hero} alt="Construction Hero" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-transparent" />
    </div>
    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }} className="max-w-2xl">
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
          className="inline-block bg-orange/20 text-orange border border-orange/30 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
          Since 1989 • Excellence in Construction
        </motion.span>
        <h1 className="text-5xl md:text-7xl text-white leading-[1.1] mb-6">
          Building the Future with <span className="text-orange">Precision</span> and Integrity.
        </h1>
        <p className="text-lg text-white/70 mb-10 leading-relaxed max-w-xl">
          Asiam Construction delivers world-class infrastructure solutions, combining innovative engineering with a commitment to safety and sustainable development.
        </p>
        <div className="flex flex-wrap gap-4">
          <button onClick={() => { setPage('portfolio'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="bg-orange hover:bg-orange/90 text-navy font-bold py-4 px-8 rounded-sm transition-all transform hover:scale-105 flex items-center gap-2 group">
            Explore Our Projects <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={() => { setPage('services'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="bg-transparent hover:bg-white/10 text-white border border-white/30 font-bold py-4 px-8 rounded-sm transition-all">
            Our Services
          </button>
        </div>
      </motion.div>
    </div>
    <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 hidden md:block">
      <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
        <div className="w-1 h-2 bg-orange rounded-full" />
      </div>
    </motion.div>
  </section>
);